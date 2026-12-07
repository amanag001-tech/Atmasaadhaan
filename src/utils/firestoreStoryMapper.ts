import { StudentStoryItem } from './testimonials.js';

export interface FirestoreStudentStoryPayload {
  id: string;
  name: string;
  initials: string;
  roleAndLocation: string;
  programTitle: string;
  category: 'ttc' | 'sadhana-51' | 'sessions';
  cohortOrDate: string;
  rating: number;
  beforeState?: string;
  outcome: string;
  quote: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  isUserSubmitted: true;
  publishedTimestamp: string;
  videoUrl?: string;
}

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const ALLOWED_CATEGORIES = new Set(['ttc', 'sadhana-51', 'sessions']);
const ALLOWED_ACCENTS = new Set(['primary', 'secondary', 'tertiary']);

function cleanString(raw: unknown, maxLen: number): string {
  return String(raw ?? '')
    .replace(/\0/g, '')
    .trim()
    .slice(0, maxLen);
}

export function normalizeFirestoreStoryId(rawId: unknown): string {
  const cleaned = cleanString(rawId, 120)
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);

  if (cleaned.length >= 3 && VALID_ID_REGEX.test(cleaned)) {
    return cleaned;
  }

  return `student-story-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function sanitizeStoryForFirestorePayload(
  story: StudentStoryItem
): FirestoreStudentStoryPayload {
  const id = normalizeFirestoreStoryId(story.id);
  const rawName = cleanString(story.name, 80);
  const name = rawName.length >= 2 ? rawName : 'AtmaSaadhaan Student';

  const rawInitials = cleanString(story.initials, 4).toUpperCase();
  const initials =
    rawInitials.length >= 1
      ? rawInitials
      : name.slice(0, 2).toUpperCase() || 'AS';

  const rawRole = cleanString(story.roleAndLocation, 120);
  const roleAndLocation =
    rawRole.length >= 2 ? rawRole : 'Seeker (Live Student Story)';

  const rawProgram = cleanString(story.programTitle, 140);
  const programTitle =
    rawProgram.length >= 2 ? rawProgram : 'AtmaSaadhaan Practice';

  const category = ALLOWED_CATEGORIES.has(story.category)
    ? (story.category as 'ttc' | 'sadhana-51' | 'sessions')
    : 'ttc';

  const rawCohort = cleanString(story.cohortOrDate, 60);
  const cohortOrDate = rawCohort.length >= 2 ? rawCohort : 'Student Story';

  const numericRating = Number(story.rating);
  const rating = Number.isFinite(numericRating)
    ? Math.min(5, Math.max(1, Math.round(numericRating)))
    : 5;

  const rawOutcome = cleanString(story.outcome, 400);
  const outcome =
    rawOutcome.length >= 2
      ? rawOutcome
      : `Shared following ${programTitle} at AtmaSaadhaan.`;

  let quote = cleanString(story.quote, 1600);
  if (quote.length < 10) {
    quote = `${quote} — Shared on AtmaSaadhaan.`.trim().slice(0, 1600);
  }
  if (quote.length < 10) {
    quote = 'Verified student reflection shared on AtmaSaadhaan.';
  }

  const accent = ALLOWED_ACCENTS.has(story.accent)
    ? (story.accent as 'primary' | 'secondary' | 'tertiary')
    : 'primary';

  const rawTimestamp = cleanString(story.publishedTimestamp, 60);
  const publishedTimestamp =
    rawTimestamp.length >= 4 && !Number.isNaN(Date.parse(rawTimestamp))
      ? rawTimestamp
      : new Date().toISOString();

  const payload: FirestoreStudentStoryPayload = {
    id,
    name,
    initials,
    roleAndLocation,
    programTitle,
    category,
    cohortOrDate,
    rating,
    outcome,
    quote,
    accent,
    isUserSubmitted: true,
    publishedTimestamp,
  };

  const videoUrl = cleanString(story.videoUrl, 2048);
  if (videoUrl.startsWith('https://firebasestorage.googleapis.com/')) {
    payload.videoUrl = videoUrl;
  }

  const beforeState = cleanString(story.beforeState, 400);
  if (beforeState.length > 0) {
    payload.beforeState = beforeState;
  }

  return payload;
}

function resolveTimestampString(raw: Record<string, unknown>): string {
  const direct = cleanString(raw.publishedTimestamp, 60);
  if (direct.length >= 4 && !Number.isNaN(Date.parse(direct))) {
    return direct;
  }

  const createdAt = raw.createdAt as
    | { toDate?: () => Date; seconds?: number }
    | string
    | undefined;
  if (createdAt && typeof createdAt === 'object') {
    if (typeof createdAt.toDate === 'function') {
      return createdAt.toDate().toISOString();
    }
    if (typeof createdAt.seconds === 'number') {
      return new Date(createdAt.seconds * 1000).toISOString();
    }
  } else if (typeof createdAt === 'string' && !Number.isNaN(Date.parse(createdAt))) {
    return createdAt;
  }

  return new Date(0).toISOString();
}

export function parseFirestoreStoryDoc(
  docId: string,
  raw: Record<string, unknown> | null | undefined
): StudentStoryItem | null {
  if (!raw || typeof raw !== 'object') return null;

  const name = cleanString(raw.name, 80);
  const quote = cleanString(raw.quote, 1600);
  if (!name || !quote) return null;

  const category = ALLOWED_CATEGORIES.has(String(raw.category))
    ? (String(raw.category) as 'ttc' | 'sadhana-51' | 'sessions')
    : 'ttc';
  const accent = ALLOWED_ACCENTS.has(String(raw.accent))
    ? (String(raw.accent) as 'primary' | 'secondary' | 'tertiary')
    : 'primary';

  const numericRating = Number(raw.rating);
  const rating = Number.isFinite(numericRating)
    ? Math.min(5, Math.max(1, Math.round(numericRating)))
    : 5;

  const beforeState = cleanString(raw.beforeState, 400);

  return {
    id: normalizeFirestoreStoryId(raw.id || docId),
    name,
    initials: cleanString(raw.initials, 4) || name.slice(0, 2).toUpperCase(),
    roleAndLocation:
      cleanString(raw.roleAndLocation, 120) || 'Student (Live Reflection)',
    programTitle:
      cleanString(raw.programTitle, 140) || 'AtmaSaadhaan Program',
    category,
    cohortOrDate: cleanString(raw.cohortOrDate, 60) || 'Student Story',
    rating,
    beforeState: beforeState || undefined,
    outcome:
      cleanString(raw.outcome, 400) ||
      'Shared reflection following practice with AtmaSaadhaan.',
    quote,
    accent,
    isUserSubmitted: true,
    publishedTimestamp: resolveTimestampString(raw),
    videoUrl:
      typeof raw.videoUrl === 'string' && raw.videoUrl.startsWith('https://firebasestorage.googleapis.com/')
        ? raw.videoUrl.slice(0, 2048)
        : undefined,
  };
}

export function sortStudentStoriesNewestFirst(
  stories: StudentStoryItem[]
): StudentStoryItem[] {
  return [...stories].sort((a, b) => {
    const aMs = a.publishedTimestamp ? Date.parse(a.publishedTimestamp) : 0;
    const bMs = b.publishedTimestamp ? Date.parse(b.publishedTimestamp) : 0;
    const safeA = Number.isFinite(aMs) ? aMs : 0;
    const safeB = Number.isFinite(bMs) ? bMs : 0;
    return safeB - safeA;
  });
}

export function filterLocalStoriesPendingCloudSync(
  localStories: StudentStoryItem[],
  cloudStories: StudentStoryItem[]
): StudentStoryItem[] {
  const cloudIds = new Set(cloudStories.map((s) => s.id));
  const cloudFingerprints = new Set(
    cloudStories.map(
      (s) =>
        `${s.name.toLowerCase().trim()}::${s.quote
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, ' ')
          .trim()
          .slice(0, 48)}`
    )
  );

  return localStories.filter((story) => {
    if (!story || !story.id || story.id.startsWith('google-') || story.category === 'google') {
      return false;
    }
    const normalizedId = normalizeFirestoreStoryId(story.id);
    if (cloudIds.has(story.id) || cloudIds.has(normalizedId)) {
      return false;
    }
    const fp = `${story.name.toLowerCase().trim()}::${story.quote
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .slice(0, 48)}`;
    return !cloudFingerprints.has(fp);
  });
}
