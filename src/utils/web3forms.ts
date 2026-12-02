import { OWNER_NOTIFICATION_EMAIL, sanitizeEmailHeader } from './emailNotifications';
import { validateEmailAddressStrict } from './emailValidation';

// =============================================================================
// WEB3FORMS INTEGRATION (https://web3forms.com)
// 1. Create a free access key at https://web3forms.com using atmasaadhaan@gmail.com
// 2. Replace `YOUR_ACCESS_KEY` below (or set `VITE_WEB3FORMS_ACCESS_KEY`
//    in Vercel / `.env`) so every contact & inquiry form delivers directly to inbox.
// =============================================================================
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export const WEB3FORMS_ACCESS_KEY: string =
  (typeof import.meta !== 'undefined' &&
    (import.meta as unknown as { env?: Record<string, string | undefined> })
      .env?.VITE_WEB3FORMS_ACCESS_KEY) ||
  'YOUR_ACCESS_KEY';

export const COURSE_OF_INTEREST_OPTIONS: string[] = [
  'Online Yoga Teacher Training from India (200–500hr)',
  'Live Online Pranayama Classes (100–500hr)',
  'Online Kundalini Awakening Course (KAP / Kundalini Yoga)',
  'Spiritual Energy Healing (Reiki / Chakra / Sound Healing)',
  'Meditation, Mindfulness & Yoga Nidra',
  'Swar Vigyan (Science of Breath)',
  '51-Day Sadhana & Inner Transformation Program',
  'Sunday Community Meditation (6:30 PM IST)',
  '1-on-1 Personal Guidance / Lal-Kitab & Vedic Astrology',
  'Corporate Wellness Program (3–21 Days)',
  'Books by Chandra Prakash Kediya / General Inquiry',
];

export const COUNTRY_TIMEZONE_SUGGESTIONS: string[] = [
  'USA — EST (New York / East Coast)',
  'USA — PST (Los Angeles / West Coast)',
  'USA — CST (Austin / Chicago)',
  'UK — GMT / BST (London)',
  'Germany / France / Spain — CET (Europe)',
  'Australia — AEST / AEDT (Sydney / Melbourne)',
  'Canada — EST (Toronto / Vancouver PST)',
  'India — IST (Kolkata / Delhi / Mumbai)',
  'Singapore / UAE / Other Global Time Zone',
];

export interface Web3FormsInquiryInput {
  fullName: string;
  email: string;
  countryTimeZone: string;
  courseOfInterest: string;
  phone?: string;
  message: string;
  sourceLabel?: string;
}

export interface Web3FormsSubmissionResult {
  ok: boolean;
  deliveredViaWeb3Forms: boolean;
  usedPlaceholderKey: boolean;
  confirmationMessage: string;
  referenceId: string;
  error?: string;
}

export function isWeb3FormsKeyConfigured(
  key: string = WEB3FORMS_ACCESS_KEY
): boolean {
  const trimmed = String(key || '').trim();
  if (!trimmed) return false;
  if (trimmed === 'YOUR_ACCESS_KEY' || trimmed === 'YOUR_WEB3FORMS_ACCESS_KEY') {
    return false;
  }
  if (trimmed.startsWith('MY_')) return false;
  return true;
}

export function validateInquiryFormInput(
  input: Partial<Web3FormsInquiryInput>
): { ok: true; data: Web3FormsInquiryInput } | { ok: false; error: string } {
  const fullName = sanitizeEmailHeader(String(input.fullName || ''), 120);
  const email = sanitizeEmailHeader(String(input.email || ''), 160);
  const countryTimeZone = sanitizeEmailHeader(
    String(input.countryTimeZone || ''),
    120
  );
  const courseOfInterest = sanitizeEmailHeader(
    String(input.courseOfInterest || ''),
    160
  );
  const phone = sanitizeEmailHeader(String(input.phone || ''), 50);
  const message = String(input.message || '')
    .replace(/\0/g, '')
    .trim()
    .slice(0, 8000);

  if (!fullName || fullName.length < 2) {
    return { ok: false, error: 'Please enter your Full Name.' };
  }

  const emailCheck = validateEmailAddressStrict(email);
  if (!emailCheck.valid) {
    return {
      ok: false,
      error: emailCheck.error || 'Please enter a valid Email address.',
    };
  }

  if (!countryTimeZone || countryTimeZone.length < 2) {
    return {
      ok: false,
      error: 'Please enter your Country / Time Zone (e.g., USA EST, UK GMT, Australia AEST).',
    };
  }

  if (!courseOfInterest) {
    return { ok: false, error: 'Please choose your Course of Interest.' };
  }

  if (!message || message.length < 8) {
    return {
      ok: false,
      error: 'Please enter a short Message (at least 8 characters).',
    };
  }

  return {
    ok: true,
    data: {
      fullName,
      email,
      countryTimeZone,
      courseOfInterest,
      phone: phone || undefined,
      message,
      sourceLabel: input.sourceLabel
        ? sanitizeEmailHeader(input.sourceLabel, 80)
        : 'AtmaSaadhaan Inquiry Form',
    },
  };
}

export function buildWeb3FormsRequestBody(
  data: Web3FormsInquiryInput,
  accessKey: string = WEB3FORMS_ACCESS_KEY
): Record<string, string> {
  return {
    access_key: accessKey,
    subject: `[AtmaSaadhaan Inquiry] ${data.courseOfInterest} — ${data.fullName} (${data.countryTimeZone})`,
    from_name: 'AtmaSaadhaan Global Portal',
    replyto: data.email,
    name: data.fullName,
    email: data.email,
    country_timezone: data.countryTimeZone,
    course_of_interest: data.courseOfInterest,
    phone: data.phone || 'Not provided',
    message: data.message,
    source: data.sourceLabel || 'Website Contact / Inquiry Form',
  };
}

export async function submitToWeb3Forms(
  input: Web3FormsInquiryInput,
  options?: {
    accessKey?: string;
    fetchImpl?: typeof fetch;
  }
): Promise<Web3FormsSubmissionResult> {
  const accessKey = options?.accessKey ?? WEB3FORMS_ACCESS_KEY;
  const usedPlaceholderKey = !isWeb3FormsKeyConfigured(accessKey);
  const fetchFn =
    options?.fetchImpl ?? (typeof fetch !== 'undefined' ? fetch : undefined);
  const referenceId = `INQ-${Math.floor(100000 + Math.random() * 900000)}`;

  if (!fetchFn) {
    return {
      ok: false,
      deliveredViaWeb3Forms: false,
      usedPlaceholderKey,
      referenceId,
      confirmationMessage: '',
      error: `Unable to submit inquiry right now. Please try WhatsApp or email ${OWNER_NOTIFICATION_EMAIL}.`,
    };
  }

  const controller =
    typeof AbortController !== 'undefined' ? new AbortController() : undefined;
  const timeoutId =
    controller && typeof setTimeout !== 'undefined'
      ? setTimeout(() => controller.abort(), 15000)
      : undefined;

  try {
    const resp = await fetchFn(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(buildWeb3FormsRequestBody(input, accessKey)),
      ...(controller ? { signal: controller.signal } : {}),
    });

    const json = (await resp.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
    };

    if (resp.ok && json.success) {
      return {
        ok: true,
        deliveredViaWeb3Forms: true,
        usedPlaceholderKey,
        referenceId,
        confirmationMessage: `Thank you, ${input.fullName}. Your inquiry for ${input.courseOfInterest} (${input.countryTimeZone}) has been submitted via Web3Forms to ${OWNER_NOTIFICATION_EMAIL}.`,
      };
    }

    const apiError =
      typeof json.message === 'string' && json.message.trim()
        ? json.message.trim()
        : `Web3Forms returned HTTP ${resp.status}.`;
    const setupHint = usedPlaceholderKey
      ? ' Replace "YOUR_ACCESS_KEY" in src/utils/web3forms.ts (or set VITE_WEB3FORMS_ACCESS_KEY) with your Web3Forms key.'
      : '';

    return {
      ok: false,
      deliveredViaWeb3Forms: false,
      usedPlaceholderKey,
      referenceId,
      confirmationMessage: '',
      error: `${apiError}${setupHint} You can also reach us via WhatsApp or email ${OWNER_NOTIFICATION_EMAIL}.`,
    };
  } catch (err) {
    const isAbort =
      err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      deliveredViaWeb3Forms: false,
      usedPlaceholderKey,
      referenceId,
      confirmationMessage: '',
      error: isAbort
        ? `Request to Web3Forms timed out. Please try again, or contact us directly at ${OWNER_NOTIFICATION_EMAIL} or via WhatsApp.`
        : `Network error contacting Web3Forms. Your inquiry can still be sent directly to ${OWNER_NOTIFICATION_EMAIL} or via WhatsApp.`,
    };
  } finally {
    if (timeoutId !== undefined && typeof clearTimeout !== 'undefined') {
      clearTimeout(timeoutId);
    }
  }
}

export async function forwardPortalSubmissionToWeb3Forms(params: {
  fullName: string;
  email: string;
  countryTimeZone?: string;
  courseOfInterest?: string;
  phone?: string;
  message?: string;
  sourceLabel: string;
}): Promise<void> {
  if (typeof fetch === 'undefined') {
    return;
  }
  const safeName = sanitizeEmailHeader(params.fullName, 120) || 'Seeker';
  const safeEmail = sanitizeEmailHeader(params.email, 160);
  if (!safeEmail) return;

  await submitToWeb3Forms({
    fullName: safeName,
    email: safeEmail,
    countryTimeZone:
      sanitizeEmailHeader(params.countryTimeZone || 'Global Online', 120) ||
      'Global Online',
    courseOfInterest:
      sanitizeEmailHeader(params.courseOfInterest || params.sourceLabel, 160) ||
      params.sourceLabel,
    phone: params.phone,
    message:
      String(params.message || '').trim() ||
      `Submitted via ${params.sourceLabel}`,
    sourceLabel: params.sourceLabel,
  }).catch(() => {});
}
