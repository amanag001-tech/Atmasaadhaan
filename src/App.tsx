import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { AboutPage } from './components/AboutPage';
import { DreamProjectPage } from './components/DreamProjectPage';
import { AiHelpChatbox } from './components/AiHelpChatbox';
import { AudienceLandingPage, AudienceSlug } from './components/AudienceLandingPage';
import { BlessingBanner } from './components/BlessingBanner';
import { BlogsPage } from './components/BlogsPage';
import { BooksPage } from './components/BooksPage';
import { ContactPage } from './components/ContactPage';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { CourseDetailPage } from './components/CourseDetailPage';
import { DonationSevaPage } from './components/DonationSevaPage';
import { FaqPage } from './components/FaqPage';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LegalPolicyPage } from './components/LegalPolicyPage';
import { NotFoundPage } from './components/NotFoundPage';
import { PersonalSessionDetailPage } from './components/PersonalSessionDetailPage';
import { PersonalSessionsPage } from './components/PersonalSessionsPage';
import { PaymentPage } from './components/PaymentPage';
import { ProgramsSevaPage } from './components/ProgramsSevaPage';
import { CorporateRegistrationPage } from './components/CorporateRegistrationPage';
import { RegistrationPage } from './components/RegistrationPage';
import { CorporateProgramConfig } from './utils/corporateProgram';
import { DrawerTab, SeekerDrawer } from './components/SeekerDrawer';
import { TestimonialsPage } from './components/TestimonialsPage';
import { TtcCoursesPage } from './components/TtcCoursesPage';
import {
  BLOG_POSTS,
  BOOKS,
  COURSES,
  DEFAULT_PROGRAMS_AND_SEVA,
  mergeDefaultPrograms,
  OFFICIAL_BLOGGER_PARTNER,
  OFFICIAL_LINKS,
} from './data/atmasaadhaanData';
import { ExchangeRateProvider, useExchangeRate } from './context/ExchangeRateContext';
import {
  PreferencesProvider,
  UI_LABELS,
  usePreferences,
} from './context/PreferencesContext';
import { getGmailAuthState } from './utils/gmailAuth';
import { submitNotificationEvent } from './utils/notificationClient';
import {
  applyExchangeRateToBooks,
  applyExchangeRateToPrograms,
  convertUsdToInr,
  normalizeGatewaySelection,
} from './utils/pricing';
import {
  convertUsdToCurrency,
  normalizeCurrencyCode,
} from './utils/currencies';
import { applyRouteSeoToDocument } from './utils/seo';
import {
  backfillLocalStoriesToFirestore,
  publishStudentStoryToFirestore,
  subscribeToStudentStories,
} from './utils/firestoreStories';
import { sortStudentStoriesNewestFirst } from './utils/firestoreStoryMapper';
import { ClientGooglePlaceSnapshot } from './components/SacredLocationMap';
import {
  buildNewStudentStory,
  DEFAULT_GOOGLE_LISTING_SNAPSHOT,
  GoogleListingSnapshot,
  loadStoredStudentStories,
  mapGooglePlaceReviewsToStories,
  mergeLiveGoogleReviews,
  mergeUniqueStudentStories,
  saveStoredStudentStories,
  StudentStoryItem,
  TestimonialSubmissionInput,
} from './utils/testimonials';
import {
  BloggerPartner,
  BlogPost,
  BookItem,
  PagePath,
  PaymentCheckoutContext,
  PaymentGateway,
  ProgramItem,
  SeekerRegistration,
} from './types';

const REGISTRATIONS_KEY = 'atmasaadhaan_seeker_registrations_v1';
const PROGRAMS_KEY = 'atmasaadhaan_programs_v4';

const VALID_PATHS: PagePath[] = [
  'home',
  'about-us',
  'introduction-institute',
  'about-institute',
  'about-founder',
  'dream-project',
  'ttc-courses',
  'specialized-yoga-ttc',
  'yogamarga-ttc',
  'pranamarga-ttc',
  ...COURSES.map(course => course.path),
  'yoga-ttc',
  'pranayama',
  'meditation',
  'reiki',
  'chakra-healing',
  'sound-healing',
  'kundalini-activation',
  'yoga-nidra',
  'kundalini-yoga',
  'mindfulness',
  'swar-vigyan',
  'programs-and-sunday-seva',
  'personal-sessions',
  'personal-yoga',
  'personal-pranayama',
  'personal-meditation',
  'personal-reiki',
  'personal-chakra-healing',
  'personal-sound-healing',
  'personal-yoga-nidra',
  'personal-kundalini-awakening',
  'personal-astrology',
  'blog',
  'blogs',
  'books',
  'donation-seva',
  'testimonials',
  'contact-us',
  'course-registration',
  'program-registration',
  'corporate-programs',
  'session-booking',
  'payment',
  'privacy-policy',
  'refund-policy',
  'terms-and-conditions',
  'online-yoga-teacher-training-in-india',
  'live-online-pranayama-classes',
  'online-kundalini-awakening-course',
  'spiritual-energy-healing',
  '51-day-sadhana',
  'yoga-for-beginners-and-seniors',
  'yoga-for-women-and-housewives',
  'yoga-for-working-professionals',
  'yoga-for-students-and-gen-z',
  'about',
  'faq',
  'contact',
  'terms',
  '404',
];

export function resolveAppRoute(
  overrideLocation?: string
): { path: PagePath; preselect?: string } {
  let raw = '';
  if (typeof overrideLocation === 'string') {
    raw = overrideLocation.replace(/^\/+|\/+$/g, '');
  } else if (typeof window !== 'undefined') {
    const hashRaw = window.location.hash.replace(/^#\/?/, '');
    const useHash = Boolean(hashRaw);
    raw = useHash
      ? hashRaw
      : `${window.location.pathname.replace(/^\/+|\/+$/g, '')}${window.location.search}`;
  }

  const [pathOnlyRaw, queryString] = raw.split('?');
  const pathOnly = pathOnlyRaw.replace(/^\/+|\/+$/g, '');
  const searchParams = queryString ? new URLSearchParams(queryString) : null;
  const queryItem = searchParams?.get('item') || undefined;

  if (!pathOnly) {
    return { path: 'home', preselect: queryItem };
  }

  if (pathOnly.startsWith('course-registration/')) {
    const rest = pathOnly.slice('course-registration/'.length);
    const [courseSlug, tierSlug] = rest.split('/');
    const preselect = courseSlug
      ? tierSlug
        ? `${courseSlug}:${tierSlug}`
        : courseSlug
      : queryItem;
    return {
      path: 'course-registration',
      preselect,
    };
  }
  if (pathOnly === 'blog' || pathOnly === 'blogs') {
    return {
      path: 'blog',
      preselect: queryItem,
    };
  }
  if (pathOnly.startsWith('blog/') || pathOnly.startsWith('blogs/')) {
    const slug = pathOnly
      .replace(/^blogs?\//, '')
      .replace(/\/+$/, '');
    return {
      path: 'blog',
      preselect: slug ? decodeURIComponent(slug) : queryItem,
    };
  }
  const normalized = pathOnly as PagePath;
  return {
    path: VALID_PATHS.includes(normalized) ? normalized : '404',
    preselect: queryItem,
  };
}

export interface AppProps {
  initialPath?: PagePath;
  initialPreselect?: string;
  initialPrograms?: ProgramItem[];
  initialBlogs?: BlogPost[];
}

function AppContent({
  initialPath,
  initialPreselect,
  initialPrograms,
  initialBlogs,
}: AppProps) {
  const { rate, rates, liveCourses, liveSessions } = useExchangeRate();
  const { language } = usePreferences();
  const initialRoute = initialPath
    ? { path: initialPath, preselect: initialPreselect }
    : resolveAppRoute();
  const [currentPath, setCurrentPath] = useState<PagePath>(initialRoute.path);
  const [preselectId, setPreselectId] = useState<string | undefined>(
    initialRoute.preselect
  );
  const [paymentCheckout, setPaymentCheckout] =
    useState<PaymentCheckoutContext | null>(null);
  const [blessingClaimed, setBlessingClaimed] = useState(false);
  const [sanctuaryOpen, setSanctuaryOpen] = useState(false);
  const [sanctuaryInitialTab, setSanctuaryInitialTab] = useState<DrawerTab>('records');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [notificationRefreshTick, setNotificationRefreshTick] = useState(0);
  const [corporateDraftConfig, setCorporateDraftConfig] =
    useState<CorporateProgramConfig | null>(null);
  const hasHydratedStorageRef = useRef(false);

  const openSanctuary = (tab: DrawerTab = 'records') => {
    setSanctuaryInitialTab(tab);
    setSanctuaryOpen(true);
  };

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const [registrations, setRegistrations] = useState<SeekerRegistration[]>([]);

  const [programs, setPrograms] = useState<ProgramItem[]>(() =>
    mergeDefaultPrograms(initialPrograms)
  );

  const [blogs, setBlogs] = useState<BlogPost[]>(
    initialBlogs && initialBlogs.length > 0 ? initialBlogs : BLOG_POSTS
  );
  const [bloggers, setBloggers] = useState<BloggerPartner[]>([
    OFFICIAL_BLOGGER_PARTNER,
  ]);
  const [lastBlogSyncAt, setLastBlogSyncAt] = useState<string>('');

  const [books, setBooks] = useState<BookItem[]>(BOOKS);
  const ensurePart9 = (incoming: BookItem[]): BookItem[] => {
    const seed = BOOKS.find(book => book.id === 'mudrashastra-book-9');
    if (!seed) return incoming;
    const matches = (book: BookItem) => /mudrashastra/i.test(book.title) && /(?:part|book|vol(?:ume)?\.?)\s*9\b/i.test(book.title.normalize('NFKC'));
    if (!incoming.some(matches)) return [...incoming, seed];
    let seen = false;
    return incoming.flatMap(book => {
      if (!matches(book)) return [book];
      if (seen) return [];
      seen = true;
      return [{...seed, ...book, coverImage: seed.coverImage}];
    });
  };
  const [bookFeedUrl, setBookFeedUrl] = useState<string>(
    OFFICIAL_LINKS.amazonBooks
  );
  const [lastBookSyncAt, setLastBookSyncAt] = useState<string>('');

  const [submittedStories, setSubmittedStories] = useState<StudentStoryItem[]>([]);
  const [syncedGoogleReviews, setSyncedGoogleReviews] = useState<
    StudentStoryItem[]
  >([]);
  const [googleListing, setGoogleListing] = useState<GoogleListingSnapshot>(
    DEFAULT_GOOGLE_LISTING_SNAPSHOT
  );

  useEffect(() => {
    try {
      const savedRegs = window.localStorage.getItem(REGISTRATIONS_KEY);
      if (savedRegs) {
        setRegistrations(JSON.parse(savedRegs) as SeekerRegistration[]);
      }
      const savedPrograms = window.localStorage.getItem(PROGRAMS_KEY);
      if (savedPrograms) {
        const parsed = JSON.parse(savedPrograms) as ProgramItem[];
        setPrograms(mergeDefaultPrograms(parsed));
      }
      const storedStories = loadStoredStudentStories();
      if (storedStories.length > 0) {
        setSubmittedStories(storedStories);
      }
    } catch {
      // Ignore storage errors
    } finally {
      hasHydratedStorageRef.current = true;
    }
  }, []);

  // Real-time Cloud Firestore subscription for Student Stories (persists globally across all browsers & Vercel)
  useEffect(() => {
    const unsubscribe = subscribeToStudentStories((cloudStories) => {
      const localPending = loadStoredStudentStories();
      void backfillLocalStoriesToFirestore(localPending, cloudStories);

      setSubmittedStories((prev) => {
        const merged = sortStudentStoriesNewestFirst(
          mergeUniqueStudentStories(prev, cloudStories)
        );
        saveStoredStudentStories(merged);
        return merged;
      });
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Hydrate live Blogs (auto-synced with atmasaadhaan.blogspot.com), Books (Amazon), Testimonials & Google Reviews
  useEffect(() => {
    let active = true;

    fetch('/api/books?refresh=1')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.books) && data.books.length > 0) {
          setBooks(ensurePart9(data.books));
        }
        if (typeof data.bookFeedUrl === 'string' && data.bookFeedUrl) {
          setBookFeedUrl(data.bookFeedUrl);
        }
        if (typeof data.lastBookSyncAt === 'string') {
          setLastBookSyncAt(data.lastBookSyncAt);
        }
      })
      .catch(() => {});

    fetch('/api/testimonials?refresh=1')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.submittedStories) && data.submittedStories.length > 0) {
          void backfillLocalStoriesToFirestore(data.submittedStories, []);
          setSubmittedStories((prev) =>
            sortStudentStoriesNewestFirst(
              mergeUniqueStudentStories(prev, data.submittedStories)
            )
          );
        }
        if (Array.isArray(data.syncedGoogleReviews)) {
          setSyncedGoogleReviews((prev) =>
            mergeLiveGoogleReviews(prev, data.syncedGoogleReviews)
          );
        }
        if (data.googleListing && typeof data.googleListing === 'object') {
          setGoogleListing((prev) => ({ ...prev, ...data.googleListing }));
        }
      })
      .catch(() => {});

    fetch('/api/programs')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.programs) && data.programs.length > 0) {
          setPrograms(mergeDefaultPrograms(data.programs as ProgramItem[]));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  // One Blogger loader for all routes, including direct article visits.
  useEffect(() => {
    let active = true;
    let blogRequestPending = false;
    const pullBlogs = async () => {
      if (blogRequestPending || !active) return;
      blogRequestPending = true;
      try {
        for (let attempt = 0; attempt < 3 && active; attempt++) {
          try {
            const res = await fetch('/api/blogs?refresh=1', { cache: 'no-store', signal: AbortSignal.timeout(25000) });
            if (!res.ok) throw new Error('Blog feed unavailable');
            const data = await res.json();
            if (!active) return;
            if (!Array.isArray(data.blogs) || data.blogs.length === 0) throw new Error('Empty blog feed');
            setBlogs(data.blogs);
            if (Array.isArray(data.bloggers)) setBloggers(data.bloggers);
            if (typeof data.lastBlogSyncAt === 'string') setLastBlogSyncAt(data.lastBlogSyncAt);
            return;
          } catch (error) {
            if (attempt === 2 && active) console.warn('Blogger synchronization failed; retaining existing posts', error);
            if (attempt < 2 && active) await new Promise(resolve => window.setTimeout(resolve, 1500 * (attempt + 1)));
          }
        }
      } finally {
        blogRequestPending = false;
      }
    };


    void pullBlogs();
    const onVisible = () => {
      if (document.visibilityState === 'visible') void pullBlogs();
    };
    window.addEventListener('focus', onVisible);
    document.addEventListener('visibilitychange', onVisible);
    const timer = window.setInterval(onVisible, 60000);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener('focus', onVisible);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  // Auto-refresh Amazon books, live student stories & Google reviews
  useEffect(() => {
    const isBooksView = currentPath === 'books';
    const isTestimonialsOrHome =
      currentPath === 'testimonials' || currentPath === 'home';
    if (!isBooksView && !isTestimonialsOrHome) return;

    let active = true;
    const pullBooks = () => {
      fetch('/api/books?refresh=1')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!active || !data) return;
          if (Array.isArray(data.books) && data.books.length > 0) {
            setBooks(ensurePart9(data.books));
          }
          if (typeof data.bookFeedUrl === 'string' && data.bookFeedUrl) {
            setBookFeedUrl(data.bookFeedUrl);
          }
          if (typeof data.lastBookSyncAt === 'string') {
            setLastBookSyncAt(data.lastBookSyncAt);
          }
        })
        .catch(() => {});
    };

    const pullTestimonials = () => {
      fetch('/api/testimonials?refresh=1')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!active || !data) return;
          if (Array.isArray(data.submittedStories) && data.submittedStories.length > 0) {
            setSubmittedStories((prev) => {
              const merged = sortStudentStoriesNewestFirst(
                mergeUniqueStudentStories(prev, data.submittedStories)
              );
              saveStoredStudentStories(merged);
              return merged;
            });
          }
          if (Array.isArray(data.syncedGoogleReviews)) {
            setSyncedGoogleReviews((prev) =>
              mergeLiveGoogleReviews(prev, data.syncedGoogleReviews)
            );
          }
          if (data.googleListing && typeof data.googleListing === 'object') {
            setGoogleListing((prev) => ({ ...prev, ...data.googleListing }));
          }
        })
        .catch(() => {});
    };

    if (isBooksView) pullBooks();
    if (isTestimonialsOrHome) pullTestimonials();

    const onFocusOrVisible = () => {
      if (document.visibilityState && document.visibilityState !== 'visible') {
        return;
      }

      if (isBooksView) pullBooks();
      if (isTestimonialsOrHome) pullTestimonials();
    };

    window.addEventListener('focus', onFocusOrVisible);
    document.addEventListener('visibilitychange', onFocusOrVisible);
    const intervalId = window.setInterval(
      () => {

        if (isBooksView) pullBooks();
        if (isTestimonialsOrHome) pullTestimonials();
      },
      currentPath === 'testimonials' ? 60000 : 120000
    );

    return () => {
      active = false;
      window.removeEventListener('focus', onFocusOrVisible);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
      window.clearInterval(intervalId);
    };
  }, [currentPath]);

  useEffect(() => {
    if (!hasHydratedStorageRef.current) return;
    try {
      localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
    } catch {
      // Ignore storage quota errors
    }
  }, [registrations]);

  useEffect(() => {
    if (!hasHydratedStorageRef.current) return;
    try {
      localStorage.setItem(PROGRAMS_KEY, JSON.stringify(programs));
    } catch {
      // Ignore storage quota errors
    }
  }, [programs]);

  const activeBlogPost = useMemo(() => {
    if ((currentPath !== 'blog' && currentPath !== 'blogs') || !preselectId) {
      return null;
    }
    return (
      blogs.find((b) => b.slug === preselectId || b.id === preselectId) || null
    );
  }, [blogs, currentPath, preselectId]);

  useEffect(() => {
    applyRouteSeoToDocument(currentPath, activeBlogPost);
  }, [currentPath, activeBlogPost]);

  useEffect(() => {
    const syncRoute = () => {
      const parsed = resolveAppRoute();
      setCurrentPath(parsed.path);
      setPreselectId(parsed.preselect);
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigate = (path: PagePath, targetPreselectId?: string) => {
    const normalizedPath: PagePath = path === 'blogs' ? 'blog' : path;
    setPreselectId(targetPreselectId);
    setCurrentPath(normalizedPath);
    let targetUrl = normalizedPath === 'home' ? '/' : `/${normalizedPath}`;
    if (normalizedPath === 'course-registration' && targetPreselectId) {
      const [courseSlug, tierSlug] = targetPreselectId.split(':');
      targetUrl = tierSlug
        ? `/course-registration/${courseSlug}/${tierSlug}`
        : `/course-registration/${courseSlug}`;
    } else if (normalizedPath === 'blog' && targetPreselectId) {
      targetUrl = `/blog/${encodeURIComponent(targetPreselectId)}`;
    } else if (targetPreselectId) {
      targetUrl = `/${normalizedPath}?item=${encodeURIComponent(targetPreselectId)}`;
    }
    window.history.pushState({}, '', targetUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyGatewayDiscount = (checkout: PaymentCheckoutContext): PaymentCheckoutContext => {
    const originalPercent = checkout.originalDiscountPercent ?? checkout.discountPercent ?? 0;
    const originalInr = checkout.originalDiscountedInr ?? checkout.amountInr;
    const originalUsd = checkout.originalDiscountedUsd ?? checkout.amountUsd;
    const reduced = checkout.kind === 'course' && checkout.discountApplied && originalPercent === 20 && checkout.gateway === 'emi';
    const baseInr = checkout.baseFeeInr ?? Math.round(originalInr / .8);
    const baseUsd = checkout.baseFeeUsd ?? Math.round(originalUsd / .8);
    const amountInr = reduced ? baseInr - Math.round(baseInr * .1) : originalInr;
    const amountUsd = reduced ? baseUsd - Math.round(baseUsd * .1) : originalUsd;
    return {...checkout, originalDiscountPercent: originalPercent, originalDiscountedInr: originalInr, originalDiscountedUsd: originalUsd, amountInr, amountUsd, discountPercent: reduced ? 10 : originalPercent, amountLocal: checkout.currency === 'INR' ? amountInr : checkout.currency === 'USD' ? amountUsd : convertUsdToCurrency(amountUsd, checkout.currency, rates, rate)};
  };

  const handleProceedToPayment = (checkout: PaymentCheckoutContext) => {
    const normalizedCurrency = normalizeCurrencyCode(checkout.currency || 'INR');
    const normalizedGateway = normalizeGatewaySelection(checkout.gateway, {
      currency: normalizedCurrency,
      kind: checkout.kind,
      isDonation: checkout.isDonation,
      amountUsd: checkout.amountUsd,
      amountInr: checkout.amountInr,
      rate,
      rates,
    });
    setPaymentCheckout(applyGatewayDiscount({
      ...checkout,
      currency: normalizedCurrency,
      gateway: normalizedGateway,
    }));
    navigate('payment');
  };

  const handleChangePaymentGateway = (gateway: PaymentGateway) => {
    setPaymentCheckout((prev) => {
      if (!prev) return prev;
      const nextGateway = normalizeGatewaySelection(gateway, {
        currency: prev.currency,
        kind: prev.kind,
        isDonation: prev.isDonation,
        amountUsd: prev.amountUsd,
        amountInr: prev.amountInr,
        rate,
        rates,
      });
      return applyGatewayDiscount({ ...prev, gateway: nextGateway });
    });
  };

  const handleChangePaymentCurrency = (nextCurrency: string) => {
    setPaymentCheckout((prev) => {
      if (!prev) return prev;
      const code = normalizeCurrencyCode(nextCurrency);
      const nextInr =
        prev.amountInr > 0 ? prev.amountInr : convertUsdToInr(prev.amountUsd, rate);
      const nextLocal =
        code === 'INR'
          ? nextInr
          : code === 'USD'
          ? prev.amountUsd
          : convertUsdToCurrency(prev.amountUsd, code, rates, rate);
      const nextGateway = normalizeGatewaySelection(prev.gateway, {
        currency: code,
        kind: prev.kind,
        isDonation: prev.isDonation,
        amountUsd: prev.amountUsd,
        amountInr: nextInr,
        rate,
        rates,
      });
      return applyGatewayDiscount({
        ...prev,
        currency: code,
        amountInr: nextInr,
        amountLocal: nextLocal,
        gateway: nextGateway,
      });
    });
  };

  const handleSaveRegistration = (record: SeekerRegistration) => {
    setRegistrations((prev) => [record, ...prev]);

    submitNotificationEvent(
      {
        category: record.kind,
        fullName: record.fullName,
        email: record.email,
        phone: record.phone,
        itemTitle: record.itemTitle,
        preferredMode: record.preferredMode,
        preferredSlot: record.preferredSlot,
        countryCity: record.countryCity,
        experienceLevel: record.experienceLevel,
        notes: record.intentionNotes,
        uploadedDocuments: record.uploadedDocuments,
        currency: record.currency,
        amountInr: record.amountInr,
        amountUsd: record.amountUsd,
        amountPaid: record.amountPaid,
        discountApplied: record.discountApplied,
        discountCode: record.discountCode,
        gateway: record.gatewaySelected,
        referenceCode: record.referenceCode,
      },
      getGmailAuthState().accessToken
    )
      .then(() => setNotificationRefreshTick((n) => n + 1))
      .catch(() => {});
  };

  const handleClaimBlessing = () => {
    setBlessingClaimed(true);
    if (
      currentPath === 'personal-sessions' ||
      currentPath.startsWith('personal-')
    ) {
      navigate('session-booking');
    } else if (currentPath === 'programs-and-sunday-seva') {
      navigate('program-registration');
    } else {
      navigate('course-registration');
    }
  };

  const handleUpdatePrograms = (next: ProgramItem[]) => {
    setPrograms(next);
    fetch('/api/programs', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ programs: next }),
    }).catch(() => {});
  };

  const handleResetPrograms = () => {
    handleUpdatePrograms(DEFAULT_PROGRAMS_AND_SEVA);
  };

  const handlePublishBlog = async (payload: {
    title: string;
    category: string;
    author: string;
    summary: string;
    keyTakeaway: string;
    content: string[];
  }) => {
    const resp = await fetch('/api/blogs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.blogs)) setBlogs(data.blogs);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    const resp = await fetch(`/api/blogs/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.blogs)) setBlogs(data.blogs);
    }
  };

  const handleConnectBlogger = async (payload: {
    name: string;
    role: string;
    feedUrl?: string;
    websiteUrl?: string;
  }) => {
    const resp = await fetch('/api/bloggers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.bloggers)) setBloggers(data.bloggers);
      if (Array.isArray(data.blogs)) setBlogs(data.blogs);
      if (typeof data.lastBlogSyncAt === 'string') {
        setLastBlogSyncAt(data.lastBlogSyncAt);
      }
    }
  };

  const handleSyncBloggerFeeds = async (): Promise<number> => {
    const resp = await fetch('/api/blogs/sync-feeds', { method: 'POST' });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.blogs)) setBlogs(data.blogs);
      if (Array.isArray(data.bloggers)) setBloggers(data.bloggers);
      if (typeof data.lastBlogSyncAt === 'string') {
        setLastBlogSyncAt(data.lastBlogSyncAt);
      }
      return Number(data.importedCount) || 0;
    }
    return 0;
  };

  const handleSyncAmazonBooks = async (
    feedUrl?: string
  ): Promise<{ message: string }> => {
    const resp = await fetch('/api/books/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ feedUrl }),
    });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.books)) setBooks(ensurePart9(data.books));
      if (typeof data.bookFeedUrl === 'string') setBookFeedUrl(data.bookFeedUrl);
      if (typeof data.lastBookSyncAt === 'string') {
        setLastBookSyncAt(data.lastBookSyncAt);
      }
      return { message: String(data.message || 'Amazon catalog checked.') };
    }
    return { message: 'Unable to contact sync endpoint right now.' };
  };

  const handlePublishStudentStory = async (
    payload: TestimonialSubmissionInput
  ): Promise<{ story: StudentStoryItem; savedToServer: boolean }> => {
    const newStory = buildNewStudentStory(payload);
    let savedToCloud = false;
    let savedStory = newStory;

    try {
      savedStory = await publishStudentStoryToFirestore(newStory);
      savedToCloud = true;
    } catch {
      // Fall back to API / local persistence below if Firestore is unreachable
    }

    let savedToBackend = false;
    try {
      const resp = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (resp.ok) {
        const data = await resp.json();
        if (!savedToCloud && data?.story) {
          savedStory = data.story as StudentStoryItem;
        }
        savedToBackend = true;
      }
    } catch {
      // Ignore secondary server backup failure when Firestore succeeded
    }

    setSubmittedStories((prev) => {
      const merged = sortStudentStoriesNewestFirst(
        mergeUniqueStudentStories(prev, [savedStory])
      );
      saveStoredStudentStories(merged);
      return merged;
    });

    if (!savedToCloud && !savedToBackend) {
      throw new Error('Unable to sync reflection to cloud storage right now.');
    }

    return { story: savedStory, savedToServer: true };
  };

  const lastClientPlaceSyncRef = useRef<string>('');
  const handleClientPlaceSynced = useCallback(
    (snapshot: ClientGooglePlaceSnapshot) => {
      const key = `${snapshot.rating ?? ''}-${snapshot.userRatingCount ?? ''}-${
        snapshot.reviews?.length ?? 0
      }`;
      if (lastClientPlaceSyncRef.current === key) return;
      lastClientPlaceSyncRef.current = key;

      if (
        typeof snapshot.rating === 'number' ||
        typeof snapshot.userRatingCount === 'number' ||
        snapshot.displayName
      ) {
        setGoogleListing((prev) => ({
          ...prev,
          displayName: snapshot.displayName || prev.displayName,
          rating:
            typeof snapshot.rating === 'number' ? snapshot.rating : prev.rating,
          userRatingCount:
            typeof snapshot.userRatingCount === 'number'
              ? snapshot.userRatingCount
              : prev.userRatingCount,
          placeUri: snapshot.googleMapsURI || prev.placeUri,
          reviewsUri: snapshot.googleMapsURI || prev.reviewsUri,
          lastSyncedAt: new Date().toISOString(),
          syncSource: 'google-places-live',
        }));
      }

      if (Array.isArray(snapshot.reviews) && snapshot.reviews.length > 0) {
        const mapped = mapGooglePlaceReviewsToStories(
          snapshot.reviews,
          snapshot.googleMapsURI || OFFICIAL_LINKS.googleListing
        );
        if (mapped.length > 0) {
          setSyncedGoogleReviews((prev) => mergeLiveGoogleReviews(prev, mapped));
        }
      }

      fetch('/api/google-reviews/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientPlaceSnapshot: snapshot }),
      }).catch(() => {});
    },
    []
  );

  const handleSyncGoogleReviews = async (
    feedUrl?: string
  ): Promise<{ message: string }> => {
    const resp = await fetch('/api/google-reviews/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(
        typeof feedUrl === 'string' ? { feedUrl } : {}
      ),
    });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.syncedGoogleReviews)) {
        setSyncedGoogleReviews((prev) =>
          mergeLiveGoogleReviews(prev, data.syncedGoogleReviews)
        );
      }
      if (data.googleListing && typeof data.googleListing === 'object') {
        setGoogleListing((prev) => ({ ...prev, ...data.googleListing }));
      }
      return {
        message: String(
          data.message || 'Synced live with AtmaSaadhaan Google listing.'
        ),
      };
    }
    return { message: 'Unable to reach Google listing sync right now.' };
  };

  const handleAddMonthlyBook = async (payload: {
    title: string;
    subtitle: string;
    description: string;
    priceInr: number;
    priceUsd: number;
    amazonUrl: string;
    coverImage: string;
    pages: number;
    publishedMonth: string;
  }) => {
    const resp = await fetch('/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.books)) setBooks(ensurePart9(data.books));
    }
  };

  const handleDeleteBook = async (id: string) => {
    const resp = await fetch(`/api/books/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data.books)) setBooks(ensurePart9(data.books));
    }
  };

  const matchedCourse = liveCourses.find((c) => c.path === currentPath);
  const matchedSession = liveSessions.find((s) => s.path === currentPath);
  const livePrograms = useMemo(
    () => applyExchangeRateToPrograms(programs, rate),
    [programs, rate]
  );
  const liveBooks = useMemo(
    () => applyExchangeRateToBooks(books, rate),
    [books, rate]
  );

  const renderMainContent = () => {
    if (matchedCourse) {
      return (
        <CourseDetailPage
          course={matchedCourse}
          onNavigate={navigate}
        />
      );
    }

    if (matchedSession) {
      return (
        <PersonalSessionDetailPage
          session={matchedSession}
          onNavigate={navigate}
        />
      );
    }

    switch (currentPath) {
      case 'online-yoga-teacher-training-in-india': {
        const course =
          liveCourses.find((c) => c.id === 'yoga-ttc') ||
          COURSES.find((c) => c.id === 'yoga-ttc')!;
        return <CourseDetailPage course={course} onNavigate={navigate} />;
      }
      case 'live-online-pranayama-classes': {
        const course =
          liveCourses.find((c) => c.id === 'pranayama') ||
          COURSES.find((c) => c.id === 'pranayama')!;
        return <CourseDetailPage course={course} onNavigate={navigate} />;
      }
      case 'online-kundalini-awakening-course': {
        const course =
          liveCourses.find((c) => c.id === 'kundalini-yoga') ||
          COURSES.find((c) => c.id === 'kundalini-yoga')!;
        return <CourseDetailPage course={course} onNavigate={navigate} />;
      }
      case 'spiritual-energy-healing': {
        const course =
          liveCourses.find((c) => c.id === 'reiki') ||
          COURSES.find((c) => c.id === 'reiki')!;
        return <CourseDetailPage course={course} onNavigate={navigate} />;
      }
      case 'yoga-for-beginners-and-seniors':
      case 'yoga-for-women-and-housewives':
      case 'yoga-for-working-professionals':
      case 'yoga-for-students-and-gen-z':
        return (
          <AudienceLandingPage
            slug={currentPath as AudienceSlug}
            onNavigate={navigate}
          />
        );
      case 'about':
      case 'about-us':
        return <AboutPage initialSection="overview" onNavigate={navigate} />;
      case 'introduction-institute':
        return <AboutPage initialSection="introduction" onNavigate={navigate} />;
      case 'about-institute':
        return <AboutPage initialSection="institute" onNavigate={navigate} />;
      case 'dream-project':
        return <DreamProjectPage />;
      case 'about-founder':
        return <AboutPage initialSection="founder" onNavigate={navigate} />;
      case 'pranamarga-ttc':
        return <TtcCoursesPage onNavigate={navigate} pranamargaOnly />;
      case 'yogamarga-ttc':
        return <TtcCoursesPage onNavigate={navigate} yogamargaOnly />;
      case 'specialized-yoga-ttc':
        return <TtcCoursesPage onNavigate={navigate} specializedOnly />;
      case 'ttc-courses':
        return <TtcCoursesPage onNavigate={navigate} />;
      case '51-day-sadhana':
      case 'programs-and-sunday-seva':
        return (
          <ProgramsSevaPage
            programs={livePrograms}
            onUpdatePrograms={handleUpdatePrograms}
            onResetPrograms={handleResetPrograms}
            onNavigate={navigate}
            onOpenCorporateProgram={(cfg) => {
              setCorporateDraftConfig(cfg);
              navigate('corporate-programs');
            }}
          />
        );
      case 'corporate-programs':
        return (
          <CorporateRegistrationPage
            initialConfig={corporateDraftConfig}
            onNavigate={navigate}
            onSaveRegistration={handleSaveRegistration}
            onProceedToPayment={handleProceedToPayment}
          />
        );
      case 'personal-sessions':
        return (
          <PersonalSessionsPage
            selectedSessionId={preselectId}
            onNavigate={navigate}
          />
        );
      case 'blog':
      case 'blogs':
        return (
          <BlogsPage
            blogs={blogs}
            bloggers={bloggers}
            lastBlogSyncAt={lastBlogSyncAt}
            selectedSlug={preselectId}
            onSelectArticle={(slug) => navigate('blog', slug)}
            onNavigate={navigate}
            onPublishBlog={handlePublishBlog}
            onDeleteBlog={handleDeleteBlog}
            onConnectBlogger={handleConnectBlogger}
            onSyncBloggerFeeds={handleSyncBloggerFeeds}
          />
        );
      case 'books':
        return (
          <BooksPage
            books={liveBooks}
            bookFeedUrl={bookFeedUrl}
            lastBookSyncAt={lastBookSyncAt}
            onSyncAmazonBooks={handleSyncAmazonBooks}
            onAddMonthlyBook={handleAddMonthlyBook}
            onDeleteBook={handleDeleteBook}
          />
        );
      case 'donation-seva':
        return <DonationSevaPage onSaveRegistration={handleSaveRegistration} />;
      case 'testimonials':
        return (
          <TestimonialsPage
            submittedStories={submittedStories}
            syncedGoogleReviews={syncedGoogleReviews}
            googleListing={googleListing}
            onPublishStudentStory={handlePublishStudentStory}
            onSyncGoogleReviews={handleSyncGoogleReviews}
            onNavigate={navigate}
            onTestimonialSubmitted={() => setNotificationRefreshTick((n) => n + 1)}
          />
        );
      case 'faq':
        return <FaqPage onNavigate={navigate} />;
      case 'contact':
      case 'contact-us':
        return (
          <ContactPage
            onEnquiryLogged={() => setNotificationRefreshTick((n) => n + 1)}
            onPlaceDetailsSynced={handleClientPlaceSynced}
            onNavigate={navigate}
          />
        );
      case 'course-registration':
      case 'program-registration':
      case 'session-booking':
        return (
          <RegistrationPage
            mode={currentPath}
            programs={livePrograms}
            preselectId={preselectId}
            autoApplyBlessing={blessingClaimed}
            onNavigate={navigate}
            onSaveRegistration={handleSaveRegistration}
            onProceedToPayment={handleProceedToPayment}
          />
        );
      case 'payment':
        return (
          <PaymentPage
            checkout={paymentCheckout}
            onChangeGateway={handleChangePaymentGateway}
            onChangeCurrency={handleChangePaymentCurrency}
            onNavigate={navigate}
            onPaymentConfirmedLogged={() =>
              setNotificationRefreshTick((n) => n + 1)
            }
          />
        );
      case 'privacy-policy':
      case 'refund-policy':
      case 'terms-and-conditions':
        return <LegalPolicyPage policy={currentPath} onNavigate={navigate} />;
      case 'terms':
        return (
          <LegalPolicyPage
            policy="terms-and-conditions"
            onNavigate={navigate}
          />
        );
      case '404':
        return <NotFoundPage onNavigate={navigate} />;
      case 'home':
      default:
        return (
          <HomePage
            onNavigate={navigate}
            programs={livePrograms}
            books={liveBooks}
            blogs={blogs}
            submittedStories={submittedStories}
            syncedGoogleReviews={syncedGoogleReviews}
            googleListing={googleListing}
            onEnquiryLogged={() => setNotificationRefreshTick((n) => n + 1)}
            onPlaceDetailsSynced={handleClientPlaceSynced}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {mapsQuotaExceeded && (
        <div
          role="status"
          className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm flex items-center justify-center gap-3"
        >
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
          <button
            type="button"
            onClick={() => setMapsQuotaExceeded(false)}
            aria-label="Dismiss Google Maps notice"
            className="text-amber-900 hover:text-amber-950"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenSanctuary={() => openSanctuary('records')}
        registrationsCount={registrations.length}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 w-full pt-20 bg-surface">
        {language === 'hi' && (
          <div
            role="status"
            className="bg-secondary/10 border-b border-secondary/25 px-5 py-2.5 text-center text-xs sm:text-sm text-on-surface"
          >
            {UI_LABELS.hi.languageBanner}
          </div>
        )}
        {renderMainContent()}
      </main>

      <Footer onNavigate={navigate} />

      <BlessingBanner
        currentPath={currentPath}
        onClaimBlessing={handleClaimBlessing}
      />

      <AiHelpChatbox currentPath={currentPath} onNavigate={navigate} />

      <FloatingWhatsAppButton />

      <CookieConsentBanner onNavigate={navigate} />

      <SeekerDrawer
        open={sanctuaryOpen}
        onClose={() => setSanctuaryOpen(false)}
        registrations={registrations}
        blessingActive={blessingClaimed}
        onClearRegistrations={() => setRegistrations([])}
        onNavigate={navigate}
        refreshTick={notificationRefreshTick}
        initialTab={sanctuaryInitialTab}
      />
    </div>
  );
}

export default function App(props: AppProps = {}) {
  return (
    <PreferencesProvider>
      <ExchangeRateProvider>
        <AppContent {...props} />
        <SpeedInsights />
      </ExchangeRateProvider>
    </PreferencesProvider>
  );
}
