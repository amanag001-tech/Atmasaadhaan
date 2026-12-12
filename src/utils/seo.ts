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

const COURSE_SEARCH_TERMS: Record<string,string[]> = {
 'yoga-ttc':['yoga','online yoga','yoga TTC','online yoga TTC','yoga teacher training','online yoga teacher training','yoga instructor course','yoga certification course','yoga teacher training India','worldwide yoga teacher training'],
 pranayama:['pranayama','breathwork','online pranayama course','breathwork teacher training','pranayama teacher training','yogic breathing techniques'],
 meditation:['meditation teacher training','online meditation course','meditation instructor training','mindfulness meditation','Ajapa Japa','Soham meditation'],
 'kundalini-yoga':['kundalini yoga','online kundalini yoga teacher training','kundalini yoga TTC','kriya yoga','kundalini meditation'],
 'kundalini-activation':['kundalini activation process','KAP training','kundalini activation facilitator training','online kundalini activation course'],
 'chakra-healing':['chakra healing course','chakra meditation','chakra balancing training','online chakra healing teacher training'],
 reiki:['reiki course','online reiki training','reiki level 1','reiki level 2','reiki master training','energy healing course'],
 'sound-healing':['sound healing training','sound therapy course','singing bowl training','online sound healing course','sound meditation'],
 'yoga-nidra':['yoga nidra teacher training','online yoga nidra course','guided yogic relaxation','yoga nidra instructor training'],
 mindfulness:['mindfulness teacher training','online mindfulness course','mindfulness meditation training'],
 'swar-vigyan':['swar vigyan','swara yoga','shiva swarodaya','online swara yoga course'],
 'third-eye-activation':['third eye meditation','ajna chakra meditation','third eye activation course'],
 'akashic-records-and-healing':['akashic records course','akashic records training','online akashic records study'],
 'crystal-healing':['crystal healing course','crystal healing training','online crystal course'],
 trataka:['trataka meditation','candle gazing meditation','trataka training'],
 'pranic-healing':['pranic healing course','prana meditation','energy awareness training']
};
const ADDITIONAL_SEARCH_TERMS: Record<string,string[]> = {"money-reiki":["money reiki training","abundance meditation","money mindset reflection"],"shiva-shakti-reiki":["Shiva Shakti meditation","Shiva Shakti Reiki course"],"hanuman-reiki":["Hanuman meditation","Hanuman Reiki training"],"ganesh-reiki":["Ganesha meditation","Ganesh Reiki course"],"narayan-reiki":["Narayana meditation","Narayan Reiki training"],"pitra-reiki":["ancestral remembrance meditation","Pitra Reiki course"],"kundalini-reiki":["Kundalini Reiki training","Kundalini Reiki levels"],"crystal-reiki":["crystal Reiki course","Reiki with crystals"],"chakra-reiki":["chakra Reiki training","Reiki chakra meditation"],"angelic-reiki":["angelic Reiki training","angelic Reiki course"],"karuna-reiki":["Karuna Reiki course","compassion meditation"],"usui-reiki":["Usui Reiki training","traditional Japanese Reiki","Usui Reiki master course"],"animal-reiki":["animal Reiki course","noncontact animal Reiki training"],"elemental-reiki":["five elements meditation","elemental Reiki course"],"distance-reiki":["distance Reiki training","remote Reiki course"],"maha-vidya-reiki":["Mahavidya meditation","Maha Vidya Reiki training"],"planet-healing-reiki":["planetary meditation","planet healing Reiki course"],"hatha-yttc":["Hatha yoga teacher training","traditional Hatha yoga"],"ashtanga-yttc":["Ashtanga yoga TTC","Ashtanga yoga instructor training"],"vinyasa-yttc":["Vinyasa flow teacher training","Vinyasa yoga TTC"],"yin-yttc":["Yin yoga teacher training","Yin yoga TTC"],"chair-yttc":["chair yoga instructor training","accessible yoga teacher training"],"senior-yttc":["senior yoga teacher training","yoga for older adults"],"childrens-yttc":["kids yoga teacher training","children's yoga instructor course"],"prenatal-yttc":["prenatal yoga teacher training","pregnancy yoga instructor course"],"post-pregnancy-yttc":["postnatal yoga teacher training","postpartum yoga instructor course"],"nadi-shodhana-yttc":["alternate nostril breathing course","Nadi Shodhana training"],"bhastrika-kapalabhati-yttc":["Bhastrika pranayama training","Kapalabhati course"],"kumbhaka-yttc":["Kumbhaka training","breath retention course"],"breathwork-facilitator-yttc":["breathwork facilitator training","online breathwork instructor course"]};
function courseSearchTerms(c: (typeof COURSES)[number]): string[] {
 const n=c.shortTitle;
 const yoga = /yoga|yttc/.test(c.id);
 const core = [...(COURSE_SEARCH_TERMS[c.id] ?? []),...(ADDITIONAL_SEARCH_TERMS[c.id] ?? []),n,n+' course',n+' training','online '+n+' course','live online '+n+' training',n+' teacher training',n+' training worldwide',n+' course from India',n+' course syllabus',n+' training fees',n+' online classes',n+' certificate course',...(yoga?[n+' TTC',n+' instructor training']:[]),...c.tiers.flatMap(t=>{const h=t.id.match(/^(\d+)hr$/);return [n+' '+t.label,...(h?[h[1]+' hour '+n+' training',h[1]+' hour online '+n+' course']:[])]})];
 return [...new Map(core.map(k=>[k.toLowerCase(),k])).values()];
}
function sessionSearchTerms(s: (typeof PERSONAL_SESSIONS)[number]): string[] {
 const n=s.shortTitle;
 return [n,'private '+n+' session','online '+n+' session','one on one '+n,'virtual '+n+' appointment','book '+n+' online',n+' session worldwide',n+' session fees'];
}
const COURSE_SEO_TITLES: Record<string,string> = {
 'yoga-ttc':'Online Yoga Teacher Training (50–500hr)',
 pranayama:'Online Pranayama & Breathwork Teacher Training',
 meditation:'Online Meditation Teacher Training & Ajapa Japa',
 'chakra-healing':'Online Chakra Healing Teacher Training',
 'kundalini-yoga':'Online Kundalini Yoga Teacher Training',
 'kundalini-activation':'Kundalini Activation Process (KAP) Training Online',
 'yoga-nidra':'Online Yoga Nidra Teacher Training',
 reiki:'Online Reiki Training | Level 1 to Master',
 'sound-healing':'Online Sound Healing & Singing Bowl Training'
};

export const DEFAULT_PUBLIC_SITE_URL = 'https://atmasaadhaan.com';

const STATIC_INDEXABLE_PATHS: PagePath[] = [
  'home',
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
  'about-us',
  'introduction-institute',
  'about-institute',
  'about-founder',
  'dream-project',
  'pranamarga-ttc',
  'nadi-shodhana-yttc',
  'bhastrika-kapalabhati-yttc',
  'kumbhaka-yttc',
  'traditional-pranayama-yttc',
  'advanced-breathing-yttc',
  'therapeutic-breath-yttc',
  'breathwork-facilitator-yttc',
  'yogamarga-ttc',
  'hatha-yttc',
  'kriya-yttc',
  'ashtanga-yttc',
  'bhakti-yttc',
  'karma-yttc',
  'jnana-yttc',
  'raja-yttc',
  'dhyana-yttc',
  'mantra-yttc',
  'nada-yttc',
  'tantra-yttc',
  'laya-yttc',
  'specialized-yoga-ttc',
  'ttc-courses',
  'multidisciplinary-yttc',
  'vinyasa-yttc',
  'yin-yttc',
  'chair-yttc',
  'senior-yttc',
  'childrens-yttc',
  'chakra-yttc',
  'holistic-wellness-yttc',
  'prenatal-yttc',
  'post-pregnancy-yttc',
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
  'faq',
  'contact',
  'contact-us',
  'course-registration',
  'program-registration',
  'corporate-programs',
  'session-booking',
  'privacy-policy',
  'refund-policy',
  'terms-and-conditions',
  'terms',
];

export const ALL_INDEXABLE_PATHS: PagePath[] = [...new Set([...STATIC_INDEXABLE_PATHS, ...COURSES.map(c => c.path), ...PERSONAL_SESSIONS.map(s => s.path)])];

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article' | 'profile';
  imageUrl: string;
  robots?: string;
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
  const padded = `${clean} Live online worldwide with AtmaSaadhaan, an Indian yoga and spiritual wellness academy.`;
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
      : 18;

  const courseOffers = COURSES.map((c) => ({
    '@type': 'Course',
    '@id': `${baseUrl}/${c.path}#course`,
    name: c.title,
    description: c.description,
    keywords: courseSearchTerms(c),
    url: `${baseUrl}/${c.path}`,
    provider: { '@id': orgId },
    instructor: { '@id': founderId },
    courseMode: ['online', 'onsite'],
    availableLanguage: ['en', 'hi'],
    hasCourseInstance: c.tiers.map((tier) => ({
      '@type': 'CourseInstance',
      name: `${c.title} — ${tier.label}`,
      description: tier.overview ?? tier.intro,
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
    keywords: sessionSearchTerms(s),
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
        image: `${baseUrl}/images/og-atmasaadhaan.jpg`,
        description:
          'Traditional Indian yoga academy offering Online Yoga Teacher Training from India (50–500hr), Live Online Pranayama Classes, Online Kundalini Awakening Course, Spiritual Energy Healing (Reiki, Sound & Chakra), Yoga Nidra, Lal-Kitab & Vedic Astrology, and 51-Day Sadhana in USD ($) across USA, UK, Europe, and Australia.',
        email: OFFICIAL_LINKS.email,
        telephone: [OFFICIAL_LINKS.phonePrimary, OFFICIAL_LINKS.phoneSecondary],
        founder: { '@id': founderId },
        priceRange: '$$',
        currenciesAccepted: 'USD, INR',
        paymentAccepted: 'Credit Card, Debit Card, PayPal, Wise, UPI',
        hasMap: OFFICIAL_LINKS.googleListing,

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
          latitude: 22.7210437,
          longitude: 88.3467192,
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
        jobTitle: 'Founder, Yoga Teacher, Breathwork Teacher & Author',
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
  const canonicalPath = ({about:'about-us',contact:'contact-us',terms:'terms-and-conditions'} as Partial<Record<PagePath, PagePath>>)[path] || path;
  const canonicalUrl = canonicalPath === 'home' ? `${baseUrl}/` : `${baseUrl}/${canonicalPath}`;
  const defaultImage = `${baseUrl}/images/og-atmasaadhaan.jpg`;

  const courseAliasMap: Partial<Record<PagePath, string>> = {
    'online-yoga-teacher-training-in-india': 'yoga-ttc',
    'live-online-pranayama-classes': 'pranayama',
    'online-kundalini-awakening-course': 'kundalini-yoga',
    'spiritual-energy-healing': 'reiki',
  };
  const resolvedCourseId = courseAliasMap[path];
  const matchedCourse = resolvedCourseId
    ? COURSES.find((c) => c.id === resolvedCourseId)
    : COURSES.find((c) => c.path === path);

  if (matchedCourse) {
    const customTitleMap: Partial<Record<PagePath, string>> = {
      'online-yoga-teacher-training-in-india':
        'Online Yoga Teacher Training in India | AtmaSaadhaan',
      'live-online-pranayama-classes':
        'Live Online Pranayama Classes India | AtmaSaadhaan',
      'online-kundalini-awakening-course':
        'Online Kundalini Awakening Course | AtmaSaadhaan',
      'spiritual-energy-healing':
        'Spiritual Energy Healing & Reiki | AtmaSaadhaan',
    };
    const title = fitSeoTitle(
      customTitleMap[path] || COURSE_SEO_TITLES[matchedCourse.id] ||
        (matchedCourse.kicker === 'Level 1–4' ? `${matchedCourse.shortTitle} Training Online | AtmaSaadhaan` : `${matchedCourse.title} Online | AtmaSaadhaan`)
    );
    const description = fitSeoDescription(matchedCourse.kicker === 'Level 1–4' ? `Learn ${matchedCourse.shortTitle} online with AtmaSaadhaan. Four levels, ${matchedCourse.tiers[0].duration.split(' · ')[0]} from USD ${matchedCourse.tiers[0].priceUsd}. Explore syllabus and enrol.` : 'Live online worldwide. ' + matchedCourse.description);
    return {
      title,
      description,
      canonicalUrl,
      ogType: 'article',
      imageUrl: matchedCourse.kicker === 'Level 1–4' ? `${baseUrl}/images/courses/${matchedCourse.id}.webp` : matchedCourse.specialized || matchedCourse.yogamarga || matchedCourse.pranamarga ? `${baseUrl}/images/${matchedCourse.id}.jpg` : defaultImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Course',
            name: matchedCourse.title,
            description: matchedCourse.fullOverview,
            keywords: courseSearchTerms(matchedCourse),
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
              description: tier.overview ?? tier.intro,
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
    const title = fitSeoTitle(`Private ${matchedSession.shortTitle} Session Online | AtmaSaadhaan`);
    const description = fitSeoDescription('Available online worldwide. ' + matchedSession.description);
    return {
      title,
      description,
      canonicalUrl,
      ogType: 'article',
      imageUrl: matchedSession.imageUrl ? baseUrl + matchedSession.imageUrl : defaultImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            name: matchedSession.title,
            description: matchedSession.fullOverview,
            serviceType: matchedSession.shortTitle,
            keywords: sessionSearchTerms(matchedSession),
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
    case 'pranamarga-ttc':
      return {title:fitSeoTitle('PranaMarga | Breathwork Teacher Training | AtmaSaadhaan'),description:fitSeoDescription('Seven worldwide online breathwork teacher training courses in Nadi Shodhana, Bhastrika, Kapalabhati, Kumbhaka, Pranayama and breath awareness.'),canonicalUrl,ogType:'website',imageUrl:baseUrl+'/images/pranamarga-ttc.jpg',jsonLd:{'@context':'https://schema.org','@type':'CollectionPage',name:'PranaMarga',url:canonicalUrl}};
    case 'yogamarga-ttc':
      return {title: fitSeoTitle('YogaMarga | Twelve Paths of Yoga TTC | AtmaSaadhaan'), description: fitSeoDescription('Explore 12 worldwide online yoga teacher training intensives: Hatha, Kriya, Ashtanga, Bhakti, Karma, Jnana, Raja, Dhyana, Mantra, Nada, Tantra and Laya.'), canonicalUrl, ogType:'website', imageUrl:baseUrl+'/images/yogamarga-ttc.jpg', jsonLd:{'@context':'https://schema.org','@type':'CollectionPage',name:'YogaMarga',url:canonicalUrl}};
    case 'specialized-yoga-ttc':
      return { title: fitSeoTitle('Specialized Yoga Teacher Training | AtmaSaadhaan'), description: fitSeoDescription('Explore ten specialized yoga teacher training courses including Vinyasa, Yin, Chair, Senior, Children, Chakra, Holistic Wellness, Prenatal and Post-Pregnancy Yoga.'), canonicalUrl, ogType: 'website', imageUrl: defaultImage, jsonLd: buildGlobalJsonLdGraph(baseUrl) };
    case 'ttc-courses':
      return {
        title: fitSeoTitle('Online Yoga Teacher Training Worldwide | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Explore online yoga TTC (50–500hr), pranayama, meditation, Reiki, Yoga Nidra and Kundalini training from India. Compare courses, levels and fees worldwide.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'personal-sessions':
      return {
        title: fitSeoTitle('Spiritual Energy Healing & 1-on-1 Sessions | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Book private online Reiki, sound healing, chakra meditation, Yoga Nidra, pranayama and Kundalini sessions. Explore services and fees.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case '51-day-sadhana':
    case 'programs-and-sunday-seva':
      return {
        title: fitSeoTitle('51-Day Sadhana & 7-Day Mantra Programs | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Explore 51-Day Sadhana, 7-Day Mantra Meditation and Sunday Community Meditation. View current fees and availability during enrollment.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            ...DEFAULT_PROGRAMS_AND_SEVA.map((p) => ({
              '@type': 'Course',
              name: p.title,
              description: p.description,
              url: canonicalUrl,
              provider: { '@id': `${baseUrl}/#organization` },
              courseMode: ['online', 'onsite'],
              offers: {
                '@type': 'Offer',
                price: String(p.priceUsd),
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
                url: `${baseUrl}/program-registration?item=${encodeURIComponent(p.id)}`,
              },
            })),
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${baseUrl}/` },
              { name: 'Programs & 51-Day Sadhana', url: canonicalUrl },
            ]),
          ],
        },
      };

    case 'yoga-for-beginners-and-seniors':
      return {
        title: fitSeoTitle('Yoga for Beginners & Seniors Online | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Gentle chair yoga, joint-safe movement, Live Online Pranayama Classes & Yoga Nidra tailored for beginners and seniors ages 18 to 80+.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: 'Yoga for Beginners & Seniors',
              url: canonicalUrl,
            },
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${baseUrl}/` },
              { name: 'Yoga for Beginners & Seniors', url: canonicalUrl },
            ]),
          ],
        },
      };

    case 'yoga-for-women-and-housewives':
      return {
        title: fitSeoTitle('Yoga & Meditation for Women & Housewives | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Flexible mid-morning and evening online yoga, hormone balance Pranayama, Yoga Nidra & 7-Day Mantra programs for women worldwide.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: 'Yoga for Women & Housewives',
              url: canonicalUrl,
            },
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${baseUrl}/` },
              { name: 'Yoga for Women & Housewives', url: canonicalUrl },
            ]),
          ],
        },
      };

    case 'yoga-for-working-professionals':
      return {
        title: fitSeoTitle('Stress-Relief Yoga for Professionals | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Explore gentle yoga, Pranayama and Yoga Nidra for working professionals, with flexible scheduling across international time zones.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: 'Yoga for Working Professionals',
              url: canonicalUrl,
            },
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${baseUrl}/` },
              { name: 'Yoga for Working Professionals', url: canonicalUrl },
            ]),
          ],
        },
      };

    case 'yoga-for-students-and-gen-z':
      return {
        title: fitSeoTitle('Focus Yoga & Meditation for Students | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Build exam concentration, digital anxiety relief, and mental clarity with Live Pranayama, Trataka, Mindfulness & 7-Day Mantra Meditation.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: 'Yoga for Students & Gen Z',
              url: canonicalUrl,
            },
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${baseUrl}/` },
              { name: 'Yoga for Students & Gen Z', url: canonicalUrl },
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
                  author: { '@id': `${baseUrl}/#founder` },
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
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'dream-project':
      return { title: fitSeoTitle('Dream Project | AtmaSaadhaan Mountain Campus'), description: fitSeoDescription('Explore the proposed 1,500-acre proposed sacred mountain campus with waterfalls and 38 facility concepts and interactive aerial views.'), canonicalUrl, ogType: 'website', imageUrl: defaultImage, jsonLd: buildGlobalJsonLdGraph(baseUrl) };
    case 'about-founder':
      return {
        title: fitSeoTitle('About the Teacher & Indian Lineage | Chandra P Kediya'),
        description: fitSeoDescription(
          'Meet Chandra Prakash Kediya, yoga teacher guiding Online Yoga Teacher Training, Pranayama, Kundalini & Healing globally.'
        ),
        canonicalUrl,
        ogType: 'profile',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'about':
    case 'about-us':
    case 'introduction-institute':
    case 'about-institute':
      return {
        title: fitSeoTitle('About AtmaSaadhaan & Chandra P Kediya | India Lineage'),
        description: fitSeoDescription(
          'Learn how AtmaSaadhaan brings authentic Himalayan yoga, Live Online Pranayama Classes, and Spiritual Energy Healing to USA, UK, EU & Australia.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            ...((buildGlobalJsonLdGraph(baseUrl)['@graph'] as Record<
              string,
              unknown
            >[]) || []),
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${baseUrl}/` },
              { name: 'About AtmaSaadhaan', url: canonicalUrl },
            ]),
          ],
        },
      };

    case 'faq':
      return {
        title: fitSeoTitle('FAQ — Online Yoga TTC, 7-Day & 51-Day | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Answers on Yoga TTC training, flexible international scheduling, enrollment, fees, meditation programs and personal sessions.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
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
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${baseUrl}/` },
              { name: 'Frequently Asked Questions', url: canonicalUrl },
            ]),
          ],
        },
      };

    case 'testimonials':
      return {
        title: fitSeoTitle('What International Students Say | AtmaSaadhaan Reviews'),
        description: fitSeoDescription(
          'Read 5-star reviews from international students in USA, UK, Germany, Australia & Canada on Yoga TTC, Pranayama, Kundalini & Energy Healing.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'contact':
    case 'contact-us':
      return {
        title: fitSeoTitle('Contact AtmaSaadhaan — Discovery Call & WhatsApp'),
        description: fitSeoDescription(
          'Reach Chandra Prakash Kediya & AtmaSaadhaan from USA, UK, Europe, or Australia via WhatsApp (+91 99032 96390) and atmasaadhaan@gmail.com.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              name: 'Contact AtmaSaadhaan',
              url: canonicalUrl,
            },
            buildBreadcrumbJsonLd([
              { name: 'Home', url: `${baseUrl}/` },
              { name: 'Contact', url: canonicalUrl },
            ]),
          ],
        },
      };

    case 'donation-seva':
      return {
        title: fitSeoTitle('Voluntary Donation & Sacred Seva | AtmaSaadhaan'),
        description: fitSeoDescription(
          'Support spiritual education, book publishing, and Sunday Community Meditation with voluntary seva offerings via PayPal, Wise, Card, or UPI.'
        ),
        canonicalUrl,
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
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case 'terms':
    case 'terms-and-conditions':
      return {
        title: fitSeoTitle('Terms & Conditions | AtmaSaadhaan Yoga Institute'),
        description: fitSeoDescription(
          'Review AtmaSaadhaan enrollment terms, health disclaimers, code of conduct, intellectual property rules, and Kolkata jurisdiction details.'
        ),
        canonicalUrl,
        ogType: 'website',
        imageUrl: defaultImage,
        jsonLd: buildGlobalJsonLdGraph(baseUrl),
      };

    case '404':
      return {
        title: fitSeoTitle('Page Not Found (404) | AtmaSaadhaan Yoga'),
        description: fitSeoDescription(
          'The page you visited is unavailable. Return to AtmaSaadhaan to explore Online Yoga Teacher Training, Pranayama, Healing & 7-Day programs.'
        ),
        canonicalUrl: `${baseUrl}/404`,
        ogType: 'website',
        imageUrl: defaultImage,
        robots: 'noindex, nofollow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: '404 — Page Not Found',
          url: `${baseUrl}/404`,
        },
      };

    default:
      return {
        title: 'Online Yoga Teacher Training from India | AtmaSaadhaan',
        description: fitSeoDescription(
          'Live online yoga teacher training from India, pranayama, Yoga Nidra, Kundalini, Reiki and sound healing. Explore courses and private sessions.'
        ),
        canonicalUrl,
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
  const defaultImage = `${cleanBase}/images/og-atmasaadhaan.jpg`;
  const resolvedImage =
    post.coverImage && /^https?:\/\//i.test(post.coverImage.trim())
      ? post.coverImage.trim()
      : defaultImage;
  const isoDate = parseIsoDateSafe(post.publishedAt);
  const wordCount = computeArticleWordCount(post);
  const timeRequired = parseIsoReadTime(post.readTime);

  return {
    title: fitSeoTitle(`${post.title} | AtmaSaadhaan Blog`),
    description: fitSeoDescription(post.seoDescription || post.summary),
    canonicalUrl,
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

export const WORLDWIDE_HREFLANGS = ['en', 'x-default'] as const;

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

  const entries = [...new Set(paths)].filter(p => !['about','contact','terms'].includes(p)).map((p) => {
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

  const registrationEntries = paths === ALL_INDEXABLE_PATHS ? COURSES.flatMap(course => [course.id, ...course.tiers.map(t => course.id + '/' + t.id)]).map(sub => {
    const loc = cleanBase + '/course-registration/' + sub;
    return '  <url><loc>' + loc + '</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>';
  }) : [];
  const articleEntries = combinedPosts.map((post) => {
    const slug = post.slug || post.id;
    const loc = `${cleanBase}/blog/${encodeURIComponent(slug)}`;
    const lastmod = parseIsoDateSafe(post.publishedAt);
    return `  <url>
    <loc>${loc}</loc>
    ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
${renderHreflangs(loc)}
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...entries, ...registrationEntries, ...articleEntries].join('\n')}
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

> Traditional Indian Yoga Academy & Spiritual Energy Healing Sanctuary founded by Chandra Prakash Kediya (Kolkata, India), teaching Live Online worldwide across USA (EST), UK (GMT), Europe (CET), Australia (AEST), Canada, and India in transparent USD ($).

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

function buildRegistrationSeo(path: string, baseUrl: string): RouteSeoMetadata {
  const [, courseId, tierId, ...rest] = path.replace(/^\/+|\/+$/g, '').split('/');
  const course = COURSES.find(c => c.id === courseId);
  const tier = course?.tiers.find(t => t.id === tierId);
  const generic = buildRouteSeoMetadata('course-registration', baseUrl);
  if (!course || rest.length || (tierId && !tier)) return generic;
  const canonicalUrl = baseUrl + '/course-registration/' + course.id + (tier ? '/' + tier.id : '');
  const name = course.title + (tier ? ' — ' + tier.label : '');
  return {...generic, imageUrl: course.kicker === 'Level 1–4' ? baseUrl+'/images/courses/'+course.id+'.webp' : tier?.id === 'ajapa-japa' ? baseUrl+'/images/ajapa-japa.jpg' : course.specialized || course.yogamarga || course.pranamarga ? baseUrl+'/images/'+course.id+'.jpg' : generic.imageUrl, canonicalUrl, title: fitSeoTitle('Register: ' + name + ' | AtmaSaadhaan'), description: fitSeoDescription('Register for ' + name + '. ' + course.description), jsonLd: {'@context':'https://schema.org','@type':'WebPage',name,url:canonicalUrl}};
}

export function injectRouteSeoIntoHtml(
  htmlTemplate: string,
  requestPath: string,
  baseUrl: string,
  blogPosts: BlogPost[] = BLOG_POSTS
): string {
  const cleanPath = String(requestPath || '/').split('?')[0].replace(/^\/+|\/+$/g, '');
  let meta: RouteSeoMetadata;

  if (cleanPath === 'blog' || cleanPath === 'blogs') {
    meta = buildRouteSeoMetadata('blog', baseUrl);
  } else if (cleanPath.startsWith('blog/') || cleanPath.startsWith('blogs/')) {
    const slug = decodeURIComponent(cleanPath.replace(/^blogs?\//, ''));
    const matchedPost = blogPosts.find(
      (b) => b.slug === slug || b.id === slug
    );
    meta = matchedPost
      ? buildBlogArticleSeoMetadata(matchedPost, baseUrl)
      : buildRouteSeoMetadata('blog', baseUrl);
  } else if (cleanPath.startsWith('course-registration')) {
    meta = buildRegistrationSeo(cleanPath, baseUrl);
  } else if (!cleanPath || cleanPath === 'home') {
    meta = buildRouteSeoMetadata('home', baseUrl);
  } else if (ALL_INDEXABLE_PATHS.includes(cleanPath as PagePath)) {
    meta = buildRouteSeoMetadata(cleanPath as PagePath, baseUrl);
  } else {
    meta = buildRouteSeoMetadata('404', baseUrl);
  }

  let out = htmlTemplate;
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeUrl = escapeHtmlAttr(meta.canonicalUrl);
  const safeImg = escapeHtmlAttr(meta.imageUrl);
  const safeRobots = escapeHtmlAttr(
    meta.robots ||
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  const safeLd = JSON.stringify(meta.jsonLd).replace(/<\/script/gi, '<\\/script');

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  out = out.replace(/<meta\s+name="keywords"[\s\S]*?\/?>\s*/gi, '');
  out = out.replace(/<meta\s+name="ICBM"[\s\S]*?\/?>\s*/gi, '');
  out = out.replace(/<meta\s+name="distribution"[\s\S]*?\/?>\s*/gi, '');
  out = out.replace(/<meta\s+name="coverage"[\s\S]*?\/?>\s*/gi, '');
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${safeRobots}" />`
  );
  out = out.replace(
    /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="googlebot" content="${safeRobots}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeUrl}" />`
  );
  out = out.replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>/gi, '');
  out = out.replace('</head>', WORLDWIDE_HREFLANGS.map(lang => `<link rel="alternate" hreflang="${lang}" href="${safeUrl}" />`).join('\n') + '</head>');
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
  const baseUrl = DEFAULT_PUBLIC_SITE_URL;
  const meta = activeBlogPost
    ? buildBlogArticleSeoMetadata(activeBlogPost, baseUrl)
    : path === 'course-registration' ? buildRegistrationSeo(window.location.pathname, baseUrl) : buildRouteSeoMetadata(path, baseUrl);

  const imageAlt = activeBlogPost
    ? `${activeBlogPost.title} — ${activeBlogPost.author} | AtmaSaadhaan Blog`
    : `${meta.title} — Chandra Prakash Kediya, AtmaSaadhaan`;

  const robotsContent =
    meta.robots ||
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  document.title = meta.title;
  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('name', 'robots', robotsContent);
  upsertMetaTag('name', 'googlebot', robotsContent);
  document.head
    .querySelectorAll('meta[name="keywords"], meta[name="ICBM"], meta[name="distribution"], meta[name="coverage"]')
    .forEach((el) => el.remove());

  upsertMetaTag('property', 'og:site_name', 'AtmaSaadhaan');
  upsertMetaTag('property', 'og:locale', 'en_US');
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:url', meta.canonicalUrl);
  upsertMetaTag('property', 'og:image', meta.imageUrl);
  document.head.querySelectorAll('meta[property="og:image:width"],meta[property="og:image:height"]').forEach(el=>el.remove());
  upsertMetaTag('property', 'og:image:alt', imageAlt);
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:image', meta.imageUrl);
  upsertMetaTag('name', 'twitter:image:alt', imageAlt);

  upsertHeadLink('canonical', meta.canonicalUrl);
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el=>el.remove());
  for (const lang of WORLDWIDE_HREFLANGS) {
    upsertHeadLink('alternate', meta.canonicalUrl, lang);
  }

  document.head.querySelectorAll('script[type="application/ld+json"]:not(#atmasaadhaan-dynamic-jsonld)').forEach(el=>el.remove());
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
