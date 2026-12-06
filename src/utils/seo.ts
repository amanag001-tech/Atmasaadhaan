import {
  BLOG_POSTS,
  BOOKS,
  COURSES,
  DEFAULT_PROGRAMS_AND_SEVA,
  HOME_FAQS,
  OFFICIAL_LINKS,
  PERSONAL_SESSIONS,
} from '../data/atmasaadhaanData.js';
import { BlogPost, PagePath } from '../types.js';

export const DEFAULT_PUBLIC_SITE_URL = 'https://atmasaadhaan.com';

export const ALL_INDEXABLE_PATHS: PagePath[] = [
  'home',
  'about-us',
  'introduction-institute',
  'about-institute',
  'about-founder',
  'ttc-courses',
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
  'books',
  'donation-seva',
  'testimonials',
  'contact-us',
  'course-registration',
  'program-registration',
  'corporate-programs',
  'session-booking',
  'privacy-policy',
  'refund-policy',
  'terms-and-conditions',
];

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords: string;
  ogType: 'website' | 'article' | 'profile';
  imageUrl: string;
  jsonLd: Record<string, unknown>;
}

export function resolveSiteBaseUrl(
  envAppUrl?: string,
  runtimeOrigin?: string
): string {
  const candidates = [envAppUrl, runtimeOrigin, DEFAULT_PUBLIC_SITE_URL];
  for (const raw of candidates) {
    const cleaned = String(raw || '').trim().replace(/\/+$/, '');
    if (
      cleaned &&
      cleaned !== 'MY_APP_URL' &&
      /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(cleaned)
    ) {
      return cleaned;
    }
  }
  return DEFAULT_PUBLIC_SITE_URL;
}

/**
 * Normalizes a title to sit comfortably inside the optimal 30–60 character SERP window.
 */
export function fitSeoTitle(rawTitle: string): string {
  const clean = String(rawTitle || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= 60) return clean;
  return `${clean.slice(0, 57).trimEnd()}...`;
}

/**
 * Normalizes a meta description to sit inside the 120–160 character snippet window.
 */
export function fitSeoDescription(rawDesc: string): string {
  const clean = String(rawDesc || '').replace(/\s+/g, ' ').trim();
  if (clean.length >= 120 && clean.length <= 160) return clean;
  if (clean.length > 160) {
    return `${clean.slice(0, 157).trimEnd()}...`;
  }
  const padded = `${clean} Guided in Kolkata and live online worldwide by Chandra Prakash Kediya at AtmaSaadhaan Yoga & Healing Sanctuary.`;
  return padded.length <= 160 ? padded : `${padded.slice(0, 157).trimEnd()}...`;
}

export interface GlobalJsonLdOptions {
  ratingValue?: number;
  reviewCount?: number;
}

function escapeHtmlAttr(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function parseIsoDateSafe(rawDate?: string): string | undefined {
  if (!rawDate) return undefined;
  const trimmed = rawDate.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return trimmed.slice(0, 10);
  const parsed = Date.parse(trimmed);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString().split('T')[0];
  }
  return undefined;
}

function computeArticleWordCount(post: BlogPost): number {
  const sectionWords = (post.sections || []).flatMap((sec) => [
    sec.heading,
    ...sec.paragraphs,
    ...(sec.bullets || []),
    ...(sec.subheadings || []).flatMap((sub) => [
      sub.title,
      ...sub.paragraphs,
      ...(sub.bullets || []),
    ]),
  ]);
  const combined = [
    post.title,
    post.summary,
    post.keyTakeaway,
    ...post.content,
    ...sectionWords,
  ]
    .join(' ')
    .trim();
  if (!combined) return 0;
  return combined.split(/\s+/).filter(Boolean).length;
}

function parseIsoReadTime(readTime?: string): string | undefined {
  const match = String(readTime || '').match(/(\d+)\s*min/i);
  if (!match) return undefined;
  return `PT${match[1]}M`;
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildGlobalJsonLdGraph(
  baseUrl: string,
  options?: GlobalJsonLdOptions
): Record<string, unknown> {
  const orgId = `${baseUrl}/#organization`;
  const founderId = `${baseUrl}/#founder`;
  const websiteId = `${baseUrl}/#website`;
  const ratingValue =
    typeof options?.ratingValue === 'number' && options.ratingValue > 0
      ? Math.min(5, options.ratingValue)
      : 5.0;
  const reviewCount =
    typeof options?.reviewCount === 'number' && options.reviewCount > 0
      ? Math.round(options.reviewCount)
      : 17;

  const courseOffers = COURSES.map((c) => ({
    '@type': 'Course',
    '@id': `${baseUrl}/${c.path}#course`,
    name: c.title,
    description: c.description,
    url: `${baseUrl}/${c.path}`,
    provider: { '@id': orgId },
    instructor: { '@id': founderId },
    courseMode: ['online', 'onsite'],
    availableLanguage: ['en', 'hi'],
    hasCourseInstance: c.tiers.map((tier) => ({
      '@type': 'CourseInstance',
      name: `${c.title} — ${tier.label}`,
      courseMode: ['online', 'onsite'],
      courseWorkload: tier.duration,
      offers: {
        '@type': 'Offer',
        price: String(tier.priceUsd),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: `${baseUrl}/course-registration/${c.id}/${tier.id}`,
      },
    })),
    offers: {
      '@type': 'Offer',
      price: String(c.tiers[0]?.priceUsd ?? 0),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${baseUrl}/course-registration/${c.id}`,
    },
  }));

  const groupProgramCourses = DEFAULT_PROGRAMS_AND_SEVA.map((p) => ({
    '@type': 'Course',
    '@id': `${baseUrl}/programs-and-sunday-seva#${p.id}`,
    name: p.title,
    description: p.description,
    url: `${baseUrl}/programs-and-sunday-seva`,
    provider: { '@id': orgId },
    instructor: { '@id': founderId },
    courseMode: ['online', 'onsite'],
    availableLanguage: ['en', 'hi'],
    offers: {
      '@type': 'Offer',
      price: String(p.priceUsd),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${baseUrl}/program-registration?item=${encodeURIComponent(p.id)}`,
    },
  }));

  const sessionOffers = PERSONAL_SESSIONS.map((s) => ({
    '@type': 'Service',
    name: s.title,
    serviceType: s.shortTitle,
    description: s.description,
    url: `${baseUrl}/${s.path}`,
    provider: { '@id': orgId },
    areaServed: ['Worldwide', 'Kolkata, India'],
    offers: {
      '@type': 'Offer',
      price: String(s.priceUsd),
      priceCurrency: 'USD',
      url: `${baseUrl}/session-booking`,
    },
  }));

  const bookItems = BOOKS.map((b, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Book',
      name: b.title,
      author: { '@id': founderId },
      url: b.amazonUrl,
      image: b.coverImage.startsWith('http')
        ? b.coverImage
        : `${baseUrl}${b.coverImage}`,
      bookFormat: 'https://schema.org/EBook',
      numberOfPages: b.pages,
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOrganization', 'Organization', 'LocalBusiness'],
        '@id': orgId,
        name: 'AtmaSaadhaan — From Blockages to Bliss',
        alternateName: [
          'AtmaSaadhaan',
          'AtmaSaadhaan Yoga & Healing Sanctuary',
          'Chandra Prakash Kediya Yoga',
        ],
        url: baseUrl,
        logo: `${baseUrl}/logo-atmasaadhaan.svg`,
        image: `${baseUrl}/images/pranashastra-cover.jpg`,
        description:
          'Authentic Indian yoga lineage offering Online Yoga Teacher Training from India (100–500hr), Live Online Pranayama Classes, Online Kundalini Awakening Course, Spiritual Energy Healing (Reiki, Sound & Chakra), Yoga Nidra, Lal-Kitab & Vedic Astrology, and 51-Day Sadhana in USD ($) across USA, UK, Europe, and Australia.',
        email: OFFICIAL_LINKS.email,
        telephone: [OFFICIAL_LINKS.phonePrimary, OFFICIAL_LINKS.phoneSecondary],
        founder: { '@id': founderId },
        priceRange: '$$',
        currenciesAccepted: 'USD, INR',
        paymentAccepted: 'Credit Card, Debit Card, PayPal, Wise, UPI',
        hasMap: OFFICIAL_LINKS.googleListing,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '06:00',
            closes: '22:00',
          },
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: ratingValue.toFixed(1),
          bestRating: '5',
          worstRating: '1',
          ratingCount: String(reviewCount),
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'Vinayak 3, 30a/100, 18th Ln, Opp. Park Medical, Kali Tala, Bangur Park, Rishra',
          addressLocality: 'Kolkata',
          addressRegion: 'West Bengal',
          postalCode: '712248',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 22.728802,
          longitude: 88.346719,
        },
        areaServed: [
          'Worldwide',
          'United States',
          'United Kingdom',
          'Europe',
          'Australia',
          'Canada',
          'India',
          'Kolkata',
          'United Arab Emirates',
          'Singapore',
        ],
        knowsAbout: [
          'Online Yoga Teacher Training from India',
          'Live Online Pranayama Classes',
          'Online Kundalini Awakening Course',
          'Spiritual Energy Healing',
          'Swar Vigyan',
          'Reiki Healing',
          'Chakra Healing',
          'Sound Healing',
          'Yoga Nidra',
          'Lal-Kitab & Vedic Astrology',
        ],
        sameAs: [
          OFFICIAL_LINKS.youtube,
          OFFICIAL_LINKS.instagram,
          OFFICIAL_LINKS.facebook,
          OFFICIAL_LINKS.telegram,
          OFFICIAL_LINKS.threads,
          OFFICIAL_LINKS.x,
          OFFICIAL_LINKS.amazonBooks,
          OFFICIAL_LINKS.googleListing,
          OFFICIAL_LINKS.bloggerBlog,
          OFFICIAL_LINKS.bloggerProfile,
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'AtmaSaadhaan TTC Courses, 1-on-1 Healing Sessions & Sadhana Programs',
          itemListElement: [...courseOffers, ...groupProgramCourses, ...sessionOffers],
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'admissions and bookings',
          email: OFFICIAL_LINKS.email,
          telephone: OFFICIAL_LINKS.phonePrimary,
          availableLanguage: ['English', 'Hindi'],
        },
      },
      ...courseOffers,
      ...groupProgramCourses,
      {
        '@type': 'Person',
        '@id': founderId,
        name: 'Chandra Prakash Kediya',
        jobTitle: 'Founder, Himalayan Yoga Lineage Master, Breathwork Teacher & Author',
        worksFor: { '@id': orgId },
        email: OFFICIAL_LINKS.email,
        url: `${baseUrl}/about-founder`,
        sameAs: [
          OFFICIAL_LINKS.amazonBooks,
          OFFICIAL_LINKS.youtube,
          OFFICIAL_LINKS.instagram,
          OFFICIAL_LINKS.bloggerBlog,
          OFFICIAL_LINKS.bloggerProfile,
        ],
        knowsAbout: [
          'Online Yoga Teacher Training from India',
          'Live Online Pranayama Classes',
          'Online Kundalini Awakening Course',
          'Spiritual Energy Healing',
          'Swar Vigyan',
          'Pranayama',
          'Hatha & Ashtanga Yoga',
          'Kundalini Yoga',
          'Kundalini Activation Process',
          'Reiki Healing',
          'Chakra Healing',
          'Sound Healing',
          'Yoga Nidra',
          'Mindfulness',
          'Lal-Kitab Astrology',
          'Vedic Astrology',
          'Mudrashastra',
          'Shatkarma',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: baseUrl,
        name: 'AtmaSaadhaan — From Blockages to Bliss',
        publisher: { '@id': orgId },
        inLanguage: 'en',
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Spiritual Books by Chandra Prakash Kediya',
        itemListElement: bookItems,
      },
    ],
  };
}

export function buildRouteSeoMetadata(
  path: PagePath,
  baseUrl: string
): RouteSeoMetadata {
  const canonicalUrl = path === 'home' ? `${baseUrl}/` : `${baseUrl}/${path}`;
  const defaultImage = `${baseUrl}/images/pranashastra-cover.jpg`;
  const globalKeywords =
    'Online Yoga Teacher Training from India, Live Online Pranayama Classes, Online Kundalini Awakening Course, Spiritual Energy Healing, AtmaSaadhaan, Chandra Prakash Kediya, Yoga TTC USA UK Europe Australia, Swar Vigyan, Kundalini Activation Process, Reiki Grand Master, Chakra Healing, Sound Healing, Yoga Nidra, Lal-Kitab Astrology, Vedic Astrology, 51-Day Sadhana';

  const matchedCourse = COURSES.find((c) => c.path === path);
  if (matchedCourse) {
    const title = fitSeoTitle(`${matchedCourse.title} (${matchedCourse.kicker}) | AtmaSaadhaan`);
    const description = fitSeoDescription(matchedCourse.description);
    return {
      title,
      description,
      canonicalUrl,
      keywords: `${matchedCourse.title}, ${matchedCourse.kicker}, ${globalKeywords}`,
      ogType: 'article',
      imageUrl: defaultImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Course',
            name: matchedCourse.title,
            description: matchedCourse.fullOverview,
            url: canonicalUrl,
            provider: {
              '@type': 'EducationalOrganization',
              '@id': `${baseUrl}/#organization`,
              name: 'AtmaSaadhaan — From Blockages to Bliss',
              url: baseUrl,
            },
            instructor: {
              '@type': 'Person',
              '@id': `${baseUrl}/#founder`,
              name: 'Chandra Prakash Kediya',
            },
            courseMode: ['online', 'onsite'],
            availableLanguage: ['en', 'hi'],
            hasCourseInstance: matchedCourse.tiers.map((tier) => ({
              '@type': 'CourseInstance',
              courseMode: ['online', 'onsite'],
              courseWorkload: tier.duration,
              name: `${matchedCourse.title} — ${tier.label}`,
              offers: {
                '@type': 'Offer',
                price: String(tier.priceUsd),
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
                url: `${baseUrl}/course-registration/${matchedCourse.id}/${tier.id}`,
              },
            })),
          },
          buildBreadcrumbJsonLd([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'TTC Courses', url: `${baseUrl}/ttc-courses` },
            { name: matchedCourse.title, url: canonicalUrl },
          ]),
        ],
      },
    };
  }

  const matchedSession = PERSONAL_SESSIONS.find((s) => s.path === path);
  if (matchedSession) {
    const title = fitSeoTitle(`${matchedSession.title} | AtmaSaadhaan`);
    const description = fitSeoDescription(matchedSession.description);
    return {
      title,
      description,
      canonicalUrl,
      keywords: `${matchedSession.title}, Spiritual Energy Healing, Online ${matchedSession.shortTitle}, ${globalKeywords}`,
      ogType: 'article',
      imageUrl: defaultImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            name: matchedSession.title,
            description: matchedSession.fullOverview,
            serviceType: matchedSession.shortTitle,
            url: canonicalUrl,
            areaServed: ['Worldwide', 'United States', 'United Kingdom', 'Europe', 'Australia', 'Kolkata, India'],
            provider: {
              '@type': 'Person',
              '@id': `${baseUrl}/#founder`,
              name: 'Chandra Prakash Kediya',
            },
            offers: {
              '@type': 'Offer',
              price: String(matchedSession.priceUsd),
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: `${baseUrl}/session-booking`,
            },
          },
          buildBreadcrumbJsonLd([
            { name: 'Home', url: `${baseUrl}/` },
            { name: '1-on-1 Healing Sessions', url: `${baseUrl}/personal-sessions` },
            { name: matchedSession.title, url: canonicalUrl },
          ]),
        ],
      },
    };
  }

  switch (path) {
    case 'ttc-courses':
      return {
        title: fitSeoTitle('Online Yoga Teacher Training from India | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Online Yoga Teacher Training from India, Live Online Pranayama Classes, and Online Kundalini Awakening Courses priced in USD ($) for USA, UK, EU & AU.'
        ),
        canonicalUrl,
        keywords: globalKeywords,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'personal-sessions':
      return {
        title: fitSeoTitle('Spiritual Energy Healing & 1-on-1 Sessions | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Book private Spiritual Energy Healing, Reiki, Chakra & Sound Healing, Live Online Pranayama Classes, and Lal-Kitab Astrology from $32 USD worldwide.'
        ),
        canonicalUrl,
        keywords: globalKeywords,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'programs-and-sunday-seva':
      return {
        title: fitSeoTitle('51-Day Sadhana & Live Global Timings | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Join the ongoing 51-Day Sadhana ($249 USD) or Sunday Community Meditation across EST, GMT, CET, AEST & IST with authentic Indian yoga guidance.'
        ),
        canonicalUrl,
        keywords: `51-Day Sadhana, Sunday Community Meditation, ${globalKeywords}`,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ItemList',
              itemListElement: DEFAULT_PROGRAMS_AND_SEVA.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: {
                  '@type': 'Event',
                  name: p.title,
                  description: p.description,
                  eventAttendanceMode: 'https://schema.org/MixedEventAttendanceMode',
                  organizer: {
                    '@type': 'Organization',
                    name: 'AtmaSaadhaan',
                    url: baseUrl,
                  },
                },
              })),
            },
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${baseUrl}/` },
              { name: 'Programs & Sunday Meditation', url: canonicalUrl },
            ]),
          ],
        },
      };

    case 'corporate-programs':
      return {
        title: fitSeoTitle('Global Corporate Yoga & Mindfulness | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Design a custom 3 to 21 day live online corporate wellness program in Pranayama, Meditation, Sound Healing, Reiki, and Yoga Nidra in USD ($).'
        ),
        canonicalUrl,
        keywords: `Corporate Yoga Programs Global, Employee Wellness Meditation, Sound Healing Corporate, ${globalKeywords}`,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'books':
      return {
        title: fitSeoTitle('Spiritual Books by Chandra Prakash Kediya | Amazon'),
        description: fitSeoDescription(
          'Discover Pranashastra, Shatkarma, and the 7-part Mudrashastra series by Chandra Prakash Kediya on Kindle, Paperback, and Hardcover.'
        ),
        canonicalUrl,
        keywords: `Pranashastra, Shatkarma, Mudrashastra, Chandra Prakash Kediya Books, ${globalKeywords}`,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ItemList',
              name: 'Books by Chandra Prakash Kediya',
              itemListElement: BOOKS.map((b, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: {
                  '@type': 'Book',
                  name: b.title,
                  author: { '@type': 'Person', name: 'Chandra Prakash Kediya' },
                  url: b.amazonUrl,
                  image: b.coverImage.startsWith('http')
                    ? b.coverImage
                    : `${baseUrl}${b.coverImage}`,
                },
              })),
            },
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${baseUrl}/` },
              { name: 'Books', url: canonicalUrl },
            ]),
          ],
        },
      };

    case 'blog':
    case 'blogs':
      return {
        title: fitSeoTitle('Yoga, Pranayama & Healing Blog | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Read guides on Online Yoga Teacher Training from India, Live Online Pranayama, Kundalini safety, and Spiritual Energy Healing for global students.'
        ),
        canonicalUrl: `${baseUrl}/blog`,
        keywords: `Yoga Blog India, Online Yoga TTC Guide, Kundalini Pranayama Safety, ${globalKeywords}`,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'about-founder':
      return {
        title: fitSeoTitle('About the Teacher & Indian Lineage | Chandra P Kediya'),
        description: fitSeoDescription(
          'Meet Chandra Prakash Kediya, authentic Indian yoga lineage master guiding Online Yoga Teacher Training, Pranayama, Kundalini & Healing globally.'
        ),
        canonicalUrl,
        keywords: `Chandra Prakash Kediya, ${globalKeywords}`,
        ogType: 'profile',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'about-us':
    case 'introduction-institute':
    case 'about-institute':
      return {
        title: fitSeoTitle('Authentic Indian Yoga Lineage Academy | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Learn how AtmaSaadhaan brings authentic Himalayan yoga, Live Online Pranayama Classes, and Spiritual Energy Healing to USA, UK, EU & Australia.'
        ),
        canonicalUrl,
        keywords: globalKeywords,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'testimonials':
      return {
        title: fitSeoTitle('What International Students Say | AtmaSaadhaan Reviews'),
        description: fitSeoDescription(
          'Read 5-star reviews from international students in USA, UK, Germany, Australia & Canada on Yoga TTC, Pranayama, Kundalini & Energy Healing.'
        ),
        canonicalUrl,
        keywords: `AtmaSaadhaan Reviews, International Yoga TTC Reviews, Chandra Prakash Kediya Testimonials, ${globalKeywords}`,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'contact-us':
      return {
        title: fitSeoTitle('Contact AtmaSaadhaan — Worldwide Zoom & Kolkata'),
        description: fitSeoDescription(
          'Reach Chandra Prakash Kediya & AtmaSaadhaan from USA, UK, Europe, or Australia via WhatsApp (+91 99032 96390) and atmasaadhaan@gmail.com.'
        ),
        canonicalUrl,
        keywords: `Contact AtmaSaadhaan, Online Yoga Academy India, ${globalKeywords}`,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'donation-seva':
      return {
        title: fitSeoTitle('Voluntary Donation & Sacred Seva | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Support spiritual education, book publishing, and Sunday Community Meditation with voluntary seva offerings via PayPal, Wise, Card, or UPI.'
        ),
        canonicalUrl,
        keywords: globalKeywords,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'course-registration':
    case 'program-registration':
    case 'session-booking':
      return {
        title: fitSeoTitle('Enroll Online in USD ($) — Courses & 1-on-1 Sessions'),
        description: fitSeoDescription(
          'Enroll in Online Yoga Teacher Training from India, Live Online Pranayama Classes, or Spiritual Energy Healing in USD via PayPal, Wise & Card.'
        ),
        canonicalUrl,
        keywords: globalKeywords,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'privacy-policy':
      return {
        title: fitSeoTitle('Privacy Policy | AtmaSaadhaan Yoga & Healing'),
        description: fitSeoDescription(
          'Read how AtmaSaadhaan collects, protects, and uses seeker inquiry, TTC registration, astrology chart, and booking data securely.'
        ),
        canonicalUrl,
        keywords: `Privacy Policy, ${globalKeywords}`,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'refund-policy':
      return {
        title: fitSeoTitle('Return & Refund Policy | AtmaSaadhaan Sanctuary'),
        description: fitSeoDescription(
          'Review AtmaSaadhaan return, transfer, rescheduling, and refund guidelines for Yoga TTC courses, 51-Day Sadhana, 1-on-1 sessions, and Seva.'
        ),
        canonicalUrl,
        keywords: `Return and Refund Policy, ${globalKeywords}`,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'terms-and-conditions':
      return {
        title: fitSeoTitle('Terms & Conditions | AtmaSaadhaan Yoga Institute'),
        description: fitSeoDescription(
          'Review AtmaSaadhaan enrollment terms, health disclaimers, code of conduct, intellectual property rules, and Kolkata jurisdiction details.'
        ),
        canonicalUrl,
        keywords: `Terms and Conditions, ${globalKeywords}`,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    default:
      return {
        title: fitSeoTitle('Online Yoga Teacher Training from India | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Live Online Pranayama Classes, Online Yoga Teacher Training from India, Online Kundalini Awakening Course & Spiritual Energy Healing in USD ($).'
        ),
        canonicalUrl,
        keywords: globalKeywords,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };
  }
}

export function buildBlogArticleSeoMetadata(
  post: BlogPost,
  baseUrl: string
): RouteSeoMetadata {
  const cleanBase = resolveSiteBaseUrl(baseUrl);
  const articleSlug = post.slug || post.id;
  const canonicalUrl = `${cleanBase}/blog/${encodeURIComponent(articleSlug)}`;
  const defaultImage = `${cleanBase}/images/pranashastra-cover.jpg`;
  const resolvedImage =
    post.coverImage && /^https?:\/\//i.test(post.coverImage.trim())
      ? post.coverImage.trim()
      : defaultImage;
  const isoDate = parseIsoDateSafe(post.publishedAt);
  const wordCount = computeArticleWordCount(post);
  const timeRequired = parseIsoReadTime(post.readTime);
  const keywords =
    'Online Yoga Teacher Training from India, Live Online Pranayama Classes, Online Kundalini Awakening Course, Spiritual Energy Healing, AtmaSaadhaan Blog, Chandra Prakash Kediya';

  return {
    title: fitSeoTitle(`${post.title} | AtmaSaadhaan Blog`),
    description: fitSeoDescription(post.seoDescription || post.summary),
    canonicalUrl,
    keywords: `${post.category}, ${post.title}, ${keywords}`,
    ogType: 'article',
    imageUrl: resolvedImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.seoDescription || post.summary,
      articleSection: post.category,
      inLanguage: 'en',
      ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
      ...(wordCount > 0 ? { wordCount } : {}),
      ...(timeRequired ? { timeRequired } : {}),
      url: canonicalUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
        breadcrumb: buildBreadcrumbJsonLd([
          { name: 'Home', url: `${cleanBase}/` },
          { name: 'Blog', url: `${cleanBase}/blog` },
          { name: post.title, url: canonicalUrl },
        ]),
      },
      author: {
        '@type': 'Person',
        name: post.author,
        url: `${cleanBase}/about-founder`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'AtmaSaadhaan — From Blockages to Bliss',
        url: cleanBase,
        logo: {
          '@type': 'ImageObject',
          url: `${cleanBase}/logo-atmasaadhaan.svg`,
        },
      },
      image: resolvedImage,
    },
  };
}

export const WORLDWIDE_HREFLANGS = [
  'x-default',
  'en',
  'en-US',
  'en-GB',
  'en-AU',
  'en-CA',
  'en-IN',
] as const;

export function buildSitemapXml(
  baseUrl: string,
  paths: PagePath[] = ALL_INDEXABLE_PATHS,
  extraBlogPosts: BlogPost[] = []
): string {
  const cleanBase = resolveSiteBaseUrl(baseUrl);
  const today = new Date().toISOString().split('T')[0];

  const renderHreflangs = (loc: string) =>
    WORLDWIDE_HREFLANGS.map(
      (lang) =>
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${loc}" />`
    ).join('\n');

  const entries = paths.map((p) => {
    const loc = p === 'home' ? `${cleanBase}/` : `${cleanBase}/${p}`;
    const priority =
      p === 'home'
        ? '1.0'
        : p === 'ttc-courses' ||
          p === 'personal-sessions' ||
          p === 'programs-and-sunday-seva' ||
          p === 'books' ||
          p === 'blog'
        ? '0.9'
        : p.startsWith('personal-') ||
          COURSES.some((c) => c.path === p)
        ? '0.85'
        : '0.75';
    const changefreq =
      p === 'blog' ||
      p === 'blogs' ||
      p === 'books' ||
      p === 'programs-and-sunday-seva'
        ? 'weekly'
        : 'monthly';

    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${renderHreflangs(loc)}
  </url>`;
  });

  const combinedPosts =
    paths === ALL_INDEXABLE_PATHS
      ? Array.from(
          new Map(
            [...BLOG_POSTS, ...extraBlogPosts].map((post) => [
              post.slug || post.id,
              post,
            ])
          ).values()
        )
      : [];

  const articleEntries = combinedPosts.map((post) => {
    const slug = post.slug || post.id;
    const loc = `${cleanBase}/blog/${encodeURIComponent(slug)}`;
    const lastmod = parseIsoDateSafe(post.publishedAt) || today;
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
${renderHreflangs(loc)}
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...entries, ...articleEntries].join('\n')}
</urlset>`;
}

export function buildRobotsTxt(baseUrl: string): string {
  const cleanBase = resolveSiteBaseUrl(baseUrl);
  return `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${cleanBase}/sitemap.xml
`;
}

export function buildLlmsTxt(
  baseUrl: string,
  extraBlogPosts: BlogPost[] = []
): string {
  const cleanBase = resolveSiteBaseUrl(baseUrl);
  const combinedPosts = Array.from(
    new Map(
      [...BLOG_POSTS, ...extraBlogPosts].map((post) => [
        post.slug || post.id,
        post,
      ])
    ).values()
  );

  const courseLines = COURSES.map((c) => {
    const lowestTier = c.tiers[0];
    return `- [${c.title}](${cleanBase}/${c.path}) — From $${lowestTier?.priceUsd ?? 249} USD · ${c.description}`;
  }).join('\n');

  const sessionLines = PERSONAL_SESSIONS.map(
    (s) =>
      `- [${s.title}](${cleanBase}/${s.path}) — $${s.priceUsd} USD · ${s.description}`
  ).join('\n');

  const articleLines = combinedPosts
    .slice(0, 20)
    .map(
      (post) =>
        `- [${post.title}](${cleanBase}/blog/${encodeURIComponent(post.slug || post.id)}) — ${post.category} (${post.readTime})`
    )
    .join('\n');

  return `# AtmaSaadhaan — From Blockages to Bliss

> Authentic Indian Yoga Lineage Academy & Spiritual Energy Healing Sanctuary founded by Chandra Prakash Kediya (Kolkata, India), teaching Live Online worldwide across USA (EST), UK (GMT), Europe (CET), Australia (AEST), Canada, and India in transparent USD ($).

## Core Global Offerings
- [Online Yoga Teacher Training Courses](${cleanBase}/ttc-courses)
- [1-on-1 Healing & Lal-Kitab / Vedic Astrology Sessions](${cleanBase}/personal-sessions)
- [51-Day Sadhana & Sunday Community Meditation](${cleanBase}/programs-and-sunday-seva)
- [Global Corporate Yoga & Mindfulness Programs](${cleanBase}/corporate-programs)
- [Published Books on Amazon (Pranashastra, Shatkarma, Mudrashastra)](${cleanBase}/books)
- [Yoga, Pranayama & Healing Blog](${cleanBase}/blog)
- [Verified Student Stories & Google Reviews](${cleanBase}/testimonials)

## Certified Teacher Training Courses (USD)
${courseLines}

## 1-on-1 Healing & Astrology Consultations (USD)
${sessionLines}

## Journal & Guides
${articleLines}

## Official Channels & Contact
- Website: ${cleanBase}
- Email: ${OFFICIAL_LINKS.email}
- International WhatsApp: ${OFFICIAL_LINKS.phonePrimary}
- Blogger Journal: ${OFFICIAL_LINKS.bloggerBlog}
- Google Business Listing: ${OFFICIAL_LINKS.googleListing}
- Sitemap: ${cleanBase}/sitemap.xml
`;
}

export function injectRouteSeoIntoHtml(
  htmlTemplate: string,
  requestPath: string,
  baseUrl: string,
  blogPosts: BlogPost[] = BLOG_POSTS
): string {
  const cleanPath = String(requestPath || '/').split('?')[0].replace(/^\/+|\/+$/g, '');
  let meta: RouteSeoMetadata;

  if (cleanPath.startsWith('blog/')) {
    const slug = decodeURIComponent(cleanPath.slice('blog/'.length));
    const matchedPost = blogPosts.find(
      (b) => b.slug === slug || b.id === slug
    );
    meta = matchedPost
      ? buildBlogArticleSeoMetadata(matchedPost, baseUrl)
      : buildRouteSeoMetadata('blog', baseUrl);
  } else {
    const candidatePath = (cleanPath || 'home') as PagePath;
    meta = buildRouteSeoMetadata(candidatePath, baseUrl);
  }

  let out = htmlTemplate;
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeKeywords = escapeHtmlAttr(meta.keywords);
  const safeUrl = escapeHtmlAttr(meta.canonicalUrl);
  const safeImg = escapeHtmlAttr(meta.imageUrl);
  const safeLd = JSON.stringify(meta.jsonLd).replace(/<\/script/gi, '<\\/script');

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${safeKeywords}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeUrl}" />`
  );
  for (const lang of WORLDWIDE_HREFLANGS) {
    out = out.replace(
      new RegExp(
        `<link\\s+rel="alternate"\\s+hreflang="${lang}"\\s+href="[^"]*"\\s*\\/?>`,
        'i'
      ),
      `<link rel="alternate" hreflang="${lang}" href="${safeUrl}" />`
    );
  }
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeUrl}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${safeImg}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${safeImg}" />`
  );
  out = out.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${safeLd}</script>`
  );

  return out;
}

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(
    `meta[${attr}="${key}"]`
  ) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertHeadLink(rel: string, href: string, hreflang?: string): void {
  if (typeof document === 'undefined') return;
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyRouteSeoToDocument(
  path: PagePath,
  activeBlogPost?: BlogPost | null
): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const baseUrl = resolveSiteBaseUrl(undefined, window.location.origin);
  const meta = activeBlogPost
    ? buildBlogArticleSeoMetadata(activeBlogPost, baseUrl)
    : buildRouteSeoMetadata(path, baseUrl);

  const imageAlt = activeBlogPost
    ? `${activeBlogPost.title} — ${activeBlogPost.author} | AtmaSaadhaan Blog`
    : `${meta.title} — Chandra Prakash Kediya, AtmaSaadhaan`;

  document.title = meta.title;
  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('name', 'keywords', meta.keywords);
  upsertMetaTag('property', 'og:site_name', 'AtmaSaadhaan');
  upsertMetaTag('property', 'og:locale', 'en_US');
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:url', meta.canonicalUrl);
  upsertMetaTag('property', 'og:image', meta.imageUrl);
  upsertMetaTag('property', 'og:image:alt', imageAlt);
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:image', meta.imageUrl);
  upsertMetaTag('name', 'twitter:image:alt', imageAlt);

  upsertHeadLink('canonical', meta.canonicalUrl);
  for (const lang of WORLDWIDE_HREFLANGS) {
    upsertHeadLink('alternate', meta.canonicalUrl, lang);
  }

  let ldScript = document.head.querySelector(
    'script#atmasaadhaan-dynamic-jsonld'
  ) as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'atmasaadhaan-dynamic-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(meta.jsonLd);
}
