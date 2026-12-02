import {
  FIFTY_ONE_DAY_TESTIMONIALS,
  TESTIMONIALS,
} from '../data/atmasaadhaanData';
import { PagePath } from '../types';
import { isValidEmailAddress, sanitizeEmailHeader } from './emailNotifications';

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
}

export interface TestimonialSubmissionInput {
  fullName: string;
  roleAndLocation: string;
  email: string;
  programTitle: string;
  category: Exclude<TestimonialCategory, 'all' | 'google'>;
  rating: number;
  beforeState?: string;
  quote: string;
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
    id: `student-story-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: input.fullName,
    initials: deriveInitials(input.fullName),
    roleAndLocation: `${input.roleAndLocation} (Community Submission)`,
    programTitle: input.programTitle,
    category: input.category,
    cohortOrDate: new Date().toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    }),
    rating: input.rating,
    beforeState: input.beforeState,
    outcome: `Shared following ${input.programTitle} at AtmaSaadhaan.`,
    quote: formattedQuote,
    accent: accentMap[input.category],
  };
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
