import React, { useMemo, useState } from 'react';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '../firebase';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageSquarePlus,
  Quote,
  RefreshCw,
  Search,
  Send,
  Star,
  X,
} from 'lucide-react';
import {
  COURSES,
  OFFICIAL_LINKS,
  PERSONAL_SESSIONS,
} from '../data/atmasaadhaanData';
import { PagePath } from '../types';
import { buildMailtoNotificationUrl } from '../utils/emailNotifications';
import { getGmailAuthState } from '../utils/gmailAuth';
import { submitNotificationEvent } from '../utils/notificationClient';
import {
  validateEmailAddressStrict,
  validateUserEmailWithServer,
} from '../utils/emailValidation';
import { ValidatedEmailFields } from './ValidatedEmailFields';
import {
  buildNewStudentStory,
  computeCategoryCounts,
  DEFAULT_GOOGLE_LISTING_SNAPSHOT,
  DEFAULT_STUDENT_STORIES,
  filterStudentStories,
  GoogleListingSnapshot,
  loadStoredStudentStories,
  mergeAllTestimonials,
  mergeUniqueStudentStories,
  saveStoredStudentStories,
  StudentStoryItem,
  TestimonialCategory,
  TestimonialSubmissionInput,
  validateTestimonialSubmission,
} from '../utils/testimonials';

interface TestimonialsPageProps {
  submittedStories?: StudentStoryItem[];
  syncedGoogleReviews?: StudentStoryItem[];
  googleListing?: GoogleListingSnapshot;
  onPublishStudentStory?: (
    payload: TestimonialSubmissionInput
  ) => Promise<{ story: StudentStoryItem; savedToServer: boolean }>;
  onSyncGoogleReviews?: (feedUrl?: string) => Promise<{ message: string }>;
  onNavigate: (path: PagePath, preselectId?: string) => void;
  onTestimonialSubmitted?: () => void;
}

const FILTER_TABS: { id: TestimonialCategory; label: string }[] = [
  { id: 'all', label: 'All Stories' },
  { id: 'ttc', label: 'TTC Graduates' },
  { id: 'sadhana-51', label: '51-Day Sadhana' },
  { id: 'sessions', label: '1-on-1 & Astrology' },
  { id: 'google', label: 'Google Reviews' },
];

const PROGRAM_OPTIONS: {
  title: string;
  category: Exclude<TestimonialCategory, 'all' | 'google'>;
}[] = [
  { title: '51-Day Sadhana & Inner Transformation Program', category: 'sadhana-51' },
  { title: 'Sunday Donation-Based Community Meditation', category: 'sadhana-51' },
  ...COURSES.map((c) => ({
    title: c.title,
    category: 'ttc' as const,
  })),
  ...PERSONAL_SESSIONS.map((s) => ({
    title: s.title,
    category: 'sessions' as const,
  })),
];

const GoogleMark: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({
  submittedStories,
  syncedGoogleReviews = [],
  googleListing = DEFAULT_GOOGLE_LISTING_SNAPSHOT,
  onPublishStudentStory,
  onSyncGoogleReviews,
  onNavigate,
  onTestimonialSubmitted,
}) => {
  const [localFallbackStories, setLocalFallbackStories] = useState<
    StudentStoryItem[]
  >(() => loadStoredStudentStories());
  const [activeCategory, setActiveCategory] =
    useState<TestimonialCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [syncingGoogle, setSyncingGoogle] = useState(false);
  const [syncStatusMsg, setSyncStatusMsg] = useState<string | null>(null);
  const [showFeedPanel, setShowFeedPanel] = useState(false);
  const [reviewsFeedInput, setReviewsFeedInput] = useState(
    googleListing.reviewsFeedUrl || ''
  );

  // Form state for sharing a past student reflection
  const [fullName, setFullName] = useState('');
  const [roleAndLocation, setRoleAndLocation] = useState('');
  const [email, setEmail] = useState('');
  const [selectedProgram, setSelectedProgram] = useState(
    PROGRAM_OPTIONS[0].title
  );
  const [rating, setRating] = useState(5);
  const [beforeState, setBeforeState] = useState('');
  const [quote, setQuote] = useState('');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoConsent, setVideoConsent] = useState(false);
  const [botcheck, setBotcheck] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [emailFieldResetKey, setEmailFieldResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState<{
    message: string;
    mailtoUrl: string;
  } | null>(null);

  const effectiveSubmittedStories = useMemo(
    () =>
      mergeUniqueStudentStories(localFallbackStories, submittedStories ?? []),
    [localFallbackStories, submittedStories]
  );

  const allStories = useMemo(
    () =>
      mergeAllTestimonials(
        effectiveSubmittedStories,
        syncedGoogleReviews,
        DEFAULT_STUDENT_STORIES
      ),
    [effectiveSubmittedStories, syncedGoogleReviews]
  );

  const counts = useMemo(() => computeCategoryCounts(allStories), [allStories]);

  const filteredStories = useMemo(
    () => filterStudentStories(allStories, activeCategory, searchQuery),
    [allStories, activeCategory, searchQuery]
  );

  const featuredStory = useMemo(
    () =>
      allStories.find((s) => s.isUserSubmitted) ||
      allStories.find((s) => s.isFeatured) ||
      allStories[0],
    [allStories]
  );

  const handleSyncGoogleNow = async (overrideFeedUrl?: string) => {
    if (!onSyncGoogleReviews || syncingGoogle) return;
    setSyncingGoogle(true);
    setSyncStatusMsg(null);
    try {
      const res = await onSyncGoogleReviews(overrideFeedUrl);
      setSyncStatusMsg(res.message);
      if (typeof overrideFeedUrl === 'string') {
        setShowFeedPanel(false);
      }
    } finally {
      setSyncingGoogle(false);
    }
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  const handleSubmitTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedNotice(null);

    if (botcheck) {
      setFormError('Unable to submit automated form entry.');
      return;
    }
    if (videoFile && !videoConsent) {
      setFormError('Please confirm that you agree to have your video displayed publicly on AtmaSaadhaan.');
      return;
    }

    const matchedOption = PROGRAM_OPTIONS.find(
      (opt) => opt.title === selectedProgram
    );
    const derivedCategory = matchedOption?.category || 'ttc';

    const validation = validateTestimonialSubmission({
      fullName,
      roleAndLocation,
      email,
      programTitle: selectedProgram,
      category: derivedCategory,
      rating,
      beforeState,
      quote,
    });

    if (!validation.ok) {
      setFormError(validation.error);
      return;
    }

    const syncEmailCheck = validateEmailAddressStrict(email);
    if (!syncEmailCheck.valid) {
      setFormError(
        syncEmailCheck.error ||
          'Please check your email address — the email entered looks invalid.'
      );
      return;
    }

    setSubmitting(true);
    const serverEmailCheck = await validateUserEmailWithServer(email);
    if (!serverEmailCheck.valid) {
      setSubmitting(false);
      setFormError(
        serverEmailCheck.error ||
          'Please check your email address — we could not verify its mail server.'
      );
      return;
    }

    let videoUrl: string | undefined;
    if (videoFile) {
      try {
        const safeExtension = videoFile.name.split('.').pop()?.toLowerCase() || 'mp4';
        const uploadName = `${Date.now()}-${Math.random().toString(36).slice(2, 12)}.${safeExtension}`;
        const videoRef = ref(storage, `student-testimonials/${uploadName}`);
        const uploaded = await uploadBytes(videoRef, videoFile, { contentType: videoFile.type });
        videoUrl = await getDownloadURL(uploaded.ref);
      } catch {
        setSubmitting(false);
        setFormError('Your video could not be uploaded. Please try a smaller MP4, MOV or WebM file, or submit your written review without a video.');
        return;
      }
    }

    const submissionPayload: TestimonialSubmissionInput = { ...validation.data, videoUrl };
    let publishedStory = buildNewStudentStory(submissionPayload);
    let savedToServer = false;
    if (onPublishStudentStory) {
      try {
        const saved = await onPublishStudentStory(submissionPayload);
        if (saved?.story) {
          publishedStory = saved.story;
        }
        savedToServer = Boolean(saved?.savedToServer);
      } catch {
        // Keep local fallback store when cloud/server is temporarily offline
      }
    }
    const nextLocal = mergeUniqueStudentStories(localFallbackStories, [
      publishedStory,
    ]);
    setLocalFallbackStories(nextLocal);
    saveStoredStudentStories(nextLocal);
    if (savedToServer) {
      onTestimonialSubmitted?.();
    }

    // Ensure the new reflection is immediately visible even if a different filter tab was selected
    if (activeCategory !== 'all' && activeCategory !== publishedStory.category) {
      setActiveCategory('all');
    }
    setSearchQuery('');

    const notificationPayload = {
      category: 'enquiry' as const,
      fullName: validation.data.fullName,
      email: validation.data.email,
      subjectTopic: `Student Testimonial (${validation.data.rating}/5★) — ${validation.data.programTitle}`,
      countryCity: validation.data.roleAndLocation,
      itemTitle: validation.data.programTitle,
      notes: [
        validation.data.beforeState
          ? `Before: ${validation.data.beforeState}`
          : '',
        `Reflection: ${validation.data.quote}`,
      ]
        .filter(Boolean)
        .join('\n\n'),
    };

    const fallbackMailto = `mailto:${OFFICIAL_LINKS.email}?subject=${encodeURIComponent(
      notificationPayload.subjectTopic
    )}&body=${encodeURIComponent(
      `Name: ${notificationPayload.fullName}\nCity/Role: ${notificationPayload.countryCity}\nEmail: ${notificationPayload.email}\n\n${notificationPayload.notes}`
    )}`;

    try {
      const result = await submitNotificationEvent(
        notificationPayload,
        getGmailAuthState().accessToken
      );
      onTestimonialSubmitted?.();
      setSubmittedNotice({
        message: result.emailSent
          ? 'Thank you—your story is now published on this page and sent to Chandra Prakash Kediya at atmasaadhaan@gmail.com.'
          : 'Thank you—your story is now published on this page. Use the button below if you would also like to send a copy directly via your email app.',
        mailtoUrl: result.event
          ? buildMailtoNotificationUrl(result.event)
          : fallbackMailto,
      });
    } catch {
      setSubmittedNotice({
        message:
          'Thank you—your story is now published on this page. Use the button below to email a copy directly if needed.',
        mailtoUrl: fallbackMailto,
      });
    } finally {
      setSubmitting(false);
      setFullName('');
      setRoleAndLocation('');
      setEmail('');
      setEmailFieldResetKey((k) => k + 1);
      setBeforeState('');
      setQuote('');
      setVideoFile(null);
      setVideoConsent(false);
      setRating(5);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-20 flex flex-col gap-12">
      {/* Page Hero & Verified Google Summary */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-outline-variant/20 pb-10">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Global Sangha · USA · UK · Europe · Australia · India
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
            What International Students Say &amp; Reflections
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Verified stories from Online Yoga Teacher Training from India graduates, Live Online Pranayama Classes students, 51-Day Sadhana seekers, and Spiritual Energy Healing clients worldwide.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
          <a
            href={googleListing.reviewsUri || OFFICIAL_LINKS.googleListing}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-between sm:justify-start gap-3 px-4 py-3 rounded-xl bg-surface-container border border-primary/35 hover:border-primary transition-colors"
          >
            <GoogleMark className="w-5 h-5 shrink-0" />
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center text-secondary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-secondary text-secondary"
                    />
                  ))}
                </div>
                <span className="font-serif text-base font-bold text-primary tabular-nums">
                  {googleListing.rating.toFixed(1)} / 5.0
                </span>
              </div>
              <span className="text-[11px] text-on-surface-variant">
                {googleListing.userRatingCount} Google Reviews · {googleListing.syncSource === 'cached' ? 'Saved count' : 'Synced count'}
              </span>
            </div>
            <ArrowUpRight className="w-4 h-4 text-primary shrink-0" />
          </a>

          {onSyncGoogleReviews && (
            <button
              type="button"
              onClick={() => handleSyncGoogleNow()}
              disabled={syncingGoogle}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface text-xs font-semibold hover:border-primary hover:text-primary transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {syncingGoogle ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5 text-primary" />
              )}
              <span>{syncingGoogle ? 'Syncing Google...' : 'Sync Google Reviews'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              document
                .getElementById('share-testimonial-form')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Share Your Story</span>
          </button>
        </div>
      </section>

      {/* Live Google Sync & Review Options Strip */}
      <div className="flex flex-col gap-3 -mt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-on-surface-variant">
          <div className="flex flex-wrap items-center gap-2">
            <span>
              Google Listing (
              <a
                href={googleListing.placeUri || OFFICIAL_LINKS.googleListing}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                {googleListing.displayName}
              </a>
              )
            </span>
            {googleListing.lastSyncedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Updated{' '}
                  {new Date(googleListing.lastSyncedAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={googleListing.writeAReviewUri || OFFICIAL_LINKS.googleListing}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-primary font-semibold inline-flex items-center gap-1"
            >
              <span>Write a Google Review</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {onSyncGoogleReviews && (
              <button
                type="button"
                onClick={() => setShowFeedPanel((v) => !v)}
                className="text-on-surface-variant hover:text-primary font-medium underline underline-offset-2"
              >
                {showFeedPanel ? 'Hide Feed URL' : 'Optional Review Feed URL'}
              </button>
            )}
          </div>
        </div>

        {syncStatusMsg && (
          <div
            role="status"
            className="px-4 py-2.5 rounded-xl bg-tertiary/10 border border-tertiary/30 text-xs text-on-surface"
          >
            {syncStatusMsg}
          </div>
        )}

        {showFeedPanel && onSyncGoogleReviews && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSyncGoogleNow(reviewsFeedInput);
            }}
            className="bg-surface-container rounded-2xl p-4 border border-outline-variant/25 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
          >
            <label htmlFor="google-reviews-feed-input" className="sr-only">
              Optional Google Business Reviews JSON or RSS feed URL
            </label>
            <input
              id="google-reviews-feed-input"
              type="url"
              value={reviewsFeedInput}
              onChange={(e) => setReviewsFeedInput(e.target.value)}
              placeholder="Optional Google Business Reviews JSON/RSS URL (Places API sync runs automatically)"
              className="flex-1 px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={syncingGoogle}
              className="px-4 py-2 rounded-xl bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors whitespace-nowrap"
            >
              Save &amp; Sync Feed
            </button>
          </form>
        )}
      </div>

      {/* Featured Transformation Case Study */}
      {featuredStory && (
        <section
          aria-labelledby="featured-story-heading"
          className="bg-surface-container rounded-3xl p-7 lg:p-10 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-secondary font-semibold">
                <span>Featured Graduate Story</span>
                <span aria-hidden="true">·</span>
                <span>{featuredStory.programTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredStory.cohortOrDate}</span>
              </div>

              <h2
                id="featured-story-heading"
                className="font-serif text-2xl lg:text-3xl font-semibold text-on-surface leading-snug"
              >
                {featuredStory.quote}
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant/20">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-primary/20 text-primary flex items-center justify-center font-serif font-semibold text-sm shrink-0">
                  {featuredStory.initials}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-on-surface">
                    {featuredStory.name}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    {featuredStory.roleAndLocation}
                  </span>
                </div>
              </div>

              {featuredStory.programRoute && (
                <button
                  type="button"
                  onClick={() => onNavigate(featuredStory.programRoute!)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-high text-primary text-xs font-semibold hover:bg-primary-container hover:text-on-primary transition-colors whitespace-nowrap"
                >
                  <span>Explore {featuredStory.programTitle}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 flex flex-col justify-between gap-5">
            {featuredStory.beforeState && (
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                  Before Practice
                </span>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {featuredStory.beforeState}
                </p>
              </div>
            )}
            {featuredStory.shiftPractice && (
              <div className="flex flex-col gap-1 pt-4 border-t border-outline-variant/15">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  Daily Sadhana &amp; Mentorship
                </span>
                <p className="text-sm text-on-surface leading-relaxed">
                  {featuredStory.shiftPractice}
                </p>
              </div>
            )}
            <div className="flex flex-col gap-1 pt-4 border-t border-outline-variant/15">
              <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary">
                Grounded Outcome
              </span>
              <p className="text-sm text-on-surface leading-relaxed">
                {featuredStory.outcome}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Filter Tabs & Search Controls */}
      <section aria-label="Filter student testimonials" className="flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Testimonial categories"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-surface-container border border-outline-variant/20"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-primary-container text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      selected ? 'text-on-primary/85' : 'text-on-surface-variant/75'
                    }`}
                  >
                    ({tab.id === 'google' ? googleListing.userRatingCount : counts[tab.id]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <label htmlFor="testimonials-search-input" className="sr-only">
              Search testimonials by city, course, or modality
            </label>
            <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="testimonials-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city, course, astrology, breath..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear testimonial search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {activeCategory === 'google' && <div className="mb-5 text-sm text-on-surface-variant flex flex-wrap items-center justify-between gap-3"><span>Showing {counts.google} available individual reviews of {googleListing.userRatingCount} reported on Google. Saved reviews remain visible when live sync is unavailable.</span><a className="text-primary underline font-semibold" href={googleListing.reviewsUri || OFFICIAL_LINKS.googleListing} target="_blank" rel="noopener noreferrer">Read all reviews on Google ↗</a></div>}
        {/* Stories Grid */}
        {filteredStories.length === 0 ? (
          <div className="bg-surface-container rounded-2xl p-10 border border-outline-variant/20 text-center flex flex-col items-center gap-4">
            <p className="font-serif text-2xl text-on-surface">
              No student stories match your current filter.
            </p>
            <p className="text-sm text-on-surface-variant max-w-md">
              Try clearing your search term or switching back to view reflections
              across all Yoga TTC cohorts, 51-Day Sadhana, and 1-on-1 sessions.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors"
            >
              Show All Stories
            </button>
          </div>
        ) : (
          <div
            data-testid="testimonials-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredStories.map((story) => {
              const avatarTone =
                story.accent === 'primary'
                  ? 'bg-primary/20 text-primary'
                  : story.accent === 'secondary'
                  ? 'bg-secondary/20 text-secondary'
                  : 'bg-tertiary/20 text-tertiary';

              return (
                <article
                  key={story.id}
                  className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col justify-between gap-5 shadow-md"
                >
                  <div className="flex flex-col gap-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-secondary font-semibold">
                        <span>{story.programTitle}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-on-surface-variant font-normal">
                          {story.cohortOrDate}
                        </span>
                      </div>
                      {story.isVerifiedGoogle ? (
                        <GoogleMark className="w-4 h-4 shrink-0 mt-0.5" />
                      ) : (
                        <Quote className="w-4 h-4 text-primary/70 shrink-0 mt-0.5" />
                      )}
                    </div>

                    <div
                      className="flex items-center gap-1 text-secondary"
                      aria-label={`Rated ${story.rating} out of 5 stars`}
                    >
                      {Array.from({ length: story.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-secondary text-secondary"
                        />
                      ))}
                      <span className="ml-1.5 font-mono text-xs text-primary font-semibold tabular-nums">
                        {story.rating}.0
                      </span>
                    </div>

                    <p className="text-sm text-on-surface leading-relaxed">
                      {story.quote}
                    </p>
                    {story.videoUrl && (
                      <video
                        controls
                        preload="metadata"
                        playsInline
                        className="w-full rounded-xl border border-outline-variant/25 bg-black"
                        aria-label={`Video testimonial from ${story.name}`}
                      >
                        <source src={story.videoUrl} />
                        Your browser does not support embedded videos.
                      </video>
                    )}

                    {story.beforeState && (
                      <div className="pt-3 border-t border-outline-variant/15 flex flex-col gap-1.5 text-xs">
                        <p className="text-on-surface-variant leading-relaxed">
                          <strong className="text-on-surface font-semibold">
                            Starting point:{' '}
                          </strong>
                          {story.beforeState}
                        </p>
                        <p className="text-tertiary leading-relaxed">
                          <strong className="font-semibold">Outcome: </strong>
                          {story.outcome}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {story.authorPhotoUri ? (
                        <img
                          src={story.authorPhotoUri}
                          alt={story.name}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full object-cover shrink-0 border border-outline-variant/30"
                        />
                      ) : (
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-serif font-semibold text-sm shrink-0 ${avatarTone}`}
                        >
                          {story.initials}
                        </div>
                      )}
                      <div className="flex flex-col min-w-0">
                        {story.authorUri ? (
                          <a
                            href={story.authorUri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold text-on-surface hover:text-primary truncate"
                          >
                            {story.name}
                          </a>
                        ) : (
                          <span className="text-xs font-bold text-on-surface truncate">
                            {story.name}
                          </span>
                        )}
                        <span className="text-xs text-on-surface-variant leading-snug">
                          {story.roleAndLocation}
                        </span>
                      </div>
                    </div>

                    {story.isVerifiedGoogle ? (
                      <a
                        href={
                          story.reviewUri ||
                          googleListing.reviewsUri ||
                          OFFICIAL_LINKS.googleListing
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify Google review by ${story.name}`}
                        className="text-xs font-semibold text-primary hover:text-secondary shrink-0 inline-flex items-center gap-1"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : story.programRoute ? (
                      <button
                        type="button"
                        onClick={() => onNavigate(story.programRoute!)}
                        className="text-xs font-semibold text-primary hover:text-secondary shrink-0 inline-flex items-center gap-1"
                      >
                        <span>Program</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="text-xs text-on-surface-variant/85 text-center max-w-3xl mx-auto">
          Disclosure: Student reflections represent personal experiences from
          consistent daily practice and mentorship; AtmaSaadhaan does not claim
          guaranteed medical or spiritual outcomes.
        </p>
      </section>

      {/* Interactive Student Reflection Submission Form */}
      <section
        id="share-testimonial-form"
        aria-labelledby="share-story-heading"
        className="bg-surface-container rounded-3xl p-7 lg:p-10 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
              Past Student Reflections
            </span>
            <h2
              id="share-story-heading"
              className="font-serif text-3xl font-semibold text-on-surface leading-tight"
            >
              Have You Practiced with AtmaSaadhaan?
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Whether you completed a 200-hour Yoga TTC, walked through the
              51-Day Sadhana program, or booked a 1-on-1 Healing or Astrology
              consultation, your honest reflection helps new seekers begin
              calmly.
            </p>
          </div>

          <div className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/20 flex flex-col gap-3 text-xs text-on-surface-variant">
            <p className="font-semibold text-on-surface">
              How your submission works:
            </p>
            <p className="leading-relaxed">
              1. Your reflection is saved live on the website so seekers visiting
              the Home &amp; Student Stories pages see your journey right away.
            </p>
            <p className="leading-relaxed">
              2. Your email address stays strictly private and is sent along with
              your reflection directly to Chandra Prakash Kediya at{' '}
              <span className="text-primary font-semibold">
                {OFFICIAL_LINKS.email}
              </span>
              .
            </p>
            <a
              href={OFFICIAL_LINKS.googleListing}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-secondary font-semibold hover:text-primary pt-1"
            >
              <GoogleMark className="w-4 h-4" />
              <span>Prefer leaving a review directly on Google Maps?</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmitTestimonial}
          noValidate
          className="lg:col-span-7 flex flex-col gap-4"
        >
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            className="hidden"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="testimonial-name"
                className="text-xs font-semibold text-on-surface"
              >
                Full Name *
              </label>
              <input
                id="testimonial-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Riya Sen"
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="testimonial-location"
                className="text-xs font-semibold text-on-surface"
              >
                Role &amp; City *
              </label>
              <input
                id="testimonial-location"
                type="text"
                required
                value={roleAndLocation}
                onChange={(e) => setRoleAndLocation(e.target.value)}
                placeholder="e.g., Yoga Teacher · Austin, USA"
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ValidatedEmailFields
              key={emailFieldResetKey}
              email={email}
              onEmailChange={(next) => {
                setEmail(next);
                if (formError) setFormError('');
              }}
              emailId="testimonial-email"
              emailLabel="Email (Kept Private) *"
              placeholder="yourname@gmail.com"
              inputClassName="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
            />

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="testimonial-program"
                className="text-xs font-semibold text-on-surface"
              >
                Course, Program or Session *
              </label>
              <select
                id="testimonial-program"
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary cursor-pointer"
              >
                {PROGRAM_OPTIONS.map((opt) => (
                  <option key={opt.title} value={opt.title}>
                    {opt.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
            <div className="sm:col-span-4 flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-on-surface">
                Experience Rating
              </span>
              <div className="flex items-center gap-1 py-1.5">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} out of 5 stars`}
                    className="p-1 rounded-md hover:bg-surface-container-high transition-colors"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        value <= rating
                          ? 'fill-secondary text-secondary'
                          : 'text-outline'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 font-mono text-xs text-primary font-semibold tabular-nums">
                  {rating}.0
                </span>
              </div>
            </div>

            <div className="sm:col-span-8 flex flex-col gap-1.5">
              <label
                htmlFor="testimonial-before"
                className="text-xs font-semibold text-on-surface"
              >
                What brought you to AtmaSaadhaan? (Optional)
              </label>
              <input
                id="testimonial-before"
                type="text"
                value={beforeState}
                onChange={(e) => setBeforeState(e.target.value)}
                placeholder="e.g., Looking for structured daily breathwork and deeper sleep"
                className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="testimonial-quote"
              className="text-xs font-semibold text-on-surface"
            >
              Your Story &amp; Key Takeaway *
            </label>
            <textarea
              id="testimonial-quote"
              rows={4}
              required
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Share what changed in your practice, mindset, or daily routine..."
              className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary resize-y"
            />
          </div>

          <div className="flex flex-col gap-2 rounded-2xl border border-outline-variant/25 bg-surface-container-low p-4">
            <label htmlFor="testimonial-video" className="text-xs font-semibold text-on-surface">
              Video testimonial (optional)
            </label>
            <input
              id="testimonial-video"
              type="file"
              accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                if (!file) { setVideoFile(null); setVideoConsent(false); return; }
                const allowed = ['video/mp4', 'video/quicktime', 'video/webm'];
                if (!allowed.includes(file.type)) {
                  setFormError('Please choose an MP4, MOV or WebM video.');
                  e.currentTarget.value = '';
                  return;
                }
                if (file.size > 50 * 1024 * 1024) {
                  setFormError('Please choose a video smaller than 50 MB.');
                  e.currentTarget.value = '';
                  return;
                }
                setFormError(null);
                setVideoFile(file);
              }}
              className="block w-full text-xs text-on-surface-variant file:mr-3 file:rounded-full file:border-0 file:bg-primary-container file:px-4 file:py-2 file:text-xs file:font-semibold file:text-on-primary"
            />
            <p className="text-xs text-on-surface-variant">MP4, MOV or WebM · Maximum 50 MB. Your video is optional.</p>
            {videoFile && (
              <>
                <p className="text-xs text-on-surface">Selected: {videoFile.name}</p>
                <label className="flex items-start gap-2 text-xs text-on-surface-variant">
                  <input
                    type="checkbox"
                    checked={videoConsent}
                    onChange={(e) => setVideoConsent(e.target.checked)}
                    className="mt-0.5"
                  />
                  <span>I confirm I own or have permission to share this video, and I consent to its public display on the AtmaSaadhaan website.</span>
                </label>
              </>
            )}
          </div>

          {formError && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-error-container/50 border border-error/40 text-xs text-error font-medium"
            >
              {formError}
            </div>
          )}

          {submittedNotice && (
            <div
              role="status"
              className="p-4 rounded-xl bg-tertiary/10 border border-tertiary/35 flex flex-col gap-2.5 text-xs text-on-surface"
            >
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {submittedNotice.message}
                </span>
              </div>
              <a
                href={submittedNotice.mailtoUrl}
                className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-lg bg-surface-container-high text-primary font-semibold hover:text-secondary transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send via Email App to {OFFICIAL_LINKS.email}</span>
              </a>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-on-surface-variant">
              Fields marked * are required before submitting.
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-2 disabled:opacity-60 whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" />
              <span>
                {submitting ? 'Saving Reflection...' : 'Publish Student Story'}
              </span>
            </button>
          </div>
        </form>
      </section>

      {/* Bottom Action CTA */}
      <section className="bg-surface-container-low rounded-2xl p-7 border border-outline-variant/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5 max-w-xl">
          <h2 className="font-serif text-2xl font-semibold text-on-surface">
            Begin Your Own Sadhana or Teacher Training
          </h2>
          <p className="text-sm text-on-surface-variant">
            Join an upcoming Kolkata or live online Zoom cohort, enroll in the
            ongoing 51-Day Sadhana program, or book a private 1-on-1 session.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('ttc-courses')}
            className="px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:text-primary transition-colors whitespace-nowrap"
          >
            Explore TTC Courses
          </button>
          <button
            type="button"
            onClick={() => onNavigate('course-registration')}
            className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Register Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
