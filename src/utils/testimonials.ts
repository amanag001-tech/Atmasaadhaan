import {
  FIFTY_ONE_DAY_TESTIMONIALS,
  OFFICIAL_LINKS,
  TESTIMONIALS,
} from '../data/atmasaadhaanData.js';
import { PagePath } from '../types.js';
import {
  isValidEmailAddress,
  sanitizeEmailHeader,
} from './emailNotifications.js';
import { parseRssOrAtomFeed } from './feeds.js';

export type TestimonialCategory =
  | 'all'
  | 'ttc'
  | 'sadhana-51'
  | 'sessions'
  | 'google';

export interface StudentStoryItem {
  id: string;
  name: string;
  initials: string;
  roleAndLocation: string;
  programTitle: string;
  programRoute?: PagePath;
  category: Exclude<TestimonialCategory, 'all'>;
  cohortOrDate: string;
  rating: number;
  beforeState?: string;
  shiftPractice?: string;
  outcome: string;
  quote: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  isVerifiedGoogle?: boolean;
  isFeatured?: boolean;
  isUserSubmitted?: boolean;
  authorUri?: string;
  authorPhotoUri?: string;
  reviewUri?: string;
  publishedTimestamp?: string;
  videoUrl?: string;
}

export interface GooglePlaceReviewRaw {
  name?: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  text?: { text?: string; languageCode?: string };
  originalText?: { text?: string; languageCode?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
  publishTime?: string;
  googleMapsUri?: string;
}

export interface GoogleListingSnapshot {
  placeId: string;
  displayName: string;
  rating: number;
  userRatingCount: number;
  reviewsUri: string;
  writeAReviewUri: string;
  placeUri: string;
  lastSyncedAt: string;
  reviewsFeedUrl?: string;
  syncSource: 'google-places-live' | 'custom-feed' | 'cached';
}

export const DEFAULT_ATMA_PLACE_ID = 'ChIJEUKUoSKb-DkRryPlAos-GPw';

const defaultFeed = new URL('https://atmasaadhaan.com');
defaultFeed.pathname = '/google-reviews.json';

export const DEFAULT_GOOGLE_LISTING_SNAPSHOT: GoogleListingSnapshot = {
  placeId: DEFAULT_ATMA_PLACE_ID,
  displayName: 'Atmasaadhaan - From Blockages to Bliss',
  rating: 5.0,
  userRatingCount: 22,
  reviewsUri: OFFICIAL_LINKS.googleListing,
  writeAReviewUri: OFFICIAL_LINKS.googleListing,
  placeUri: OFFICIAL_LINKS.googleListing,
  lastSyncedAt: '',
  reviewsFeedUrl: defaultFeed.toString(),
  syncSource: 'cached',
};

export interface TestimonialSubmissionInput {
  fullName: string;
  roleAndLocation: string;
  email: string;
  programTitle: string;
  category: Exclude<TestimonialCategory, 'all' | 'google'>;
  rating: number;
  beforeState?: string;
  quote: string;
  id?: string;
  videoUrl?: string;
}

export const STORED_STORIES_KEY = 'atmasaadhaan_student_stories_v1';

const TTC_AND_SESSION_STORIES: StudentStoryItem[] = [
  {
    id: 'ttc-yoga-priya-kolkata',
    name: 'Priya Chatterjee',
    initials: 'PC',
    roleAndLocation: '200-Hr Yoga & Pranayama TTC Graduate · Kolkata, India',
    programTitle: 'Yoga TTC (200-Hr Immersion)',
    programRoute: 'yoga-ttc',
    category: 'ttc',
    cohortOrDate: '2026 Cohort',
    rating: 5,
    beforeState:
      'Practiced physical yoga classes for three years while still feeling rushed breath, stiff shoulders, and hesitation about teaching beginners safely.',
    shiftPractice:
      'Daily Hatha alignment, Shatkarma cleansing, and slow Puraka–Rechaka sequencing under Chandra Prakash Kediya’s direct feedback.',
    outcome:
      'Now leads calm morning Hatha and foundational Pranayama batches in South Kolkata with clear anatomical pacing.',
    quote:
      '“AtmaSaadhaan never treated teaching training as a race through acrobatic postures. Every morning session slowed us down enough to feel how breath steadies the spine and the mind before guiding anyone else.”',
    accent: 'primary',
    isFeatured: true,
  },
  {
    id: 'ttc-swar-arvind-singapore',
    name: 'Arvind Nair',
    initials: 'AN',
    roleAndLocation: 'Engineering Lead & Breathwork Student · Singapore',
    programTitle: 'Pranayama & Swar Vigyan TTC',
    programRoute: 'swar-vigyan',
    category: 'ttc',
    cohortOrDate: 'Live Online Cohort',
    rating: 5,
    beforeState:
      'Carried late-night work screen fatigue and shallow upper-chest breathing that made evening rest difficult.',
    shiftPractice:
      'Observed morning nostril dominance (Ida/Pingala) alongside gentle Anulom Vilom without forced breath retention.',
    outcome:
      'Built a reliable 20-minute pre-work breath routine and teaches mindful breath transitions to local community groups.',
    quote:
      '“Learning Swar Vigyan with Chandra ji took all guesswork out of breathwork. Simple daily awareness of left and right breath cycles brought steadier focus during demanding workweeks.”',
    accent: 'secondary',
  },
  {
    id: 'ttc-sound-reiki-elena-berlin',
    name: 'Elena Richter',
    initials: 'ER',
    roleAndLocation: 'Sound & Reiki Practitioner · Berlin, Germany',
    programTitle: 'Reiki & Tibetan Sound Healing TTC',
    programRoute: 'sound-healing',
    category: 'ttc',
    cohortOrDate: '2025 Online & Retreat',
    rating: 5,
    beforeState:
      'Worked as a holistic therapist but lacked grounded structure for combining quiet breath preparation with harmonic bowl spacing.',
    shiftPractice:
      'Trained through Reiki Level 1–3 attunements and calm acoustic pacing, focusing on nervous-system safety first.',
    outcome:
      'Integrated 45-minute restorative sound and meditation circles into her Berlin studio with strong returning attendance.',
    quote:
      '“What sets AtmaSaadhaan apart is restraint and sincerity. Nothing is dramatized; the emphasis is always on humility, clear intention, and listening closely to each seeker.”',
    accent: 'tertiary',
  },
  {
    id: 'ttc-kundalini-nidra-kavita-mumbai',
    name: 'Kavita Deshmukh',
    initials: 'KD',
    roleAndLocation: 'Yoga Nidra & Meditation Guide · Mumbai, India',
    programTitle: 'Yoga Nidra & Kundalini Yoga TTC',
    programRoute: 'yoga-nidra',
    category: 'ttc',
    cohortOrDate: '2026 Cohort',
    rating: 5,
    beforeState:
      'Felt hesitant around Kundalini terminology because of extreme claims online and wanted classical, safe foundations.',
    shiftPractice:
      'Guided body-scan Yoga Nidra scripts, Bandha awareness, and gradual seated Dharana taught step by step.',
    outcome:
      'Comfortably holds weekly guided relaxation sessions for working mothers and senior practitioners.',
    quote:
      '“Chandra ji demystifies Yoga Nidra and Kundalini with classical texts and gentle common sense. You learn how to stay grounded in daily responsibilities while deepening inward stillness.”',
    accent: 'primary',
  },
  {
    id: 'session-astrology-saurabh-delhi',
    name: 'Saurabh Agarwal',
    initials: 'SA',
    roleAndLocation: 'Business Owner · New Delhi, India',
    programTitle: '1-on-1 Lal-Kitab & Vedic Astrology',
    programRoute: 'personal-astrology',
    category: 'sessions',
    cohortOrDate: 'Private Consultation',
    rating: 5,
    beforeState:
      'Faced recurring career uncertainty and conflicting advice from superstition-heavy astrology readings elsewhere.',
    shiftPractice:
      '75-minute joint Vedic Janma Kundali, Mahadasha review, and straightforward Lal-Kitab Upay remedies paired with daily gratitude.',
    outcome:
      'Walked away with calm clarity on timing decisions and practical everyday habits without fear or expensive rituals.',
    quote:
      '“Instead of creating anxiety, the consultation explained planetary timelines clearly and offered humble, actionable steps rooted in self-discipline and compassion.”',
    accent: 'secondary',
  },
  {
    id: 'session-healing-nisha-dubai',
    name: 'Nisha Kulkarni',
    initials: 'NK',
    roleAndLocation: 'Architect & Wellness Seeker · Dubai, UAE',
    programTitle: '1-on-1 Chakra & Sound Healing Session',
    programRoute: 'personal-chakra-healing',
    category: 'sessions',
    cohortOrDate: 'Online 1-on-1 Session',
    rating: 5,
    beforeState:
      'Experiencing creative overwhelm and emotional heaviness after relocating for work.',
    shiftPractice:
      'Private guided breath settling, Chakra awareness mapping, and resonant mantra relaxation tailored to her schedule.',
    outcome:
      'Felt noticeably lighter within days and continued the custom 12-minute evening meditation outline provided after the call.',
    quote:
      '“Even across video from Dubai, the session felt unhurried and deeply attentive. The personalized breath and awareness cues gave me an anchor I still return to daily.”',
    accent: 'tertiary',
  },
  {
    id: 'session-kundalini-daniel-toronto',
    name: 'Daniel Brooks',
    initials: 'DB',
    roleAndLocation: 'Psychotherapist & Mindfulness Practitioner · Toronto, Canada',
    programTitle: '1-on-1 Breathwork & Kundalini Mentorship',
    programRoute: 'personal-kundalini-awakening',
    category: 'sessions',
    cohortOrDate: 'Private Mentorship',
    rating: 5,
    beforeState:
      'Experienced strong energetic sensations during solitary retreats and needed calm, grounded guidance on integration.',
    shiftPractice:
      'One-on-one grounding sequence combining cooling Lunar breath, gentle posture alignment, and realistic lifestyle pacing.',
    outcome:
      'Restored steady equanimity and learned how to support heightened sensitivity calmly alongside clinical work.',
    quote:
      '“Rarely do you meet a teacher who balances deep contemplative sensitivity with such practical, non-sensational clarity. Every question was met without ego.”',
    accent: 'primary',
  },
  {
    id: 'ttc-yoga-sarah-austin-usa',
    name: 'Sarah Jenkins',
    initials: 'SJ',
    roleAndLocation: '200-Hr Online Yoga TTC Graduate · Austin, Texas, USA',
    programTitle: 'Online Yoga Teacher Training from India (200hr)',
    programRoute: 'yoga-ttc',
    category: 'ttc',
    cohortOrDate: '9:00 AM EST Live Cohort',
    rating: 5,
    beforeState:
      'Attended fast-paced fitness studios in Texas for years but wanted authentic Indian yoga philosophy, pranayama foundations, and unhurried lineage instruction without flying across the globe.',
    shiftPractice:
      'Joined morning EST live Zoom practice from Kolkata covering Hatha alignment, Shatkarma basics, Patanjali Yoga Sutras, and weekly teaching practicums.',
    outcome:
      'Now teaches restorative Hatha and breath-first beginner classes in Austin with deep confidence in classical sequencing.',
    quote:
      '“Studying directly with an Indian lineage teacher from home in Austin completely transformed how I understand yoga. Having the live 9 AM EST cohort plus HD recordings meant I never missed a single alignment cue or sutra dialogue.”',
    accent: 'primary',
  },
  {
    id: 'session-healing-liam-sydney-au',
    name: 'Liam O’Connor',
    initials: 'LO',
    roleAndLocation: 'Physiotherapist · Sydney, Australia',
    programTitle: '1-on-1 Spiritual Energy Healing & Pranayama',
    programRoute: 'personal-reiki',
    category: 'sessions',
    cohortOrDate: '5:00 PM AEST Online Session',
    rating: 5,
    beforeState:
      'Dealing with clinical burnout and restless evening nerves after long hospital shifts in Sydney.',
    shiftPractice:
      'Booked a private distance Reiki, subtle chakra balancing, and tailored Swar Vigyan breath pacing consultation scheduled cleanly for Sydney evening hours.',
    outcome:
      'Experienced calmer evening recovery within two weeks and continues a daily 15-minute Anulom Vilom wind-down.',
    quote:
      '“I appreciated the zero-hype, practical professionalism. Chandra ji explained every breath ratio and energy-balancing step clearly in USD without any theatrical claims.”',
    accent: 'tertiary',
  },
];

const SADHANA_STORIES: StudentStoryItem[] = FIFTY_ONE_DAY_TESTIMONIALS.map(
  (item) => ({
    id: item.id,
    name: item.name,
    initials: item.initials,
    roleAndLocation: item.roleAndLocation,
    programTitle: item.programTag || '51-Day Sadhana Program',
    programRoute: 'programs-and-sunday-seva',
    category: 'sadhana-51',
    cohortOrDate: '51-Day Cohort',
    rating: 5,
    outcome:
      'Completed 51 consecutive days of structured Pranayama, Yoga Nidra, and seated awareness.',
    quote: item.quote,
    accent: item.accent,
  })
);

const GOOGLE_REVIEW_STORIES: StudentStoryItem[] = TESTIMONIALS.map((item) => ({
  id: item.id,
  name: item.name,
  initials: item.initials,
  roleAndLocation: item.roleAndLocation,
  programTitle: 'Verified Google 5.0★ Review',
  category: 'google',
  cohortOrDate: 'Google Listing',
  rating: 5,
  outcome: 'Rated 5.0 out of 5 stars on AtmaSaadhaan’s official Google profile.',
  quote: `“${item.quote.replace(/^“|”$/g, '')}”`,
  accent: item.accent,
  isVerifiedGoogle: true,
}));

export const DEFAULT_STUDENT_STORIES: StudentStoryItem[] = [
  ...TTC_AND_SESSION_STORIES.slice(0, 1),
  ...SADHANA_STORIES,
  ...TTC_AND_SESSION_STORIES.slice(1),
  ...GOOGLE_REVIEW_STORIES,
];

export function filterStudentStories(
  stories: StudentStoryItem[],
  category: TestimonialCategory,
  searchQuery: string
): StudentStoryItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return stories.filter((story) => {
    if (category !== 'all' && story.category !== category) {
      return false;
    }
    if (!normalizedQuery) return true;

    const searchableText = [
      story.name,
      story.roleAndLocation,
      story.programTitle,
      story.cohortOrDate,
      story.beforeState || '',
      story.shiftPractice || '',
      story.outcome,
      story.quote,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function computeCategoryCounts(
  stories: StudentStoryItem[]
): Record<TestimonialCategory, number> {
  const counts: Record<TestimonialCategory, number> = {
    all: stories.length,
    ttc: 0,
    'sadhana-51': 0,
    sessions: 0,
    google: 0,
  };

  for (const story of stories) {
    counts[story.category] = (counts[story.category] || 0) + 1;
  }

  return counts;
}

export function deriveInitials(name: string): string {
  const parts = sanitizeEmailHeader(name, 80)
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'AS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function validateTestimonialSubmission(
  raw: Partial<TestimonialSubmissionInput> | null | undefined
):
  | { ok: true; data: TestimonialSubmissionInput }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Please complete the reflection form fields.' };
  }

  const fullName = sanitizeEmailHeader(String(raw.fullName || ''), 100);
  const roleAndLocation = sanitizeEmailHeader(
    String(raw.roleAndLocation || ''),
    120
  );
  const email = sanitizeEmailHeader(String(raw.email || ''), 160);
  const programTitle = sanitizeEmailHeader(
    String(raw.programTitle || ''),
    140
  );
  const beforeState = sanitizeEmailHeader(String(raw.beforeState || ''), 280);
  const quote = String(raw.quote || '')
    .replace(/\0/g, '')
    .trim()
    .slice(0, 1200);

  if (fullName.length < 2) {
    return { ok: false, error: 'Please enter your full name.' };
  }
  if (roleAndLocation.length < 2) {
    return {
      ok: false,
      error: 'Please enter your city or role (e.g., Yoga Student · Pune).',
    };
  }
  if (!isValidEmailAddress(email)) {
    return {
      ok: false,
      error:
        'Please enter a valid email address (kept private for cohort verification).',
    };
  }
  if (programTitle.length < 3) {
    return {
      ok: false,
      error: 'Please select or enter the course, session, or program you attended.',
    };
  }
  if (quote.length < 20) {
    return {
      ok: false,
      error:
        'Please share at least 20 characters describing your experience and takeaway.',
    };
  }

  const allowedCategories = new Set(['ttc', 'sadhana-51', 'sessions']);
  const category = allowedCategories.has(String(raw.category))
    ? (raw.category as Exclude<TestimonialCategory, 'all' | 'google'>)
    : 'ttc';

  const numericRating = Number(raw.rating);
  const rating = Number.isFinite(numericRating)
    ? Math.min(5, Math.max(1, Math.round(numericRating)))
    : 5;

  return {
    ok: true,
    data: {
      fullName,
      roleAndLocation,
      email,
      programTitle,
      category,
      rating,
      beforeState: beforeState || undefined,
      quote,
      id: typeof raw.id === 'string' ? raw.id.slice(0, 120) : undefined,
      videoUrl:
        typeof raw.videoUrl === 'string' && raw.videoUrl.startsWith('https://firebasestorage.googleapis.com/')
          ? raw.videoUrl.slice(0, 2048)
          : undefined,
    },
  };
}

export function buildNewStudentStory(
  input: TestimonialSubmissionInput
): StudentStoryItem {
  const accentMap: Record<
    TestimonialSubmissionInput['category'],
    StudentStoryItem['accent']
  > = {
    ttc: 'primary',
    'sadhana-51': 'secondary',
    sessions: 'tertiary',
  };

  const formattedQuote =
    input.quote.startsWith('“') || input.quote.startsWith('"')
      ? input.quote
      : `“${input.quote}”`;

  return {
    id: input.id || `student-story-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: input.fullName,
    initials: deriveInitials(input.fullName),
    roleAndLocation: `${input.roleAndLocation} (Live Student Story)`,
    programTitle: input.programTitle,
    category: input.category,
    cohortOrDate: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }),
    rating: input.rating,
    beforeState: input.beforeState,
    outcome: `Shared following ${input.programTitle} at AtmaSaadhaan.`,
    quote: formattedQuote,
    accent: accentMap[input.category],
    isUserSubmitted: true,
    publishedTimestamp: new Date().toISOString(),
    videoUrl: input.videoUrl,
  };
}

function normalizeReviewFingerprint(name: string, quote: string): string {
  const cleanName = name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const cleanQuote = quote
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .slice(0, 48);
  return `${cleanName}::${cleanQuote}`;
}

export function mapGooglePlaceReviewsToStories(
  reviews: GooglePlaceReviewRaw[] | undefined | null,
  fallbackPlaceUri = OFFICIAL_LINKS.googleListing
): StudentStoryItem[] {
  if (!Array.isArray(reviews) || reviews.length === 0) return [];
  const accents: StudentStoryItem['accent'][] = ['primary', 'secondary', 'tertiary'];
  const mapped: StudentStoryItem[] = [];

  for (let i = 0; i < reviews.length; i += 1) {
    const rev = reviews[i];
    if (!rev) continue;
    const rawName = String(
      rev.authorAttribution?.displayName || 'Google Reviewer'
    ).trim();
    const rawText = String(
      rev.text?.text || rev.originalText?.text || ''
    ).trim();
    const ratingVal = Number(rev.rating);
    const stars = Number.isFinite(ratingVal)
      ? Math.min(5, Math.max(1, Math.round(ratingVal)))
      : 5;

    const quoteText = rawText
      ? rawText.startsWith('“') || rawText.startsWith('"')
        ? rawText
        : `“${rawText}”`
      : `“Rated ${stars}.0 out of 5 stars on AtmaSaadhaan’s verified Google listing.”`;

    const stableSuffix = rev.name
      ? rev.name.split('/').pop() || `${i}`
      : `${rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${i}`;

    mapped.push({
      id: `google-live-${stableSuffix}`,
      name: rawName,
      initials: deriveInitials(rawName),
      roleAndLocation: 'Google Maps Reviewer',
      programTitle: `Verified Google ${stars}.0★ Review`,
      category: 'google',
      cohortOrDate: rev.relativePublishTimeDescription || 'Google Listing',
      rating: stars,
      outcome: 'Synced live from AtmaSaadhaan’s Google Listing.',
      quote: quoteText,
      accent: accents[i % accents.length],
      isVerifiedGoogle: true,
      authorUri: rev.authorAttribution?.uri || undefined,
      authorPhotoUri: rev.authorAttribution?.photoUri || undefined,
      reviewUri: rev.googleMapsUri || fallbackPlaceUri,
      publishedTimestamp: rev.publishTime || undefined,
    });
  }

  return mapped;
}

export function parseGoogleReviewsFeedPayload(
  rawPayload: string,
  fallbackPlaceUri = OFFICIAL_LINKS.googleListing
): {
  reviews: StudentStoryItem[];
  rating?: number;
  userRatingCount?: number;
} {
  const trimmed = String(rawPayload || '').trim();
  if (!trimmed) return { reviews: [] };

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed) as
        | Record<string, unknown>
        | Array<Record<string, unknown>>;
      const obj = Array.isArray(parsed) ? null : parsed;
      const list = Array.isArray(parsed)
        ? parsed
        : Array.isArray(obj?.reviews)
        ? (obj.reviews as Array<Record<string, unknown>>)
        : Array.isArray(obj?.data)
        ? (obj.data as Array<Record<string, unknown>>)
        : [];

      const accents: StudentStoryItem['accent'][] = [
        'primary',
        'secondary',
        'tertiary',
      ];
      const normalized: StudentStoryItem[] = [];

      for (let i = 0; i < list.length; i += 1) {
        const entry = list[i];
        if (!entry || typeof entry !== 'object') continue;
        const authorObj = entry.authorAttribution as
          | { displayName?: string; uri?: string; photoUri?: string }
          | undefined;
        const author = String(
          authorObj?.displayName ||
            entry.author_name ||
            entry.reviewer_name ||
            entry.author ||
            entry.name ||
            'Google Reviewer'
        ).trim();
        const textObj = entry.text as { text?: string } | undefined;
        const rawQuote = String(
          textObj?.text ||
            entry.review_text ||
            entry.comment ||
            entry.text ||
            entry.quote ||
            ''
        ).trim();
        const numericStars = Number(
          entry.rating || entry.review_rating || entry.stars || 5
        );
        const stars = Number.isFinite(numericStars)
          ? Math.min(5, Math.max(1, Math.round(numericStars)))
          : 5;

        if (!rawQuote && !author) continue;

        normalized.push({
          id: `google-feed-${String(entry.id || entry.review_id || `${i}-${author.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`)}`,
          name: author,
          initials: deriveInitials(author),
          roleAndLocation: 'Verified Google Reviewer',
          programTitle: `Verified Google ${stars}.0★ Review`,
          category: 'google',
          cohortOrDate: String(
            entry.relativePublishTimeDescription ||
              entry.review_datetime_utc ||
              entry.date ||
              'Google Listing'
          ).slice(0, 32),
          rating: stars,
          outcome: 'Synced live from AtmaSaadhaan’s Google Listing.',
          quote: rawQuote
            ? rawQuote.startsWith('“') || rawQuote.startsWith('"')
              ? rawQuote
              : `“${rawQuote}”`
            : `“Rated ${stars}.0 out of 5 stars on AtmaSaadhaan’s Google Listing.”`,
          accent: accents[i % accents.length],
          isVerifiedGoogle: true,
          authorUri:
            authorObj?.uri ||
            (typeof entry.author_link === 'string' ? entry.author_link : undefined),
          authorPhotoUri:
            authorObj?.photoUri ||
            (typeof entry.author_image === 'string'
              ? entry.author_image
              : undefined),
          reviewUri:
            (typeof entry.review_link === 'string'
              ? entry.review_link
              : typeof entry.googleMapsUri === 'string'
              ? entry.googleMapsUri
              : fallbackPlaceUri),
          publishedTimestamp:
            typeof entry.publishTime === 'string' ? entry.publishTime : undefined,
        });
      }

      const ratingNum = obj && typeof obj.rating === 'number' ? obj.rating : undefined;
      const countNum =
        obj && typeof obj.userRatingCount === 'number'
          ? obj.userRatingCount
          : obj && typeof obj.reviews_count === 'number'
          ? obj.reviews_count
          : undefined;

      return {
        reviews: normalized,
        rating: ratingNum,
        userRatingCount: countNum,
      };
    } catch {
      return { reviews: [] };
    }
  }

  const rssItems = parseRssOrAtomFeed(trimmed, 'Google Reviewer');
  const reviews = rssItems.map((item, idx) => ({
    id: `google-rss-${idx}-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24)}`,
    name: item.author || 'Google Reviewer',
    initials: deriveInitials(item.author || 'Google Reviewer'),
    roleAndLocation: 'Verified Google Reviewer',
    programTitle: 'Verified Google 5.0★ Review',
    category: 'google' as const,
    cohortOrDate: item.publishedAt || 'Google Listing',
    rating: 5,
    outcome: 'Synced live from AtmaSaadhaan’s Google Listing.',
    quote:
      item.summary.startsWith('“') || item.summary.startsWith('"')
        ? item.summary
        : `“${item.summary}”`,
    accent: (['primary', 'secondary', 'tertiary'] as const)[idx % 3],
    isVerifiedGoogle: true,
    reviewUri: item.link || fallbackPlaceUri,
  }));

  return { reviews };
}

export function mergeLiveGoogleReviews(
  existing: StudentStoryItem[],
  incoming: StudentStoryItem[]
): StudentStoryItem[] {
  const seenIds = new Set(existing.map((item) => item.id));
  const seenFingerprints = new Set(
    existing.map((item) => normalizeReviewFingerprint(item.name, item.quote))
  );
  const additions: StudentStoryItem[] = [];

  for (const rev of incoming) {
    const fp = normalizeReviewFingerprint(rev.name, rev.quote);
    if (seenIds.has(rev.id) || seenFingerprints.has(fp)) continue;
    seenIds.add(rev.id);
    seenFingerprints.add(fp);
    additions.push(rev);
  }

  return [...additions, ...existing];
}

export function mergeUniqueStudentStories(
  existing: StudentStoryItem[],
  incoming: StudentStoryItem[]
): StudentStoryItem[] {
  const seenIds = new Set<string>();
  const seenFingerprints = new Set<string>();
  const result: StudentStoryItem[] = [];

  for (const item of [...incoming, ...existing]) {
    const fp = normalizeReviewFingerprint(item.name, item.quote);
    if (seenIds.has(item.id) || seenFingerprints.has(fp)) continue;
    seenIds.add(item.id);
    seenFingerprints.add(fp);
    result.push(item);
  }

  return result;
}

export function mergeAllTestimonials(
  submittedStories: StudentStoryItem[],
  liveGoogleReviews: StudentStoryItem[],
  seedStories: StudentStoryItem[] = DEFAULT_STUDENT_STORIES
): StudentStoryItem[] {
  const uniqueSubmitted = mergeUniqueStudentStories([], submittedStories);
  const seededNonGoogle = seedStories.filter((s) => s.category !== 'google');
  const seededGoogle = parseGoogleReviewsFeedPayload("{\"rating\":5,\"userRatingCount\":22,\"reviews\":[{\"id\":\"owner-confirmed-casting-mukesh-dec-2026\",\"author\":\"casting Mukesh\",\"rating\":5,\"text\":\"One of the best Healing and Spiritual awakening Institute\",\"date\":\"December 2026\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT25CWGFXRnVWazU2UmpWdldteDRkSEZ6VlY5ZmVXYxAB\",\"author\":\"Real Sanatani\",\"rating\":5,\"text\":\"One of the best Yoga, Spiritual and healing Institute for Teacher Training Courses and also for Personal Spiritual growth\",\"date\":\"14 hours ago\",\"publishTime\":\"2026-12-06T15:35:28Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT2tOYVUyZzVaalZmWnpadExWQXdhMnBqYjBJelMyYxAB\",\"author\":\"prasant agarwal\",\"rating\":5,\"text\":\"Best and authentic healing services\",\"date\":\"16 hours ago\",\"publishTime\":\"2026-12-06T13:08:18Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT2xsMVkzTmFaSEpGUzBodFFWbHlYMDlYYm04d1ltYxAB\",\"author\":\"soulworklifecoaching\",\"rating\":5,\"text\":\"Did KAP Level 1 training in 2025 and have continued with regular kundalini sessions since. Dedicated and knowledgeable teacher with considerable dedication to practice and attention to students as individuals.\",\"date\":\"2 days ago\",\"publishTime\":\"2026-12-04T20:13:49Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT21SNFJFOXpkR05qTld0MldVNXVSRk15ZURoSU4zYxAB\",\"author\":\"Bill Crowell\",\"rating\":5,\"text\":\"I am very new to the kundalini experience, but Chadrin helps to train us in a very methodical and profound way. I find him to be flexible and tough at the same time. I have experienced several moments of insight and changes inside of me. I feel very blessed to be a part of this class.\",\"date\":\"5 days ago\",\"publishTime\":\"2026-12-01T14:10:13Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT21GT1VVYzVNVVZzWW1kRVQwMXNkVE0wTlZSc1RrRRAB\",\"author\":\"Rahul Bihari\",\"rating\":5,\"text\":\"One of the best institute.\\n\\nVery good knowledge and authentic services\",\"date\":\"5 days ago\",\"publishTime\":\"2026-12-01T13:36:18Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT2tkcldXNDRNRFo0UVVOUlkxUTJWMWd4YTNOSE5IYxAB\",\"author\":\"Akash Agarwal\",\"rating\":5,\"text\":\"I know him personally\\nVery good person and give classes to so many people in surrounding\\nMost recommended\",\"date\":\"2 weeks ago\",\"publishTime\":\"2026-11-19T07:10:35Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT2kxWloweHJWMGgwTTAxSVFUZHdTMGh2VjNFMU5GRRAB\",\"author\":\"Joe Donakey\",\"rating\":5,\"text\":\"I am so pleased to share my experience! I am experiencing healing and balancing and cleansing like never before! If you are suffering and seeking peace I highly encourage you to check this powerful option out!\",\"date\":\"3 weeks ago\",\"publishTime\":\"2026-11-13T17:56:42Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT2xOWVoyNXZYMUk1ZEZsWmVVcENkV3N3V1hkWlFVRRAB\",\"author\":\"Fabio Persiani\",\"rating\":5,\"text\":\"I have had the pleasure of personally engaging in meaningful conversations with Yogi Chidananda on profound and delicate spiritual matters. He is approachable, attentive, and sincerely dedicated to the spiritual path.\\n\\nOur conversations have been deeply meaningful and have offered me valuable opportunities for reflection. I truly appreciate the human and spiritual connection we have shared.\\n\\nFor those who are sincerely seeking, encountering someone who is willing to listen and share their knowledge is already something deeply significant.\",\"date\":\"3 weeks ago\",\"publishTime\":\"2026-11-12T15:14:19Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT2xOeFYwaExZVk4wTkVGMFFWOU5ibVphYVhWV01rRRAB\",\"author\":\"Aman Agarwal\",\"rating\":5,\"text\":\"Authentic meditation and energy healing center\",\"date\":\"Edited a month ago\",\"publishTime\":\"2026-10-26T14:02:23Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT201bFdrMW1iVFZCZG1vd2NrcFZRelZzUmt4cmNFRRAB\",\"author\":\"Billy Muhammad\",\"rating\":5,\"text\":\"I have been doing this cleansing to help remove blockages throughout the bodies internal system for a few weeks now I must admit it has help me to feel great throughout my days the energy I am experiencing is great.\\n\\nI would recommend to anyone to give this practice a try from Blockages to blissfulness🙏🏾👏🏽\",\"date\":\"7 months ago\",\"publishTime\":\"2026-04-21T06:21:57Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT2tWeE5qUkdSVkJ2YkhwSVVqaHhSRVpqTWtsR1ZuYxAB\",\"author\":\"Emma Jackson\",\"rating\":5,\"text\":\"I had an amazing one to one session. I felt great after. I was called to go out and connect with nature after which felt magical. I would recommend a session. I will be doing another healing session soon.\",\"date\":\"7 months ago\",\"publishTime\":\"2026-04-07T18:53:44Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT25CUGNIcEdXbEJJTjNCSGRETkROR2hCYjI4eFJFRRAB\",\"author\":\"Billy Muhammad\",\"rating\":5,\"text\":\"I am honored to have found this amazing  teacher his dept of knowledge  and wisdom  is  extensive covering many subjects. I will continue to engage in his teaching so that I can make a transformation in my life while studying and practicing under this compassionate being who wants to help others to achieve inner cleansing\\nfrom blockages of mind, body, and spirit.\\nThanks you Chhandr.\",\"date\":\"8 months ago\",\"publishTime\":\"2026-03-23T12:21:39Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT2tSVWVtSlhXa1EyTm5kWWRqaHNjblUzTkZCb05GRRAB\",\"author\":\"Cherrise\",\"rating\":5,\"text\":\"Namaste. Genuinely authentic experience.\",\"date\":\"11 months ago\",\"publishTime\":\"2026-01-05T22:14:34Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT2xCVldUa3ljVVJTZUVOWVZsUjZXR2x1Ym1KNGFYYxAB\",\"author\":\"Hemala Singh\",\"rating\":5,\"text\":\"Atmasaadhaan, has transformed my life forever. I’m truly blessed to be guided to Chandra my spiritual Guru, my healer, who has guided me to the path of spiritual awakening, mind, body and soul. I’m now aware of my consciousness. Aum Shanti🙏🕉️\",\"date\":\"a year ago\",\"publishTime\":\"2025-11-24T14:21:42Z\"},{\"id\":\"ChdDSUhNMG9nS0VKM2x2cHlfb05ibmlRRRAB\",\"author\":\"Natty Calderon\",\"rating\":5,\"text\":\"I have trained with Atmasaadhaan for several months in KAP Level 1. He taught me the importance of approaching KAP with an open mind and a willingness to surrender to the process for optimal results. His patience and kind nature allowed me to trust in the Universe more and allowed the seeds that I have planted to grow. His teachings have led me to a path of spiritual awakening, emotional healing, and personal growth through the activation of Kundalini energy in a safe and natural way. KAP has lead me to experiences of non-dual consciousness, dissolving the sense of separation and I was able to foster a feeling of oneness. I highly recommend Atmasaadhaan to anyone seeking spiritual guidance and or healing.\",\"date\":\"a year ago\",\"publishTime\":\"2025-05-27T15:08:50Z\"},{\"id\":\"Ci9DQUlRQUNvZENodHljRjlvT2tWU1VFWXdhM05EUWpKVVEyTXlOa0ZhTjB4bFYxRRAB\",\"author\":\"Sunil Kedia\",\"rating\":5,\"text\":\"Worlds best holistic health and healing centre for online and offline services\",\"date\":\"a year ago\",\"publishTime\":\"2025-05-26T16:23:17Z\"}],\"syncedAt\":\"2026-12-07T05:58:09.496Z\",\"snapshotSource\":\"Owner-confirmed Google review screenshot and existing review export\"}").reviews.map(review => ({...review, outcome: 'Saved Google review from the listing export.'}));
  const mergedGoogle = mergeLiveGoogleReviews(seededGoogle, liveGoogleReviews);

  return mergeUniqueStudentStories(
    [...seededNonGoogle, ...mergedGoogle],
    uniqueSubmitted
  );
}

export function loadStoredStudentStories(): StudentStoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORED_STORIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StudentStoryItem[]) : [];
  } catch {
    return [];
  }
}

export function saveStoredStudentStories(stories: StudentStoryItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORED_STORIES_KEY, JSON.stringify(stories));
  } catch {
    // Ignore storage quota restrictions
  }
}
