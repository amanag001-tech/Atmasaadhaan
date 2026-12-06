import {
  EmailAttemptLog,
  NotificationCategory,
  NotificationEvent,
  NotificationSubmissionPayload,
} from '../types.js';

export const OWNER_NOTIFICATION_EMAIL = 'atmasaadhaan@gmail.com';
export const DEFAULT_RESEND_FROM = 'AtmaSaadhaan Alerts <onboarding@resend.dev>';

const PUBLIC_FREEMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'yahoo.co.in',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'msn.com',
  'aol.com',
  'icloud.com',
  'me.com',
  'proton.me',
  'protonmail.com',
  'rediffmail.com',
]);

export function extractEmailAddress(raw: string): string {
  const cleaned = sanitizeEmailHeader(raw, 220);
  const angleMatch = cleaned.match(/<([^<>]+)>/);
  const candidate = (angleMatch ? angleMatch[1] : cleaned).trim();
  return candidate.toLowerCase();
}

export function extractEmailDomain(raw: string): string {
  const addr = extractEmailAddress(raw);
  const atIdx = addr.lastIndexOf('@');
  if (atIdx < 0) return '';
  return addr.slice(atIdx + 1).trim();
}

export function isPublicFreemailDomain(raw: string): boolean {
  const domain = extractEmailDomain(raw);
  return domain ? PUBLIC_FREEMAIL_DOMAINS.has(domain) : false;
}

/**
 * Resolves a safe `from` address for the Resend API.
 * Resend rejects unverified public freemail domains (such as `@gmail.com`) with 403.
 * When `RESEND_FROM_EMAIL` / `SMTP_FROM_EMAIL` is unset or uses a freemail domain,
 * this automatically falls back to `AtmaSaadhaan Alerts <onboarding@resend.dev>`.
 */
export function resolveResendFromAddress(
  resendFromEnv?: string,
  smtpFromEnv?: string
): string {
  const candidates = [resendFromEnv, smtpFromEnv];
  for (const raw of candidates) {
    const cleaned = sanitizeEmailHeader(String(raw || ''), 180);
    if (!cleaned || cleaned.startsWith('MY_')) continue;
    const extracted = extractEmailAddress(cleaned);
    if (!isValidEmailAddress(extracted)) continue;
    if (isPublicFreemailDomain(extracted)) continue;
    return cleaned;
  }
  return DEFAULT_RESEND_FROM;
}

export function getRecentEmailAttemptLogs(
  logs: EmailAttemptLog[],
  limit = 5
): EmailAttemptLog[] {
  if (!Array.isArray(logs) || logs.length === 0) return [];
  return [...logs]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, Math.max(1, limit));
}

export function getLastEmailAttempt(
  logs: EmailAttemptLog[]
): EmailAttemptLog | null {
  const recent = getRecentEmailAttemptLogs(logs, 1);
  return recent[0] ?? null;
}

const ALLOWED_CATEGORIES: Set<NotificationCategory> = new Set([
  'enquiry',
  'course',
  'session',
  'program',
  'seva',
  'payment',
]);

const CATEGORY_LABELS: Record<NotificationCategory, string> = {
  enquiry: 'Website Enquiry',
  course: 'TTC Course Registration',
  session: '1-on-1 Session Booking',
  program: 'Group / 51-Day / Sunday Program',
  seva: 'Voluntary Donation / Seva',
  payment: 'Payment & UTR Confirmation',
};

/**
 * Strips CR, LF, null bytes, and ASCII control characters from header fields
 * to prevent RFC 2822 / SMTP header injection.
 */
export function sanitizeEmailHeader(value: string, maxLength = 220): string {
  return String(value || '')
    .replace(/[\r\n\0\u0000-\u001F\u007F]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Escapes untrusted user text for safe inclusion inside HTML email templates.
 */
export function escapeHtml(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getCategoryLabel(category: NotificationCategory): string {
  return CATEGORY_LABELS[category] || 'Portal Notification';
}

export function isValidEmailAddress(email: string): boolean {
  const cleaned = sanitizeEmailHeader(email, 180);
  if (!cleaned || cleaned.includes(' ')) return false;
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(cleaned);
}

export function validateNotificationPayload(
  raw: Partial<NotificationSubmissionPayload> | null | undefined
):
  | { ok: true; payload: NotificationSubmissionPayload }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Notification payload is required.' };
  }

  const category = raw.category as NotificationCategory;
  if (!ALLOWED_CATEGORIES.has(category)) {
    return { ok: false, error: 'Unsupported notification category.' };
  }

  const fullName = sanitizeEmailHeader(String(raw.fullName || ''), 120);
  const email = sanitizeEmailHeader(String(raw.email || ''), 160);
  if (!fullName || fullName.length < 2) {
    return { ok: false, error: 'Full name is required.' };
  }
  if (!isValidEmailAddress(email)) {
    return { ok: false, error: 'A valid email address is required.' };
  }

  const notes = String(raw.notes || '')
    .replace(/\0/g, '')
    .trim()
    .slice(0, 12000);

  if (category === 'enquiry' && notes.length < 5) {
    return { ok: false, error: 'Enquiry message is too short.' };
  }

  const cleanAmountInr = Number.isFinite(Number(raw.amountInr))
    ? Math.max(0, Math.round(Number(raw.amountInr)))
    : undefined;
  const cleanAmountUsd = Number.isFinite(Number(raw.amountUsd))
    ? Math.max(0, Number(Number(raw.amountUsd).toFixed(2)))
    : undefined;
  const cleanAmountPaid = Number.isFinite(Number(raw.amountPaid))
    ? Math.max(0, Number(Number(raw.amountPaid).toFixed(2)))
    : undefined;

  const rawUploads = Array.isArray(raw.uploadedDocuments)
    ? raw.uploadedDocuments.slice(0, 12)
    : [];
  const uploadedDocuments = rawUploads
    .filter((doc) => doc && typeof doc === 'object')
    .map((doc) => ({
      id: sanitizeEmailHeader(String(doc.id || ''), 64),
      slotKey: sanitizeEmailHeader(String(doc.slotKey || ''), 80),
      slotLabel: sanitizeEmailHeader(String(doc.slotLabel || 'Document'), 140),
      originalName: sanitizeEmailHeader(String(doc.originalName || 'file'), 180),
      storedName: sanitizeEmailHeader(String(doc.storedName || ''), 120),
      mimeType: sanitizeEmailHeader(String(doc.mimeType || ''), 80),
      sizeBytes: Number.isFinite(Number(doc.sizeBytes))
        ? Math.max(0, Math.round(Number(doc.sizeBytes)))
        : 0,
      url: String(doc.url || '').startsWith('/uploads/')
        ? sanitizeEmailHeader(String(doc.url), 240)
        : '',
      uploadedAt: sanitizeEmailHeader(String(doc.uploadedAt || ''), 48),
    }))
    .filter((doc) => Boolean(doc.url && doc.originalName));

  const rawCurrency = sanitizeEmailHeader(String(raw.currency || ''), 8).toUpperCase();

  return {
    ok: true,
    payload: {
      category,
      fullName,
      email,
      phone: sanitizeEmailHeader(String(raw.phone || ''), 60) || undefined,
      subjectTopic:
        sanitizeEmailHeader(String(raw.subjectTopic || ''), 160) || undefined,
      itemTitle:
        sanitizeEmailHeader(String(raw.itemTitle || ''), 200) || undefined,
      preferredMode:
        sanitizeEmailHeader(String(raw.preferredMode || ''), 100) || undefined,
      preferredSlot:
        sanitizeEmailHeader(String(raw.preferredSlot || ''), 180) || undefined,
      countryCity:
        sanitizeEmailHeader(String(raw.countryCity || ''), 140) || undefined,
      experienceLevel:
        sanitizeEmailHeader(String(raw.experienceLevel || ''), 120) || undefined,
      notes: notes || undefined,
      uploadedDocuments:
        uploadedDocuments.length > 0 ? uploadedDocuments : undefined,
      currency: rawCurrency || undefined,
      amountInr: cleanAmountInr,
      amountUsd: cleanAmountUsd,
      amountPaid: cleanAmountPaid,
      discountApplied: Boolean(raw.discountApplied),
      discountCode:
        sanitizeEmailHeader(String(raw.discountCode || ''), 32) || undefined,
      gateway: raw.gateway,
      referenceCode:
        sanitizeEmailHeader(String(raw.referenceCode || ''), 60) || undefined,
      transactionRef:
        sanitizeEmailHeader(String(raw.transactionRef || ''), 120) || undefined,
    },
  };
}

export function formatNotificationEmailContent(event: NotificationEvent): {
  subject: string;
  textBody: string;
  htmlBody: string;
} {
  const categoryTitle = getCategoryLabel(event.category);
  const offeringOrTopic = sanitizeEmailHeader(
    event.itemTitle || event.subjectTopic || categoryTitle,
    120
  );
  const cleanName = sanitizeEmailHeader(event.fullName, 80);
  const subject = sanitizeEmailHeader(
    `[AtmaSaadhaan ${categoryTitle}] ${offeringOrTopic} — ${cleanName}`,
    220
  );

  const amountSummaryParts: string[] = [];
  if (typeof event.amountInr === 'number' && event.amountInr > 0) {
    amountSummaryParts.push(`₹${event.amountInr.toLocaleString('en-IN')} INR`);
  }
  if (typeof event.amountUsd === 'number' && event.amountUsd > 0) {
    amountSummaryParts.push(`$${event.amountUsd.toLocaleString('en-US')} USD`);
  }
  if (
    amountSummaryParts.length === 0 &&
    typeof event.amountPaid === 'number' &&
    event.amountPaid > 0
  ) {
    amountSummaryParts.push(
      event.currency === 'USD'
        ? `$${event.amountPaid.toLocaleString('en-US')} USD`
        : `₹${event.amountPaid.toLocaleString('en-IN')} INR`
    );
  }
  const amountSummary = amountSummaryParts.join(' / ');

  const rows: Array<{ label: string; value: string }> = [
    { label: 'Alert Type', value: categoryTitle },
    { label: 'Full Name', value: event.fullName },
    { label: 'Email', value: event.email },
  ];

  if (event.phone) rows.push({ label: 'WhatsApp / Phone', value: event.phone });
  if (event.itemTitle) rows.push({ label: 'Offering / Program', value: event.itemTitle });
  if (event.subjectTopic) rows.push({ label: 'Topic', value: event.subjectTopic });
  if (event.preferredMode) rows.push({ label: 'Attendance Mode', value: event.preferredMode });
  if (event.preferredSlot) rows.push({ label: 'Preferred Slot / Window', value: event.preferredSlot });
  if (event.countryCity) rows.push({ label: 'City / Country / Time Zone', value: event.countryCity });
  if (event.experienceLevel) rows.push({ label: 'Experience Level', value: event.experienceLevel });
  if (amountSummary) {
    rows.push({
      label: 'Fee / Contribution',
      value: `${amountSummary}${
        event.discountApplied
          ? ` (${event.discountCode || 'BLISS90'} Applied)`
          : ''
      }`,
    });
  }
  if (event.gateway) rows.push({ label: 'Payment Method', value: event.gateway.toUpperCase() });
  if (event.referenceCode) rows.push({ label: 'Reference Code', value: event.referenceCode });
  if (event.transactionRef) rows.push({ label: 'UTR / Transaction ID', value: event.transactionRef });
  rows.push({ label: 'Submitted At', value: event.createdAt });

  const textLines = [
    `AtmaSaadhaan New ${categoryTitle}`,
    '========================================',
    ...rows.map((r) => `${r.label}: ${r.value}`),
  ];

  if (event.notes) {
    textLines.push('', 'Message / Notes:', event.notes);
  }

  const docs = Array.isArray(event.uploadedDocuments)
    ? event.uploadedDocuments
    : [];
  if (docs.length > 0) {
    textLines.push('', 'Uploaded Sadhak Documents & Images:');
    docs.forEach((doc) => {
      const kb = Math.max(1, Math.round((doc.sizeBytes || 0) / 1024));
      textLines.push(
        `- ${doc.slotLabel}: ${doc.originalName} (${kb} KB) -> ${doc.url}`
      );
    });
  }

  textLines.push(
    '',
    'Reply directly to this email to respond to the seeker.'
  );

  const htmlRows = rows
    .map(
      (r) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e6dfd5;color:#5c5245;font-size:13px;width:36%;font-weight:600;">${escapeHtml(r.label)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e6dfd5;color:#1d1914;font-size:13px;">${escapeHtml(r.value)}</td>
        </tr>`
    )
    .join('\n');

  const notesHtml = event.notes
    ? `<div style="margin-top:16px;padding:14px;background:#f8f4ee;border-left:3px solid #c59b43;border-radius:6px;">
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#8a6a28;margin-bottom:6px;">Message / Intention Notes</div>
        <div style="font-size:14px;line-height:1.55;color:#1d1914;white-space:pre-wrap;">${escapeHtml(event.notes)}</div>
      </div>`
    : '';

  const docsHtml =
    docs.length > 0
      ? `<div style="margin-top:16px;padding:14px;background:#f4efe6;border:1px solid #dfd6c8;border-radius:8px;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#8a6a28;margin-bottom:8px;">Uploaded Sadhak Documents & Images (${docs.length})</div>
          <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.6;color:#1d1914;">
            ${docs
              .map((doc) => {
                const kb = Math.max(1, Math.round((doc.sizeBytes || 0) / 1024));
                return `<li><strong>${escapeHtml(doc.slotLabel)}:</strong> ${escapeHtml(doc.originalName)} (${kb} KB) — <code>${escapeHtml(doc.url)}</code></li>`;
              })
              .join('')}
          </ul>
        </div>`
      : '';

  const htmlBody = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#f4efe8;font-family:Arial,Helvetica,sans-serif;color:#1d1914;">
    <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #dfd6c8;border-radius:12px;overflow:hidden;">
      <div style="background:#1c1610;color:#f5ebd9;padding:20px 24px;">
        <div style="font-size:11px;letter-spacing:1.6px;text-transform:uppercase;color:#d6b15c;font-weight:700;">AtmaSaadhaan Portal Notification</div>
        <h1 style="margin:6px 0 0;font-size:20px;font-weight:600;color:#fff8ee;">${escapeHtml(categoryTitle)}</h1>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;">
          ${htmlRows}
        </table>
        ${notesHtml}
        ${docsHtml}
        <p style="margin:18px 0 0;font-size:12px;color:#6e6355;">
          Reply directly to reach <strong>${escapeHtml(event.fullName)}</strong> (${escapeHtml(event.email)}).
        </p>
      </div>
    </div>
  </body>
</html>`;

  return {
    subject,
    textBody: textLines.join('\n'),
    htmlBody,
  };
}

function encodeBase64UrlUtf8(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  let base64: string;
  if (typeof btoa === 'function') {
    base64 = btoa(binary);
  } else {
    base64 = Buffer.from(bytes).toString('base64');
  }
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function encodeMimeHeaderUtf8(value: string): string {
  const clean = sanitizeEmailHeader(value);
  if (/^[\x20-\x7E]*$/.test(clean)) {
    return clean;
  }
  const bytes = new TextEncoder().encode(clean);
  let base64: string;
  if (typeof btoa === 'function') {
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    base64 = btoa(binary);
  } else {
    base64 = Buffer.from(bytes).toString('base64');
  }
  return `=?UTF-8?B?${base64}?=`;
}

/**
 * Builds an RFC 2822 multipart/alternative MIME message encoded as base64url
 * suitable for Gmail API `users.messages.send({ raw })`.
 */
export function buildRawGmailMimeMessage(params: {
  to: string;
  from?: string;
  replyTo?: string;
  subject: string;
  textBody: string;
  htmlBody: string;
}): string {
  const cleanTo = sanitizeEmailHeader(params.to, 180) || OWNER_NOTIFICATION_EMAIL;
  const cleanFrom = sanitizeEmailHeader(params.from || OWNER_NOTIFICATION_EMAIL, 180);
  const cleanReplyTo = params.replyTo
    ? sanitizeEmailHeader(params.replyTo, 180)
    : '';
  const encodedSubject = encodeMimeHeaderUtf8(params.subject);
  const boundary = 'atmasaadhaan_mime_alt_boundary_v1';

  const headers = [
    `To: ${cleanTo}`,
    `From: ${cleanFrom}`,
    ...(cleanReplyTo ? [`Reply-To: ${cleanReplyTo}`] : []),
    `Subject: ${encodedSubject}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ];

  const mime = [
    ...headers,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    params.textBody,
    '',
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: 8bit',
    '',
    params.htmlBody,
    '',
    `--${boundary}--`,
  ].join('\r\n');

  return encodeBase64UrlUtf8(mime);
}

/**
 * Generates a safe mailto: link targeting atmasaadhaan@gmail.com with
 * prefilled subject and plain-text body for zero-server fallback.
 */
export function buildMailtoNotificationUrl(event: NotificationEvent): string {
  const { subject, textBody } = formatNotificationEmailContent(event);
  const recipient = sanitizeEmailHeader(
    event.recipientEmail || OWNER_NOTIFICATION_EMAIL,
    160
  );
  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(textBody.slice(0, 1500))}`;
}

