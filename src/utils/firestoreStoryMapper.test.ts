import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterLocalStoriesPendingCloudSync,
  normalizeFirestoreStoryId,
  parseFirestoreStoryDoc,
  sanitizeStoryForFirestorePayload,
  sortStudentStoriesNewestFirst,
} from './firestoreStoryMapper.js';
import { StudentStoryItem } from './testimonials.js';

const ALLOWED_KEYS = new Set([
  'id',
  'name',
  'initials',
  'roleAndLocation',
  'programTitle',
  'category',
  'cohortOrDate',
  'rating',
  'beforeState',
  'outcome',
  'quote',
  'accent',
  'isUserSubmitted',
  'publishedTimestamp',
]);

test('sanitizeStoryForFirestorePayload omits PII and matches Firestore rules schema verbatim', () => {
  const storyWithExtras = {
    id: 'student-story-1700000000000-ab12',
    name: 'Ananya Sharma',
    initials: 'AS',
    roleAndLocation: 'Yoga Practitioner · London, UK',
    programTitle: '51-Day Sadhana & Inner Transformation Program',
    programRoute: 'programs-and-sunday-seva' as const,
    category: 'sadhana-51' as const,
    cohortOrDate: 'Dec 5, 2026',
    rating: 5,
    beforeState: '',
    shiftPractice: 'Should not leak into Firestore',
    outcome: 'Shared following 51-Day Sadhana.',
    quote: '“The daily breath discipline transformed my mornings completely.”',
    accent: 'secondary' as const,
    isUserSubmitted: true,
    publishedTimestamp: '2026-12-05T10:00:00.000Z',
    email: 'private-pii@example.com',
  } as StudentStoryItem & { email: string };

  const sanitized = sanitizeStoryForFirestorePayload(storyWithExtras);
  for (const key of Object.keys(sanitized)) {
    assert.equal(ALLOWED_KEYS.has(key), true, `Unexpected key in payload: ${key}`);
  }
  assert.equal('beforeState' in sanitized, false);
  assert.equal('email' in sanitized, false);
  assert.equal('programRoute' in sanitized, false);
  assert.equal(sanitized.isUserSubmitted, true);
  assert.match(sanitized.id, /^[a-zA-Z0-9_-]+$/);
});

test('sanitizeStoryForFirestorePayload preserves optional beforeState when present and clamps rating', () => {
  const sanitized = sanitizeStoryForFirestorePayload({
    id: 'bad id with spaces!',
    name: 'Chandra',
    initials: 'CK',
    roleAndLocation: 'Founder · Kolkata',
    programTitle: 'Yoga TTC (200-Hr Immersion)',
    category: 'ttc',
    cohortOrDate: 'Dec 5, 2026',
    rating: 9,
    beforeState: 'Restless sleep before morning Pranayama.',
    outcome: 'Steady energy through the day.',
    quote: '“Consistent Nadi Shodhana practice stabilized my focus and stillness.”',
    accent: 'primary',
    publishedTimestamp: '2026-12-05T11:00:00.000Z',
  });

  assert.equal(sanitized.rating, 5);
  assert.equal(sanitized.beforeState, 'Restless sleep before morning Pranayama.');
  assert.match(sanitized.id, /^[a-zA-Z0-9_-]+$/);
  const shortFallback = normalizeFirestoreStoryId('  x ');
  assert.ok(shortFallback.length >= 3);
  assert.match(shortFallback, /^[a-zA-Z0-9_-]+$/);
});

test('parseFirestoreStoryDoc and sortStudentStoriesNewestFirst parse and order records cleanly', () => {
  const older = parseFirestoreStoryDoc('story-old', {
    id: 'story-old',
    name: 'Meera Kapoor',
    initials: 'MK',
    roleAndLocation: 'Pune, India',
    programTitle: 'Pranayama TTC',
    category: 'ttc',
    cohortOrDate: 'Dec 1, 2026',
    rating: 5,
    outcome: 'Calm breath rhythm.',
    quote: '“Deeply grounding Pranayama lineage.”',
    accent: 'primary',
    isUserSubmitted: true,
    publishedTimestamp: '2026-12-01T08:00:00.000Z',
  });

  const newer = parseFirestoreStoryDoc('story-new', {
    id: 'story-new',
    name: 'Arjun Mehta',
    initials: 'AM',
    roleAndLocation: 'Toronto, Canada',
    programTitle: '51-Day Sadhana',
    category: 'sadhana-51',
    cohortOrDate: 'Dec 5, 2026',
    rating: 5,
    outcome: 'Steadier morning silence.',
    quote: '“Seven weeks of daily mentorship created real consistency.”',
    accent: 'secondary',
    isUserSubmitted: true,
    createdAt: { seconds: 1796472000 },
  });

  assert.ok(older);
  assert.ok(newer);
  const sorted = sortStudentStoriesNewestFirst([older, newer]);
  assert.equal(sorted[0].id, 'story-new');
  assert.equal(sorted[1].id, 'story-old');
});

test('filterLocalStoriesPendingCloudSync skips cloud duplicates and Google items', () => {
  const local: StudentStoryItem[] = [
    {
      id: 'student-story-101',
      name: 'Founder Note',
      initials: 'FN',
      roleAndLocation: 'Kolkata',
      programTitle: '51-Day Sadhana',
      category: 'sadhana-51',
      cohortOrDate: 'Dec 5, 2026',
      rating: 5,
      outcome: 'Outcome one',
      quote: '“A genuine story stuck in localStorage only.”',
      accent: 'secondary',
      isUserSubmitted: true,
    },
    {
      id: 'student-story-102',
      name: 'Already Synced',
      initials: 'AS',
      roleAndLocation: 'Delhi',
      programTitle: 'Yoga TTC',
      category: 'ttc',
      cohortOrDate: 'Dec 4, 2026',
      rating: 5,
      outcome: 'Outcome two',
      quote: '“Already uploaded to Firestore.”',
      accent: 'primary',
      isUserSubmitted: true,
    },
    {
      id: 'google-live-1',
      name: 'Google User',
      initials: 'GU',
      roleAndLocation: 'Google Reviewer',
      programTitle: 'Google Review',
      category: 'google',
      cohortOrDate: 'Google',
      rating: 5,
      outcome: 'Rated 5 stars',
      quote: '“Wonderful experience.”',
      accent: 'tertiary',
      isVerifiedGoogle: true,
    },
  ];

  const cloud: StudentStoryItem[] = [local[1]];
  const pending = filterLocalStoriesPendingCloudSync(local, cloud);
  assert.equal(pending.length, 1);
  assert.equal(pending[0].id, 'student-story-101');
});
