import {
  EmailAttemptLog,
  NotificationDeliveryStatus,
  NotificationEvent,
  NotificationSubmissionPayload,
} from '../types';
import {
  buildRawGmailMimeMessage,
  formatNotificationEmailContent,
  getLastEmailAttempt,
  OWNER_NOTIFICATION_EMAIL,
  validateNotificationPayload,
} from './emailNotifications';
import { forwardPortalSubmissionToWeb3Forms } from './web3forms';

const LOCAL_ALERTS_KEY = 'atmasaadhaan_local_alerts_v1';

export interface NotificationLedgerResponse {
  recipientEmail: string;
  serverEmailConfigured: boolean;
  providerLabel: string;
  pendingCount: number;
  sentCount: number;
  events: NotificationEvent[];
  emailLogs?: EmailAttemptLog[];
  lastAttempt?: EmailAttemptLog | null;
}

export interface TestConnectionResponse {
  ok: boolean;
  provider: string;
  recipientEmail: string;
  fromAddress?: string;
  statusCode?: number;
  message: string;
  serverResponse: unknown;
  rawServerResponse?: string;
  attemptLog?: EmailAttemptLog;
  event?: NotificationEvent;
  emailLogs?: EmailAttemptLog[];
}

export interface NotificationSubmitResult {
  ok: boolean;
  emailSent: boolean;
  deliveryStatus: NotificationDeliveryStatus;
  deliveryMessage: string;
  event?: NotificationEvent;
  error?: string;
}

function readLocalEvents(): NotificationEvent[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_ALERTS_KEY);
    return raw ? (JSON.parse(raw) as NotificationEvent[]) : [];
  } catch {
    return [];
  }
}

function writeLocalEvents(events: NotificationEvent[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      LOCAL_ALERTS_KEY,
      JSON.stringify(events.slice(0, 100))
    );
  } catch {
    // Ignore quota limits
  }
}

async function sendDirectGmailFromBrowser(
  event: NotificationEvent,
  accessToken: string
): Promise<{ ok: boolean; authExpired?: boolean; error?: string }> {
  const { subject, textBody, htmlBody } = formatNotificationEmailContent(event);
  const raw = buildRawGmailMimeMessage({
    to: event.recipientEmail,
    from: event.recipientEmail,
    replyTo: event.email,
    subject,
    textBody,
    htmlBody,
  });

  const resp = await fetch(
    'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw }),
    }
  );

  if (resp.status === 401 || resp.status === 403) {
    return {
      ok: false,
      authExpired: true,
      error: 'Gmail session expired or lacks send permission.',
    };
  }
  if (!resp.ok) {
    return {
      ok: false,
      error: `Gmail send failed (${resp.status}).`,
    };
  }
  return { ok: true };
}

export async function submitNotificationEvent(
  payload: NotificationSubmissionPayload,
  gmailAccessToken?: string | null
): Promise<NotificationSubmitResult> {
  const validated = validateNotificationPayload(payload);
  if (!validated.ok) {
    return {
      ok: false,
      emailSent: false,
      deliveryStatus: 'failed',
      deliveryMessage: validated.error,
      error: validated.error,
    };
  }

  if (validated.payload.category !== 'enquiry') {
    void forwardPortalSubmissionToWeb3Forms({
      fullName: validated.payload.fullName,
      email: validated.payload.email,
      countryTimeZone: validated.payload.countryCity,
      courseOfInterest:
        validated.payload.itemTitle || validated.payload.subjectTopic,
      phone: validated.payload.phone,
      message: validated.payload.notes,
      sourceLabel: `AtmaSaadhaan Portal (${validated.payload.category})`,
    });
  }

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (gmailAccessToken) {
      headers.Authorization = `Bearer ${gmailAccessToken}`;
    }

    const res = await fetch('/api/notifications/events', {
      method: 'POST',
      headers,
      body: JSON.stringify(validated.payload),
    });

    if (res.ok) {
      const data = await res.json();
      const event = data.event as NotificationEvent;
      return {
        ok: true,
        emailSent:
          event?.deliveryStatus === 'sent_server_email' ||
          event?.deliveryStatus === 'sent_gmail_oauth',
        deliveryStatus: event?.deliveryStatus || 'pending_gmail_dispatch',
        deliveryMessage:
          event?.deliveryMessage || `Logged for ${OWNER_NOTIFICATION_EMAIL}.`,
        event,
      };
    }
  } catch {
    // Fall through to zero-cost static client fallback
  }

  // Zero-cost static hosting fallback (saved locally + direct Gmail API if signed in)
  const localEvent: NotificationEvent = {
    ...validated.payload,
    id: `local-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    recipientEmail: OWNER_NOTIFICATION_EMAIL,
    deliveryStatus: 'pending_gmail_dispatch',
    deliveryChannel: 'Browser Local Queue',
    deliveryMessage: `Saved locally for ${OWNER_NOTIFICATION_EMAIL}.`,
    createdAt: new Date().toISOString(),
  };

  if (gmailAccessToken) {
    const directRes = await sendDirectGmailFromBrowser(
      localEvent,
      gmailAccessToken
    ).catch(() => ({ ok: false }));
    if (directRes.ok) {
      localEvent.deliveryStatus = 'sent_gmail_oauth';
      localEvent.deliveryChannel = 'Connected Gmail API';
      localEvent.deliveryMessage = `Sent via Gmail to ${OWNER_NOTIFICATION_EMAIL}.`;
      localEvent.deliveredAt = new Date().toISOString();
    }
  }

  const existing = readLocalEvents();
  writeLocalEvents([localEvent, ...existing]);

  return {
    ok: true,
    emailSent: localEvent.deliveryStatus === 'sent_gmail_oauth',
    deliveryStatus: localEvent.deliveryStatus,
    deliveryMessage: localEvent.deliveryMessage,
    event: localEvent,
  };
}

export async function fetchNotificationLedger(): Promise<NotificationLedgerResponse | null> {
  try {
    const res = await fetch('/api/notifications/events');
    if (res.ok) {
      return (await res.json()) as NotificationLedgerResponse;
    }
  } catch {
    // Fall back to local static queue
  }

  const localEvents = readLocalEvents();
  const pendingCount = localEvents.filter(
    (e) =>
      e.deliveryStatus === 'pending_gmail_dispatch' ||
      e.deliveryStatus === 'failed'
  ).length;
  const sentCount = localEvents.filter(
    (e) =>
      e.deliveryStatus === 'sent_server_email' ||
      e.deliveryStatus === 'sent_gmail_oauth'
  ).length;

  return {
    recipientEmail: OWNER_NOTIFICATION_EMAIL,
    serverEmailConfigured: false,
    providerLabel: 'Gmail Workspace (Free Browser Mode)',
    pendingCount,
    sentCount,
    events: localEvents,
    emailLogs: [],
    lastAttempt: getLastEmailAttempt([]),
  };
}

export async function testEmailConnection(
  gmailAccessToken?: string | null
): Promise<TestConnectionResponse> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (gmailAccessToken) {
    headers.Authorization = `Bearer ${gmailAccessToken}`;
  }

  try {
    const res = await fetch('/api/notifications/test-connection', {
      method: 'POST',
      headers,
    });
    const text = await res.text();
    try {
      const parsed = JSON.parse(text) as TestConnectionResponse;
      return {
        ...parsed,
        rawServerResponse: parsed.rawServerResponse || text,
      };
    } catch {
      return {
        ok: res.ok,
        provider: 'Server Email API',
        recipientEmail: OWNER_NOTIFICATION_EMAIL,
        statusCode: res.status,
        message: res.ok
          ? 'Test connection completed.'
          : `Server returned HTTP ${res.status}.`,
        serverResponse: text,
        rawServerResponse: text,
      };
    }
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : 'Unable to reach notification server.';
    return {
      ok: false,
      provider: 'Network / Express API',
      recipientEmail: OWNER_NOTIFICATION_EMAIL,
      statusCode: 0,
      message: msg,
      serverResponse: msg,
      rawServerResponse: msg,
    };
  }
}

export interface GmailDispatchResult {
  ok: boolean;
  dispatchedCount: number;
  failedCount: number;
  authExpired?: boolean;
  message: string;
  events?: NotificationEvent[];
}

export async function dispatchNotificationsViaGmail(
  accessToken: string,
  eventIds: string[]
): Promise<GmailDispatchResult> {
  try {
    const res = await fetch('/api/notifications/dispatch-gmail', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ eventIds }),
    });

    if (res.status !== 404) {
      const data = await res.json().catch(() => ({}));
      if (res.status === 401 || res.status === 403 || data?.authExpired) {
        return {
          ok: false,
          dispatchedCount: 0,
          failedCount: eventIds.length,
          authExpired: true,
          message:
            'Your Gmail session expired or lacks send permission. Please sign in with Google again.',
        };
      }
      if (!res.ok) {
        return {
          ok: false,
          dispatchedCount: 0,
          failedCount: eventIds.length,
          message: String(data?.error || 'Failed to send via Gmail.'),
        };
      }
      return {
        ok: true,
        dispatchedCount: Number(data.dispatchedCount) || 0,
        failedCount: Number(data.failedCount) || 0,
        message: String(data.message || `Dispatched to ${OWNER_NOTIFICATION_EMAIL}.`),
        events: Array.isArray(data.events) ? data.events : undefined,
      };
    }
  } catch {
    // Fall back to direct browser Gmail API dispatch
  }

  const localEvents = readLocalEvents();
  const targets = localEvents.filter((e) => eventIds.includes(e.id));
  let dispatchedCount = 0;
  let failedCount = 0;

  for (const ev of targets) {
    const sent = await sendDirectGmailFromBrowser(ev, accessToken);
    if (sent.authExpired) {
      writeLocalEvents(localEvents);
      return {
        ok: false,
        dispatchedCount,
        failedCount: targets.length - dispatchedCount,
        authExpired: true,
        message: sent.error || 'Gmail token expired. Please sign in again.',
      };
    }
    if (sent.ok) {
      ev.deliveryStatus = 'sent_gmail_oauth';
      ev.deliveryChannel = 'Connected Gmail API';
      ev.deliveryMessage = `Sent via Gmail to ${OWNER_NOTIFICATION_EMAIL}.`;
      ev.deliveredAt = new Date().toISOString();
      dispatchedCount += 1;
    } else {
      ev.deliveryStatus = 'failed';
      failedCount += 1;
    }
  }

  writeLocalEvents(localEvents);
  return {
    ok: true,
    dispatchedCount,
    failedCount,
    message: `Sent ${dispatchedCount} alert(s) to ${OWNER_NOTIFICATION_EMAIL} via Gmail.`,
    events: localEvents,
  };
}
