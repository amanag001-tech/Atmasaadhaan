import 'dotenv/config';
import { GoogleGenAI, Type } from '@google/genai';
import crypto from 'crypto';
import dns from 'dns/promises';
import express from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import os from 'os';
import path from 'path';
import {
  ASSETS,
  BLOG_POSTS,
  BOOKS,
  DEFAULT_PROGRAMS_AND_SEVA,
  mergeDefaultPrograms,
  OFFICIAL_BLOGGER_PARTNER,
  OFFICIAL_LINKS,
} from '../src/data/atmasaadhaanData.js';
import {
  BloggerPartner,
  BlogPost,
  BookItem,
  EmailAttemptLog,
  NotificationEvent,
  ProgramItem,
  SadhakFormSchema,
  SadhakUploadedFile,
} from '../src/types.js';
import {
  buildGeminiModelChain,
  buildSanctuarySystemInstruction,
  ensureWavAudioBase64,
  FALLBACK_GEMINI_TEXT_MODEL,
  FALLBACK_GEMINI_TTS_MODEL,
  formatGeminiApiError,
  normalizeGeminiChatHistory,
  parseGeminiJsonResponse,
  PRIMARY_GEMINI_TEXT_MODEL,
  PRIMARY_GEMINI_TTS_MODEL,
  resolveRouteChips,
  runWithGeminiModelFallback,
  sanitizeRecommendationPayload,
  SECONDARY_GEMINI_TEXT_MODEL,
  SECONDARY_GEMINI_TTS_MODEL,
  TERTIARY_GEMINI_TEXT_MODEL,
} from '../src/utils/aiHelpers.js';
import {
  buildRawGmailMimeMessage,
  DEFAULT_RESEND_FROM,
  formatNotificationEmailContent,
  getLastEmailAttempt,
  OWNER_NOTIFICATION_EMAIL,
  resolveResendFromAddress,
  sanitizeEmailHeader,
  validateNotificationPayload,
} from '../src/utils/emailNotifications.js';
import {
  extractBlogspotUrlsFromProfileHtml,
  isAutoSyncDue,
  mergeLiveBlogPosts,
  mergeUniqueBooks,
  normalizeBloggerFeedUrl,
  parseAmazonAuthorBooksHtml,
  parseBlogFeedPayload,
  parseRssOrAtomFeed,
} from '../src/utils/feeds.js';
import {
  ALL_INDEXABLE_PATHS,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  resolveSiteBaseUrl,
} from '../src/utils/seo.js';
import {
  DEFAULT_USD_FX_RATES,
  normalizeCurrencyCode,
  resolvePayPalChargeDetails,
} from '../src/utils/currencies.js';
import {
  BirthPlaceResult,
  mergeBirthPlaceResults,
  normalizeNominatimResults,
  normalizeOpenMeteoResults,
  normalizePhotonResults,
  searchLocalBirthPlaces,
} from '../src/utils/birthPlaceSearch.js';
import {
  ALLOWED_SADHAK_MIME_TYPES,
  DEFAULT_SADHAK_FORM_SCHEMA,
  MAX_SADHAK_UPLOAD_BYTES,
} from '../src/utils/sadhakForm.js';
import {
  EmailValidationResult,
  KNOWN_VALID_EMAIL_DOMAINS,
  normalizeEmailInput,
  validateEmailAddressStrict,
} from '../src/utils/emailValidation.js';
import {
  buildNewStudentStory,
  DEFAULT_ATMA_PLACE_ID,
  DEFAULT_GOOGLE_LISTING_SNAPSHOT,
  GoogleListingSnapshot,
  GooglePlaceReviewRaw,
  mapGooglePlaceReviewsToStories,
  mergeLiveGoogleReviews,
  mergeUniqueStudentStories,
  parseGoogleReviewsFeedPayload,
  StudentStoryItem,
  validateTestimonialSubmission,
} from '../src/utils/testimonials.js';

const IS_SERVERLESS = Boolean(
  process.env.VERCEL ||
    process.env.VERCEL_ENV ||
    process.env.AWS_LAMBDA_FUNCTION_NAME
);

const BUNDLED_DATA_DIR = path.resolve(process.cwd(), 'data');
const BUNDLED_STORE_PATH = path.join(BUNDLED_DATA_DIR, 'portal-store.json');

const WRITABLE_DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), 'atmasaadhaan-data')
  : BUNDLED_DATA_DIR;
const DATA_UPLOADS_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), 'atmasaadhaan-uploads')
  : path.resolve(BUNDLED_DATA_DIR, 'uploads');
const STORE_PATH = path.join(WRITABLE_DATA_DIR, 'portal-store.json');

interface PortalStore {
  blogs: BlogPost[];
  bloggers: BloggerPartner[];
  lastBlogSyncAt?: string;
  books: BookItem[];
  bookFeedUrl: string;
  lastBookSyncAt: string;
  programs: ProgramItem[];
  submittedStories: StudentStoryItem[];
  syncedGoogleReviews: StudentStoryItem[];
  googleListing: GoogleListingSnapshot;
  notifications: NotificationEvent[];
  emailLogs: EmailAttemptLog[];
  sadhakFormSchema?: SadhakFormSchema | null;
}

let inMemoryStoreCache: PortalStore | null = null;
let lastBlogSyncCheckMs = 0;
let lastGoogleSyncCheckMs = 0;
let googlePlacesErrorCooldownUntilMs = 0;

function buildInitialStore(): PortalStore {
  return {
    blogs: BLOG_POSTS,
    bloggers: [OFFICIAL_BLOGGER_PARTNER],
    lastBlogSyncAt: '',
    books: BOOKS,
    bookFeedUrl: OFFICIAL_LINKS.amazonBooks,
    lastBookSyncAt: '',
    programs: DEFAULT_PROGRAMS_AND_SEVA,
    submittedStories: [],
    syncedGoogleReviews: [],
    googleListing: { ...DEFAULT_GOOGLE_LISTING_SNAPSHOT },
    notifications: [],
    emailLogs: [],
  };
}

function hydrateStoreFromParsed(parsed: Partial<PortalStore>): PortalStore {
  const seed = buildInitialStore();
  const seedBooksById = new Map(seed.books.map((b) => [b.id, b]));
  const parsedBooksValid =
    Array.isArray(parsed.books) &&
    parsed.books.length > 0 &&
    !parsed.books.some(
      (b) =>
        b.id === 'swar-vigyan-book' ||
        b.id === 'architecture-of-kundalini' ||
        b.id === 'from-blockages-to-bliss'
    );
  const mergedBooks = parsedBooksValid
    ? [
        ...parsed.books!.map((b) => seedBooksById.get(b.id) ?? b),
        // New catalogue entries (e.g. an upcoming volume) that the saved store doesn't have yet.
        ...seed.books.filter((b) => !parsed.books!.some((p) => p.id === b.id)),
      ]
    : seed.books;

  const parsedProgramsValid =
    Array.isArray(parsed.programs) &&
    parsed.programs.length > 0 &&
    !parsed.programs.some(
      (p) =>
        p.id === 'prana-frequency-reset' ||
        p.id === 'full-moon-sound-chakra' ||
        (p.id === 'sunday-seva' &&
          (p.scheduleLabel.includes('7:30 AM') ||
            !p.description?.includes('Shaktipaath'))) ||
        (p.id === '51-day-sadhana-program' &&
          (!p.description?.includes('Chakra Activation') ||
            !p.description?.includes('Yogini')))
    );
  const mergedPrograms = parsedProgramsValid
    ? mergeDefaultPrograms(parsed.programs)
    : seed.programs;

  const legacyStubIds = new Set([
    'swar-vigyan-morning-alignment',
    'shatkarma-mudras-mantras',
    'sunday-community-meditation',
    'kumbhaka-vagus-nerve',
  ]);
  const seedBlogIds = new Set(seed.blogs.map((b) => b.id));
  const customOrRssBlogs = Array.isArray(parsed.blogs)
    ? parsed.blogs.filter(
        (b) =>
          b &&
          typeof b.id === 'string' &&
          !legacyStubIds.has(b.id) &&
          !seedBlogIds.has(b.id)
      )
    : [];

  const hydratedBloggers: BloggerPartner[] = Array.isArray(parsed.bloggers)
    ? parsed.bloggers.map((b) =>
        b.id === 'founder-blogger'
          ? {
              ...OFFICIAL_BLOGGER_PARTNER,
              ...b,
              feedUrl: b.feedUrl || OFFICIAL_BLOGGER_PARTNER.feedUrl,
              websiteUrl:
                b.websiteUrl && b.websiteUrl.includes('blogger.com')
                  ? b.websiteUrl
                  : OFFICIAL_BLOGGER_PARTNER.websiteUrl,
            }
          : b
      )
    : seed.bloggers;

  if (!hydratedBloggers.some((b) => b.feedUrl?.includes('atmasaadhaan.blogspot.com'))) {
    hydratedBloggers.unshift(OFFICIAL_BLOGGER_PARTNER);
  }

  const hydratedGoogleListing: GoogleListingSnapshot = {
    ...DEFAULT_GOOGLE_LISTING_SNAPSHOT,
    ...(parsed.googleListing && typeof parsed.googleListing === 'object'
      ? parsed.googleListing
      : {}),
    userRatingCount: Math.max(
      DEFAULT_GOOGLE_LISTING_SNAPSHOT.userRatingCount,
      Number(parsed.googleListing?.userRatingCount || 0) || 0
    ),
    placeId:
      parsed.googleListing?.placeId && parsed.googleListing.placeId.trim()
        ? parsed.googleListing.placeId.trim()
        : DEFAULT_ATMA_PLACE_ID,
    reviewsUri:
      parsed.googleListing?.reviewsUri || OFFICIAL_LINKS.googleListing,
    writeAReviewUri:
      parsed.googleListing?.writeAReviewUri || OFFICIAL_LINKS.googleListing,
    placeUri: parsed.googleListing?.placeUri || OFFICIAL_LINKS.googleListing,
  };

  return {
    blogs: [...customOrRssBlogs, ...seed.blogs],
    bloggers: hydratedBloggers,
    lastBlogSyncAt:
      typeof parsed.lastBlogSyncAt === 'string' ? parsed.lastBlogSyncAt : '',
    books: mergedBooks,
    bookFeedUrl:
      typeof parsed.bookFeedUrl === 'string' && parsed.bookFeedUrl.trim()
        ? parsed.bookFeedUrl.trim()
        : OFFICIAL_LINKS.amazonBooks,
    lastBookSyncAt:
      typeof parsed.lastBookSyncAt === 'string' ? parsed.lastBookSyncAt : '',
    programs: mergedPrograms,
    submittedStories: Array.isArray(parsed.submittedStories)
      ? mergeUniqueStudentStories([], parsed.submittedStories)
      : [],
    syncedGoogleReviews: Array.isArray(parsed.syncedGoogleReviews)
      ? mergeLiveGoogleReviews([], parsed.syncedGoogleReviews)
      : [],
    googleListing: hydratedGoogleListing,
    notifications: Array.isArray(parsed.notifications)
      ? parsed.notifications.slice(0, 200)
      : [],
    emailLogs: Array.isArray(parsed.emailLogs)
      ? parsed.emailLogs.slice(0, 100)
      : [],
    sadhakFormSchema:
      parsed.sadhakFormSchema &&
      typeof parsed.sadhakFormSchema === 'object' &&
      Array.isArray(parsed.sadhakFormSchema.questions) &&
      parsed.sadhakFormSchema.questions.length > 0
        ? parsed.sadhakFormSchema
        : null,
  };
}

function readStore(): PortalStore {
  if (inMemoryStoreCache) {
    return inMemoryStoreCache;
  }

  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      const hydrated = hydrateStoreFromParsed(JSON.parse(raw) as Partial<PortalStore>);
      inMemoryStoreCache = hydrated;
      return hydrated;
    }

    if (STORE_PATH !== BUNDLED_STORE_PATH && fs.existsSync(BUNDLED_STORE_PATH)) {
      const raw = fs.readFileSync(BUNDLED_STORE_PATH, 'utf8');
      const hydrated = hydrateStoreFromParsed(JSON.parse(raw) as Partial<PortalStore>);
      inMemoryStoreCache = hydrated;
      writeStore(hydrated);
      return hydrated;
    }

    const seed = buildInitialStore();
    inMemoryStoreCache = seed;
    writeStore(seed);
    return seed;
  } catch {
    const seed = buildInitialStore();
    inMemoryStoreCache = seed;
    return seed;
  }
}

function writeStore(store: PortalStore): void {
  inMemoryStoreCache = store;
  try {
    fs.mkdirSync(WRITABLE_DATA_DIR, { recursive: true });
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
  } catch {
    // Keep in-memory store active even on read-only serverless filesystems
  }
}

function isSafePublicHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      !host ||
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      host.startsWith('fc') ||
      host.startsWith('fd') ||
      host.startsWith('fe80')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const BLOG_AUTO_SYNC_TTL_MS = 45 * 1000;
const BOOK_AUTO_SYNC_TTL_MS = 3 * 60 * 1000;
const GOOGLE_REVIEWS_AUTO_SYNC_TTL_MS = 15 * 60 * 1000;

function resolveServerGoogleMapsApiKey(): string {
  const candidates = [
    process.env.GOOGLE_MAPS_API_KEY,
    process.env.VITE_GOOGLE_MAPS_API_KEY,
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  ];
  for (const candidate of candidates) {
    const clean = String(candidate || '').trim();
    if (clean && !clean.startsWith('MY_')) {
      return clean;
    }
  }
  return '';
}

async function resolveFeedUrlsForPartner(
  partner: Pick<BloggerPartner, 'feedUrl' | 'websiteUrl'>
): Promise<string[]> {
  const candidates: string[] = [];

  if (partner.feedUrl && partner.feedUrl.trim()) {
    const normalized = normalizeBloggerFeedUrl(partner.feedUrl);
    if (normalized) candidates.push(normalized);
  }

  const website = (partner.websiteUrl || '').trim();
  if (website && isSafePublicHttpUrl(website)) {
    if (website.includes('blogspot.')) {
      const normalized = normalizeBloggerFeedUrl(website);
      if (normalized && !candidates.includes(normalized)) {
        candidates.push(normalized);
      }
    } else if (website.includes('blogger.com/profile/')) {
      try {
        const profileResp = await fetch(website, {
          headers: { 'User-Agent': 'AtmaSaadhaanPortal/1.0' },
          signal: AbortSignal.timeout(7000),
        });
        if (profileResp.ok) {
          const profileHtml = await profileResp.text();
          for (const blogUrl of extractBlogspotUrlsFromProfileHtml(profileHtml)) {
            const feed = normalizeBloggerFeedUrl(blogUrl);
            if (feed && !candidates.includes(feed)) {
              candidates.push(feed);
            }
          }
        }
      } catch {
        // Profile lookup best-effort
      }
    }
  }

  return candidates.filter((u) => isSafePublicHttpUrl(u));
}

async function syncAllBloggerFeeds(
  store: PortalStore,
  force = false
): Promise<{
  blogs: BlogPost[];
  bloggers: BloggerPartner[];
  importedCount: number;
  updatedCount: number;
  lastBlogSyncAt: string;
}> {
  const now = Date.now();
  if (
    !force &&
    lastBlogSyncCheckMs > 0 &&
    now - lastBlogSyncCheckMs < BLOG_AUTO_SYNC_TTL_MS
  ) {
    return {
      blogs: store.blogs,
      bloggers: store.bloggers,
      importedCount: 0,
      updatedCount: 0,
      lastBlogSyncAt: store.lastBlogSyncAt || new Date(lastBlogSyncCheckMs).toISOString(),
    };
  }

  lastBlogSyncCheckMs = now;
  const checkedAt = new Date(now).toISOString();
  let importedCount = 0;
  let updatedCount = 0;

  for (const blogger of store.bloggers) {
    const feedUrls = await resolveFeedUrlsForPartner(blogger);
    if (feedUrls.length === 0) continue;

    if (!blogger.feedUrl && feedUrls[0]) {
      blogger.feedUrl = feedUrls[0];
    }

    for (const targetFeedUrl of feedUrls) {
      try {
        const resp = await fetch(targetFeedUrl, {
          headers: {
            'User-Agent': 'AtmaSaadhaanPortal/1.0',
            Accept: 'application/json, application/atom+xml, application/rss+xml, application/xml, text/xml',
          },
          signal: AbortSignal.timeout(8000),
        });
        if (!resp.ok) continue;
        const payload = await resp.text();
        const imported = parseBlogFeedPayload(
          payload,
          blogger.name.includes('Chandra Prakash Kediya')
            ? 'Chandra Prakash Kediya'
            : blogger.name,
          'AtmaSaadhaan Blogger'
        );
        if (imported.length === 0) continue;

        const merged = mergeLiveBlogPosts(store.blogs, imported);
        store.blogs = merged.blogs;
        importedCount += merged.addedCount;
        updatedCount += merged.updatedCount;
      } catch {
        // Skip unreachable feed
      }
    }
  }

  store.lastBlogSyncAt = checkedAt;
  writeStore(store);

  return {
    blogs: store.blogs,
    bloggers: store.bloggers,
    importedCount,
    updatedCount,
    lastBlogSyncAt: checkedAt,
  };
}

async function syncBooksFromFeed(store: PortalStore, overrideFeedUrl?: string) {
  const feedUrl =
    (overrideFeedUrl ?? store.bookFeedUrl).trim() || OFFICIAL_LINKS.amazonBooks;
  const checkedAt = new Date().toISOString();

  if (!isSafePublicHttpUrl(feedUrl)) {
    return {
      books: store.books,
      lastBookSyncAt: checkedAt,
      addedCount: 0,
      message: 'Please enter a valid public https:// or http:// feed URL.',
    };
  }

  try {
    const response = await fetch(feedUrl, {
      headers: {
        'User-Agent': 'AtmaSaadhaanPortal/1.0',
        Accept: 'text/html,application/xhtml+xml,application/xml,application/json;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(9000),
    });

    if (!response.ok) {
      store.lastBookSyncAt = checkedAt;
      writeStore(store);
      return {
        books: store.books,
        lastBookSyncAt: checkedAt,
        addedCount: 0,
        message: `Source returned status ${response.status}; existing Amazon catalog preserved.`,
      };
    }

    const body = await response.text();
    const trimmed = body.trim();
    let incomingBooks: BookItem[] = [];

    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      const jsonData = JSON.parse(trimmed);
      const rows = Array.isArray(jsonData) ? jsonData : jsonData.books || [];
      incomingBooks = rows
        .filter((item: Record<string, unknown>) => typeof item?.title === 'string')
        .map((item: Record<string, unknown>, idx: number) => ({
          id: `sync-book-${Date.now()}-${idx}`,
          title: String(item.title),
          subtitle: String(item.subtitle || 'Published by Chandra Prakash Kediya'),
          tag: 'Amazon Books',
          tagColor: 'primary' as const,
          rating: String(item.rating || '4.9 / 5.0'),
          reviewsCount: String(item.reviewsCount || 'Amazon Kindle & Paperback'),
          description: String(
            item.description ||
              'Monthly Amazon release by Chandra Prakash Kediya.'
          ),
          priceInr: Number(item.priceInr) || 499,
          priceUsd: Number(item.priceUsd) || 6.99,
          priceDisplay: `₹${(Number(item.priceInr) || 499).toLocaleString('en-IN')}`,
          usdDisplay: `$${Number(item.priceUsd) || 6.99} USD`,
          formatLabel: String(item.formatLabel || 'Paperback / Kindle'),
          coverImage: String(item.coverImage || ASSETS.bookBliss),
          amazonUrl: String(item.amazonUrl || OFFICIAL_LINKS.amazonBooks),
          pages: Number(item.pages) || 220,
          language: 'Amazon Store',
          publishedMonth: String(item.publishedMonth || 'Latest Release'),
          excerpt: [
            String(
              item.description ||
                'Explore Within. Awaken Within. Transform Within.'
            ),
          ],
          chapters: ['Ch 1. Opening Teachings', 'Ch 2. Daily Sadhana Guide'],
        }));
    } else if (
      feedUrl.includes('amoz.onl') ||
      feedUrl.includes('amazon.') ||
      body.includes('s-search-result')
    ) {
      incomingBooks = parseAmazonAuthorBooksHtml(body, 'kediya');
    } else {
      const parsed = parseRssOrAtomFeed(body, 'Chandra Prakash Kediya');
      incomingBooks = parsed.map((item, idx) => ({
        id: `rss-book-${Date.now()}-${idx}`,
        title: item.title,
        subtitle: 'New Monthly Amazon Release by Chandra Prakash Kediya',
        tag: 'Amazon Books',
        tagColor: 'secondary' as const,
        rating: 'New Release',
        reviewsCount: 'Amazon Kindle & Paperback',
        description: item.summary,
        priceInr: 499,
        priceUsd: 6.99,
        priceDisplay: '₹499',
        usdDisplay: '$6.99 USD',
        formatLabel: 'Paperback / Kindle',
        coverImage: item.coverImage || ASSETS.bookBliss,
        amazonUrl: item.link || OFFICIAL_LINKS.amazonBooks,
        pages: 220,
        language: 'Amazon Store',
        publishedMonth: item.publishedAt,
        excerpt: [item.summary],
        chapters: ['Ch 1. Foundational Practice', 'Ch 2. Guided Integration'],
      }));
    }

    const merged = mergeUniqueBooks(store.books, incomingBooks);
    const addedCount = merged.length - store.books.length;
    store.books = merged;
    store.bookFeedUrl = feedUrl;
    store.lastBookSyncAt = checkedAt;
    writeStore(store);

    return {
      books: merged,
      lastBookSyncAt: checkedAt,
      addedCount,
      message:
        addedCount > 0
          ? `Synced ${addedCount} new Amazon book(s) automatically from Amazon Store.`
          : `Amazon catalog verified (${merged.length} titles live and up to date).`,
    };
  } catch {
    store.lastBookSyncAt = checkedAt;
    writeStore(store);
    return {
      books: store.books,
      lastBookSyncAt: checkedAt,
      addedCount: 0,
      message: 'Could not reach external feed right now; showing saved Amazon books.',
    };
  }
}

async function syncGoogleListingReviews(
  store: PortalStore,
  force = false,
  overrideFeedUrl?: string
): Promise<{
  googleListing: GoogleListingSnapshot;
  syncedGoogleReviews: StudentStoryItem[];
  addedCount: number;
  message: string;
}> {
  const now = Date.now();
  const checkedAt = new Date(now).toISOString();

  if (typeof overrideFeedUrl === 'string') {
    store.googleListing.reviewsFeedUrl = overrideFeedUrl.trim();
  }

  if (
    !overrideFeedUrl &&
    lastGoogleSyncCheckMs > 0 &&
    now - lastGoogleSyncCheckMs < (force ? 30 * 1000 : GOOGLE_REVIEWS_AUTO_SYNC_TTL_MS)
  ) {
    return {
      googleListing: store.googleListing,
      syncedGoogleReviews: store.syncedGoogleReviews,
      addedCount: 0,
      message: force ? 'Please wait 30 seconds between manual sync requests.' : 'Showing saved reviews until the next automatic refresh.',
    };
  }

  lastGoogleSyncCheckMs = now;
  let incomingReviews: StudentStoryItem[] = [];
  let updatedRating = store.googleListing.rating;
  let updatedCount = store.googleListing.userRatingCount;
  let updatedReviewsUri = store.googleListing.reviewsUri;
  let updatedWriteUri = store.googleListing.writeAReviewUri;
  let updatedPlaceUri = store.googleListing.placeUri;
  let updatedDisplayName = store.googleListing.displayName;
  let updatedPlaceId = store.googleListing.placeId || DEFAULT_ATMA_PLACE_ID;
  let syncSource: GoogleListingSnapshot['syncSource'] =
    store.googleListing.syncSource || 'cached';

  let liveSyncSucceeded = false;
  let googleSyncError = '';
  // 1. Live Google Places API (New) lookup — auto-updates rating, review count & reviews
  const apiKey = resolveServerGoogleMapsApiKey();
  if (!apiKey) googleSyncError = 'Google Places API key is not configured.';
  else if (Date.now() < googlePlacesErrorCooldownUntilMs) googleSyncError = 'Google Places API is temporarily in error cooldown.';
  if (apiKey && Date.now() >= googlePlacesErrorCooldownUntilMs) {
    try {
      const detailsUrl = `https://places.googleapis.com/v1/places/${encodeURIComponent(
        updatedPlaceId
      )}?languageCode=en`;
      const detailsResp = await fetch(detailsUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask':
            'id,displayName,rating,userRatingCount,reviews,googleMapsUri,googleMapsLinks',
          'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
        },
        signal: AbortSignal.timeout(8000),
      });

      if (!detailsResp.ok) {
        const errorBody = await detailsResp.json().catch(() => null);
        const reason = String(errorBody?.error?.details?.find((d: any) => typeof d?.reason === 'string')?.reason || errorBody?.error?.status || '').replace(/[^A-Z0-9_]/g,'').slice(0,100);
        googleSyncError = `Google Places API returned HTTP ${detailsResp.status}${reason ? ` (${reason})` : ''}.`;
      }
      if (detailsResp.status === 429 || detailsResp.status === 403 || detailsResp.status === 400) {
        googlePlacesErrorCooldownUntilMs = Date.now() + 5 * 60 * 1000;
      } else if (detailsResp.ok) {
        googlePlacesErrorCooldownUntilMs = 0;
        const data = (await detailsResp.json()) as {
          id?: string;
          displayName?: { text?: string };
          rating?: number;
          userRatingCount?: number;
          googleMapsUri?: string;
          googleMapsLinks?: {
            placeUri?: string;
            writeAReviewUri?: string;
            reviewsUri?: string;
          };
          reviews?: GooglePlaceReviewRaw[];
        };

        if (typeof data.id === 'string' && data.id) {
          updatedPlaceId = data.id;
        }
        if (typeof data.displayName?.text === 'string' && data.displayName.text) {
          updatedDisplayName = data.displayName.text;
        }
        if (typeof data.rating === 'number' && Number.isFinite(data.rating)) {
          updatedRating = data.rating;
        }
        if (
          typeof data.userRatingCount === 'number' &&
          Number.isFinite(data.userRatingCount)
        ) {
          updatedCount = data.userRatingCount;
        }
        if (data.googleMapsLinks?.reviewsUri) {
          updatedReviewsUri = data.googleMapsLinks.reviewsUri;
        }
        if (data.googleMapsLinks?.writeAReviewUri) {
          updatedWriteUri = data.googleMapsLinks.writeAReviewUri;
        }
        if (data.googleMapsLinks?.placeUri || data.googleMapsUri) {
          updatedPlaceUri = data.googleMapsLinks?.placeUri || data.googleMapsUri || updatedPlaceUri;
        }

        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          const mapped = mapGooglePlaceReviewsToStories(
            data.reviews,
            updatedReviewsUri || OFFICIAL_LINKS.googleListing
          );
          incomingReviews = mergeLiveGoogleReviews(incomingReviews, mapped);
        }
        syncSource = 'google-places-live';
        liveSyncSucceeded = true;
      }
    } catch {
      googleSyncError = 'Google Places API request failed or timed out.';
    }
  }

  // 2. Optional external Google Business Reviews JSON/RSS feed if connected
  const customFeed = (store.googleListing.reviewsFeedUrl || '').trim();
  if (customFeed && customFeed !== 'https://atmasaadhaan.com/google-reviews.json' && isSafePublicHttpUrl(customFeed)) {
    try {
      const feedResp = await fetch(customFeed, {
        headers: {
          'User-Agent': 'AtmaSaadhaanPortal/1.0',
          Accept: 'application/json, application/xml, text/xml, */*',
        },
        signal: AbortSignal.timeout(8000),
      });
      if (feedResp.ok) {
        const payload = await feedResp.text();
        const parsedFeed = parseGoogleReviewsFeedPayload(
          payload,
          updatedReviewsUri || OFFICIAL_LINKS.googleListing
        );
        if (parsedFeed.reviews.length > 0) {
          incomingReviews = mergeLiveGoogleReviews(
            incomingReviews,
            parsedFeed.reviews
          );
          syncSource = 'custom-feed';
          liveSyncSucceeded = true;
        }
        if (typeof parsedFeed.rating === 'number') {
          updatedRating = parsedFeed.rating;
        }
        if (typeof parsedFeed.userRatingCount === 'number') {
          updatedCount = Math.max(updatedCount, parsedFeed.userRatingCount);
        }
      }
    } catch {
      // Skip failing custom feed
    }
  }

  const prevLen = store.syncedGoogleReviews.length;
  const nextGoogleReviews = mergeLiveGoogleReviews(
    store.syncedGoogleReviews,
    incomingReviews
  );
  const addedCount = nextGoogleReviews.length - prevLen;

  store.syncedGoogleReviews = nextGoogleReviews;
  store.googleListing = {
    ...store.googleListing,
    placeId: updatedPlaceId,
    displayName: updatedDisplayName,
    rating: updatedRating,
    userRatingCount: updatedCount,
    reviewsUri: updatedReviewsUri,
    writeAReviewUri: updatedWriteUri,
    placeUri: updatedPlaceUri,
    lastSyncedAt: liveSyncSucceeded ? checkedAt : store.googleListing.lastSyncedAt,
    syncSource: liveSyncSucceeded ? syncSource : 'cached',
  };
  writeStore(store);

  const message =
    !liveSyncSucceeded ? `${googleSyncError || 'Google review refresh unavailable'} Showing saved data.` :
    addedCount > 0
      ? `Synced ${addedCount} new review(s) from your Google listing (${updatedRating.toFixed(
          1
        )}★ · ${updatedCount} total).`
      : `Synced live with Google Listing (${updatedRating.toFixed(
          1
        )}★ · ${updatedCount} total reviews).`;

  return {
    googleListing: store.googleListing,
    syncedGoogleReviews: store.syncedGoogleReviews,
    addedCount,
    message,
  };
}

export function createApiApp(): express.Express {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  // Best-effort per-instance abuse control; distributed enforcement belongs at the edge.
  const abuseBuckets = new Map<string,{count:number;until:number}>();
  app.use((req,res,next)=>{
    const p=req.path.toLowerCase();
    if(req.method!=='POST' || !/^\/api\/(ai\/|astrology\/|notifications\/|registration-document-email|validate-email|paypal\/|testimonials)/.test(p)) return next();
    const now=Date.now();
    if(abuseBuckets.size>5000){for(const [key,bucket] of abuseBuckets){if(bucket.until<=now)abuseBuckets.delete(key);}}
    const key=(req.ip || 'unknown')+':'+(p.startsWith('/api/ai/')?'ai':p.startsWith('/api/paypal/')?'payment':'submission');
    const limit=p.startsWith('/api/ai/')?30:20;
    let bucket=abuseBuckets.get(key);
    if(!bucket || bucket.until<=now){if(abuseBuckets.size>=10000)return res.status(503).json({error:'Please try again shortly.'});bucket={count:0,until:now+60000};abuseBuckets.set(key,bucket);}
    if(++bucket.count>limit){res.setHeader('Retry-After',String(Math.ceil((bucket.until-now)/1000)));return res.status(429).json({error:'Too many requests. Please try again shortly.'});}
    next();
  });

  // Administrative endpoints are private by default. Never embed this token in client code.
  app.use((req, res, next) => {
    const p = req.path.toLowerCase().replace(/\/+$/, '');
    const method = req.method.toUpperCase();
    const privateRead = p === '/api/notifications/events' && (method === 'GET' || method === 'HEAD');
    const privateWrite = !['GET','HEAD','OPTIONS'].includes(method) && (
      /^\/api\/(blogs|bloggers|books|programs|google-reviews|sadhak-form)(\/|$)/.test(p) ||
      /^\/api\/notifications\/(test-connection|dispatch-gmail)(\/|$)/.test(p)
    );
    const privateUpload = p.startsWith('/uploads/') || p === '/api/sadhak-uploads';
    if (privateRead || privateWrite || privateUpload) {
      res.setHeader('Cache-Control','private, no-store');
      // Until verified server-side administrator authentication is configured,
      // deny these operations rather than exposing student data or site editing.
      return res.status(403).json({error:'Private operation requires administrator access.'});
    }
    next();
  });
  app.use(express.json({ limit: '10mb' }));

  const resolveGeminiApiKey = () => {
    const candidates = [
      process.env.GEMINI_API_KEY,
      process.env.GOOGLE_API_KEY,
      process.env.GOOGLE_GENERATIVE_AI_API_KEY,
      process.env.GOOGLE_GENAI_API_KEY,
      process.env.API_KEY,
    ];
    for (const candidate of candidates) {
      const clean = String(candidate || '').trim();
      if (clean && !clean.startsWith('MY_')) {
        return clean;
      }
    }
    return '';
  };

  const resolveGoogleMapsApiKey = () => resolveServerGoogleMapsApiKey();

  // RUNTIME HEALTH CHECK (no secrets exposed)
  app.get('/api/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      geminiConfigured: Boolean(resolveGeminiApiKey()),
      mapsConfigured: Boolean(resolveGoogleMapsApiKey()),
      runtime: IS_SERVERLESS ? 'serverless' : 'node',
    });
  });

  // BLOGS & CONNECTED BLOGGERS API (auto-syncs live with atmasaadhaan.blogspot.com)
  app.get('/api/blogs', async (req, res) => {
    const store = readStore();
    const force = req.query.refresh === '1' || req.query.refresh === 'true';
    const result = await syncAllBloggerFeeds(store, force);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      blogs: result.blogs,
      bloggers: result.bloggers,
      lastBlogSyncAt: result.lastBlogSyncAt,
      importedCount: result.importedCount,
      updatedCount: result.updatedCount,
    });
  });

  app.post('/api/blogs', (req, res) => {
    const {
      title,
      category,
      author,
      summary,
      keyTakeaway,
      content,
      readTime,
      sourceUrl,
    } = req.body || {};
    if (!title || !summary || !author) {
      res.status(400).json({ error: 'Title, author, and summary are required.' });
      return;
    }

    const store = readStore();
    const paragraphs = Array.isArray(content)
      ? content.map(String).filter(Boolean)
      : String(content || summary)
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);

    const baseSlug = String(title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 72);

    const newPost: BlogPost = {
      id: `blog-${Date.now()}`,
      slug: baseSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : `blog-${Date.now()}`,
      title: String(title).trim(),
      category: String(category || 'Swar Vigyan').trim(),
      readTime: String(readTime || '5 min read').trim(),
      publishedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
      author: String(author).trim(),
      summary: String(summary).trim(),
      keyTakeaway: String(
        keyTakeaway || 'Explore Within. Awaken Within. Transform Within.'
      ).trim(),
      content: paragraphs.length > 0 ? paragraphs : [String(summary).trim()],
      sourceUrl: sourceUrl ? String(sourceUrl).trim() : undefined,
    };

    store.blogs = [newPost, ...store.blogs];
    writeStore(store);
    res.status(201).json({ post: newPost, blogs: store.blogs });
  });

  app.delete('/api/blogs/:id', (req, res) => {
    const store = readStore();
    store.blogs = store.blogs.filter((b) => b.id !== req.params.id);
    writeStore(store);
    res.json({ blogs: store.blogs });
  });

  app.post('/api/bloggers', async (req, res) => {
    const { name, role, feedUrl, websiteUrl } = req.body || {};
    if (!name || !String(name).trim()) {
      res.status(400).json({ error: 'Blogger name is required.' });
      return;
    }

    const rawFeed = feedUrl ? String(feedUrl).trim() : '';
    const rawSite = websiteUrl ? String(websiteUrl).trim() : '';
    const inferredFeed =
      normalizeBloggerFeedUrl(rawFeed) ||
      (rawSite.includes('blogspot.') ? normalizeBloggerFeedUrl(rawSite) : '');

    const store = readStore();
    const partner: BloggerPartner = {
      id: `blogger-${Date.now()}`,
      name: String(name).trim(),
      role: String(role || 'Guest Spiritual Writer').trim(),
      feedUrl: inferredFeed || undefined,
      websiteUrl: rawSite || undefined,
      addedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      }),
    };

    const resolvedFeeds = await resolveFeedUrlsForPartner(partner);
    if (!partner.feedUrl && resolvedFeeds[0]) {
      partner.feedUrl = resolvedFeeds[0];
    }

    store.bloggers = [partner, ...store.bloggers];
    const synced = await syncAllBloggerFeeds(store, true);

    res.status(201).json({
      bloggers: synced.bloggers,
      blogs: synced.blogs,
      lastBlogSyncAt: synced.lastBlogSyncAt,
      importedCount: synced.importedCount,
    });
  });

  app.post('/api/blogs/sync-feeds', async (_req, res) => {
    const store = readStore();
    const result = await syncAllBloggerFeeds(store, true);
    res.json({
      blogs: result.blogs,
      bloggers: result.bloggers,
      importedCount: result.importedCount,
      updatedCount: result.updatedCount,
      lastBlogSyncAt: result.lastBlogSyncAt,
    });
  });

  // AMAZON BOOKS & LIVE AUTO-SYNC API
  app.get('/api/books', async (req, res) => {
    const store = readStore();
    const force = req.query.refresh === '1' || req.query.refresh === 'true';
    if (force || isAutoSyncDue(store.lastBookSyncAt, BOOK_AUTO_SYNC_TTL_MS)) {
      const synced = await syncBooksFromFeed(store);
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        books: synced.books,
        bookFeedUrl: store.bookFeedUrl,
        lastBookSyncAt: synced.lastBookSyncAt,
        addedCount: synced.addedCount,
      });
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      books: store.books,
      bookFeedUrl: store.bookFeedUrl,
      lastBookSyncAt: store.lastBookSyncAt,
      addedCount: 0,
    });
  });

  app.post('/api/books/sync', async (req, res) => {
    const store = readStore();
    const { feedUrl } = req.body || {};
    if (typeof feedUrl === 'string') {
      store.bookFeedUrl = feedUrl.trim();
    }
    const result = await syncBooksFromFeed(store, store.bookFeedUrl);
    res.json({
      books: result.books,
      bookFeedUrl: store.bookFeedUrl,
      lastBookSyncAt: result.lastBookSyncAt,
      addedCount: result.addedCount,
      message: result.message,
    });
  });

  app.post('/api/books', (req, res) => {
    const {
      title,
      subtitle,
      description,
      priceInr,
      priceUsd,
      amazonUrl,
      coverImage,
      pages,
      publishedMonth,
    } = req.body || {};

    if (!title || !description) {
      res.status(400).json({ error: 'Book title and description are required.' });
      return;
    }

    const cleanInr = Math.max(1, Number(priceInr) || 499);
    const cleanUsd = Math.max(0.99, Number(priceUsd) || 6.99);
    const store = readStore();
    const newBook: BookItem = {
      id: `book-${Date.now()}`,
      title: String(title).trim(),
      subtitle: String(
        subtitle || 'Yoga, Breathwork & Conscious Living by Chandra Prakash Kediya'
      ).trim(),
      tag: 'Amazon Books',
      tagColor: 'primary',
      rating: 'New Release',
      reviewsCount: 'Amazon Kindle & Paperback',
      description: String(description).trim(),
      priceInr: cleanInr,
      priceUsd: cleanUsd,
      priceDisplay: `₹${cleanInr.toLocaleString('en-IN')}`,
      usdDisplay: `$${cleanUsd} USD`,
      formatLabel: 'Paperback / Kindle',
      coverImage: String(coverImage || ASSETS.bookBliss).trim(),
      amazonUrl: String(amazonUrl || OFFICIAL_LINKS.amazonBooks).trim(),
      pages: Number(pages) || 220,
      language: 'Amazon Store',
      publishedMonth: String(
        publishedMonth ||
          new Date().toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
          })
      ),
      excerpt: [String(description).trim()],
      chapters: ['Ch 1. Opening Teachings', 'Ch 2. Guided Daily Practice'],
    };

    store.books = mergeUniqueBooks(store.books, [newBook]);
    store.lastBookSyncAt = new Date().toISOString();
    writeStore(store);
    res.status(201).json({ books: store.books, book: newBook });
  });

  app.delete('/api/books/:id', (req, res) => {
    const store = readStore();
    store.books = store.books.filter((b) => b.id !== req.params.id);
    writeStore(store);
    res.json({ books: store.books });
  });

  // GROUP PROGRAMS & SUNDAY MEDITATION SCHEDULE API
  app.get('/api/programs', (_req, res) => {
    const store = readStore();
    res.json({ programs: store.programs });
  });

  app.put('/api/programs', (req, res) => {
    const { programs } = req.body || {};
    if (!Array.isArray(programs)) {
      res.status(400).json({ error: 'programs array is required.' });
      return;
    }
    const store = readStore();
    store.programs = programs;
    writeStore(store);
    res.json({ programs: store.programs });
  });

  // TESTIMONIALS, LIVE STUDENT STORIES & GOOGLE LISTING REVIEWS AUTO-SYNC API
  app.get('/api/testimonials', async (req, res) => {
    const store = readStore();
    const synced = await syncGoogleListingReviews(store, false);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      submittedStories: store.submittedStories,
      syncedGoogleReviews: synced.syncedGoogleReviews,
      googleListing: synced.googleListing,
      addedGoogleReviews: synced.addedCount,
      message: synced.message,
    });
  });

  app.post('/api/testimonials', (req, res) => {
    if (req.body?.botcheck === true || req.body?.botcheck === 'true') {
      res.status(400).json({ error: 'Spam verification failed.' });
      return;
    }
    const validation = validateTestimonialSubmission(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: (validation as { ok: false; error: string }).error });
      return;
    }

    const newStory = buildNewStudentStory(validation.data);
    const store = readStore();
    store.submittedStories = mergeUniqueStudentStories(
      store.submittedStories,
      [newStory]
    );
    writeStore(store);

    res.status(201).json({
      story: newStory,
      submittedStories: store.submittedStories,
    });
  });

  app.post('/api/google-reviews/sync', async (req, res) => {
    const store = readStore();
    const { feedUrl, clientPlaceSnapshot } = req.body || {};
    const override = typeof feedUrl === 'string' ? feedUrl : undefined;
    const synced = await syncGoogleListingReviews(store, true, override);

    if (clientPlaceSnapshot && typeof clientPlaceSnapshot === 'object') {
      const snap = clientPlaceSnapshot as {
        placeId?: unknown;
        displayName?: unknown;
        rating?: unknown;
        userRatingCount?: unknown;
        googleMapsURI?: unknown;
        reviews?: unknown;
      };
      const ratingNum = Number(snap.rating);
      const countNum = Number(snap.userRatingCount);
      if (Number.isFinite(ratingNum) && ratingNum >= 1 && ratingNum <= 5) {
        store.googleListing.rating = Number(ratingNum.toFixed(1));
      }
      if (Number.isFinite(countNum) && countNum >= 0 && countNum < 100000) {
        store.googleListing.userRatingCount = Math.round(countNum);
      }
      if (typeof snap.displayName === 'string' && snap.displayName.trim()) {
        store.googleListing.displayName = snap.displayName.trim().slice(0, 120);
      }
      if (
        typeof snap.googleMapsURI === 'string' &&
        isSafePublicHttpUrl(snap.googleMapsURI)
      ) {
        store.googleListing.placeUri = snap.googleMapsURI;
        store.googleListing.reviewsUri = snap.googleMapsURI;
      }
      if (Array.isArray(snap.reviews) && snap.reviews.length > 0) {
        const mapped = mapGooglePlaceReviewsToStories(
          snap.reviews.slice(0, 10) as GooglePlaceReviewRaw[],
          store.googleListing.reviewsUri || OFFICIAL_LINKS.googleListing
        );
        store.syncedGoogleReviews = mergeLiveGoogleReviews(
          store.syncedGoogleReviews,
          mapped
        );
      }
      store.googleListing.lastSyncedAt = new Date().toISOString();
      store.googleListing.syncSource = 'google-places-live';
      writeStore(store);

      res.setHeader('Cache-Control', 'no-store');
      res.json({
        googleListing: store.googleListing,
        syncedGoogleReviews: store.syncedGoogleReviews,
        addedCount: synced.addedCount,
        message: `Synced live with Google Listing (${store.googleListing.rating.toFixed(
          1
        )}★ · ${store.googleListing.userRatingCount} total reviews).`,
      });
      return;
    }

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      googleListing: synced.googleListing,
      syncedGoogleReviews: synced.syncedGoogleReviews,
      addedCount: synced.addedCount,
      message: synced.message,
    });
  });

  // GOOGLE MAPS RUNTIME CONFIG
  app.get('/api/maps/config', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ apiKey: resolveGoogleMapsApiKey() });
  });

  app.get('/api/health', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      geminiConfigured: Boolean(resolveGeminiApiKey()),
      mapsConfigured: Boolean(resolveGoogleMapsApiKey()),
    });
  });

  // LIVE AUTO EXCHANGE RATES (USD -> ALL WORLD CURRENCIES)
  let exchangeCache: {
    rate: number;
    rates: Record<string, number>;
    source: string;
    updatedAt: string;
    fetchedAtMs: number;
    fallback: boolean;
  } = {
    rate: 94,
    rates: { ...DEFAULT_USD_FX_RATES },
    source: 'Default baseline',
    updatedAt: new Date().toISOString(),
    fetchedAtMs: 0,
    fallback: true,
  };

  function sanitizeRatesMap(rawRates: Record<string, unknown>): Record<string, number> {
    const merged: Record<string, number> = { ...DEFAULT_USD_FX_RATES, USD: 1 };
    if (rawRates && typeof rawRates === 'object') {
      for (const [k, v] of Object.entries(rawRates)) {
        const code = k.trim().toUpperCase();
        const num = Number(v);
        if (/^[A-Z]{3}$/.test(code) && Number.isFinite(num) && num > 0) {
          merged[code] = Number(num.toFixed(6));
        }
      }
    }
    return merged;
  }

  async function fetchLiveUsdToInr(force = false) {
    const thirtyMinsMs = 30 * 60 * 1000;
    if (
      !force &&
      exchangeCache.fetchedAtMs > 0 &&
      Date.now() - exchangeCache.fetchedAtMs < thirtyMinsMs
    ) {
      return exchangeCache;
    }

    const providers = [
      {
        name: 'open.er-api.com',
        url: 'https://open.er-api.com/v6/latest/USD',
        extract: (json: Record<string, unknown>) =>
          (json.rates as Record<string, unknown>) || null,
      },
      {
        name: 'frankfurter.app',
        url: 'https://api.frankfurter.app/latest?from=USD',
        extract: (json: Record<string, unknown>) =>
          (json.rates as Record<string, unknown>) || null,
      },
    ];

    for (const provider of providers) {
      try {
        const response = await fetch(provider.url, {
          signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) continue;
        const json = (await response.json()) as Record<string, unknown>;
        const rawRates = provider.extract(json);
        const inrRate = rawRates ? Number(rawRates.INR) : NaN;
        if (rawRates && Number.isFinite(inrRate) && inrRate > 40 && inrRate < 250) {
          const rates = sanitizeRatesMap(rawRates);
          exchangeCache = {
            rate: Number(inrRate.toFixed(2)),
            rates,
            source: provider.name,
            updatedAt: new Date().toISOString(),
            fetchedAtMs: Date.now(),
            fallback: false,
          };
          return exchangeCache;
        }
      } catch {
        // Try next provider
      }
    }

    return exchangeCache;
  }

  app.get('/api/exchange-rate', async (req, res) => {
    const force = req.query.refresh === '1' || req.query.refresh === 'true';
    const data = await fetchLiveUsdToInr(force);
    res.json({
      base: 'USD',
      target: 'INR',
      rate: data.rate,
      rates: data.rates,
      source: data.source,
      updatedAt: data.updatedAt,
      fallback: data.fallback,
    });
  });

  // GEMINI AI HELPERS (SERVER-SIDE ONLY)
  const getGeminiClient = () => {
    const apiKey = resolveGeminiApiKey();
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY_MISSING');
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  const TEXT_MODEL_CHAIN = buildGeminiModelChain(
    [
      PRIMARY_GEMINI_TEXT_MODEL,
      FALLBACK_GEMINI_TEXT_MODEL,
      SECONDARY_GEMINI_TEXT_MODEL,
      TERTIARY_GEMINI_TEXT_MODEL,
    ],
    process.env.GEMINI_TEXT_MODEL
  );

  const TTS_MODEL_CHAIN = buildGeminiModelChain(
    [
      PRIMARY_GEMINI_TTS_MODEL,
      FALLBACK_GEMINI_TTS_MODEL,
      SECONDARY_GEMINI_TTS_MODEL,
    ],
    process.env.GEMINI_TTS_MODEL
  );

  const withTextModelFallback = <T,>(
    fn: (modelName: string) => Promise<T>
  ): Promise<T> =>
    runWithGeminiModelFallback(TEXT_MODEL_CHAIN, fn, {
      attemptsPerModel: 2,
      baseDelayMs: 300,
      attemptTimeoutMs: 12000,
      onFallback: (failedModel, nextModel, error) => {
        console.warn(
          `[Gemini] ${failedModel} unavailable (${formatGeminiApiError(error).status}); falling back to ${nextModel}.`
        );
      },
    });

  const withTtsModelFallback = <T,>(
    fn: (modelName: string) => Promise<T>
  ): Promise<T> =>
    runWithGeminiModelFallback(TTS_MODEL_CHAIN, fn, {
      attemptsPerModel: 2,
      baseDelayMs: 300,
      attemptTimeoutMs: 18000,
      onFallback: (failedModel, nextModel, error) => {
        console.warn(
          `[Gemini TTS] ${failedModel} unavailable (${formatGeminiApiError(error).status}); falling back to ${nextModel}.`
        );
      },
    });

  const ALLOWED_VOICES = new Set(['Kore', 'Zephyr', 'Charon', 'Puck', 'Fenrir']);


  const supportsSpeechMetadata = (modelName: string) =>
    modelName.startsWith('gemini-3.8');

  // 1. AI Help Chatbox
  app.post('/api/ai/chat', async (req, res) => {
    try {
      const { message, history, currentPath } = req.body || {};
      const userMessage = String(message || '').trim();
      if (!userMessage) {
        res.status(400).json({ error: 'Please enter a message.' });
        return;
      }

      const ai = getGeminiClient();
      const validHistory = normalizeGeminiChatHistory(history, 24);

      const parsed = await withTextModelFallback(async (modelName) => {
        const chat = ai.chats.create({
          model: modelName,
          history: validHistory,
          config: {
            systemInstruction: `${buildSanctuarySystemInstruction()}\n\nCurrent page viewed by user: ${String(currentPath || 'home')}.\nYou are a versatile general-purpose AI assistant and knowledgeable AtmaSaadhaan admissions guide. Answer any appropriate question substantively in the visitor’s language, including science, technology, everyday life, philosophy and comparisons with other institutes. Compare fairly on curriculum, credentials, teaching format, price and fit where known; distinguish facts from uncertainty, never fabricate competitor details or claim to have browsed the web. Ask for links or details when needed. Use reasoning and context to identify the visitor’s goals, answer first, then when relevant suggest a specific suitable course, session or consultation and a clear optional next step. Ask one useful follow-up question when appropriate; avoid repetitive sales pitches. Recommend relevant AtmaSaadhaan offerings only when genuinely useful; never pressure, invent details, diagnose or promise cures. For serious health concerns recommend appropriate professional help. Respond strictly in JSON matching the schema. Include up to 3 relevant portal route slugs in suggestedRoutePaths when helpful.`,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                reply: {
                  type: Type.STRING,
                  description:
                    'Substantive, accurate general-purpose answer and relevant optional admissions guidance in plain text (no markdown symbols like ** or #).',
                },
                suggestedRoutePaths: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description:
                    'Up to 3 exact portal route slugs such as yoga-ttc, pranayama, personal-sound-healing, programs-and-sunday-seva, contact-us.',
                },
              },
              required: ['reply', 'suggestedRoutePaths'],
            },

          },
        });
        const resp = await chat.sendMessage({ message: userMessage });
        const json = parseGeminiJsonResponse<{
          reply?: string;
          suggestedRoutePaths?: string[];
        }>(resp.text);
        if (!String(json.reply || '').trim()) {
          throw new Error('Empty response returned from Gemini.');
        }
        return json;
      });

      const replyText = String(parsed.reply || '').trim();
      const suggestedRoutes = resolveRouteChips(
        Array.isArray(parsed.suggestedRoutePaths)
          ? parsed.suggestedRoutePaths.map(String)
          : []
      );

      res.json({ reply: replyText, suggestedRoutes });
    } catch (err) {
      const mapped = formatGeminiApiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 2. AI Personalized Practice & Course Pathway Recommender
  app.post('/api/ai/recommend', async (req, res) => {
    try {
      const { intention, experience, dailyMinutes } = req.body || {};
      const cleanIntention = String(intention || '').trim();
      if (!cleanIntention) {
        res
          .status(400)
          .json({ error: 'Please share your spiritual or wellness intention.' });
        return;
      }

      const ai = getGeminiClient();
      const raw = await withTextModelFallback(async (modelName) => {
        const resp = await ai.models.generateContent({
          model: modelName,
          contents: `Seeker profile:\n- Primary Intention: ${cleanIntention}\n- Experience Level: ${String(experience || 'Beginner')}\n- Daily Time Available: ${String(dailyMinutes || '20 minutes')}\n\nRecommend the single best AtmaSaadhaan TTC course (exact route slug + best matching tier label), the single best 1-on-1 Personal Session (exact route slug), a short reason, a practical daily habit, and a Pranayama technique focus.`,
          config: {
            systemInstruction: buildSanctuarySystemInstruction(),
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                coursePath: {
                  type: Type.STRING,
                  description:
                    'Exact course route slug e.g. yoga-ttc, pranayama, meditation, reiki, chakra-healing, sound-healing, kundalini-yoga, kundalini-activation, mindfulness, yoga-nidra, swar-vigyan.',
                },
                tierLabel: {
                  type: Type.STRING,
                  description:
                    'Exact tier name such as 100hr, 200hr, 300hr, 500hr, Level 1, Level 2, Level 3, Grand Master.',
                },
                sessionPath: {
                  type: Type.STRING,
                  description: 'Exact 1-on-1 session route slug starting with personal-.',
                },
                reason: {
                  type: Type.STRING,
                  description:
                    'Warm 2-sentence explanation why this path fits the seeker.',
                },
                dailyPracticeTip: {
                  type: Type.STRING,
                  description:
                    'One concrete daily sadhana routine fitting their daily time.',
                },
                pranayamaFocus: {
                  type: Type.STRING,
                  description:
                    'Specific Pranayama or mindfulness exercise name and gentle duration.',
                },
              },
              required: [
                'coursePath',
                'tierLabel',
                'sessionPath',
                'reason',
                'dailyPracticeTip',
                'pranayamaFocus',
              ],
            },

          },
        });
        const json = parseGeminiJsonResponse<Record<string, unknown>>(resp.text);
        if (!json || typeof json !== 'object' || Object.keys(json).length === 0) {
          throw new Error('Empty response returned from Gemini.');
        }
        return json;
      });

      const recommendation = sanitizeRecommendationPayload(raw);
      res.json({ recommendation });
    } catch (err) {
      const mapped = formatGeminiApiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 3. AI Guided Meditation & Sankalpa TTS Audio Generator
  app.post('/api/ai/meditation-audio', async (req, res) => {
    try {
      const { focus, practiceType, voiceName, durationLabel } = req.body || {};
      const cleanFocus = String(focus || 'Deep Rest & Inner Peace').trim();
      const cleanPractice = String(
        practiceType || 'Yoga Nidra & Breathwork'
      ).trim();
      const chosenVoice = ALLOWED_VOICES.has(String(voiceName || ''))
        ? String(voiceName)
        : 'Kore';
      const wordTarget = String(durationLabel || '').includes('Extended')
        ? '120 and 150 words'
        : String(durationLabel || '').includes('Short')
        ? '45 and 60 words'
        : '75 and 100 words';

      const ai = getGeminiClient();

      // Step 1: Craft serene meditation script
      const parsedScript = await withTextModelFallback(async (modelName) => {
        const resp = await ai.models.generateContent({
          model: modelName,
          contents: `Create a calm, soothing ${cleanPractice} guided script focused on "${cleanFocus}" in the gentle yogic spirit of AtmaSaadhaan. Keep it between ${wordTarget}. Write pure spoken words with gentle commas and pauses—no headings, no stage brackets, no markdown, and no bullet points.`,
          config: {
            systemInstruction:
              'You are a peaceful yogic meditation guide writing spoken relaxation scripts. Return JSON with title and script.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                script: { type: Type.STRING },
              },
              required: ['title', 'script'],
            },

          },
        });
        const json = parseGeminiJsonResponse<{
          title?: string;
          script?: string;
        }>(resp.text);
        if (!String(json.script || '').trim()) {
          throw new Error(
            'Empty response returned from Gemini while composing meditation script.'
          );
        }
        return json;
      });
      const title =
        String(parsedScript.title || '').trim() ||
        `${cleanPractice} — ${cleanFocus}`;
      const script = String(parsedScript.script || '').trim();

      // Step 2: Synthesize WAV audio via TTS model chain
      const normalizedAudio = await withTtsModelFallback(async (modelName) => {
        const ttsResp = await ai.models.generateContent({
          model: modelName,
          contents: [
            {
              role: 'user',
              parts: [
                supportsSpeechMetadata(modelName)
                  ? {
                      text: script,
                      speechMetadata: {
                        style: 'Calm, warm, unhurried spiritual meditation guide',
                      },
                    }
                  : {
                      text: `Speak calmly and slowly in a serene spiritual meditation guide tone: ${script}`,
                    },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: chosenVoice },
              },
            },
          },
        });

        const inlineData =
          ttsResp.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        const rawAudioBase64 = inlineData?.data;
        if (!rawAudioBase64) {
          throw new Error(
            'Empty response returned from Gemini audio synthesis.'
          );
        }
        return ensureWavAudioBase64(rawAudioBase64, inlineData?.mimeType);
      });

      res.json({
        title,
        script,
        audioBase64: normalizedAudio.audioBase64,
        mimeType: normalizedAudio.mimeType,
        voiceName: chosenVoice,
      });
    } catch (err) {
      const mapped = formatGeminiApiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 4. AI Text-to-Speech Reader for Chat Responses & Guided Snippets
  app.post('/api/ai/tts', async (req, res) => {
    try {
      const { text, voiceName } = req.body || {};
      const cleanText = String(text || '').trim().slice(0, 1200);
      if (!cleanText) {
        res.status(400).json({ error: 'Text is required for audio synthesis.' });
        return;
      }

      const chosenVoice = ALLOWED_VOICES.has(String(voiceName || ''))
        ? String(voiceName)
        : 'Kore';

      const ai = getGeminiClient();
      const normalizedAudio = await withTtsModelFallback(async (modelName) => {
        const ttsResp = await ai.models.generateContent({
          model: modelName,
          contents: [
            {
              role: 'user',
              parts: [
                supportsSpeechMetadata(modelName)
                  ? {
                      text: cleanText,
                      speechMetadata: {
                        style: 'Warm, calm, reassuring spiritual guide',
                      },
                    }
                  : {
                      text: `Speak warmly and calmly as a reassuring spiritual guide: ${cleanText}`,
                    },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: chosenVoice },
              },
            },
          },
        });

        const inlineData =
          ttsResp.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        const rawAudioBase64 = inlineData?.data;
        if (!rawAudioBase64) {
          throw new Error(
            'Empty response returned from Gemini audio synthesis.'
          );
        }
        return ensureWavAudioBase64(rawAudioBase64, inlineData?.mimeType);
      });

      res.json({
        audioBase64: normalizedAudio.audioBase64,
        mimeType: normalizedAudio.mimeType,
        voiceName: chosenVoice,
      });
    } catch (err) {
      const mapped = formatGeminiApiError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // 5. EMAIL NOTIFICATION API
  const resolveRecipientEmail = () =>
    sanitizeEmailHeader(
      process.env.NOTIFICATION_RECIPIENT_EMAIL || OWNER_NOTIFICATION_EMAIL,
      160
    ) || OWNER_NOTIFICATION_EMAIL;

  const isResendConfigured = () => {
    const resendKey = (process.env.RESEND_API_KEY || '').trim();
    return Boolean(resendKey && resendKey !== 'MY_RESEND_API_KEY');
  };

  const isSmtpConfigured = () => {
    const gmailPass = (
      process.env.GMAIL_APP_PASSWORD ||
      process.env.SMTP_PASS ||
      ''
    ).trim();
    const smtpUser = (
      process.env.GMAIL_SMTP_USER ||
      process.env.SMTP_USER ||
      resolveRecipientEmail()
    ).trim();
    return Boolean(
      gmailPass && gmailPass !== 'MY_GMAIL_APP_PASSWORD' && smtpUser
    );
  };

  const getServerEmailStatus = () => {
    const smtpHost = (process.env.SMTP_HOST || '').trim();
    if (isResendConfigured()) {
      return {
        configured: true,
        mode: 'resend' as const,
        providerLabel: isSmtpConfigured()
          ? 'Resend Email API (with SMTP fallback)'
          : 'Resend Email API',
      };
    }
    if (isSmtpConfigured()) {
      return {
        configured: true,
        mode: 'smtp' as const,
        providerLabel: smtpHost
          ? `SMTP (${smtpHost})`
          : 'Gmail SMTP (App Password)',
      };
    }
    return {
      configured: false,
      mode: 'gmail_oauth_queue' as const,
      providerLabel: 'Gmail Workspace Integration (OAuth)',
    };
  };

  interface DispatchOutcome {
    ok: boolean;
    provider: string;
    fromAddress?: string;
    statusCode?: number;
    message: string;
    serverResponse: string;
    authExpired?: boolean;
  }

  async function sendViaResendApi(
    event: NotificationEvent
  ): Promise<DispatchOutcome> {
    const apiKey = (process.env.RESEND_API_KEY || '').trim();
    const primaryFrom = resolveResendFromAddress(
      process.env.RESEND_FROM_EMAIL,
      process.env.SMTP_FROM_EMAIL
    );
    const { subject, textBody, htmlBody } = formatNotificationEmailContent(event);

    const postToResend = async (fromAddr: string) => {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [event.recipientEmail],
          reply_to: sanitizeEmailHeader(event.email, 160),
          subject,
          html: htmlBody,
          text: textBody,
        }),
        signal: AbortSignal.timeout(9000),
      });
      const rawText = await response.text().catch(() => '');
      return { response, rawText, fromAddr };
    };

    let attempt = await postToResend(primaryFrom);

    if (
      !attempt.response.ok &&
      attempt.response.status === 403 &&
      primaryFrom !== DEFAULT_RESEND_FROM &&
      /domain is not verified|not verified/i.test(attempt.rawText)
    ) {
      attempt = await postToResend(DEFAULT_RESEND_FROM);
    }

    if (attempt.response.ok) {
      let messageId = '';
      try {
        const parsed = JSON.parse(attempt.rawText) as { id?: string };
        if (parsed?.id) messageId = parsed.id;
      } catch {
        // Ignore JSON parse
      }
      return {
        ok: true,
        provider: 'Resend Email API',
        fromAddress: attempt.fromAddr,
        statusCode: attempt.response.status,
        message: messageId
          ? `Email sent automatically via Resend (ID: ${messageId}) to ${event.recipientEmail}.`
          : `Email sent automatically via Resend to ${event.recipientEmail}.`,
        serverResponse: attempt.rawText || '{"status":"sent"}',
      };
    }

    let parsedMsg = attempt.rawText;
    try {
      const jsonErr = JSON.parse(attempt.rawText) as { message?: string };
      if (jsonErr?.message) parsedMsg = jsonErr.message;
    } catch {
      // keep rawText
    }

    return {
      ok: false,
      provider: 'Resend Email API',
      fromAddress: attempt.fromAddr,
      statusCode: attempt.response.status,
      message: `Resend Email API (${attempt.response.status}): ${parsedMsg}`,
      serverResponse: attempt.rawText || `HTTP ${attempt.response.status}`,
    };
  }

  async function sendViaNodemailerSmtp(
    event: NotificationEvent
  ): Promise<DispatchOutcome> {
    const recipient = resolveRecipientEmail();
    const smtpHost = (process.env.SMTP_HOST || '').trim();
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = (
      process.env.GMAIL_SMTP_USER ||
      process.env.SMTP_USER ||
      recipient
    ).trim();
    const smtpPass = (
      process.env.GMAIL_APP_PASSWORD ||
      process.env.SMTP_PASS ||
      ''
    ).trim();
    const fromAddr = sanitizeEmailHeader(
      process.env.SMTP_FROM_EMAIL || smtpUser,
      180
    );
    const providerName = smtpHost
      ? `SMTP (${smtpHost})`
      : 'Gmail SMTP (App Password)';

    try {
      const transporter = smtpHost
        ? nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: smtpPort === 465,
            auth: { user: smtpUser, pass: smtpPass },
          })
        : nodemailer.createTransport({
            service: 'gmail',
            auth: { user: smtpUser, pass: smtpPass },
          });

      const { subject, textBody, htmlBody } = formatNotificationEmailContent(event);
      const info = await transporter.sendMail({
        from: `"AtmaSaadhaan Alerts" <${fromAddr}>`,
        to: event.recipientEmail,
        replyTo: sanitizeEmailHeader(event.email, 160),
        subject,
        text: textBody,
        html: htmlBody,
      });

      return {
        ok: true,
        provider: providerName,
        fromAddress: fromAddr,
        statusCode: 250,
        message: `Email sent automatically via ${providerName} to ${event.recipientEmail}.`,
        serverResponse: JSON.stringify({
          messageId: info.messageId,
          accepted: info.accepted,
          response: info.response,
        }),
      };
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      return {
        ok: false,
        provider: providerName,
        fromAddress: fromAddr,
        statusCode: 500,
        message: `${providerName} error: ${errMsg}`,
        serverResponse: errMsg,
      };
    }
  }

  async function sendViaGmailOAuthToken(
    event: NotificationEvent,
    accessToken: string
  ): Promise<DispatchOutcome> {
    const { subject, textBody, htmlBody } = formatNotificationEmailContent(event);
    const rawMime = buildRawGmailMimeMessage({
      to: event.recipientEmail,
      from: event.recipientEmail,
      replyTo: event.email,
      subject,
      textBody,
      htmlBody,
    });

    const gmailRes = await fetch(
      'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ raw: rawMime }),
        signal: AbortSignal.timeout(9000),
      }
    );
    const rawText = await gmailRes.text().catch(() => '');

    if (gmailRes.status === 401 || gmailRes.status === 403) {
      return {
        ok: false,
        provider: 'Connected Gmail API',
        statusCode: gmailRes.status,
        authExpired: true,
        message: 'Gmail token expired or lacks send permission.',
        serverResponse: rawText || `HTTP ${gmailRes.status}`,
      };
    }

    if (!gmailRes.ok) {
      return {
        ok: false,
        provider: 'Connected Gmail API',
        statusCode: gmailRes.status,
        message: `Gmail send failed (${gmailRes.status}): ${rawText.slice(0, 200)}`,
        serverResponse: rawText || `HTTP ${gmailRes.status}`,
      };
    }

    return {
      ok: true,
      provider: 'Connected Gmail API',
      fromAddress: event.recipientEmail,
      statusCode: gmailRes.status,
      message: `Delivered via Gmail to ${event.recipientEmail}.`,
      serverResponse: rawText || '{"status":"sent"}',
    };
  }

  async function dispatchServerEmailWithFallback(
    event: NotificationEvent
  ): Promise<DispatchOutcome | null> {
    const errors: DispatchOutcome[] = [];

    if (isResendConfigured()) {
      try {
        const resendRes = await sendViaResendApi(event);
        if (resendRes.ok) return resendRes;
        errors.push(resendRes);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        errors.push({
          ok: false,
          provider: 'Resend Email API',
          statusCode: 500,
          message: `Resend Email API request error: ${msg}`,
          serverResponse: msg,
        });
      }
    }

    if (isSmtpConfigured()) {
      const smtpRes = await sendViaNodemailerSmtp(event);
      if (smtpRes.ok) return smtpRes;
      errors.push(smtpRes);
    }

    if (errors.length === 0) return null;
    if (errors.length === 1) return errors[0];

    return {
      ok: false,
      provider: errors.map((e) => e.provider).join(' -> '),
      fromAddress: errors[errors.length - 1].fromAddress,
      statusCode: errors[0].statusCode,
      message: errors.map((e) => e.message).join(' | '),
      serverResponse: errors
        .map((e) => `${e.provider}: ${e.serverResponse}`)
        .join('\n'),
    };
  }

  function recordEmailAttemptLog(
    store: PortalStore,
    event: NotificationEvent,
    params: {
      provider: string;
      fromAddress?: string;
      status: EmailAttemptLog['status'];
      statusCode?: number;
      message: string;
      serverResponse: string;
      isTest?: boolean;
    }
  ): EmailAttemptLog {
    const { subject } = formatNotificationEmailContent(event);
    const logEntry: EmailAttemptLog = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      eventId: event.id,
      category: event.category,
      recipientEmail: event.recipientEmail,
      senderName: event.fullName,
      senderEmail: event.email,
      subject,
      provider: params.provider,
      fromAddress: params.fromAddress,
      status: params.status,
      statusCode: params.statusCode,
      message: params.message,
      serverResponse: params.serverResponse.slice(0, 2000),
      isTest: Boolean(params.isTest),
      createdAt: new Date().toISOString(),
    };
    store.emailLogs = [logEntry, ...(store.emailLogs || [])].slice(0, 100);
    return logEntry;
  }

  const guideEmailCooldown = new Map<string, number>();
  app.post('/api/ai/guide-record', async (req, res) => {
    const { profile, messages, consent } = req.body || {};
    const name = String(profile?.name || '').trim().slice(0, 120);
    const country = String(profile?.country || '').trim().slice(0, 100);
    const phone = String(profile?.phone || '').trim().slice(0, 40);
    const email = String(profile?.email || '').trim().slice(0, 160);
    if (consent !== true || !name || !country || !/^[+0-9 ()-]{7,40}$/.test(phone) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !Array.isArray(messages)) {
      return res.status(400).json({error:'Please provide valid contact details and consent.'});
    }
    const key = req.ip || 'unknown';
    const now = Date.now();
    for (const [k,v] of guideEmailCooldown) if (now-v > 60000) guideEmailCooldown.delete(k);
    if (guideEmailCooldown.has(key)) return res.status(429).json({error:'Please wait one minute before retrying.'});
    guideEmailCooldown.set(key, now);
    const transcript = messages.slice(-100).map((m: any) => (m?.role === 'user' ? 'Visitor: ' : 'Guide: ') + String(m?.text || '').slice(0,4000)).join('\n\n').slice(0,60000);
    const body = ['AtmaSaadhaan Guide conversation', 'Name: '+name, 'Country: '+country, 'Phone: '+phone, 'Email: '+email, 'Consent: confirmed', 'Date: '+new Date().toISOString(), '', transcript].join('\n');
    try {
      if (isResendConfigured()) {
        const r = await fetch('https://api.resend.com/emails', {method:'POST', headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'}, body:JSON.stringify({from:resolveResendFromAddress(process.env.RESEND_FROM_EMAIL,process.env.SMTP_FROM_EMAIL),to:['AtmaSaadhaan@gmail.com'],subject:'AtmaSaadhaan Guide conversation',text:body}),signal:AbortSignal.timeout(12000)});
        if (r.ok) return res.json({ok:true});
        console.warn('Guide email Resend rejected:', r.status);
      }
    } catch { console.warn('Guide email Resend request failed'); }
    try {
      if (isSmtpConfigured()) {
        const user = process.env.GMAIL_SMTP_USER || process.env.SMTP_USER || resolveRecipientEmail();
        const pass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;
        const port = Number(process.env.SMTP_PORT || 465);
        const transport = nodemailer.createTransport(process.env.SMTP_HOST ? {host:process.env.SMTP_HOST,port,secure:port===465,auth:{user,pass}} : {service:'gmail',auth:{user,pass}});
        await transport.sendMail({from:process.env.SMTP_FROM_EMAIL || user,to:'AtmaSaadhaan@gmail.com',subject:'AtmaSaadhaan Guide conversation',text:body});
        return res.json({ok:true});
      }
    } catch (err) { console.warn('Guide SMTP delivery failed:', (err as {code?:string})?.code || 'unknown'); }
    guideEmailCooldown.delete(key);
    return res.status(503).json({error:'Conversation delivery unavailable. Please retry before closing.'});
  });

  app.get('/api/notifications/events', (_req, res) => {
    const store = readStore();
    const status = getServerEmailStatus();
    const pendingCount = store.notifications.filter(
      (n) =>
        n.deliveryStatus === 'pending_gmail_dispatch' ||
        n.deliveryStatus === 'failed'
    ).length;
    const sentCount = store.notifications.filter(
      (n) =>
        n.deliveryStatus === 'sent_server_email' ||
        n.deliveryStatus === 'sent_gmail_oauth'
    ).length;

    res.json({
      recipientEmail: resolveRecipientEmail(),
      serverEmailConfigured: status.configured,
      providerLabel: status.providerLabel,
      pendingCount,
      sentCount,
      events: store.notifications,
      emailLogs: store.emailLogs || [],
      lastAttempt: getLastEmailAttempt(store.emailLogs || []),
    });
  });

  const emailMxCache = new Map<
    string,
    { expiresAt: number; result: EmailValidationResult }
  >();

  async function verifyEmailDomainMx(
    rawEmail: string
  ): Promise<EmailValidationResult> {
    const strict = validateEmailAddressStrict(rawEmail);
    if (!strict.valid) {
      return strict;
    }

    const clean = normalizeEmailInput(rawEmail);
    const domain = clean.split('@')[1] || '';
    if (!domain) {
      return {
        valid: false,
        reason: 'syntax',
        error: 'Please check your email address.',
      };
    }

    if (KNOWN_VALID_EMAIL_DOMAINS.has(domain)) {
      return { valid: true };
    }

    const cached = emailMxCache.get(domain);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.result;
    }

    const withTimeout = <T,>(promise: Promise<T>, ms: number): Promise<T> =>
      Promise.race([
        promise,
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error('DNS_TIMEOUT')), ms)
        ),
      ]);

    let result: EmailValidationResult = { valid: true };
    try {
      const mxRecords = await withTimeout(dns.resolveMx(domain), 3200);
      if (Array.isArray(mxRecords) && mxRecords.length > 0) {
        result = { valid: true };
      } else {
        const aRecords = await withTimeout(dns.resolve4(domain), 2000).catch(
          () => []
        );
        if (!Array.isArray(aRecords) || aRecords.length === 0) {
          result = {
            valid: false,
            reason: 'no_mx',
            error: `Please check your email address — no mail server was found for "@${domain}".`,
          };
        }
      }
    } catch (err) {
      const code = String(
        (err as { code?: string; message?: string })?.code ||
          (err as { message?: string })?.message ||
          ''
      ).toUpperCase();
      if (
        code === 'ENOTFOUND' ||
        code === 'ENODATA' ||
        code === 'NXDOMAIN' ||
        code === 'EREFUSED'
      ) {
        if (code === 'ENODATA') {
          const aRecords = await withTimeout(dns.resolve4(domain), 1800).catch(
            () => []
          );
          if (!Array.isArray(aRecords) || aRecords.length === 0) {
            result = {
              valid: false,
              reason: 'no_mx',
              error: `Please check your email address — "@${domain}" cannot receive emails.`,
            };
          }
        } else {
          result = {
            valid: false,
            reason: 'no_mx',
            error: `Please check your email address — domain "@${domain}" does not exist or cannot receive emails.`,
          };
        }
      }
    }

    emailMxCache.set(domain, {
      expiresAt: Date.now() + 20 * 60 * 1000,
      result,
    });
    return result;
  }

  app.post('/api/validate-email', async (req, res) => {
    const email = String(req.body?.email || '');
    const result = await verifyEmailDomainMx(email);
    res.json(result);
  });

  app.post('/api/registration-document-email', async (req, res) => {
    const {document, dataBase64, referenceCode, fullName, email, itemTitle} = req.body || {};
    const mime = String(document?.mimeType || '').toLowerCase();
    const filename = path.basename(String(document?.originalName || 'document')).replace(/[^\w. ()-]/g,'_').slice(0,140);
    const encoded = String(dataBase64 || '');
    if (!ALLOWED_SADHAK_MIME_TYPES[mime] || encoded.length > 4194304 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded) || !/^ATMA-\d{6}$/.test(String(referenceCode)) || !fullName || !email) return res.status(400).json({error:'Invalid registration document.'});
    const buffer = Buffer.from(encoded,'base64');
    if (!buffer.length || buffer.length > 3*1024*1024 || !hasValidFileSignature(buffer,mime)) return res.status(400).json({error:'Invalid document contents.'});
    const subject = 'TTC registration document — '+referenceCode;
    const body = ['Registration: '+referenceCode,'Applicant: '+String(fullName).slice(0,160),'Email: '+String(email).slice(0,160),'Course: '+String(itemTitle || '').slice(0,240),'Document: '+String(document.slotLabel || '').slice(0,160)].join('\n');
    const to = 'AtmaSaadhaan@gmail.com';
    if (isResendConfigured()) {
      try {
        const from = resolveResendFromAddress(process.env.RESEND_FROM_EMAIL,process.env.SMTP_FROM_EMAIL);
        for (const sender of [...new Set([from,DEFAULT_RESEND_FROM])]) {
          const r = await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:sender,to:[to],subject,text:body,attachments:[{filename,content:encoded}]}),signal:AbortSignal.timeout(9000)});
          if(r.ok) return res.json({ok:true});
          if(r.status!==403) break;
        }
      } catch { console.warn('Registration attachment Resend request failed'); }
    }
    if (isSmtpConfigured()) {
      try {
        const user = process.env.GMAIL_SMTP_USER || process.env.SMTP_USER || resolveRecipientEmail();
        const pass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;
        const port = Number(process.env.SMTP_PORT || 465);
        const transport = nodemailer.createTransport(process.env.SMTP_HOST ? {host:process.env.SMTP_HOST,port,secure:port===465,auth:{user,pass}} : {service:'gmail',auth:{user,pass}});
        await transport.sendMail({from:process.env.SMTP_FROM_EMAIL || user,to,subject,text:body,attachments:[{filename,content:buffer,contentType:mime}]});
        return res.json({ok:true});
      } catch { console.warn('Registration attachment SMTP request failed'); }
    }
    return res.status(503).json({error:'Document email delivery failed. Please retry.'});
  });

  app.post('/api/notifications/events', async (req, res) => {
    if (req.body?.botcheck === true || req.body?.botcheck === 'true') {
      res.status(400).json({ error: 'Spam verification failed.' });
      return;
    }
    const validation = validateNotificationPayload(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: (validation as { ok: false; error: string }).error });
      return;
    }

    const emailCheck = await verifyEmailDomainMx(validation.payload.email);
    if (!emailCheck.valid) {
      res.status(400).json({
        error:
          emailCheck.error ||
          'Please check your email address — this email cannot receive confirmations.',
        suggestion: emailCheck.suggestion,
      });
      return;
    }

    const recipientEmail = resolveRecipientEmail();
    const payload = validation.payload;
    const nowIso = new Date().toISOString();
    const event: NotificationEvent = {
      ...payload,
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      recipientEmail,
      deliveryStatus: 'pending_gmail_dispatch',
      deliveryChannel: 'Gmail Notification Desk',
      deliveryMessage: `Saved and queued for ${recipientEmail}.`,
      createdAt: nowIso,
    };

    const serverStatus = getServerEmailStatus();
    const authHeader = String(req.headers.authorization || '').trim();
    const bearerToken = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';

    let attemptLog: EmailAttemptLog | null = null;
    const store = readStore();

    const serverOutcome = await dispatchServerEmailWithFallback(event);
    if (serverOutcome) {
      if (serverOutcome.ok) {
        event.deliveryStatus = 'sent_server_email';
        event.deliveryChannel = serverOutcome.provider;
        event.deliveryMessage = serverOutcome.message;
        event.deliveredAt = new Date().toISOString();
        attemptLog = recordEmailAttemptLog(store, event, {
          provider: serverOutcome.provider,
          fromAddress: serverOutcome.fromAddress,
          status: 'success',
          statusCode: serverOutcome.statusCode,
          message: serverOutcome.message,
          serverResponse: serverOutcome.serverResponse,
        });
      } else if (bearerToken) {
        const gmailResult = await sendViaGmailOAuthToken(event, bearerToken);
        if (gmailResult.ok) {
          event.deliveryStatus = 'sent_gmail_oauth';
          event.deliveryChannel = gmailResult.provider;
          event.deliveryMessage = gmailResult.message;
          event.deliveredAt = new Date().toISOString();
          attemptLog = recordEmailAttemptLog(store, event, {
            provider: gmailResult.provider,
            fromAddress: gmailResult.fromAddress,
            status: 'success',
            statusCode: gmailResult.statusCode,
            message: gmailResult.message,
            serverResponse: gmailResult.serverResponse,
          });
        } else {
          event.deliveryStatus = 'failed';
          event.deliveryChannel = serverOutcome.provider;
          event.deliveryMessage = serverOutcome.message;
          attemptLog = recordEmailAttemptLog(store, event, {
            provider: serverOutcome.provider,
            fromAddress: serverOutcome.fromAddress,
            status: 'failed',
            statusCode: serverOutcome.statusCode,
            message: serverOutcome.message,
            serverResponse: serverOutcome.serverResponse,
          });
        }
      } else {
        event.deliveryStatus = 'failed';
        event.deliveryChannel = serverOutcome.provider;
        event.deliveryMessage = serverOutcome.message;
        attemptLog = recordEmailAttemptLog(store, event, {
          provider: serverOutcome.provider,
          fromAddress: serverOutcome.fromAddress,
          status: 'failed',
          statusCode: serverOutcome.statusCode,
          message: serverOutcome.message,
          serverResponse: serverOutcome.serverResponse,
        });
      }
    } else if (bearerToken) {
      const gmailResult = await sendViaGmailOAuthToken(event, bearerToken);
      if (gmailResult.ok) {
        event.deliveryStatus = 'sent_gmail_oauth';
        event.deliveryChannel = gmailResult.provider;
        event.deliveryMessage = gmailResult.message;
        event.deliveredAt = new Date().toISOString();
        attemptLog = recordEmailAttemptLog(store, event, {
          provider: gmailResult.provider,
          fromAddress: gmailResult.fromAddress,
          status: 'success',
          statusCode: gmailResult.statusCode,
          message: gmailResult.message,
          serverResponse: gmailResult.serverResponse,
        });
      } else {
        event.deliveryStatus = 'failed';
        event.deliveryChannel = gmailResult.provider;
        event.deliveryMessage = gmailResult.message;
        attemptLog = recordEmailAttemptLog(store, event, {
          provider: gmailResult.provider,
          fromAddress: gmailResult.fromAddress,
          status: 'failed',
          statusCode: gmailResult.statusCode,
          message: gmailResult.message,
          serverResponse: gmailResult.serverResponse,
        });
      }
    } else {
      attemptLog = recordEmailAttemptLog(store, event, {
        provider: serverStatus.providerLabel,
        status: 'queued',
        message: `Saved and queued for ${recipientEmail} (Sign in with Google or configure RESEND_API_KEY / GMAIL_APP_PASSWORD).`,
        serverResponse: 'No server email provider or Gmail OAuth token active.',
      });
    }

    store.notifications = [event, ...store.notifications].slice(0, 200);
    writeStore(store);

    res.status(201).json({
      saved: true,
      event,
      attemptLog,
      serverEmailConfigured: serverStatus.configured,
    });
  });

  app.post('/api/notifications/test-connection', async (req, res) => {
    const recipientEmail = resolveRecipientEmail();
    const serverStatus = getServerEmailStatus();
    const authHeader = String(req.headers.authorization || '').trim();
    const bearerToken = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';

    const testEvent: NotificationEvent = {
      id: `test-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      category: 'enquiry',
      fullName: 'AtmaSaadhaan Connection Check',
      email: recipientEmail,
      subjectTopic: 'SMTP / Email API Test Connection',
      notes: `Automated diagnostic test triggered from SeekerDrawer EmailLogs at ${new Date().toISOString()} to verify email delivery to ${recipientEmail}.`,
      recipientEmail,
      deliveryStatus: 'pending_gmail_dispatch',
      deliveryChannel: serverStatus.providerLabel,
      deliveryMessage: 'Testing connection...',
      createdAt: new Date().toISOString(),
    };

    const store = readStore();
    let outcome = await dispatchServerEmailWithFallback(testEvent);

    if (!outcome && bearerToken) {
      outcome = await sendViaGmailOAuthToken(testEvent, bearerToken);
    }

    if (!outcome) {
      const msg =
        'No server email provider configured (RESEND_API_KEY or GMAIL_APP_PASSWORD missing) and no active Gmail OAuth token.';
      testEvent.deliveryStatus = 'failed';
      testEvent.deliveryMessage = msg;
      const attemptLog = recordEmailAttemptLog(store, testEvent, {
        provider: serverStatus.providerLabel,
        status: 'failed',
        statusCode: 400,
        message: msg,
        serverResponse: msg,
        isTest: true,
      });
      store.notifications = [testEvent, ...store.notifications].slice(0, 200);
      writeStore(store);
      res.json({
        ok: false,
        provider: serverStatus.providerLabel,
        recipientEmail,
        statusCode: 400,
        message: msg,
        serverResponse: msg,
        attemptLog,
        event: testEvent,
        emailLogs: store.emailLogs,
      });
      return;
    }

    if (outcome.ok) {
      testEvent.deliveryStatus =
        outcome.provider === 'Connected Gmail API'
          ? 'sent_gmail_oauth'
          : 'sent_server_email';
      testEvent.deliveryChannel = outcome.provider;
      testEvent.deliveryMessage = outcome.message;
      testEvent.deliveredAt = new Date().toISOString();
    } else {
      testEvent.deliveryStatus = 'failed';
      testEvent.deliveryChannel = outcome.provider;
      testEvent.deliveryMessage = outcome.message;
    }

    const attemptLog = recordEmailAttemptLog(store, testEvent, {
      provider: outcome.provider,
      fromAddress: outcome.fromAddress,
      status: outcome.ok ? 'success' : 'failed',
      statusCode: outcome.statusCode,
      message: outcome.message,
      serverResponse: outcome.serverResponse,
      isTest: true,
    });
    store.notifications = [testEvent, ...store.notifications].slice(0, 200);
    writeStore(store);

    let parsedServerResponse: unknown = outcome.serverResponse;
    try {
      parsedServerResponse = JSON.parse(outcome.serverResponse);
    } catch {
      // keep raw string
    }

    res.json({
      ok: outcome.ok,
      provider: outcome.provider,
      recipientEmail,
      fromAddress: outcome.fromAddress,
      statusCode: outcome.statusCode,
      message: outcome.message,
      serverResponse: parsedServerResponse,
      rawServerResponse: outcome.serverResponse,
      attemptLog,
      event: testEvent,
      emailLogs: store.emailLogs,
    });
  });

  app.post('/api/notifications/dispatch-gmail', async (req, res) => {
    const authHeader = String(req.headers.authorization || '').trim();
    const accessToken = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : '';

    if (!accessToken) {
      res.status(401).json({
        authExpired: true,
        error: 'Google sign-in is required to dispatch alerts via Gmail.',
      });
      return;
    }

    const store = readStore();
    const requestedIds = Array.isArray(req.body?.eventIds)
      ? req.body.eventIds.map(String)
      : null;

    const targetEvents = store.notifications.filter((ev) =>
      requestedIds
        ? requestedIds.includes(ev.id)
        : ev.deliveryStatus === 'pending_gmail_dispatch' ||
          ev.deliveryStatus === 'failed'
    );

    if (targetEvents.length === 0) {
      res.json({
        dispatchedCount: 0,
        failedCount: 0,
        message: 'All notification alerts have already been delivered.',
        events: store.notifications,
        emailLogs: store.emailLogs || [],
      });
      return;
    }

    let dispatchedCount = 0;
    let failedCount = 0;

    for (const ev of targetEvents) {
      const result = await sendViaGmailOAuthToken(ev, accessToken);
      if (result.authExpired) {
        recordEmailAttemptLog(store, ev, {
          provider: result.provider,
          status: 'failed',
          statusCode: result.statusCode,
          message: result.message,
          serverResponse: result.serverResponse,
        });
        writeStore(store);
        res.status(401).json({
          authExpired: true,
          error: result.message,
          dispatchedCount,
          events: store.notifications,
          emailLogs: store.emailLogs || [],
        });
        return;
      }
      if (result.ok) {
        ev.deliveryStatus = 'sent_gmail_oauth';
        ev.deliveryChannel = 'Connected Gmail API';
        ev.deliveryMessage = `Sent via Gmail to ${ev.recipientEmail}.`;
        ev.deliveredAt = new Date().toISOString();
        recordEmailAttemptLog(store, ev, {
          provider: result.provider,
          fromAddress: result.fromAddress,
          status: 'success',
          statusCode: result.statusCode,
          message: ev.deliveryMessage,
          serverResponse: result.serverResponse,
        });
        dispatchedCount += 1;
      } else {
        ev.deliveryStatus = 'failed';
        ev.deliveryMessage = result.message || 'Failed to send via Gmail.';
        recordEmailAttemptLog(store, ev, {
          provider: result.provider,
          status: 'failed',
          statusCode: result.statusCode,
          message: ev.deliveryMessage,
          serverResponse: result.serverResponse,
        });
        failedCount += 1;
      }
    }

    writeStore(store);
    res.json({
      dispatchedCount,
      failedCount,
      message:
        dispatchedCount > 0
          ? `Sent ${dispatchedCount} alert(s) to ${resolveRecipientEmail()} via Gmail.`
          : 'No alerts were dispatched.',
      events: store.notifications,
      emailLogs: store.emailLogs || [],
    });
  });

  // 6. WORLDWIDE ASTROLOGY BIRTHPLACE GEOCODING
  const birthPlaceCache = new Map<
    string,
    { expiresAt: number; rawPhoton: unknown; rawNominatim: unknown; rawOpenMeteo: unknown }
  >();

  app.get('/api/geocode/birthplace', async (req, res) => {
    const q = String(req.query.q || '').trim().slice(0, 140);
    const dob = String(req.query.dob || '').trim();
    const tob = String(req.query.tob || '').trim();

    if (q.length < 2) {
      res.json({
        query: q,
        results: searchLocalBirthPlaces(q, dob, tob, 12),
      });
      return;
    }

    const cacheKey = q.toLowerCase();
    const cached = birthPlaceCache.get(cacheKey);
    const localMatches = searchLocalBirthPlaces(q, dob, tob, 8);

    if (cached && cached.expiresAt > Date.now()) {
      const merged = mergeBirthPlaceResults([
        localMatches,
        normalizePhotonResults(cached.rawPhoton, dob, tob),
        normalizeNominatimResults(cached.rawNominatim, dob, tob),
        normalizeOpenMeteoResults(cached.rawOpenMeteo, dob, tob),
      ]);
      res.json({ query: q, results: merged });
      return;
    }

    const fetchSafeJson = async (url: string, headers: Record<string, string> = {}) => {
      try {
        const resp = await fetch(url, {
          headers,
          signal: AbortSignal.timeout(4200),
        });
        if (!resp.ok) return null;
        return await resp.json();
      } catch {
        return null;
      }
    };

    const [rawPhoton, rawNominatim, rawOpenMeteo] = await Promise.all([
      fetchSafeJson(
        `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=10&lang=en`,
        { 'User-Agent': 'AtmaSaadhaanPortal/1.0' }
      ),
      fetchSafeJson(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=10&accept-language=en&q=${encodeURIComponent(
          q
        )}`,
        { 'User-Agent': 'AtmaSaadhaanPortal/1.0 (atmasaadhaan@gmail.com)' }
      ),
      fetchSafeJson(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          q
        )}&count=8&language=en&format=json`
      ),
    ]);

    birthPlaceCache.set(cacheKey, {
      expiresAt: Date.now() + 30 * 60 * 1000,
      rawPhoton,
      rawNominatim,
      rawOpenMeteo,
    });

    const photonPlaces = normalizePhotonResults(rawPhoton, dob, tob);
    const nominatimPlaces = normalizeNominatimResults(rawNominatim, dob, tob);
    const openMeteoPlaces = normalizeOpenMeteoResults(rawOpenMeteo, dob, tob);

    const results: BirthPlaceResult[] = mergeBirthPlaceResults([
      localMatches,
      nominatimPlaces,
      photonPlaces,
      openMeteoPlaces,
    ]);

    res.json({ query: q, results });
  });

  // 6b. ANY-LANGUAGE BIRTH CHART TRANSLATION FOR PDF EXPORT
  const chartTranslationCache = new Map<string, Record<string, unknown>>();

  app.post('/api/astrology/translate-chart', async (req, res) => {
    const targetLanguage = String(req.body?.targetLanguage || '').trim().slice(0, 80);
    const baseBundle = req.body?.baseBundle;
    if (!targetLanguage || !baseBundle || typeof baseBundle !== 'object') {
      res.status(400).json({ error: 'targetLanguage and baseBundle are required.' });
      return;
    }

    const cacheKey = targetLanguage.toLowerCase();
    const cached = chartTranslationCache.get(cacheKey);
    if (cached) {
      res.json({ bundle: cached, translated: true });
      return;
    }

    try {
      const ai = getGeminiClient();
      const response = await withTextModelFallback((modelName) =>
        ai.models.generateContent({
          model: modelName,
          contents: `Translate the following astrology birth chart report UI dictionary JSON accurately into "${targetLanguage}". Keep proper astrological terms natural in ${targetLanguage}. Preserve exact JSON keys and structure. Return ONLY valid JSON.\n\n${JSON.stringify(
            baseBundle
          )}`,
          config: {
            responseMimeType: 'application/json',
            systemInstruction:
              'You are a multilingual Vedic, Lal-Kitab, and Western astrology translator. Return valid JSON matching the exact keys provided. Keep langCode as "custom" and set dir to "rtl" only for right-to-left languages (Arabic, Urdu, Persian, Hebrew, etc.), otherwise "ltr".',
          },
        })
      );

      const parsed = parseGeminiJsonResponse<Record<string, unknown>>(response.text);
      if (parsed && typeof parsed.reportTitle === 'string') {
        parsed.languageLabel =
          typeof parsed.languageLabel === 'string' && parsed.languageLabel.trim()
            ? parsed.languageLabel
            : targetLanguage;
        chartTranslationCache.set(cacheKey, parsed);
        res.json({ bundle: parsed, translated: true });
        return;
      }
      res.json({ bundle: baseBundle, translated: false });
    } catch {
      res.json({ bundle: baseBundle, translated: false });
    }
  });

  // 6c. PAYPAL REST API v2 DIRECT WEBSITE CARD CHECKOUT
  const resolvePayPalSettings = () => {
    const clientId = (process.env.PAYPAL_CLIENT_ID || '').trim();
    const clientSecret = (process.env.PAYPAL_CLIENT_SECRET || '').trim();
    const mode =
      (process.env.PAYPAL_MODE || 'sandbox').trim().toLowerCase() === 'live'
        ? 'live'
        : 'sandbox';
    const apiBase =
      mode === 'live'
        ? 'https://api-m.paypal.com'
        : 'https://api-m.sandbox.paypal.com';
    return {
      enabled: Boolean(clientId && clientSecret),
      clientId,
      clientSecret,
      mode: mode as 'sandbox' | 'live',
      apiBase,
    };
  };

  async function fetchPayPalAccessToken() {
    const cfg = resolvePayPalSettings();
    if (!cfg.enabled) {
      throw new Error('PAYPAL_CREDENTIALS_MISSING');
    }
    const auth = Buffer.from(`${cfg.clientId}:${cfg.clientSecret}`).toString('base64');
    const resp = await fetch(`${cfg.apiBase}/v1/oauth2/token`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
      signal: AbortSignal.timeout(8000),
    });
    if (!resp.ok) {
      const txt = await resp.text().catch(() => '');
      throw new Error(`PayPal OAuth failed (${resp.status}): ${txt.slice(0, 180)}`);
    }
    const json = (await resp.json()) as { access_token?: string };
    if (!json.access_token) {
      throw new Error('PayPal OAuth response missing access_token');
    }
    return { accessToken: json.access_token, apiBase: cfg.apiBase };
  }

  app.get('/api/paypal/config', (_req, res) => {
    const cfg = resolvePayPalSettings();
    res.json({
      enabled: cfg.enabled,
      clientId: cfg.enabled ? cfg.clientId : '',
      mode: cfg.mode,
      payeeAccount: 'paypal.me/AtmaSaadhaan',
      payeeEmail: resolveRecipientEmail(),
    });
  });

  app.post('/api/paypal/orders', async (req, res) => {
    try {
      const cfg = resolvePayPalSettings();
      if (!cfg.enabled) {
        res.status(503).json({
          error:
            'Direct on-site PayPal Card API requires PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET in Settings > Secrets.',
        });
        return;
      }

      const rawAmountUsd = Number(req.body?.amountUsd);
      if (!Number.isFinite(rawAmountUsd) || rawAmountUsd < 1 || rawAmountUsd > 100000) {
        res
          .status(400)
          .json({ error: 'Valid amountUsd between $1 and $100,000 is required.' });
        return;
      }

      const preferredCurrency = normalizeCurrencyCode(
        String(req.body?.currency || 'USD')
      );
      if (preferredCurrency === 'INR') {
        res.status(400).json({
          error: 'PayPal & International Card checkout applies to non-INR currencies only.',
        });
        return;
      }

      const fxData = await fetchLiveUsdToInr(false);
      const chargeSpec = resolvePayPalChargeDetails(
        rawAmountUsd,
        preferredCurrency,
        fxData.rates
      );
      const itemTitle = String(req.body?.itemTitle || 'AtmaSaadhaan Offering')
        .trim()
        .slice(0, 120);
      const referenceCode = String(req.body?.referenceCode || 'ATMA-CARD')
        .trim()
        .slice(0, 48);

      const { accessToken, apiBase } = await fetchPayPalAccessToken();
      const orderResp = await fetch(`${apiBase}/v2/checkout/orders`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          intent: 'CAPTURE',
          purchase_units: [
            {
              reference_id: referenceCode,
              custom_id: referenceCode,
              description: itemTitle,
              amount: {
                currency_code: chargeSpec.chargeCurrency,
                value: chargeSpec.chargeAmountString,
              },
            },
          ],
          application_context: {
            brand_name: 'AtmaSaadhaan',
            shipping_preference: 'NO_SHIPPING',
            user_action: 'PAY_NOW',
          },
        }),
        signal: AbortSignal.timeout(10000),
      });

      const orderData = (await orderResp.json().catch(() => ({}))) as {
        id?: string;
        status?: string;
        message?: string;
      };
      if (!orderResp.ok || !orderData.id) {
        res.status(502).json({
          error: orderData.message || 'Unable to create PayPal order.',
        });
        return;
      }

      res.status(201).json({
        orderId: orderData.id,
        status: orderData.status || 'CREATED',
        chargeCurrency: chargeSpec.chargeCurrency,
        chargeAmount: chargeSpec.chargeAmount,
        chargeAmountString: chargeSpec.chargeAmountString,
        usdEquivalent: chargeSpec.usdEquivalent,
      });
    } catch (err) {
      res.status(500).json({
        error:
          err instanceof Error
            ? err.message
            : 'Unexpected error creating PayPal order.',
      });
    }
  });

  app.post('/api/paypal/orders/:orderId/capture', async (req, res) => {
    try {
      const cfg = resolvePayPalSettings();
      if (!cfg.enabled) {
        res.status(503).json({
          error: 'PayPal credentials are not configured on this server.',
        });
        return;
      }

      const orderId = String(req.params.orderId || '').trim();
      if (!/^[A-Za-z0-9_-]{8,40}$/.test(orderId)) {
        res.status(400).json({ error: 'Invalid PayPal orderId.' });
        return;
      }

      const { accessToken, apiBase } = await fetchPayPalAccessToken();
      const captureResp = await fetch(
        `${apiBase}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          signal: AbortSignal.timeout(10000),
        }
      );

      const captureData = (await captureResp.json().catch(() => ({}))) as {
        id?: string;
        status?: string;
        message?: string;
        purchase_units?: Array<{
          reference_id?: string;
          payments?: {
            captures?: Array<{
              id?: string;
              status?: string;
              amount?: { currency_code?: string; value?: string };
            }>;
          };
        }>;
      };

      if (!captureResp.ok || captureData.status !== 'COMPLETED') {
        res.status(402).json({
          error:
            captureData.message ||
            'PayPal card capture did not complete. Please verify card details or try again.',
          status: captureData.status || 'FAILED',
        });
        return;
      }

      const firstCapture =
        captureData.purchase_units?.[0]?.payments?.captures?.[0];
      const captureId = firstCapture?.id || captureData.id || orderId;
      const capturedCurrency = firstCapture?.amount?.currency_code || 'USD';
      const capturedValue = Number(firstCapture?.amount?.value || 0);

      const recipientEmail = resolveRecipientEmail();
      const payerName = String(req.body?.fullName || 'Online Card Seeker').trim();
      const payerEmail = String(req.body?.email || recipientEmail).trim();
      const itemTitle = String(
        req.body?.itemTitle || 'AtmaSaadhaan Offering'
      ).trim();
      const referenceCode = String(
        req.body?.referenceCode ||
          captureData.purchase_units?.[0]?.reference_id ||
          'ATMA-CARD'
      ).trim();

      const event: NotificationEvent = {
        id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        category: 'payment',
        fullName: payerName,
        email: payerEmail,
        itemTitle,
        currency: capturedCurrency,
        amountPaid: capturedValue || Number(req.body?.amountLocal || 0),
        amountUsd: Number(req.body?.amountUsd) || undefined,
        amountInr: Number(req.body?.amountInr) || undefined,
        gateway: 'card',
        referenceCode,
        transactionRef: `PayPal Capture ${captureId}`,
        notes: `Direct on-site PayPal card payment captured (${capturedCurrency} ${capturedValue}) for ${itemTitle}.`,
        recipientEmail,
        deliveryStatus: 'pending_gmail_dispatch',
        deliveryChannel: 'PayPal Direct Card Checkout',
        deliveryMessage: `Payment captured into PayPal (${captureId}).`,
        createdAt: new Date().toISOString(),
      };

      const store = readStore();
      const serverOutcome = await dispatchServerEmailWithFallback(event);
      if (serverOutcome?.ok) {
        event.deliveryStatus = 'sent_server_email';
        event.deliveryChannel = serverOutcome.provider;
        event.deliveryMessage = serverOutcome.message;
        event.deliveredAt = new Date().toISOString();
      }
      store.notifications = [event, ...store.notifications].slice(0, 200);
      writeStore(store);

      res.json({
        ok: true,
        status: captureData.status,
        orderId,
        captureId,
        capturedCurrency,
        capturedAmount: capturedValue,
        transactionRef: `PayPal ${captureId}`,
      });
    } catch (err) {
      res.status(500).json({
        error:
          err instanceof Error
            ? err.message
            : 'Unexpected error capturing PayPal order.',
      });
    }
  });

  // 6d. SADHAK REGISTRATION TTC SCHEMA & DOCUMENT / IMAGE UPLOADS
  const hasValidFileSignature = (buf: Buffer, mimeType: string): boolean => {
    if (buf.length < 4) return false;
    if (mimeType === 'image/jpeg' || mimeType === 'image/jpg') {
      return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    }
    if (mimeType === 'image/png') {
      return (
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47
      );
    }
    if (mimeType === 'image/webp') {
      return (
        buf.length >= 12 &&
        buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buf.subarray(8, 12).toString('ascii') === 'WEBP'
      );
    }
    if (mimeType === 'application/pdf') {
      return buf.subarray(0, 5).toString('ascii') === '%PDF-';
    }
    return false;
  };

  app.get('/api/sadhak-form', (_req, res) => {
    const store = readStore();
    const schema = store.sadhakFormSchema || DEFAULT_SADHAK_FORM_SCHEMA;
    res.json({
      schema,
      isCustomSynced: Boolean(store.sadhakFormSchema),
    });
  });

  app.post('/api/sadhak-form', (req, res) => {
    const incoming = req.body?.schema as SadhakFormSchema | undefined;
    if (
      !incoming ||
      typeof incoming !== 'object' ||
      !Array.isArray(incoming.questions) ||
      incoming.questions.length === 0
    ) {
      res.status(400).json({ error: 'Valid Sadhak form schema is required.' });
      return;
    }

    const sanitized: SadhakFormSchema = {
      formId: String(incoming.formId || DEFAULT_SADHAK_FORM_SCHEMA.formId)
        .trim()
        .slice(0, 120),
      title: String(incoming.title || 'Sadhak Registration')
        .trim()
        .slice(0, 160),
      description: String(
        incoming.description || DEFAULT_SADHAK_FORM_SCHEMA.description
      )
        .trim()
        .slice(0, 1200),
      source: 'google_forms_api',
      syncedAt: incoming.syncedAt || new Date().toISOString(),
      syncedByEmail: incoming.syncedByEmail
        ? sanitizeEmailHeader(String(incoming.syncedByEmail), 140)
        : undefined,
      questions: incoming.questions.slice(0, 60),
    };

    const store = readStore();
    store.sadhakFormSchema = sanitized;
    writeStore(store);
    res.json({ ok: true, schema: sanitized, isCustomSynced: true });
  });

  app.delete('/api/sadhak-form', (_req, res) => {
    const store = readStore();
    store.sadhakFormSchema = null;
    writeStore(store);
    res.json({
      ok: true,
      schema: DEFAULT_SADHAK_FORM_SCHEMA,
      isCustomSynced: false,
    });
  });

  app.post(
    '/api/sadhak-uploads',
    express.json({ limit: '10mb' }),
    (req, res) => {
      try {
        const rawMime = String(req.body?.mimeType || '')
          .toLowerCase()
          .trim();
        const ext = ALLOWED_SADHAK_MIME_TYPES[rawMime];
        if (!ext) {
          res.status(400).json({
            error:
              'Unsupported file type. Upload a JPG, PNG, WEBP image or PDF document.',
          });
          return;
        }

        const rawData = String(req.body?.dataBase64 || '').trim();
        const cleanBase64 = rawData.includes(',')
          ? rawData.split(',')[1] || ''
          : rawData;
        if (!cleanBase64) {
          res.status(400).json({ error: 'File payload is empty.' });
          return;
        }

        const buffer = Buffer.from(cleanBase64, 'base64');
        if (buffer.length === 0 || buffer.length > MAX_SADHAK_UPLOAD_BYTES) {
          res.status(400).json({
            error: 'File must be non-empty and under 5 MB.',
          });
          return;
        }

        if (!hasValidFileSignature(buffer, rawMime)) {
          res.status(400).json({
            error:
              'File contents do not match the selected image or PDF format.',
          });
          return;
        }

        const originalName = path
          .basename(String(req.body?.fileName || `document${ext}`))
          .replace(/[^\w.\- ()]/g, '_')
          .slice(0, 140);
        const slotKey = String(req.body?.slotKey || 'document')
          .replace(/[^\w-]/g, '_')
          .slice(0, 64);
        const slotLabel = String(req.body?.slotLabel || 'Sadhak Document')
          .replace(/[\r\n\0]+/g, ' ')
          .trim()
          .slice(0, 140);

        fs.mkdirSync(DATA_UPLOADS_DIR, { recursive: true });
        const randomHex = crypto.randomBytes(4).toString('hex');
        const storedName = `sadhak-${Date.now()}-${randomHex}${ext}`;
        const destPath = path.resolve(DATA_UPLOADS_DIR, storedName);
        if (!destPath.startsWith(DATA_UPLOADS_DIR + path.sep)) {
          res.status(400).json({ error: 'Invalid upload destination.' });
          return;
        }

        fs.writeFileSync(destPath, buffer);

        const uploadedFile: SadhakUploadedFile = {
          id: `doc-${randomHex}-${Date.now()}`,
          slotKey,
          slotLabel,
          originalName,
          storedName,
          mimeType: rawMime,
          sizeBytes: buffer.length,
          url: `/uploads/${storedName}`,
          uploadedAt: new Date().toISOString(),
        };

        res.status(201).json({ ok: true, file: uploadedFile });
      } catch {
        res
          .status(500)
          .json({ error: 'Could not save uploaded Sadhak document.' });
      }
    }
  );

  app.get('/uploads/:filename', (req, res) => {
    const filename = String(req.params.filename || '').trim();
    if (!/^sadhak-\d+-[a-f0-9]{8}\.(jpg|png|webp|pdf)$/.test(filename)) {
      res.status(404).send('Not found');
      return;
    }
    const targetPath = path.resolve(DATA_UPLOADS_DIR, filename);
    if (
      !targetPath.startsWith(DATA_UPLOADS_DIR + path.sep) ||
      !fs.existsSync(targetPath)
    ) {
      res.status(404).send('Not found');
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Disposition', `inline; filename="${filename}"`);
    res.sendFile(targetPath);
  });

  // 7. GLOBAL SEARCH ENGINE DISCOVERY (robots.txt & dynamic sitemap.xml)
  const resolveRequestBaseUrl = (req: express.Request) => {
    const host = (req.get('x-forwarded-host') || req.get('host') || '')
      .split(',')[0]
      .trim();
    const proto = (req.get('x-forwarded-proto') || req.protocol || 'https')
      .split(',')[0]
      .trim();
    const requestOrigin = host ? `${proto}://${host}` : undefined;
    return resolveSiteBaseUrl(requestOrigin, process.env.APP_URL);
  };

  app.locals.getSeoStoreBlogs = () => readStore().blogs;

  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(buildRobotsTxt(resolveRequestBaseUrl(req)));
  });

  app.get('/sitemap.xml', (req, res) => {
    res
      .type('application/xml')
      .send(
        buildSitemapXml(
          resolveRequestBaseUrl(req),
          ALL_INDEXABLE_PATHS,
          readStore().blogs
        )
      );
  });

  app.get('/llms.txt', (req, res) => {
    res
      .type('text/plain; charset=utf-8')
      .send(buildLlmsTxt(resolveRequestBaseUrl(req), readStore().blogs));
  });

  app.use(
    (
      err: unknown,
      req: express.Request,
      res: express.Response,
      _next: express.NextFunction
    ) => {
      if (req.path.startsWith('/api/')) {
        res.status(500).json({
          error:
            err instanceof Error
              ? err.message
              : 'Unexpected API server error.',
        });
        return;
      }
      res.status(500).send('Internal server error');
    }
  );

  return app;
}
