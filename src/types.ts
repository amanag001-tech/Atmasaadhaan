export type PagePath =
  | 'crystal-healing'
  | 'akashic-records-and-healing'
  | 'third-eye-activation'
  | 'money-reiki'
  | 'shiva-shakti-reiki'
  | 'hanuman-reiki'
  | 'ganesh-reiki'
  | 'narayan-reiki'
  | 'pitra-reiki'
  | 'kundalini-reiki'
  | 'crystal-reiki'
  | 'chakra-reiki'
  | 'angelic-reiki'
  | 'karuna-reiki'
  | 'usui-reiki'
  | 'animal-reiki'
  | 'elemental-reiki'
  | 'distance-reiki'
  | 'trataka'
  | 'pranic-healing'
  | 'maha-vidya-reiki'
  | 'planet-healing-reiki'
  | 'home'
  | 'about-us'
  | 'introduction-institute'
  | 'about-institute'
  | 'about-founder'
  | 'dream-project'
  | 'pranamarga-ttc'
  | 'nadi-shodhana-yttc'
  | 'bhastrika-kapalabhati-yttc'
  | 'kumbhaka-yttc'
  | 'traditional-pranayama-yttc'
  | 'advanced-breathing-yttc'
  | 'therapeutic-breath-yttc'
  | 'breathwork-facilitator-yttc'
  | 'yogamarga-ttc'
  | 'hatha-yttc'
  | 'kriya-yttc'
  | 'ashtanga-yttc'
  | 'bhakti-yttc'
  | 'karma-yttc'
  | 'jnana-yttc'
  | 'raja-yttc'
  | 'dhyana-yttc'
  | 'mantra-yttc'
  | 'nada-yttc'
  | 'tantra-yttc'
  | 'laya-yttc'
  | 'specialized-yoga-ttc'
  | 'ttc-courses'
  | 'multidisciplinary-yttc'
  | 'vinyasa-yttc'
  | 'yin-yttc'
  | 'chair-yttc'
  | 'senior-yttc'
  | 'childrens-yttc'
  | 'chakra-yttc'
  | 'holistic-wellness-yttc'
  | 'prenatal-yttc'
  | 'post-pregnancy-yttc'
  | 'yoga-ttc'
  | 'pranayama'
  | 'meditation'
  | 'reiki'
  | 'chakra-healing'
  | 'sound-healing'
  | 'kundalini-activation'
  | 'yoga-nidra'
  | 'kundalini-yoga'
  | 'mindfulness'
  | 'swar-vigyan'
  | 'programs-and-sunday-seva'
  | 'personal-sessions'
  | 'personal-yoga'
  | 'personal-pranayama'
  | 'personal-meditation'
  | 'personal-crystal-healing'
  | 'personal-akashic-records-and-healing'
  | 'personal-money-reiki'
  | 'personal-shiva-shakti-reiki'
  | 'personal-hanuman-reiki'
  | 'personal-ganesh-reiki'
  | 'personal-narayan-reiki'
  | 'personal-pitra-reiki'
  | 'personal-kundalini-reiki'
  | 'personal-crystal-reiki'
  | 'personal-chakra-reiki'
  | 'personal-angelic-reiki'
  | 'personal-karuna-reiki'
  | 'personal-usui-reiki'
  | 'personal-animal-reiki'
  | 'personal-elemental-reiki'
  | 'personal-distance-reiki'
  | 'personal-pranic-healing'
  | 'personal-maha-vidya-reiki'
  | 'personal-planet-healing-reiki'
  | 'personal-reiki'
  | 'personal-chakra-healing'
  | 'personal-sound-healing'
  | 'personal-yoga-nidra'
  | 'personal-kundalini-awakening'
  | 'personal-astrology'
  | 'blog'
  | 'blogs'
  | 'books'
  | 'donation-seva'
  | 'testimonials'
  | 'contact-us'
  | 'course-registration'
  | 'program-registration'
  | 'corporate-programs'
  | 'session-booking'
  | 'payment'
  | 'privacy-policy'
  | 'refund-policy'
  | 'terms-and-conditions'
  | 'online-yoga-teacher-training-in-india'
  | 'live-online-pranayama-classes'
  | 'online-kundalini-awakening-course'
  | 'spiritual-energy-healing'
  | '51-day-sadhana'
  | 'yoga-for-beginners-and-seniors'
  | 'yoga-for-women-and-housewives'
  | 'yoga-for-working-professionals'
  | 'yoga-for-students-and-gen-z'
  | 'about'
  | 'faq'
  | 'contact'
  | 'terms'
  | '404';

export type OfferingDirectoryTab = 'ttc' | 'sessions' | 'programs';
export type CurrencyMode = string;
export type PaymentGateway = 'upi' | 'paypal' | 'wise' | 'card' | 'emi';

export interface PaymentCheckoutContext {
  originalDiscountedInr?: number;
  originalDiscountedUsd?: number;
  originalDiscountPercent?: number;
  baseFeeInr?: number;
  baseFeeUsd?: number;
  courseDuration?: string;
  gateway: PaymentGateway;
  kind: 'course' | 'program' | 'session' | 'seva';
  itemTitle: string;
  subtitle?: string;
  fullName: string;
  email: string;
  phone: string;
  preferredMode: string;
  preferredSlot?: string;
  amountInr: number;
  amountUsd: number;
  amountLocal?: number;
  billingPeriod?: string;
  currency: CurrencyMode;
  discountApplied: boolean;
  discountPercent?: number;
  referenceCode: string;
  visualVariant?: string;
  isDonation?: boolean;
}

export interface CourseTier {
  id: string;
  label: string;
  duration: string;
  priceInr: number;
  priceUsd: number;
  billingPeriod?: string;
  intro: string;
  overview?: string;
  highlights?: string[];
}

export interface CourseItem {
  specialized?: boolean;
  yogamarga?: boolean;
  pranamarga?: boolean;
  id: string;
  path: PagePath;
  title: string;
  shortTitle: string;
  kicker: string;
  locationOrMode: string;
  description: string;
  highlights: string[];
  tiers: CourseTier[];
  exclusiveTag?: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  fullOverview: string;
  curriculumModules: {
    moduleNumber: string;
    title: string;
    topics: string[];
  }[];
  prerequisites: string;
  certification: string;
  nextCohort: string;
}

export interface SessionItem {
  id: string;
  path: PagePath;
  title: string;
  shortTitle: string;
  durationAndMode: string;
  facilitator: string;
  description: string;
  fullOverview: string;
  priceInr: number;
  priceUsd: number;
  priceDisplay: string;
  usdDisplay: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  outcomes: string[];
  availableSlots: string[];
  visualVariant: string;
  imageUrl?: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  badgeText: string;
  scheduleLabel: string;
  nextDate: string;
  description: string;
  accessLabel: string;
  priceInr: number;
  priceUsd: number;
  priceDisplay: string;
  usdDisplay: string;
  ctaLabel: string;
  externalFormUrl: string;
  accent: 'primary' | 'secondary' | 'tertiary';
  isFree?: boolean;
  isComingSoon?: boolean;
  posterImage?: string;
  subtitleTag?: string;
  dailyDuration?: string;
  mantraText?: string;
  benefits?: string[];
  highlights: string[];
}

export interface BookFormatOption {
  type: 'kindle-plus' | 'kindle-ebook' | 'paperback' | 'hardcover';
  label: 'Kindle+' | 'Kindle eBook' | 'Paperback' | 'Hardcover';
  priceUsd: number;
  priceInr?: number;
  usdDisplay: string;
  note?: string;
  available: boolean;
  /** Dedicated Amazon link for this edition (falls back to the book's main link). */
  url?: string;
  /** ISO date (YYYY-MM-DD). The edition goes live automatically on this date. Never shown to visitors. */
  releaseDate?: string;
}

export interface BookItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  tagColor: 'primary' | 'secondary' | 'tertiary';
  rating: string;
  reviewsCount: string;
  statusBadge?: 'Live on Amazon' | 'Going Live in Dec';
  seriesNote?: string;
  description: string;
  priceInr: number;
  priceUsd: number;
  priceDisplay: string;
  usdDisplay: string;
  formatLabel: string;
  formats?: BookFormatOption[];
  coverImage: string;
  amazonUrl: string;
  pages: number;
  language: string;
  publishedMonth?: string;
  /** True while the book has no live edition yet (shown under Upcoming books). */
  upcoming?: boolean;
  excerpt: string[];
  chapters: string[];
}

export interface BloggerPartner {
  id: string;
  name: string;
  role: string;
  feedUrl?: string;
  websiteUrl?: string;
  addedAt: string;
}

export interface BlogSubheading {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subheadings?: BlogSubheading[];
}

export interface BlogPost {
  id: string;
  slug?: string;
  title: string;
  seoDescription?: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  summary: string;
  content: string[];
  sections?: BlogSection[];
  keyTakeaway: string;
  sourceUrl?: string;
  coverImage?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  roleAndLocation: string;
  country?: string;
  programTag?: string;
  quote: string;
  accent: 'primary' | 'secondary' | 'tertiary';
}

export interface SadhakUploadedFile {
  id: string;
  slotKey: string;
  slotLabel: string;
  originalName: string;
  storedName: string;
  mimeType: string;
  sizeBytes: number;
  url: string;
  uploadedAt: string;
}

export type SadhakQuestionType =
  | 'short_text'
  | 'paragraph'
  | 'radio'
  | 'checkbox'
  | 'dropdown'
  | 'date'
  | 'time'
  | 'scale'
  | 'file_upload';

export interface SadhakFormQuestion {
  id: string;
  title: string;
  description?: string;
  type: SadhakQuestionType;
  required: boolean;
  options?: string[];
  hasOtherOption?: boolean;
  scaleLow?: number;
  scaleHigh?: number;
  scaleLowLabel?: string;
  scaleHighLabel?: string;
  acceptTypes?: ('IMAGE' | 'PDF' | 'DOCUMENT')[];
  maxFiles?: number;
  maxFileSizeMb?: number;
  placeholder?: string;
  sectionTitle?: string;
}

export interface SadhakFormSchema {
  formId: string;
  title: string;
  description: string;
  source: 'default_sadhak_template' | 'google_forms_api';
  syncedAt?: string;
  syncedByEmail?: string;
  questions: SadhakFormQuestion[];
}

export interface SeekerRegistration {
  id: string;
  kind: 'course' | 'program' | 'session' | 'seva';
  itemTitle: string;
  fullName: string;
  email: string;
  phone: string;
  preferredMode: string;
  preferredSlot?: string;
  countryCity?: string;
  experienceLevel?: string;
  intentionNotes?: string;
  uploadedDocuments?: SadhakUploadedFile[];
  gatewaySelected?: PaymentGateway;
  discountApplied: boolean;
  discountCode?: string;
  currency: CurrencyMode;
  amountPaid: number;
  amountInr?: number;
  amountUsd?: number;
  amountLocal?: number;
  createdAt: string;
  referenceCode: string;
}

export type NotificationCategory =
  | 'enquiry'
  | 'course'
  | 'session'
  | 'program'
  | 'seva'
  | 'payment';

export type NotificationDeliveryStatus =
  | 'sent_server_email'
  | 'sent_gmail_oauth'
  | 'pending_gmail_dispatch'
  | 'failed';

export interface NotificationSubmissionPayload {
  category: NotificationCategory;
  fullName: string;
  email: string;
  phone?: string;
  subjectTopic?: string;
  itemTitle?: string;
  preferredMode?: string;
  preferredSlot?: string;
  countryCity?: string;
  experienceLevel?: string;
  notes?: string;
  uploadedDocuments?: SadhakUploadedFile[];
  currency?: CurrencyMode;
  amountInr?: number;
  amountUsd?: number;
  amountLocal?: number;
  amountPaid?: number;
  discountApplied?: boolean;
  discountCode?: string;
  gateway?: PaymentGateway;
  referenceCode?: string;
  transactionRef?: string;
}

export interface NotificationEvent extends NotificationSubmissionPayload {
  id: string;
  recipientEmail: string;
  deliveryStatus: NotificationDeliveryStatus;
  deliveryChannel: string;
  deliveryMessage: string;
  createdAt: string;
  deliveredAt?: string;
}

export type EmailAttemptStatus = 'success' | 'failed' | 'queued';

export interface EmailAttemptLog {
  id: string;
  eventId: string;
  category: NotificationCategory;
  recipientEmail: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  provider: string;
  fromAddress?: string;
  status: EmailAttemptStatus;
  statusCode?: number;
  message: string;
  serverResponse: string;
  isTest?: boolean;
  createdAt: string;
}

export type FaqCategory =
  | '51-day-program'
  | 'energy-exchange'
  | 'session-logistics'
  | 'international-overseas'
  | 'yoga-ttc'
  | 'breath-meditation'
  | 'kundalini-chakra'
  | 'reiki-sound'
  | 'yoga-nidra'
  | 'personal-sessions'
  | 'enrollment';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  categoryLabel: string;
  question: string;
  answer: string;
}
