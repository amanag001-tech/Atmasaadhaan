import {
  BOOKS,
  COURSES,
  DEFAULT_PROGRAMS_AND_SEVA,
  OFFICIAL_LINKS,
  PERSONAL_SESSIONS,
  SACRED_CENTERS,
} from '../data/atmasaadhaanData.js';
import { PagePath } from '../types.js';

export interface SuggestedPortalRoute {
  path: PagePath;
  label: string;
}

export interface SanctuaryRecommendation {
  coursePath: PagePath;
  courseTitle: string;
  tierLabel: string;
  sessionPath: PagePath;
  sessionTitle: string;
  reason: string;
  dailyPracticeTip: string;
  pranayamaFocus: string;
}

const VALID_AI_ROUTES: Record<string, SuggestedPortalRoute> = {
  'yoga-ttc': { path: 'yoga-ttc', label: 'Explore Yoga TTC' },
  pranayama: { path: 'pranayama', label: 'Explore Pranayama TTC' },
  meditation: { path: 'meditation', label: 'Explore Meditation TTC' },
  'chakra-healing': { path: 'chakra-healing', label: 'Explore Chakra Healing TTC' },
  'kundalini-yoga': { path: 'kundalini-yoga', label: 'Explore Kundalini Yoga TTC' },
  reiki: { path: 'reiki', label: 'Explore Reiki TTC' },
  'sound-healing': { path: 'sound-healing', label: 'Explore Sound Healing TTC' },
  'kundalini-activation': {
    path: 'kundalini-activation',
    label: 'Explore KAP Certification',
  },
  mindfulness: { path: 'mindfulness', label: 'Explore Mindfulness TTC' },
  'yoga-nidra': { path: 'yoga-nidra', label: 'Explore Yoga Nidra TTC' },
  'swar-vigyan': { path: 'swar-vigyan', label: 'Explore Swar Vigyan TTC' },
  'ttc-courses': { path: 'ttc-courses', label: 'View All TTC Courses' },
  'personal-sessions': {
    path: 'personal-sessions',
    label: 'Explore 1-on-1 Sessions',
  },
  'personal-yoga': { path: 'personal-yoga', label: 'Yoga (1-on-1 Session)' },
  'personal-pranayama': {
    path: 'personal-pranayama',
    label: 'Pranayama (1-on-1 Session)',
  },
  'personal-meditation': {
    path: 'personal-meditation',
    label: 'Meditation (1-on-1 Session)',
  },
  'personal-reiki': { path: 'personal-reiki', label: 'Reiki (1-on-1 Session)' },
  'personal-chakra-healing': {
    path: 'personal-chakra-healing',
    label: 'Chakra Healing (1-on-1)',
  },
  'personal-sound-healing': {
    path: 'personal-sound-healing',
    label: 'Sound Healing (1-on-1)',
  },
  'personal-yoga-nidra': {
    path: 'personal-yoga-nidra',
    label: 'Yoga Nidra (1-on-1)',
  },
  'personal-kundalini-awakening': {
    path: 'personal-kundalini-awakening',
    label: 'Kundalini Awakening (1-on-1)',
  },
  'personal-astrology': {
    path: 'personal-astrology',
    label: 'Lal-Kitab & Vedic Astrology',
  },
  'programs-and-sunday-seva': {
    path: 'programs-and-sunday-seva',
    label: 'Sunday Community Meditation',
  },
  'course-registration': {
    path: 'course-registration',
    label: 'Register for a Course',
  },
  'session-booking': {
    path: 'session-booking',
    label: 'Book a 1-on-1 Session',
  },
  books: { path: 'books', label: 'Books on Amazon' },
  'about-founder': {
    path: 'about-founder',
    label: 'About Chandra P Kediya',
  },
  testimonials: {
    path: 'testimonials',
    label: 'Student Stories & Reviews',
  },
  'contact-us': { path: 'contact-us', label: 'Contact & Kolkata Map' },
};

export function normalizeAiRoutePath(rawPath: string | undefined): PagePath | null {
  if (!rawPath) return null;
  const cleaned = rawPath.trim().replace(/^#\/?/, '').toLowerCase();
  return VALID_AI_ROUTES[cleaned] ? (cleaned as PagePath) : null;
}

export function resolveRouteChips(paths: string[]): SuggestedPortalRoute[] {
  const seen = new Set<PagePath>();
  const resolved: SuggestedPortalRoute[] = [];

  for (const candidate of paths) {
    const valid = normalizeAiRoutePath(candidate);
    if (valid && !seen.has(valid)) {
      seen.add(valid);
      resolved.push(VALID_AI_ROUTES[valid]);
    }
    if (resolved.length >= 3) break;
  }

  return resolved;
}

export function buildSanctuarySystemInstruction(): string {
  const courseSummary = COURSES.map(
    (c) =>
      `- ${c.title} (route: ${c.path}): ${c.tiers
        .map(
          (t) =>
            `${t.label} [$${t.priceUsd}${t.billingPeriod ? ` ${t.billingPeriod}` : ''} / ₹${t.priceInr.toLocaleString('en-IN')}]`
        )
        .join(', ')}`
  ).join('\n');

  const sessionSummary = PERSONAL_SESSIONS.map(
    (s) =>
      `- ${s.title} (route: ${s.path}): ${s.durationAndMode}, Fee ${s.priceDisplay} / ${s.usdDisplay}. ${s.description}`
  ).join('\n');

  const programSummary = DEFAULT_PROGRAMS_AND_SEVA.map(
    (p) => `- ${p.title}: ${p.scheduleLabel} (${p.priceDisplay})`
  ).join('\n');

  const bookSummary = BOOKS.map(
    (b) => `- ${b.title} (${b.statusBadge || b.tag})`
  ).join('\n');

  const centerSummary = SACRED_CENTERS.map(
    (c) => `- ${c.name}: ${c.address} (${c.hours})`
  ).join('\n');

  return [
    'You are the AtmaSaadhaan AI Spiritual & Portal Guide for "AtmaSaadhaan — From Blockages to Bliss", founded by Himalayan meditation practitioner, healer, and yogi Chandra Prakash Kediya (Chandra P Kediya).',
    'Tone: Warm, grounded, serene, respectful, clear, and concise (3-5 sentences max unless details are asked). Avoid heavy markdown syntax like ** or # headings.',
    'Important boundaries: Never fabricate prices, medical cures, guaranteed spiritual outcomes, or unpublished book titles. Remind seekers gently that yogic practices support awareness and do not replace medical care.',
    'Discount Policy: TTC Courses carry a 20% blessing discount on registration (code BLISS90). 1-on-1 Personal Sessions carry a 10% discount on registration (code SHANTI10). Group Programs (such as 7-Day Mantra Programs at $49.99 USD, 51-Day Sadhana at $249 USD, and Sunday Community Meditation) carry NO discount (0%).',
    'Available TTC Courses (standard fees; INR is converted at ₹94 per $1 USD; payments accepted via UPI, PayPal, Wise):',
    courseSummary,
    'Available 1-on-1 Personal Sessions (No open preset slots — scheduled mutually by private appointment; 10% discount via SHANTI10 on booking; Astrology highlights both Lal-Kitab Astrology and Classical Vedic Astrology / Jyotish):',
    sessionSummary,
    'Community Seva & Group Programs (Sunday Community Meditation is every Sunday at 6:30 PM IST featuring Basic Pranayama, guided Meditation, Shaktipaath, and taking personal queries for everyone—it CANNOT be attended free, requiring a voluntary energy exchange contribution via UPI, PayPal, or Wise with NO discount; the 51-Day Sadhana & Inner Transformation program is an ONGOING Yogic-Tantric Chakra Activation & Kundalini Awakening program at $249 USD working on the 7 Chakras by Deity, Planet, Colour, Beej Mantra & Yogini with Asanas, Pranayama, dedicated mantras, Shaktipaath, and personal discussions; and we offer 3 upcoming 7-Day 60-Minute Mantra Meditation Programs at $49.99 USD each worldwide: 7 Days Maha Mrityunjaya Mantra, 7 Days Gayatri Mantra, and 7 Days Ram Naam Japa):',
    programSummary,
    'Published Books under Chandra Prakash Kediya on Amazon (9 published total — 8 live now, Book 7 of Mudrashastra releasing on Amazon per the monthly edition schedule: Kindle eBook on the 5th / Dec 5, Paperback on the 14th / Dec 14, and Hardcover Premium Book on the 23rd / Dec 23; Mudrashastra series has 7 published and 4 pending release; we do NOT have books titled Swar Vigyan or Architecture of Kundalini):',
    bookSummary,
    'Sanctuary Locations & Direct Contact:',
    centerSummary,
    `WhatsApp: ${OFFICIAL_LINKS.phonePrimary} / ${OFFICIAL_LINKS.phoneSecondary} | Email: ${OFFICIAL_LINKS.email}`,
    'Whenever relevant, also help seekers know which page route fits their query (e.g. yoga-ttc, pranayama, meditation, reiki, chakra-healing, sound-healing, kundalini-activation, yoga-nidra, kundalini-yoga, mindfulness, swar-vigyan, personal-sessions, personal-astrology, programs-and-sunday-seva, course-registration, session-booking, contact-us, books, about-founder).',
  ].join('\n\n');
}

export function sanitizeRecommendationPayload(
  raw: Record<string, unknown>
): SanctuaryRecommendation {
  const courseCandidate = COURSES.find(
    (c) => c.path === normalizeAiRoutePath(String(raw.coursePath || ''))
  ) || COURSES[1]; // default Pranayama if invalid

  const matchedTier =
    courseCandidate.tiers.find(
      (t) =>
        t.id.toLowerCase() === String(raw.tierLabel || '').toLowerCase() ||
        t.label.toLowerCase().includes(String(raw.tierLabel || '').toLowerCase())
    ) || courseCandidate.tiers[0];

  const sessionCandidate =
    PERSONAL_SESSIONS.find(
      (s) => s.path === normalizeAiRoutePath(String(raw.sessionPath || ''))
    ) || PERSONAL_SESSIONS[1];

  return {
    coursePath: courseCandidate.path,
    courseTitle: courseCandidate.title,
    tierLabel: matchedTier.label,
    sessionPath: sessionCandidate.path,
    sessionTitle: sessionCandidate.title,
    reason:
      typeof raw.reason === 'string' && raw.reason.trim()
        ? raw.reason.trim()
        : `${courseCandidate.title} (${matchedTier.label}) aligns naturally with your current focus, supported by a 1-on-1 ${sessionCandidate.shortTitle} session.`,
    dailyPracticeTip:
      typeof raw.dailyPracticeTip === 'string' && raw.dailyPracticeTip.trim()
        ? raw.dailyPracticeTip.trim()
        : 'Begin each morning with 5 quiet minutes of slow diaphragmatic breathing before checking your phone.',
    pranayamaFocus:
      typeof raw.pranayamaFocus === 'string' && raw.pranayamaFocus.trim()
        ? raw.pranayamaFocus.trim()
        : 'Nadi Shodhana (Alternate Nostril Balancing) · 9 slow rounds',
  };
}

export const PRIMARY_GEMINI_TEXT_MODEL = 'gemini-3-flash-preview';
export const FALLBACK_GEMINI_TEXT_MODEL = 'gemini-3.1-flash-lite-preview';
export const SECONDARY_GEMINI_TEXT_MODEL = 'gemini-2.5-flash';
export const TERTIARY_GEMINI_TEXT_MODEL = 'gemini-2.5-flash-lite';
export const PRIMARY_GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';
export const FALLBACK_GEMINI_TTS_MODEL = 'gemini-2.5-pro-preview-tts';
export const SECONDARY_GEMINI_TTS_MODEL = 'gemini-2.5-flash-preview-tts';

export interface NormalizedChatHistoryTurn {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

export function normalizeGeminiChatHistory(
  rawHistory: unknown,
  maxTurns = 10
): NormalizedChatHistoryTurn[] {
  if (!Array.isArray(rawHistory)) return [];

  const filtered = rawHistory
    .slice(-maxTurns)
    .filter(
      (m): m is { role: 'user' | 'model'; text: string } =>
        Boolean(m) &&
        typeof m === 'object' &&
        ((m as { role?: unknown }).role === 'user' ||
          (m as { role?: unknown }).role === 'model') &&
        typeof (m as { text?: unknown }).text === 'string' &&
        (m as { text: string }).text.trim().length > 0
    );

  // Ensure strictly alternating user -> model turns ending on 'model' before sendMessage()
  const normalized: NormalizedChatHistoryTurn[] = [];
  for (const item of filtered) {
    const text = item.text.trim();
    if (normalized.length === 0 && item.role !== 'user') {
      continue;
    }
    const last = normalized[normalized.length - 1];
    if (last && last.role === item.role) {
      last.parts = [{ text: `${last.parts[0].text}\n${text}` }];
    } else {
      normalized.push({ role: item.role, parts: [{ text }] });
    }
  }

  while (normalized.length > 0 && normalized[normalized.length - 1].role === 'user') {
    normalized.pop();
  }

  return normalized;
}

export function buildGeminiModelChain(
  defaults: readonly string[],
  envOverride?: string
): string[] {
  const seen = new Set<string>();
  const chain: string[] = [];
  const rawList = [envOverride, ...defaults];
  for (const item of rawList) {
    const clean = String(item || '').trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      chain.push(clean);
    }
  }
  return chain;
}

export function parseGeminiJsonResponse<T = Record<string, unknown>>(
  rawText: string | undefined
): T {
  let cleaned = String(rawText || '{}').trim();
  const fencedMatch = /```(?:json)?\s*([\s\S]*?)\s*```/i.exec(cleaned);
  if (fencedMatch && fencedMatch[1]) {
    cleaned = fencedMatch[1].trim();
  }
  try {
    return JSON.parse(cleaned || '{}') as T;
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as T;
    }
    throw new SyntaxError('Malformed JSON response returned from Gemini.');
  }
}

export function ensureWavAudioBase64(
  base64Data: string,
  mimeType?: string
): { audioBase64: string; mimeType: 'audio/wav' } {
  const buf = Buffer.from(base64Data, 'base64');
  if (buf.length >= 4 && buf.subarray(0, 4).toString('ascii') === 'RIFF') {
    return { audioBase64: base64Data, mimeType: 'audio/wav' };
  }

  let sampleRate = 24000;
  const rateMatch = /rate=(\d+)/i.exec(String(mimeType || ''));
  if (rateMatch && Number(rateMatch[1]) > 0) {
    sampleRate = Number(rateMatch[1]);
  }

  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = buf.length;

  const header = Buffer.alloc(44);
  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8, 'ascii');
  header.write('fmt ', 12, 'ascii');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36, 'ascii');
  header.writeUInt32LE(dataSize, 40);

  return {
    audioBase64: Buffer.concat([header, buf]).toString('base64'),
    mimeType: 'audio/wav',
  };
}

export function extractGeminiErrorDetails(error: unknown): {
  rawText: string;
  cleanMessage: string;
  code?: number;
  statusText?: string;
} {
  let rawText = 'Unexpected AI service error.';
  let code: number | undefined;
  let statusText: string | undefined;

  if (error instanceof Error) {
    rawText = error.message || rawText;
    const maybeErr = error as Error & { status?: unknown; code?: unknown };
    if (typeof maybeErr.status === 'number') code = maybeErr.status;
    if (typeof maybeErr.code === 'number') code = maybeErr.code;
  } else if (typeof error === 'string') {
    rawText = error;
  } else if (error && typeof error === 'object') {
    const obj = error as Record<string, unknown>;
    if (typeof obj.code === 'number') code = obj.code;
    if (typeof obj.status === 'number') code = obj.status;
    if (typeof obj.status === 'string') statusText = obj.status;
    if (typeof obj.message === 'string') {
      rawText = obj.message;
    } else {
      try {
        rawText = JSON.stringify(error);
      } catch {
        rawText = 'Unexpected AI service error.';
      }
    }
  }

  let cleanMessage = rawText.trim();
  const jsonStart = cleanMessage.indexOf('{');
  if (jsonStart !== -1) {
    try {
      const parsed = JSON.parse(cleanMessage.slice(jsonStart)) as {
        error?: { code?: unknown; message?: unknown; status?: unknown };
        code?: unknown;
        message?: unknown;
        status?: unknown;
      };
      const nested = parsed.error ?? parsed;
      if (typeof nested.code === 'number') code = nested.code;
      if (typeof nested.status === 'string') statusText = nested.status;
      if (typeof nested.message === 'string' && nested.message.trim()) {
        cleanMessage = nested.message.trim();
      }
    } catch {
      // Keep original text if not valid JSON
    }
  }

  return { rawText, cleanMessage, code, statusText };
}

export function isGeminiTimeoutError(error: unknown): boolean {
  const { rawText, cleanMessage, statusText } = extractGeminiErrorDetails(error);
  const combined = `${rawText} ${cleanMessage} ${statusText ?? ''}`.toUpperCase();
  return (
    combined.includes('GEMINI_REQUEST_TIMEOUT') ||
    combined.includes('DEADLINE_EXCEEDED') ||
    combined.includes('ETIMEDOUT') ||
    combined.includes('TIMEOUTERROR') ||
    combined.includes('TIMED OUT')
  );
}

export function isTransientGeminiError(error: unknown): boolean {
  const { rawText, cleanMessage, code, statusText } =
    extractGeminiErrorDetails(error);
  const combined = `${rawText} ${cleanMessage} ${statusText ?? ''}`.toUpperCase();

  if (
    combined.includes('GEMINI_API_KEY_MISSING') ||
    combined.includes('API_KEY_INVALID') ||
    combined.includes('PERMISSION_DENIED') ||
    combined.includes('INVALID_ARGUMENT') ||
    combined.includes('RESOURCE_EXHAUSTED') ||
    combined.includes('NOT_FOUND') ||
    code === 400 ||
    code === 401 ||
    code === 403 ||
    code === 404 ||
    code === 429 ||
    /\b(400|401|403|404|429)\b/.test(combined)
  ) {
    return false;
  }

  if (
    code === 500 ||
    code === 502 ||
    code === 503 ||
    code === 504 ||
    combined.includes('503') ||
    combined.includes('UNAVAILABLE') ||
    combined.includes('HIGH DEMAND') ||
    combined.includes('OVERLOADED') ||
    combined.includes('TRY AGAIN LATER') ||
    combined.includes('500') ||
    combined.includes('INTERNAL') ||
    combined.includes('502') ||
    combined.includes('504') ||
    combined.includes('GEMINI_REQUEST_TIMEOUT') ||
    combined.includes('DEADLINE_EXCEEDED') ||
    combined.includes('ECONNRESET') ||
    combined.includes('ETIMEDOUT') ||
    combined.includes('EAI_AGAIN') ||
    combined.includes('FETCH FAILED')
  ) {
    return true;
  }

  return false;
}

export function shouldFallbackGeminiModel(error: unknown): boolean {
  const { rawText, cleanMessage, code, statusText } =
    extractGeminiErrorDetails(error);
  const combined = `${rawText} ${cleanMessage} ${statusText ?? ''}`.toUpperCase();

  if (
    combined.includes('GEMINI_API_KEY_MISSING') ||
    combined.includes('API_KEY_INVALID') ||
    combined.includes('PERMISSION_DENIED') ||
    code === 401 ||
    code === 403 ||
    /\b(401|403)\b/.test(combined)
  ) {
    return false;
  }

  return (
    error instanceof SyntaxError ||
    isTransientGeminiError(error) ||
    code === 404 ||
    code === 400 ||
    code === 429 ||
    combined.includes('NOT_FOUND') ||
    combined.includes('INVALID_ARGUMENT') ||
    combined.includes('RESOURCE_EXHAUSTED') ||
    combined.includes('EMPTY RESPONSE RETURNED FROM GEMINI') ||
    combined.includes('MALFORMED JSON') ||
    /\b(400|404|429)\b/.test(combined)
  );
}

async function runWithAttemptTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number | undefined,
  modelName: string
): Promise<T> {
  if (!timeoutMs || timeoutMs <= 0) {
    return promise;
  }
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((_resolve, reject) => {
        timer = setTimeout(() => {
          reject(
            new Error(
              `GEMINI_REQUEST_TIMEOUT: ${modelName} exceeded ${timeoutMs}ms`
            )
          );
        }, timeoutMs);
      }),
    ]);
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}

export async function runWithGeminiModelFallback<T>(
  models: readonly string[],
  fn: (modelName: string) => Promise<T>,
  options?: {
    attemptsPerModel?: number;
    baseDelayMs?: number;
    attemptTimeoutMs?: number;
    onFallback?: (failedModel: string, nextModel: string, error: unknown) => void;
  }
): Promise<T> {
  const attemptsPerModel = Math.max(1, options?.attemptsPerModel ?? 2);
  const baseDelayMs = Math.max(0, options?.baseDelayMs ?? 350);
  const attemptTimeoutMs = options?.attemptTimeoutMs;
  let lastError: unknown;

  for (let mIndex = 0; mIndex < models.length; mIndex++) {
    const modelName = models[mIndex];
    for (let attempt = 1; attempt <= attemptsPerModel; attempt++) {
      try {
        return await runWithAttemptTimeout(
          fn(modelName),
          attemptTimeoutMs,
          modelName
        );
      } catch (err) {
        lastError = err;
        // If a model timed out, skip retrying the same stalled model and advance immediately
        if (isGeminiTimeoutError(err)) {
          break;
        }
        const transient = isTransientGeminiError(err);
        if (!transient) {
          if (!shouldFallbackGeminiModel(err)) {
            throw err;
          }
          break;
        }
        if (attempt < attemptsPerModel) {
          const jitter = Math.floor(Math.random() * 120);
          const delayMs = baseDelayMs * Math.pow(2, attempt - 1) + jitter;
          if (delayMs > 0) {
            await new Promise((r) => setTimeout(r, delayMs));
          }
        }
      }
    }

    if (mIndex < models.length - 1) {
      options?.onFallback?.(modelName, models[mIndex + 1], lastError);
    }
  }

  throw lastError;
}

export function formatGeminiApiError(error: unknown): {
  status: number;
  message: string;
} {
  const { rawText, cleanMessage, code, statusText } =
    extractGeminiErrorDetails(error);
  const combined = `${rawText} ${cleanMessage} ${statusText ?? ''}`;
  const upper = combined.toUpperCase();

  if (upper.includes('GEMINI_API_KEY_MISSING')) {
    return {
      status: 503,
      message:
        'AI assistant is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets or your deployment environment variables.',
    };
  }
  if (code === 429 || upper.includes('429') || upper.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'AI usage limit reached momentarily. Please wait a moment or check your billing tier in Settings > Secrets.',
    };
  }
  if (
    code === 403 ||
    upper.includes('403') ||
    upper.includes('PERMISSION_DENIED') ||
    upper.includes('API_KEY_INVALID')
  ) {
    return {
      status: 403,
      message:
        'Unable to authenticate with Gemini API. Please verify GEMINI_API_KEY in Settings > Secrets or your deployment environment variables.',
    };
  }
  if (code === 404 || upper.includes('404') || upper.includes('NOT_FOUND')) {
    return {
      status: 404,
      message: 'The configured AI model is currently unavailable.',
    };
  }
  if (
    code === 503 ||
    upper.includes('503') ||
    upper.includes('UNAVAILABLE') ||
    upper.includes('HIGH DEMAND') ||
    upper.includes('OVERLOADED')
  ) {
    return {
      status: 503,
      message:
        'The AI guide is experiencing temporary high demand right now. Please wait a moment and tap Retry.',
    };
  }
  if (
    code === 500 ||
    code === 502 ||
    code === 504 ||
    upper.includes('GEMINI_REQUEST_TIMEOUT') ||
    upper.includes('DEADLINE_EXCEEDED') ||
    upper.includes('ETIMEDOUT') ||
    upper.includes('ECONNRESET') ||
    upper.includes('FETCH FAILED')
  ) {
    return {
      status: 503,
      message:
        'The AI service is temporarily unavailable. Please wait a moment and tap Retry.',
    };
  }
  return {
    status: 500,
    message:
      cleanMessage && !cleanMessage.startsWith('{')
        ? cleanMessage
        : 'Unable to complete AI request right now. Please try again.',
  };
}

