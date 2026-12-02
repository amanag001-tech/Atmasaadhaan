import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildRawGmailMimeMessage,
  DEFAULT_RESEND_FROM,
  escapeHtml,
  formatNotificationEmailContent,
  getLastEmailAttempt,
  getRecentEmailAttemptLogs,
  isPublicFreemailDomain,
  OWNER_NOTIFICATION_EMAIL,
  resolveResendFromAddress,
  sanitizeEmailHeader,
  validateNotificationPayload,
} from './emailNotifications';
import { EmailAttemptLog, NotificationEvent } from '../types';

test('sanitizeEmailHeader strips CRLF and control characters to prevent header injection', () => {
  const malicious = 'Hello\r\nBcc: attacker@evil.com\nX-Evil: true\u0000';
  const clean = sanitizeEmailHeader(malicious);
  assert.equal(clean.includes('\r'), false);
  assert.equal(clean.includes('\n'), false);
  assert.equal(clean.includes('\u0000'), false);
  assert.equal(clean, 'Hello Bcc: attacker@evil.com X-Evil: true');
});

test('escapeHtml neutralizes XSS tags in HTML email body', () => {
  const payload = '<script>alert("xss")</script> & "Seva" \'note\'';
  const escaped = escapeHtml(payload);
  assert.equal(
    escaped,
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &quot;Seva&quot; &#39;note&#39;'
  );
});

test('validateNotificationPayload validates required fields and rejects bad emails', () => {
  const badEmail = validateNotificationPayload({
    category: 'enquiry',
    fullName: 'Ananya',
    email: 'not-an-email',
    notes: 'Question about pranayama course',
  });
  assert.equal(badEmail.ok, false);

  const shortEnquiry = validateNotificationPayload({
    category: 'enquiry',
    fullName: 'Ananya',
    email: 'ananya@example.com',
    notes: 'hi',
  });
  assert.equal(shortEnquiry.ok, false);

  const validBooking = validateNotificationPayload({
    category: 'session',
    fullName: 'Rohan\r\nVerma',
    email: 'rohan@example.com',
    phone: '+91 9876543210',
    itemTitle: '1-on-1 Sound Healing',
    preferredSlot: 'Weekdays 6 PM IST',
    amountInr: 4500,
    amountUsd: 49,
  });
  assert.equal(validBooking.ok, true);
  if (validBooking.ok) {
    assert.equal(validBooking.payload.fullName, 'Rohan Verma');
    assert.equal(validBooking.payload.amountInr, 4500);
  }

  const longChartNotes = `Astrology Chart Summary\n${'Graha Row '.repeat(550)}`;
  const astrologyBooking = validateNotificationPayload({
    category: 'session',
    fullName: 'Meera Kapoor',
    email: 'meera@example.com',
    itemTitle: 'Lal-Kitab & Vedic Astrology',
    notes: longChartNotes,
  });
  assert.equal(astrologyBooking.ok, true);
  if (astrologyBooking.ok) {
    assert.ok((astrologyBooking.payload.notes || '').length > 4500);
  }
});

test('formatNotificationEmailContent formats details cleanly and escapes HTML', () => {
  const event: NotificationEvent = {
    id: 'evt-1',
    category: 'course',
    fullName: 'Meera <script>test</script>',
    email: 'meera@example.com',
    phone: '+91 9000000000',
    itemTitle: 'Yoga TTC — 200hr',
    preferredMode: 'Live Online (Zoom)',
    amountInr: 18500,
    amountUsd: 215,
    discountApplied: true,
    gateway: 'upi',
    referenceCode: 'ATMA-123456',
    notes: 'Excited for <b>Yoga</b> cohort',
    recipientEmail: OWNER_NOTIFICATION_EMAIL,
    deliveryStatus: 'pending_gmail_dispatch',
    deliveryChannel: 'Gmail API Queue',
    deliveryMessage: 'Queued',
    createdAt: '2026-11-30T10:00:00Z',
  };

  const formatted = formatNotificationEmailContent(event);
  assert.ok(formatted.subject.includes('[AtmaSaadhaan TTC Course Registration]'));
  assert.ok(formatted.textBody.includes('ATMA-123456'));
  assert.ok(formatted.textBody.includes('₹18,500 INR / $215 USD (BLISS90 Applied)'));
  assert.equal(formatted.htmlBody.includes('<script>test</script>'), false);
  assert.ok(formatted.htmlBody.includes('&lt;script&gt;test&lt;/script&gt;'));
});

test('buildRawGmailMimeMessage builds valid base64url MIME targeting atmasaadhaan@gmail.com', () => {
  const raw = buildRawGmailMimeMessage({
    to: OWNER_NOTIFICATION_EMAIL,
    replyTo: 'seeker@example.com\r\nBcc: evil@example.com',
    subject: 'New 51-Day Sadhana Booking — ₹23,406',
    textBody: 'Plain text details',
    htmlBody: '<p>HTML details</p>',
  });

  assert.equal(raw.includes('+'), false);
  assert.equal(raw.includes('/'), false);
  assert.equal(raw.includes('='), false);

  const padded = raw.replace(/-/g, '+').replace(/_/g, '/');
  const decoded = Buffer.from(padded, 'base64').toString('utf8');
  assert.ok(decoded.includes(`To: ${OWNER_NOTIFICATION_EMAIL}`));
  assert.ok(decoded.includes('Reply-To: seeker@example.com Bcc: evil@example.com'));
  assert.equal(decoded.includes('Reply-To: seeker@example.com\r\nBcc:'), false);
  assert.ok(decoded.includes('Content-Type: multipart/alternative'));
});

test('resolveResendFromAddress rejects unverified gmail.com / freemail domains and preserves custom verified domains', () => {
  assert.equal(isPublicFreemailDomain('atmasaadhaan@gmail.com'), true);
  assert.equal(isPublicFreemailDomain('AtmaSaadhaan <atmasaadhaan@gmail.com>'), true);
  assert.equal(isPublicFreemailDomain('alerts@atmasaadhaan.org'), false);

  assert.equal(
    resolveResendFromAddress('', 'atmasaadhaan@gmail.com'),
    DEFAULT_RESEND_FROM
  );
  assert.equal(
    resolveResendFromAddress('AtmaSaadhaan <atmasaadhaan@gmail.com>', ''),
    DEFAULT_RESEND_FROM
  );
  assert.equal(
    resolveResendFromAddress('AtmaSaadhaan <alerts@atmasaadhaan.org>', 'atmasaadhaan@gmail.com'),
    'AtmaSaadhaan <alerts@atmasaadhaan.org>'
  );
  assert.equal(resolveResendFromAddress(undefined, undefined), DEFAULT_RESEND_FROM);
});

test('getRecentEmailAttemptLogs returns newest 5 attempts and getLastEmailAttempt returns the latest', () => {
  const logs: EmailAttemptLog[] = Array.from({ length: 7 }, (_, i) => ({
    id: `log-${i}`,
    eventId: `evt-${i}`,
    category: 'enquiry',
    recipientEmail: OWNER_NOTIFICATION_EMAIL,
    senderName: `User ${i}`,
    senderEmail: `user${i}@example.com`,
    subject: `Subject ${i}`,
    provider: 'Resend Email API',
    status: i % 2 === 0 ? 'success' : 'failed',
    message: `Msg ${i}`,
    serverResponse: `Response ${i}`,
    createdAt: new Date(Date.UTC(2026, 10, 30, 10, i, 0)).toISOString(),
  }));

  const recent5 = getRecentEmailAttemptLogs(logs, 5);
  assert.equal(recent5.length, 5);
  assert.equal(recent5[0].id, 'log-6');
  assert.equal(recent5[4].id, 'log-2');

  const latest = getLastEmailAttempt(logs);
  assert.equal(latest?.id, 'log-6');
  assert.equal(getLastEmailAttempt([]), null);
});
