import {
  BlogPost,
  BookItem,
  CourseItem,
  FaqItem,
  PagePath,
  ProgramItem,
  SessionItem,
  TestimonialItem,
} from '../types.js';
import { convertUsdToInr } from '../utils/pricing.js';

export const ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrDRnMpILjE4XdKBq-lmlrgIAyYLMvyN7RHBVpsm8O61huWMuW9zqxjSqPyLzLfr1fPJUc7nn0Sqh9L6ltuKMWmM1o-RzglguZuNwfQhwWDtwslTKEG6P88c2p6QCyJf05d0apRp6_8Ufis1PKt6ikBIKQUpaaesbHnDZVZHFL6oEfkjMCVDlA2gtQa5_8oMDl_1I0ci1pyTwB_DC8lefgFMQRawQfxuBqUrskRmceMdhYWfYFr1in6xzqEM',
  masterPortrait:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCwJCYTIR1xJHTYtXHBDS6QVY0OTycu6oHgVScQHIggWHAIhm6gB_sJJd6xVD0x4UXf7X59aR0N1BSL6JSM2CWOXMYK4d4q7T-IKxxq8Cm_745p78Gf_KiDLV6bYAbHf8hYCk2y2UAcg0zdN4c7afLUJc53iRf19orK60aXtOO_qTiEuIYmr4fq-5bmeAQ8_0usSKLQhld7SxXn8NpWXO7ha1BZsZ8UnuhZFYC6SkRPtQg7JNqpGLTWHg',
  bookSwarVigyan:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBrRoWwIkCt3ioY_SCDiOxBjBj_ZkYGjr9at3f1OZrXT9zfc7uHqKo3PPjXlGfTyCvOj-t2yS2zww5bqdQIhAfya9WASg2jJo5TanHwrZmZjDC8lukig1Ic_BGx_kUg_GnJ1CIKllNYTd9_7kvx8SYTnLoewcaPo7PhyqITLURBNSEH8vseN4ZWGbRuyXNKG18Npo1xE7dnsv8XnMgB6jPrrXlhgrDjG9cp7fXF0OWC',
  bookKundalini:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAca9jWWm1swL54CYZatMV6eQptnr9Nzm4loyZ5iQRlOhuZsmFhd8l26XYiuSaRtPxKqPOzsjtAO9xlgVRfpDpt9wnZvx4acK7mlJRk4WdsHN3l1vGcQZXa6xvsa04fztmF5DpOqcgAV4EyxXWf0mio9gfeImGBlaeBQAsVDa0U8-2uaeYugLbbYuL5sJBPnZVXXdaiGzfqYiS9uYOZTYbtWQQ0yIpDpgq7ar9hSrNe',
  bookBliss:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDbpTvA7r_WDqJ_KmSjBb3m3JQR6T3fnbzZdLaT9f8Izg7p10Lg7YgemTmB6YLWzXmh1UaTf1qWtFIw1jieyAANz08WTU0lnoTlR7JmeHsfVLiL9jdTHZtn1LfcAUg8gGryorm919RSxosKEQ0m1Xu7wblKOKToWayZwfCBa7gu1GwKERzAL62P5QJJUt_Rg6fZBOuzfnSwCR1P4_nA1RstPfEDeAbjcbwWEhrTwxBQ',
};

export const OFFICIAL_LINKS = {
  amazonBooks: 'https://amoz.onl/6E0',
  coursesForm: 'https://forms.gle/57dHnrfjzHpp1EZMA',
  personalSessionForm: 'https://forms.gle/VYADmmwiqFp3K2x57',
  sundaySessionForm: 'https://forms.gle/jEWHnv9ZCNkLB92D6',
  upi: 'https://upi.pe/8898340161@okbizaxis?pn=AtmaSaadhaan',
  upiId: '8898340161@okbizaxis',
  paypal: 'https://www.paypal.com/paypalme/AtmaSaadhaan',
  wise: 'https://wise.com/pay/business/chandraprakashkedia',
  googleListing: 'https://share.google/2EkruCmZSPZ7gYDYq',
  youtube: 'https://www.youtube.com/@AtmaSaadhaan',
  instagram: 'https://www.instagram.com/AtmaSaadhaan',
  facebook: 'https://www.facebook.com/AtmaSaadhaanFBTB',
  telegram: 'https://t.me/AtmaSaadhaan',
  threads: 'https://www.threads.com/@atmasaadhaan',
  x: 'https://x.com/AtmaSaadhaan',
  // =========================================================================
  // EASY URL SWAP CONFIG — ZOOM & INTERNATIONAL WHATSAPP
  // Replace the URLs below anytime without editing component markup.
  // =========================================================================
  // SWAP ZOOM URL HERE: Replace with your recurring Live Online Course Zoom link
  liveZoomClassroomUrl: 'https://zoom.us/join',
  // SWAP SUNDAY MEDITATION ZOOM URL HERE: Replace with your Sunday 6:30 PM IST Zoom link
  sundayZoomClassroomUrl: 'https://zoom.us/join',
  // SWAP WHATSAPP URL HERE: Format https://wa.me/<country_code_number>?text=...
  whatsappInternationalUrl:
    'https://wa.me/919903296390?text=Namaste%20AtmaSaadhaan%2C%20I%20would%20like%20to%20inquire%20about%20live%20online%20classes.',
  whatsappPrimary: 'https://wa.me/919903296390',
  whatsappSecondary: 'https://wa.me/918898340161',
  phonePrimary: '+91 99032 96390',
  phoneSecondary: '+91 88983 40161',
  email: 'atmasaadhaan@gmail.com',
  bloggerBlog: 'https://atmasaadhaan.blogspot.com',
  bloggerFeed:
    'https://atmasaadhaan.blogspot.com/feeds/posts/default?alt=json&max-results=50',
  bloggerProfile: 'https://www.blogger.com/profile/10851782748948254258',
};

export const OFFICIAL_BLOGGER_PARTNER = {
  id: 'founder-blogger',
  name: 'AtmaSaadhaan Blog (Chandra Prakash Kediya)',
  role: 'Official Blogger Journal · atmasaadhaan.blogspot.com',
  feedUrl: OFFICIAL_LINKS.bloggerFeed,
  websiteUrl: OFFICIAL_LINKS.bloggerProfile,
  addedAt: 'Connected Live',
};

export const SOCIAL_CHANNELS = [
  { name: 'YouTube', handle: '@AtmaSaadhaan', url: OFFICIAL_LINKS.youtube },
  { name: 'Instagram', handle: '@AtmaSaadhaan', url: OFFICIAL_LINKS.instagram },
  { name: 'Facebook', handle: 'AtmaSaadhaanFBTB', url: OFFICIAL_LINKS.facebook },
  { name: 'Telegram', handle: 't.me/AtmaSaadhaan', url: OFFICIAL_LINKS.telegram },
  { name: 'Threads', handle: '@atmasaadhaan', url: OFFICIAL_LINKS.threads },
  { name: 'X', handle: '@AtmaSaadhaan', url: OFFICIAL_LINKS.x },
];

const LEGACY_COURSE_NAV_ITEMS: { label: string; path: PagePath }[] = [
  { label: 'All TTC Courses', path: 'ttc-courses' },
  { label: 'Yoga (200–500hr)', path: 'yoga-ttc' },
  { label: 'Pranayama (100–500hr)', path: 'pranayama' },
  { label: 'Meditation (100–500hr)', path: 'meditation' },
  { label: 'Chakra Healing (100–500hr)', path: 'chakra-healing' },
  { label: 'Kundalini Yoga (100–500hr)', path: 'kundalini-yoga' },
  { label: 'Reiki (L1–Grand Master)', path: 'reiki' },
  { label: 'Sound Healing (L1–GM)', path: 'sound-healing' },
  { label: 'Kundalini Activation Process (KAP)', path: 'kundalini-activation' },
  { label: 'Mindfulness (Level 1–2)', path: 'mindfulness' },
  { label: 'Yoga Nidra', path: 'yoga-nidra' },
  { label: 'Swar Vigyan', path: 'swar-vigyan' },
];

export const PERSONAL_SESSION_NAV_ITEMS: { label: string; path: PagePath }[] = [
  { label: 'All 1-on-1 Sessions', path: 'personal-sessions' },
  { label: 'Yoga (1-on-1)', path: 'personal-yoga' },
  { label: 'Pranayama (1-on-1)', path: 'personal-pranayama' },
  { label: 'Meditation (1-on-1)', path: 'personal-meditation' },
  { label: 'Reiki (1-on-1)', path: 'personal-reiki' },
  { label: 'Chakra Healing (1-on-1)', path: 'personal-chakra-healing' },
  { label: 'Sound Healing (1-on-1)', path: 'personal-sound-healing' },
  { label: 'Yoga Nidra (1-on-1)', path: 'personal-yoga-nidra' },
  { label: 'Kundalini Awakening (1-on-1)', path: 'personal-kundalini-awakening' },
  { label: 'Lal-Kitab & Vedic Astrology', path: 'personal-astrology' },
];

const LEGACY_COURSES: CourseItem[] = [
{"id":"nadi-shodhana-yttc","path":"nadi-shodhana-yttc","title":"Nadi Shodhana Teacher Training — 30 Hours","shortTitle":"Nadi Shodhana Teacher Training","kicker":"PranaMarga","pranamarga":true,"locationOrMode":"Live Online · Flexible Scheduling","description":"Nadi Shodhana Teacher Training — 30 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice.","highlights":["Breath science","Safe guided practice","Teaching methodology"],"tiers":[{"id":"30hr","label":"30hr Training","duration":"1 Week","priceUsd":79,"priceInr":convertUsdToInr(79),"intro":"Nadi Shodhana Teacher Training — 30 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice."}],"accent":"secondary","fullOverview":"Nadi Shodhana Teacher Training — 30 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice. Advanced techniques require screening and supervision; not medical treatment.","curriculumModules":[{"moduleNumber":"01","title":"Foundations and technique","topics":["Nadi Shodhana Teacher Training","Respiratory anatomy","Traditional context"]},{"moduleNumber":"02","title":"Safe teaching and assessment","topics":["Contraindications","Adaptations","Supervised teaching","Assessment"]}],"prerequisites":"Screening required for intensive breath practices; no forced retention.","certification":"AtmaSaadhaan completion certificate after assessment.","nextCohort":"Flexible scheduling"},
{"id":"bhastrika-kapalabhati-yttc","path":"bhastrika-kapalabhati-yttc","title":"Bhastrika and Kapalabhati TTC — 30 Hours","shortTitle":"Bhastrika and Kapalabhati TTC","kicker":"PranaMarga","pranamarga":true,"locationOrMode":"Live Online · Flexible Scheduling","description":"Bhastrika and Kapalabhati TTC — 30 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice.","highlights":["Breath science","Safe guided practice","Teaching methodology"],"tiers":[{"id":"30hr","label":"30hr Training","duration":"1 Week","priceUsd":79,"priceInr":convertUsdToInr(79),"intro":"Bhastrika and Kapalabhati TTC — 30 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice."}],"accent":"secondary","fullOverview":"Bhastrika and Kapalabhati TTC — 30 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice. Advanced techniques require screening and supervision; not medical treatment.","curriculumModules":[{"moduleNumber":"01","title":"Foundations and technique","topics":["Bhastrika and Kapalabhati TTC","Respiratory anatomy","Traditional context"]},{"moduleNumber":"02","title":"Safe teaching and assessment","topics":["Contraindications","Adaptations","Supervised teaching","Assessment"]}],"prerequisites":"Screening required for intensive breath practices; no forced retention.","certification":"AtmaSaadhaan completion certificate after assessment.","nextCohort":"Flexible scheduling"},
{"id":"kumbhaka-yttc","path":"kumbhaka-yttc","title":"Kumbhaka and Breath Retention TTC — 30 Hours","shortTitle":"Kumbhaka and Breath Retention TTC","kicker":"PranaMarga","pranamarga":true,"locationOrMode":"Live Online · Flexible Scheduling","description":"Kumbhaka and Breath Retention TTC — 30 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice.","highlights":["Breath science","Safe guided practice","Teaching methodology"],"tiers":[{"id":"30hr","label":"30hr Training","duration":"1 Week","priceUsd":79,"priceInr":convertUsdToInr(79),"intro":"Kumbhaka and Breath Retention TTC — 30 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice."}],"accent":"secondary","fullOverview":"Kumbhaka and Breath Retention TTC — 30 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice. Advanced techniques require screening and supervision; not medical treatment.","curriculumModules":[{"moduleNumber":"01","title":"Foundations and technique","topics":["Kumbhaka and Breath Retention TTC","Respiratory anatomy","Traditional context"]},{"moduleNumber":"02","title":"Safe teaching and assessment","topics":["Contraindications","Adaptations","Supervised teaching","Assessment"]}],"prerequisites":"Screening required for intensive breath practices; no forced retention.","certification":"AtmaSaadhaan completion certificate after assessment.","nextCohort":"Flexible scheduling"},
{"id":"traditional-pranayama-yttc","path":"traditional-pranayama-yttc","title":"Traditional Pranayama TTC — 50 Hours","shortTitle":"Traditional Pranayama TTC","kicker":"PranaMarga","pranamarga":true,"locationOrMode":"Live Online · Flexible Scheduling","description":"Traditional Pranayama TTC — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice.","highlights":["Breath science","Safe guided practice","Teaching methodology"],"tiers":[{"id":"50hr","label":"50hr Training","duration":"1 Week","priceUsd":149,"priceInr":convertUsdToInr(149),"intro":"Traditional Pranayama TTC — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice."}],"accent":"secondary","fullOverview":"Traditional Pranayama TTC — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice. Advanced techniques require screening and supervision; not medical treatment.","curriculumModules":[{"moduleNumber":"01","title":"Foundations and technique","topics":["Traditional Pranayama TTC","Respiratory anatomy","Traditional context"]},{"moduleNumber":"02","title":"Safe teaching and assessment","topics":["Contraindications","Adaptations","Supervised teaching","Assessment"]}],"prerequisites":"Screening required for intensive breath practices; no forced retention.","certification":"AtmaSaadhaan completion certificate after assessment.","nextCohort":"Flexible scheduling"},
{"id":"advanced-breathing-yttc","path":"advanced-breathing-yttc","title":"Advanced Breathing Techniques TTC — 50 Hours","shortTitle":"Advanced Breathing Techniques TTC","kicker":"PranaMarga","pranamarga":true,"locationOrMode":"Live Online · Flexible Scheduling","description":"Advanced Breathing Techniques TTC — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice.","highlights":["Breath science","Safe guided practice","Teaching methodology"],"tiers":[{"id":"50hr","label":"50hr Training","duration":"1 Week","priceUsd":149,"priceInr":convertUsdToInr(149),"intro":"Advanced Breathing Techniques TTC — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice."}],"accent":"secondary","fullOverview":"Advanced Breathing Techniques TTC — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice. Advanced techniques require screening and supervision; not medical treatment.","curriculumModules":[{"moduleNumber":"01","title":"Foundations and technique","topics":["Advanced Breathing Techniques TTC","Respiratory anatomy","Traditional context"]},{"moduleNumber":"02","title":"Safe teaching and assessment","topics":["Contraindications","Adaptations","Supervised teaching","Assessment"]}],"prerequisites":"Screening required for intensive breath practices; no forced retention.","certification":"AtmaSaadhaan completion certificate after assessment.","nextCohort":"Flexible scheduling"},
{"id":"therapeutic-breath-yttc","path":"therapeutic-breath-yttc","title":"Therapeutic Breath Awareness TTC — 50 Hours","shortTitle":"Therapeutic Breath Awareness TTC","kicker":"PranaMarga","pranamarga":true,"locationOrMode":"Live Online · Flexible Scheduling","description":"Therapeutic Breath Awareness TTC — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice.","highlights":["Breath science","Safe guided practice","Teaching methodology"],"tiers":[{"id":"50hr","label":"50hr Training","duration":"1 Week","priceUsd":149,"priceInr":convertUsdToInr(149),"intro":"Therapeutic Breath Awareness TTC — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice."}],"accent":"secondary","fullOverview":"Therapeutic Breath Awareness TTC — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice. Advanced techniques require screening and supervision; not medical treatment.","curriculumModules":[{"moduleNumber":"01","title":"Foundations and technique","topics":["Therapeutic Breath Awareness TTC","Respiratory anatomy","Traditional context"]},{"moduleNumber":"02","title":"Safe teaching and assessment","topics":["Contraindications","Adaptations","Supervised teaching","Assessment"]}],"prerequisites":"Screening required for intensive breath practices; no forced retention.","certification":"AtmaSaadhaan completion certificate after assessment.","nextCohort":"Flexible scheduling"},
{"id":"breathwork-facilitator-yttc","path":"breathwork-facilitator-yttc","title":"Breathwork Facilitator Training — 50 Hours","shortTitle":"Breathwork Facilitator Training","kicker":"PranaMarga","pranamarga":true,"locationOrMode":"Live Online · Flexible Scheduling","description":"Breathwork Facilitator Training — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice.","highlights":["Breath science","Safe guided practice","Teaching methodology"],"tiers":[{"id":"50hr","label":"50hr Training","duration":"1 Week","priceUsd":149,"priceInr":convertUsdToInr(149),"intro":"Breathwork Facilitator Training — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice."}],"accent":"secondary","fullOverview":"Breathwork Facilitator Training — 50 Hours. Study traditional breath awareness, technique, safe adaptations and teaching methodology through guided practice. Advanced techniques require screening and supervision; not medical treatment.","curriculumModules":[{"moduleNumber":"01","title":"Foundations and technique","topics":["Breathwork Facilitator Training","Respiratory anatomy","Traditional context"]},{"moduleNumber":"02","title":"Safe teaching and assessment","topics":["Contraindications","Adaptations","Supervised teaching","Assessment"]}],"prerequisites":"Screening required for intensive breath practices; no forced retention.","certification":"AtmaSaadhaan completion certificate after assessment.","nextCohort":"Flexible scheduling"},

{
  "id": "hatha-yttc",
  "path": "hatha-yttc",
  "title": "Hatha Yoga TTC",
  "shortTitle": "Hatha Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Hatha Yoga through Asana alignment, Surya Namaskara, Pranayama and bandha in an intensive online teacher training.",
  "highlights": [
    "Asana alignment",
    "Surya Namaskara",
    "Pranayama and bandha"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "2 Weeks",
      "priceUsd": 149,
      "priceInr": convertUsdToInr(149),
      "intro": "Study Hatha Yoga through Asana alignment, Surya Namaskara, Pranayama and bandha in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Hatha Yoga through Asana alignment, Surya Namaskara, Pranayama and bandha in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Asana alignment",
        "Surya Namaskara",
        "Pranayama and bandha"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "kriya-yttc",
  "path": "kriya-yttc",
  "title": "Kriya Yoga TTC",
  "shortTitle": "Kriya Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Kriya Yoga through Kriya philosophy, Breath awareness, Supervised preparatory practice in an intensive online teacher training.",
  "highlights": [
    "Kriya philosophy",
    "Breath awareness",
    "Supervised preparatory practice"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Study Kriya Yoga through Kriya philosophy, Breath awareness, Supervised preparatory practice in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Kriya Yoga through Kriya philosophy, Breath awareness, Supervised preparatory practice in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Kriya philosophy",
        "Breath awareness",
        "Supervised preparatory practice"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "ashtanga-yttc",
  "path": "ashtanga-yttc",
  "title": "Ashtanga Yoga TTC",
  "shortTitle": "Ashtanga Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Ashtanga Yoga through Eight limbs, Surya Namaskara A and B, Asana sequencing in an intensive online teacher training.",
  "highlights": [
    "Eight limbs",
    "Surya Namaskara A and B",
    "Asana sequencing"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "2 Weeks",
      "priceUsd": 149,
      "priceInr": convertUsdToInr(149),
      "intro": "Study Ashtanga Yoga through Eight limbs, Surya Namaskara A and B, Asana sequencing in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Ashtanga Yoga through Eight limbs, Surya Namaskara A and B, Asana sequencing in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Eight limbs",
        "Surya Namaskara A and B",
        "Asana sequencing"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "bhakti-yttc",
  "path": "bhakti-yttc",
  "title": "Bhakti Yoga TTC",
  "shortTitle": "Bhakti Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Bhakti Yoga through Devotion, Shiva worship, Kirtan and japa in an intensive online teacher training.",
  "highlights": [
    "Devotion",
    "Shiva worship",
    "Kirtan and japa"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Study Bhakti Yoga through Devotion, Shiva worship, Kirtan and japa in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Bhakti Yoga through Devotion, Shiva worship, Kirtan and japa in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Devotion",
        "Shiva worship",
        "Kirtan and japa"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "karma-yttc",
  "path": "karma-yttc",
  "title": "Karma Yoga TTC",
  "shortTitle": "Karma Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Karma Yoga through Bhagavad Gita, Selfless action, Seva in an intensive online teacher training.",
  "highlights": [
    "Bhagavad Gita",
    "Selfless action",
    "Seva"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Study Karma Yoga through Bhagavad Gita, Selfless action, Seva in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Karma Yoga through Bhagavad Gita, Selfless action, Seva in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Bhagavad Gita",
        "Selfless action",
        "Seva"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "jnana-yttc",
  "path": "jnana-yttc",
  "title": "Jnana Yoga TTC",
  "shortTitle": "Jnana Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Jnana Yoga through Upanishads, Discernment, Self-inquiry in an intensive online teacher training.",
  "highlights": [
    "Upanishads",
    "Discernment",
    "Self-inquiry"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Study Jnana Yoga through Upanishads, Discernment, Self-inquiry in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Jnana Yoga through Upanishads, Discernment, Self-inquiry in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Upanishads",
        "Discernment",
        "Self-inquiry"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "raja-yttc",
  "path": "raja-yttc",
  "title": "Raja Yoga TTC",
  "shortTitle": "Raja Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Raja Yoga through Yoga Sutras, Concentration, Eight limbs in an intensive online teacher training.",
  "highlights": [
    "Yoga Sutras",
    "Concentration",
    "Eight limbs"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Study Raja Yoga through Yoga Sutras, Concentration, Eight limbs in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Raja Yoga through Yoga Sutras, Concentration, Eight limbs in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Yoga Sutras",
        "Concentration",
        "Eight limbs"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "dhyana-yttc",
  "path": "dhyana-yttc",
  "title": "Dhyana Yoga TTC",
  "shortTitle": "Dhyana Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Dhyana Yoga through Meditation foundations, Attention, Guided practice in an intensive online teacher training.",
  "highlights": [
    "Meditation foundations",
    "Attention",
    "Guided practice"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Study Dhyana Yoga through Meditation foundations, Attention, Guided practice in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Dhyana Yoga through Meditation foundations, Attention, Guided practice in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Meditation foundations",
        "Attention",
        "Guided practice"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "mantra-yttc",
  "path": "mantra-yttc",
  "title": "Mantra Yoga TTC",
  "shortTitle": "Mantra Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Mantra Yoga through Mantra traditions, Pronunciation, Japa in an intensive online teacher training.",
  "highlights": [
    "Mantra traditions",
    "Pronunciation",
    "Japa"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Study Mantra Yoga through Mantra traditions, Pronunciation, Japa in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Mantra Yoga through Mantra traditions, Pronunciation, Japa in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Mantra traditions",
        "Pronunciation",
        "Japa"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "nada-yttc",
  "path": "nada-yttc",
  "title": "Nada Yoga TTC",
  "shortTitle": "Nada Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Nada Yoga through Sacred sound, Listening, Sound practice in an intensive online teacher training.",
  "highlights": [
    "Sacred sound",
    "Listening",
    "Sound practice"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Study Nada Yoga through Sacred sound, Listening, Sound practice in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Nada Yoga through Sacred sound, Listening, Sound practice in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Sacred sound",
        "Listening",
        "Sound practice"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "tantra-yttc",
  "path": "tantra-yttc",
  "title": "Tantra Yoga TTC",
  "shortTitle": "Tantra Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Tantra Yoga through Tantric philosophy, Yantra and mantra, Ethics and consent in an intensive online teacher training.",
  "highlights": [
    "Tantric philosophy",
    "Yantra and mantra",
    "Ethics and consent"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "2 Weeks",
      "priceUsd": 149,
      "priceInr": convertUsdToInr(149),
      "intro": "Study Tantra Yoga through Tantric philosophy, Yantra and mantra, Ethics and consent in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Tantra Yoga through Tantric philosophy, Yantra and mantra, Ethics and consent in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Tantric philosophy",
        "Yantra and mantra",
        "Ethics and consent"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},
{
  "id": "laya-yttc",
  "path": "laya-yttc",
  "title": "Laya Yoga TTC",
  "shortTitle": "Laya Yoga",
  "kicker": "YogaMarga",
  "yogamarga": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study Laya Yoga through Laya philosophy, Subtle-body symbolism, Meditative absorption in an intensive online teacher training.",
  "highlights": [
    "Laya philosophy",
    "Subtle-body symbolism",
    "Meditative absorption"
  ],
  "tiers": [
    {
      "id": "intensive",
      "label": "Intensive Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Study Laya Yoga through Laya philosophy, Subtle-body symbolism, Meditative absorption in an intensive online teacher training."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study Laya Yoga through Laya philosophy, Subtle-body symbolism, Meditative absorption in an intensive online teacher training. Digital manual, guided practice and assessment. Mastery requires continued practice.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundation",
      "topics": [
        "Laya philosophy",
        "Subtle-body symbolism",
        "Meditative absorption"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Intermediate and advanced practice",
      "topics": [
        "Guided practice",
        "Safety and contraindications"
      ]
    },
    {
      "moduleNumber": "03",
      "title": "Mastery pathway",
      "topics": [
        "Teaching methodology",
        "Supervised practice",
        "Assessment"
      ]
    }
  ],
  "prerequisites": "Beginners welcome; advanced practices require readiness and supervision.",
  "certification": "AtmaSaadhaan completion certificate after assessment.",
  "nextCohort": "Flexible scheduling"
},

{
  "id": "multidisciplinary-yttc",
  "path": "multidisciplinary-yttc",
  "title": "Multidisciplinary YTTC",
  "shortTitle": "Multidisciplinary",
  "kicker": "Specialized Yoga Training",
  "specialized": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Integrate Hatha, Vinyasa, restorative practice and meditation into adaptable classes.",
  "highlights": [
    "Classical foundations",
    "Comparative styles",
    "Functional anatomy"
  ],
  "tiers": [
    {
      "id": "specialized",
      "label": "Specialized Training",
      "duration": "4 Weeks",
      "priceUsd": 249,
      "priceInr": convertUsdToInr(249),
      "intro": "Integrate Hatha, Vinyasa, restorative practice and meditation into adaptable classes."
    }
  ],
  "accent": "primary",
  "fullOverview": "Integrate Hatha, Vinyasa, restorative practice and meditation into adaptable classes. Develop practical teaching skills through guided practice, reflection and supervised instruction.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundations & Practice",
      "topics": [
        "Classical foundations",
        "Comparative styles",
        "Functional anatomy"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Teaching & Application",
      "topics": [
        "Integrated sequencing",
        "Inclusive modifications",
        "Supervised teaching"
      ]
    }
  ],
  "prerequisites": "Foundational yoga experience recommended.",
  "certification": "AtmaSaadhaan specialized training certificate upon successful completion; no external accreditation implied.",
  "nextCohort": "Mutually coordinated according to student availability"
},
{
  "id": "vinyasa-yttc",
  "path": "vinyasa-yttc",
  "title": "Vinyasa YTTC",
  "shortTitle": "Vinyasa",
  "kicker": "Specialized Yoga Training",
  "specialized": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Learn breath-led movement, progressive flows and creative sequencing.",
  "highlights": [
    "Breath and movement",
    "Transitions",
    "Alignment"
  ],
  "tiers": [
    {
      "id": "specialized",
      "label": "Specialized Training",
      "duration": "2 Weeks",
      "priceUsd": 149,
      "priceInr": convertUsdToInr(149),
      "intro": "Learn breath-led movement, progressive flows and creative sequencing."
    }
  ],
  "accent": "primary",
  "fullOverview": "Learn breath-led movement, progressive flows and creative sequencing. Develop practical teaching skills through guided practice, reflection and supervised instruction.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundations & Practice",
      "topics": [
        "Breath and movement",
        "Transitions",
        "Alignment"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Teaching & Application",
      "topics": [
        "Peak-pose planning",
        "Pacing and cueing",
        "Teaching practicum"
      ]
    }
  ],
  "prerequisites": "Foundational yoga experience recommended.",
  "certification": "AtmaSaadhaan specialized training certificate upon successful completion; no external accreditation implied.",
  "nextCohort": "Mutually coordinated according to student availability"
},
{
  "id": "yin-yttc",
  "path": "yin-yttc",
  "title": "Yin YTTC",
  "shortTitle": "Yin",
  "kicker": "Specialized Yoga Training",
  "specialized": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Explore quiet sustained postures, mindful awareness and individualized support.",
  "highlights": [
    "Yin principles",
    "Anatomical variation",
    "Props and safe holds"
  ],
  "tiers": [
    {
      "id": "specialized",
      "label": "Specialized Training",
      "duration": "2 Weeks",
      "priceUsd": 149,
      "priceInr": convertUsdToInr(149),
      "intro": "Explore quiet sustained postures, mindful awareness and individualized support."
    }
  ],
  "accent": "primary",
  "fullOverview": "Explore quiet sustained postures, mindful awareness and individualized support. Develop practical teaching skills through guided practice, reflection and supervised instruction.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundations & Practice",
      "topics": [
        "Yin principles",
        "Anatomical variation",
        "Props and safe holds"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Teaching & Application",
      "topics": [
        "Sequencing",
        "Mindful facilitation",
        "Contraindications"
      ]
    }
  ],
  "prerequisites": "Foundational yoga experience recommended.",
  "certification": "AtmaSaadhaan specialized training certificate upon successful completion; no external accreditation implied.",
  "nextCohort": "Mutually coordinated according to student availability"
},
{
  "id": "chair-yttc",
  "path": "chair-yttc",
  "title": "Chair YTTC",
  "shortTitle": "Chair",
  "kicker": "Specialized Yoga Training",
  "specialized": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Design accessible seated and supported yoga classes.",
  "highlights": [
    "Chair setup",
    "Seated mobility",
    "Supported standing"
  ],
  "tiers": [
    {
      "id": "specialized",
      "label": "Specialized Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Design accessible seated and supported yoga classes."
    }
  ],
  "accent": "primary",
  "fullOverview": "Design accessible seated and supported yoga classes. Develop practical teaching skills through guided practice, reflection and supervised instruction.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundations & Practice",
      "topics": [
        "Chair setup",
        "Seated mobility",
        "Supported standing"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Teaching & Application",
      "topics": [
        "Adaptations",
        "Fall prevention",
        "Accessible teaching"
      ]
    }
  ],
  "prerequisites": "Foundational yoga experience recommended.",
  "certification": "AtmaSaadhaan specialized training certificate upon successful completion; no external accreditation implied.",
  "nextCohort": "Mutually coordinated according to student availability"
},
{
  "id": "senior-yttc",
  "path": "senior-yttc",
  "title": "Senior YTTC",
  "shortTitle": "Senior",
  "kicker": "Specialized Yoga Training",
  "specialized": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Adapt yoga to older adults with varied mobility and balance.",
  "highlights": [
    "Age-related changes",
    "Balance and mobility",
    "Safe modifications"
  ],
  "tiers": [
    {
      "id": "specialized",
      "label": "Specialized Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Adapt yoga to older adults with varied mobility and balance."
    }
  ],
  "accent": "primary",
  "fullOverview": "Adapt yoga to older adults with varied mobility and balance. Develop practical teaching skills through guided practice, reflection and supervised instruction.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundations & Practice",
      "topics": [
        "Age-related changes",
        "Balance and mobility",
        "Safe modifications"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Teaching & Application",
      "topics": [
        "Gentle sequencing",
        "Screening and referral",
        "Teaching practice"
      ]
    }
  ],
  "prerequisites": "Prior foundational yoga teacher training recommended; work within professional scope and seek appropriate specialist guidance.",
  "certification": "AtmaSaadhaan specialized training certificate upon successful completion; no external accreditation implied.",
  "nextCohort": "Mutually coordinated according to student availability"
},
{
  "id": "childrens-yttc",
  "path": "childrens-yttc",
  "title": "Children's YTTC",
  "shortTitle": "Children's",
  "kicker": "Specialized Yoga Training",
  "specialized": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Create age-appropriate playful yoga and mindfulness classes.",
  "highlights": [
    "Child development",
    "Playful movement",
    "Age-appropriate breathing"
  ],
  "tiers": [
    {
      "id": "specialized",
      "label": "Specialized Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Create age-appropriate playful yoga and mindfulness classes."
    }
  ],
  "accent": "primary",
  "fullOverview": "Create age-appropriate playful yoga and mindfulness classes. Develop practical teaching skills through guided practice, reflection and supervised instruction.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundations & Practice",
      "topics": [
        "Child development",
        "Playful movement",
        "Age-appropriate breathing"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Teaching & Application",
      "topics": [
        "Classroom management",
        "Safeguarding and consent",
        "Teaching practice"
      ]
    }
  ],
  "prerequisites": "Prior foundational yoga teacher training recommended; work within professional scope and seek appropriate specialist guidance.",
  "certification": "AtmaSaadhaan specialized training certificate upon successful completion; no external accreditation implied.",
  "nextCohort": "Mutually coordinated according to student availability"
},
{
  "id": "chakra-yttc",
  "path": "chakra-yttc",
  "title": "Chakra YTTC",
  "shortTitle": "Chakra",
  "kicker": "Specialized Yoga Training",
  "specialized": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Study traditional chakra symbolism and integrate it into yoga and meditation.",
  "highlights": [
    "Traditional subtle-body models",
    "Asana and breath",
    "Mantra and mudra"
  ],
  "tiers": [
    {
      "id": "specialized",
      "label": "Specialized Training",
      "duration": "2 Weeks",
      "priceUsd": 149,
      "priceInr": convertUsdToInr(149),
      "intro": "Study traditional chakra symbolism and integrate it into yoga and meditation."
    }
  ],
  "accent": "primary",
  "fullOverview": "Study traditional chakra symbolism and integrate it into yoga and meditation. Develop practical teaching skills through guided practice, reflection and supervised instruction.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundations & Practice",
      "topics": [
        "Traditional subtle-body models",
        "Asana and breath",
        "Mantra and mudra"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Teaching & Application",
      "topics": [
        "Chakra-themed sequencing",
        "Grounding",
        "Ethical facilitation"
      ]
    }
  ],
  "prerequisites": "Foundational yoga experience recommended.",
  "certification": "AtmaSaadhaan specialized training certificate upon successful completion; no external accreditation implied.",
  "nextCohort": "Mutually coordinated according to student availability"
},
{
  "id": "holistic-wellness-yttc",
  "path": "holistic-wellness-yttc",
  "title": "Holistic Wellness YTTC",
  "shortTitle": "Holistic Wellness",
  "kicker": "Specialized Yoga Training",
  "specialized": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Integrate movement, relaxation and sustainable wellness habits within a yoga teaching scope.",
  "highlights": [
    "Yoga and lifestyle",
    "Stress awareness",
    "Rest and recovery"
  ],
  "tiers": [
    {
      "id": "specialized",
      "label": "Specialized Training",
      "duration": "2 Weeks",
      "priceUsd": 149,
      "priceInr": convertUsdToInr(149),
      "intro": "Integrate movement, relaxation and sustainable wellness habits within a yoga teaching scope."
    }
  ],
  "accent": "primary",
  "fullOverview": "Integrate movement, relaxation and sustainable wellness habits within a yoga teaching scope. Develop practical teaching skills through guided practice, reflection and supervised instruction.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundations & Practice",
      "topics": [
        "Yoga and lifestyle",
        "Stress awareness",
        "Rest and recovery"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Teaching & Application",
      "topics": [
        "Wellness class design",
        "Professional boundaries",
        "Teaching practice"
      ]
    }
  ],
  "prerequisites": "Foundational yoga experience recommended.",
  "certification": "AtmaSaadhaan specialized training certificate upon successful completion; no external accreditation implied.",
  "nextCohort": "Mutually coordinated according to student availability"
},
{
  "id": "prenatal-yttc",
  "path": "prenatal-yttc",
  "title": "Prenatal YTTC",
  "shortTitle": "Prenatal",
  "kicker": "Specialized Yoga Training",
  "specialized": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Learn pregnancy-aware yoga adaptations and supportive relaxation.",
  "highlights": [
    "Trimester considerations",
    "Screening and referral",
    "Supported movement"
  ],
  "tiers": [
    {
      "id": "specialized",
      "label": "Specialized Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Learn pregnancy-aware yoga adaptations and supportive relaxation."
    }
  ],
  "accent": "primary",
  "fullOverview": "Learn pregnancy-aware yoga adaptations and supportive relaxation. Develop practical teaching skills through guided practice, reflection and supervised instruction.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundations & Practice",
      "topics": [
        "Trimester considerations",
        "Screening and referral",
        "Supported movement"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Teaching & Application",
      "topics": [
        "Gentle breathing",
        "Contraindications",
        "Safe class planning"
      ]
    }
  ],
  "prerequisites": "Prior foundational yoga teacher training recommended; work within professional scope and seek appropriate specialist guidance.",
  "certification": "AtmaSaadhaan specialized training certificate upon successful completion; no external accreditation implied.",
  "nextCohort": "Mutually coordinated according to student availability"
},
{
  "id": "post-pregnancy-yttc",
  "path": "post-pregnancy-yttc",
  "title": "Post-Pregnancy YTTC",
  "shortTitle": "Post-Pregnancy",
  "kicker": "Specialized Yoga Training",
  "specialized": true,
  "locationOrMode": "Live Online · Flexible Scheduling",
  "description": "Explore gradual return to yoga following childbirth with appropriate clinical clearance.",
  "highlights": [
    "Postpartum recovery considerations",
    "Pelvic floor awareness",
    "Gentle mobility"
  ],
  "tiers": [
    {
      "id": "specialized",
      "label": "Specialized Training",
      "duration": "1 Week",
      "priceUsd": 79,
      "priceInr": convertUsdToInr(79),
      "intro": "Explore gradual return to yoga following childbirth with appropriate clinical clearance."
    }
  ],
  "accent": "primary",
  "fullOverview": "Explore gradual return to yoga following childbirth with appropriate clinical clearance. Develop practical teaching skills through guided practice, reflection and supervised instruction.",
  "curriculumModules": [
    {
      "moduleNumber": "01",
      "title": "Foundations & Practice",
      "topics": [
        "Postpartum recovery considerations",
        "Pelvic floor awareness",
        "Gentle mobility"
      ]
    },
    {
      "moduleNumber": "02",
      "title": "Teaching & Application",
      "topics": [
        "Progressive adaptation",
        "Warning signs and referral",
        "Supported teaching"
      ]
    }
  ],
  "prerequisites": "Prior foundational yoga teacher training recommended; work within professional scope and seek appropriate specialist guidance.",
  "certification": "AtmaSaadhaan specialized training certificate upon successful completion; no external accreditation implied.",
  "nextCohort": "Mutually coordinated according to student availability"
},

  {
    id: 'yoga-ttc',
    path: 'yoga-ttc',
    title: 'Yoga TTC',
    shortTitle: 'Yoga',
    kicker: '50hr · 100hr · 200hr · 300hr · 500hr',
    locationOrMode: 'Live Online Global & Kolkata',
    description:
      'Authentic Online Yoga Teacher Training from India covering classical Hatha & Ashtanga Asanas, Shatkarma, subtle anatomy, Patanjali Yoga Sutras, and live teaching practicum.',
    highlights: ['Asana Alignment', 'Shatkarma & Bandhas', 'Global Zoom + Replays'],
    tiers: [
      { id: '50hr', label: '50hr Yoga TTC Foundation', duration: '1 Week', priceUsd: 149, priceInr: convertUsdToInr(149), intro: 'Introductory training in foundational Hatha asanas, safe alignment, basic pranayama, meditation, yoga philosophy and introductory teaching skills.' },
      { id: '100hr', label: '100hr Yoga TTC Beginner', duration: '2 Weeks', priceUsd: 299, priceInr: convertUsdToInr(299), intro: 'Progressive foundational training in asana sequencing, anatomy, pranayama, meditation, yogic philosophy and supervised introductory teaching practice.' },
      {
        id: '200hr',
        label: '200hr Certified TTC',
        duration: '4 Weeks',
        priceUsd: 559,
        priceInr: convertUsdToInr(559),
        intro: 'Ideal foundational certification introducing classical Hatha & Ashtanga asana alignment, Shatkarma cleansing, foundational Pranayama, Patanjali Yoga Sutras, and confident beginner teaching methodology.',
      },
      {
        id: '300hr',
        label: '300hr Advanced TTC',
        duration: '5 Weeks',
        priceUsd: 859,
        priceInr: convertUsdToInr(859),
        intro: 'Designed for certified 200hr teachers ready to deepen subtle-body anatomy, Bandhas and Mudras, therapeutic posture adaptations, Hatha Yoga Pradipika philosophy, and advanced class sequencing.',
      },
      {
        id: '500hr',
        label: '500hr Master TTC',
        duration: '8 Weeks',
        priceUsd: 1399,
        priceInr: convertUsdToInr(1399),
        intro: 'Complete comprehensive mastery uniting foundational and advanced Hatha, Ashtanga, Shatkarma, Pranayama, Vedanta philosophy, and supervised 1-on-1 mentorship to guide full teacher trainings.',
      },
    ],
    accent: 'primary',
    fullOverview:
      'Rooted in traditional yogic wisdom and guided from Kolkata and online worldwide, our Yoga TTC progresses systematically across 50hr, 100hr, 200hr, 300hr, and 500hr training levels. Seekers master classical Hatha alignment alongside Shatkarma purification, subtle-body Nadis, Bandhas, Mudras, and Patanjali’s Yoga Sutras.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'Asanas, Shatkarma & Subtle Anatomy',
        topics: [
          'Surya Namaskar & Classical Hatha Asana Sequencing',
          'Shatkarma Cleansing, Mudras & Bandha Integration',
          'Functional Spine & Respiratory Anatomy',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Yogic Philosophy & Teaching Practicum',
        topics: [
          'Patanjali Yoga Sutras & Hatha Yoga Pradipika',
          'Voice Cueing, Modifications & Safe Adjustments',
          'Live Teaching Practicum with Chandra Prakash Kediya',
        ],
      },
    ],
    prerequisites: 'Open to beginners (50hr, 100hr and 200hr) and certified teachers (300hr/500hr).',
    certification: 'AtmaSaadhaan training certificate (50–100hr); Yoga Teacher Credential (200–500hr)',
    nextCohort: 'Monthly Batch · Kolkata Center & Live Zoom',
  },
  {
    id: 'pranayama',
    path: 'pranayama',
    title: 'Pranayama TTC',
    shortTitle: 'Pranayama',
    kicker: '50hr · 100hr · 200hr · 300hr · 500hr',
    locationOrMode: 'Live Online Global & Kolkata',
    description:
      'Live Online Pranayama Classes and teacher training mastering Puraka, Rechaka, Kumbhaka (breath retention), and Swar Vigyan breath science across five training tiers.',
    highlights: ['8 Kumbhakas', 'Ida & Pingala Balance', 'Swar Vigyan'],
    tiers: [
      {
        id: '50hr',
        label: '50hr Pranayama TTC',
        duration: '1 Week',
        priceUsd: 199,
        priceInr: convertUsdToInr(199),
        intro: 'Beginner-friendly breath anatomy, natural breathing, gentle Nadi Shodhana, Bhramari, safe practice, contraindications and introductory teaching methodology. Includes guided practice and assessment.',
      },
      {
        id: '100hr',
        label: '100hr Breath Foundations',
        duration: '2 Weeks',
        priceUsd: 399,
        priceInr: convertUsdToInr(399),
        intro: 'Introduces diaphragmatic breathing mechanics, Nadi Shodhana purification, safe daily breath ratios, and stress-regulation fundamentals for personal sadhana and beginners.',
      },
      {
        id: '200hr',
        label: '200hr Pranayama TTC',
        duration: '4 Weeks',
        priceUsd: 599,
        priceInr: convertUsdToInr(599),
        intro: 'Full teacher certification in classical Puraka, Rechaka, gentle Kumbhaka retention, eight major Pranayamas, and structured class instruction.',
      },
      {
        id: '300hr',
        label: '300hr Prana Shastra',
        duration: '5 Weeks',
        priceUsd: 899,
        priceInr: convertUsdToInr(899),
        intro: 'Deepens advanced Kumbhaka ratios (1:4:2), Tri-Bandha sealing, subtle Prana Vayus mapping, and respiratory therapy adaptations.',
      },
      {
        id: '500hr',
        label: '500hr Master Acharya',
        duration: '8 Weeks',
        priceUsd: 1299,
        priceInr: convertUsdToInr(1299),
        intro: 'Lineage-level mastery integrating classical Hatha Pradipika breath science, Swar Vigyan nostril timing, and clinical mentorship.',
      },
    ],
    accent: 'secondary',
    fullOverview:
      'Breath is the direct bridge between the conscious mind and autonomic nervous system. Across 50hr, 100hr, 200hr, 300hr, and 500hr levels, seekers study Nadi Shodhana, classical Kumbhakas, Bandha seals, and breath rhythms without strain.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'Nadi Purification & Classical Ratios',
        topics: [
          'Diaphragmatic Mechanics & Udar Pranayama',
          'Anulom Vilom Progressive Ratios (1:2:2 & 1:4:2)',
          'Breath Rhythm Observation & Tattwa Cycles',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Advanced Kumbhaka & Therapeutic Teaching',
        topics: [
          'Surya Bhedana, Ujjayi, Bhastrika, Sheetali & Bhramari',
          'Mula, Uddiyana & Jalandhara Bandha Locking',
          'Contraindications & Therapeutic Sequencing',
        ],
      },
    ],
    prerequisites: 'Open to all seekers; seated chair adaptations fully supported.',
    certification: 'AtmaSaadhaan Certified Pranayama Teacher Credential (50–500hr)',
    nextCohort: 'Every Monday · Morning & Evening Batches',
  },
  {
    id: 'meditation',
    path: 'meditation',
    title: 'Meditation TTC',
    shortTitle: 'Meditation',
    kicker: '50hr · 100hr · 200hr · 300hr · 500hr · Ajapa Japa',
    locationOrMode: 'Kolkata & Online',
    description:
      'Structured mastery of Pratyahara, Dharana, Trataka, Ajapa Japa, Antar Mouna, and witness consciousness from 50hr to 500hr guide levels.',
    highlights: ['Jyoti Trataka', 'Ajapa Japa', 'Witness Awareness'],
    tiers: [
      { id: '50hr', label: '50hr Meditation TTC', duration: '1 Week', priceUsd: 149, priceInr: convertUsdToInr(149), intro: 'Foundations of posture, natural breath awareness, concentration, gentle meditation and safe introductory facilitation.' },

      {
        id: '100hr',
        label: '100hr Dhyana Foundations',
        duration: '2 Weeks',
        priceUsd: 349,
        priceInr: convertUsdToInr(349),
        intro: 'Establishes effortless daily meditation through Pratyahara sensory withdrawal, Jyoti Trataka flame concentration, and seated posture stability.',
      },
      {
        id: '200hr',
        label: '200hr Meditation TTC',
        duration: '4 Weeks',
        priceUsd: 549,
        priceInr: convertUsdToInr(549),
        intro: 'Equips seekers to guide classical Soham Ajapa Japa, Antar Mouna inner silence, and breath-anchored meditation groups with clarity.',
      },
      {
        id: '300hr',
        label: '300hr Advanced Dhyana',
        duration: '5 Weeks',
        priceUsd: 849,
        priceInr: convertUsdToInr(849),
        intro: 'Explores deeper Dharana to Dhyana transitions, Chidakasha awareness, silent retreat architecture, and corporate/youth contemplative design.',
      },
      {
        id: '500hr',
        label: '500hr Master Guide',
        duration: '8 Weeks',
        priceUsd: 1299,
        priceInr: convertUsdToInr(1299),
        intro: 'Complete meditative mastery grounded in Upanishadic witness consciousness, empowering graduates to lead extended retreats and teacher trainings.',
      },
      { id: 'ajapa-japa', label: 'Ajapa Japa Specialist Certificate', duration: '1 Week', priceUsd: 79, priceInr: convertUsdToInr(79), intro: 'Soham awareness, natural breath-mantra synchronization, traditional Ajapa Japa, guided practice, teaching ethics and assessment.' },
    ],
    accent: 'tertiary',
    fullOverview:
      'True meditation begins with sensory withdrawal (Pratyahara) and gentle concentration (Dharana). Our 50hr to 500hr Meditation TTC trains both personal inner silence and confident group facilitation for corporate, student, and elder communities.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'Concentration & Breath-Mantra Anchors',
        topics: [
          'Jyoti Trataka (Candle Flame Focus) & Nasikagra Drishti',
          'Soham & Ajapa Japa Synchronization',
          'Antar Mouna Inner Silence Stages',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Dhyana Facilitation & Silent Retreats',
        topics: [
          'Guiding Meditation Without Mental Force',
          'Structuring Corporate & Youth Calm Sessions',
          'Practicum Teaching & Silent Sadhana Hours',
        ],
      },
    ],
    prerequisites: 'Open to beginners, educators, therapists, and dedicated seekers.',
    certification: 'AtmaSaadhaan Certified Meditation Teacher Credential (50–500hr)',
    nextCohort: 'Starts 1st & 15th Monthly · Kolkata & Live Zoom',
  },
  {
    id: 'chakra-healing',
    path: 'chakra-healing',
    title: 'Chakra Healing TTC',
    shortTitle: 'Chakra Healing',
    kicker: '50hr · 100hr · 200hr · 300hr · 500hr',
    locationOrMode: 'Live Online Global & Kolkata',
    description:
      'Classical Spiritual Energy Healing training to diagnose and harmonize the seven energy centers via mudras, Bija mantras, breath, and pranic alignment across 50–500hr tracks.',
    highlights: ['7-Chakra Diagnostics', 'Bija Mantra Tuning', 'Kosha Balancing'],
    tiers: [
      { id: '50hr', label: '50hr Chakra Healing TTC', duration: '1 Week', priceUsd: 149, priceInr: convertUsdToInr(149), intro: 'Traditional seven-chakra symbolism, gentle mantra, mudra, reflection and ethical non-medical wellness practice.' },
      {
        id: '100hr',
        label: '100hr Chakra Basics',
        duration: '2 Weeks',
        priceUsd: 299,
        priceInr: convertUsdToInr(299),
        intro: 'Introduces the seven primary energy centers from Muladhara to Sahasrara, elemental traits, and daily Bija mantra self-tuning.',
      },
      {
        id: '200hr',
        label: '200hr Chakra TTC',
        duration: '4 Weeks',
        priceUsd: 499,
        priceInr: convertUsdToInr(499),
        intro: 'Certifies practitioners in diagnosing overactive or depleted chakras and designing structured 21-day alignment sessions.',
      },
      {
        id: '300hr',
        label: '300hr Subtle Healing',
        duration: '5 Weeks',
        priceUsd: 599,
        priceInr: convertUsdToInr(599),
        intro: 'Integrates Pancha Kosha subtle-body mapping, pranic sweeping, yantra concentration, and emotional blockage dissolution.',
      },
      {
        id: '500hr',
        label: '500hr Master Healer',
        duration: '8 Weeks',
        priceUsd: 1199,
        priceInr: convertUsdToInr(1199),
        intro: 'Advanced healing mastery combining 1-on-1 clinical case supervision, energy hygiene rituals, and practitioner mentorship.',
      },
    ],
    accent: 'primary',
    fullOverview:
      'Every emotional wound and habitual stress pattern imprints upon the seven primary chakras and five koshas. Across 50hr to 500hr tiers, master authentic Vedic chakra assessment paired with targeted breath, mudra, yantra, and bija resonance.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'Anatomy of the Seven Chakras & Koshas',
        topics: [
          'Muladhara to Sahasrara Psychological & Somatic Mapping',
          'Diagnosing Overactive vs Depleted Energy Centers',
          'Bija Mantras & Element (Tattwa) Balancing',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Practitioner Healing & Client Protocols',
        topics: [
          'Pranic Sweeping, Scanning & Grounding Seals',
          '21-Day Personal Chakra Alignment Blueprint',
          'Case Studies & Supervised Healing Practicum',
        ],
      },
    ],
    prerequisites: 'Open to healers, yoga teachers, and sincere seekers.',
    certification: 'AtmaSaadhaan Certified Chakra Healing Credential (50–500hr)',
    nextCohort: 'Monthly Weekend & Weekday Tracks · Kolkata & Online',
  },
  {
    id: 'kundalini-yoga',
    path: 'kundalini-yoga',
    title: 'Kundalini Yoga TTC',
    shortTitle: 'Kundalini Yoga',
    kicker: '50hr · 100hr · 200hr · 300hr · 500hr',
    locationOrMode: 'Kolkata & Online',
    description:
      'Classical Tantric & Hatha Kundalini Yoga uniting Kriyas, Bandhas, Mudras, Mantras, and Chakra meditation across 50hr to 500hr TTC tiers.',
    highlights: ['Kundalini Kriyas', 'Bandha & Mudra Seals', 'Chakra & Mantra Union'],
    tiers: [
      { id: '50hr', label: '50hr Kundalini Yoga TTC', duration: '1 Week', priceUsd: 149, priceInr: convertUsdToInr(149), intro: 'Foundational yogic philosophy, gentle movement, breath awareness, grounding and safe preparatory practice without forced awakening.' },
      {
        id: '100hr',
        label: '100hr Kriya Foundations',
        duration: '2 Weeks',
        priceUsd: 399,
        priceInr: convertUsdToInr(399),
        intro: 'Prepares the spine, nervous system, and digestive fire through foundational Agnisar, gentle Kriya movement, and grounding meditation.',
      },
      {
        id: '200hr',
        label: '200hr Kundalini Yoga TTC',
        duration: '4 Weeks',
        priceUsd: 599,
        priceInr: convertUsdToInr(599),
        intro: 'Trains teachers in classical Hatha-Tantric Kriya sequences, Maha Mudra, Mula/Uddiyana/Jalandhara Bandhas, and mantra discipline.',
      },
      {
        id: '300hr',
        label: '300hr Tantric Kriya TTC',
        duration: '5 Weeks',
        priceUsd: 799,
        priceInr: convertUsdToInr(799),
        intro: 'Deepens Sushumna awareness, subtle Granthi softening, Swar Vigyan breath pairing, and energetic containment.',
      },
      {
        id: '500hr',
        label: '500hr Kundalini Acharya',
        duration: '8 Weeks',
        priceUsd: 1399,
        priceInr: convertUsdToInr(1399),
        intro: 'Complete mastery of Kundalini Yoga science, empowering graduates to safely mentor advanced sadhakas and lead lineage trainings.',
      },
    ],
    accent: 'secondary',
    fullOverview:
      'Kundalini Yoga TTC immerses you in the full disciplined yogic architecture of kriyas, asana-pranayama combinations, Mula/Uddiyana/Jalandhara Bandhas, Mudras, and Mantra sadhana from 100hr through 500hr mastery.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'Kriya Sequences, Bandhas & Mudras',
        topics: [
          'Agnisar, Nauli Prep, Maha Mudra & Viparita Karani',
          'Integrating Tri-Bandha Safely with Breath Retention',
          'Sushumna Spine Conditioning & Spinal Fluidity',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Chakra Sadhana & Acharya Pedagogy',
        topics: [
          'Bija Mantra Meditation Across All Seven Centers',
          'Swar Vigyan Integration for Balanced Energy Ascent',
          'Teaching Practicum & Safe Student Mentorship',
        ],
      },
    ],
    prerequisites: 'Open to sincere practitioners; 300hr/500hr builds upon prior practice.',
    certification: 'AtmaSaadhaan Certified Kundalini Yoga Teacher (50–500hr)',
    nextCohort: 'Quarterly Immersion · Kolkata & Live Worldwide',
  },
  {
    id: 'reiki',
    path: 'reiki',
    title: 'Reiki Certification',
    shortTitle: 'Reiki',
    kicker: 'Level 1 · Level 2 · Level 3 · Grand Master',
    locationOrMode: 'Live Online Global & Kolkata',
    description:
      'Authentic Spiritual Energy Healing via Usui & Pranic Reiki attunements progressing through Level 1, Level 2 distance healing, Level 3 Master, and Grand Master transmission.',
    highlights: ['Sacred Attunements', 'Distance Healing', 'Grand Master Lineage'],
    tiers: [
      {
        id: 'level-1',
        label: 'Level 1 (Shoden)',
        duration: '2 Days',
        priceUsd: 249,
        priceInr: convertUsdToInr(249),
        intro: 'Opens your energetic channels through sacred Level 1 attunement for hands-on self-healing, aura care, and nurturing loved ones.',
      },
      {
        id: 'level-2',
        label: 'Level 2 (Okuden)',
        duration: '3 Days',
        priceUsd: 299,
        priceInr: convertUsdToInr(299),
        intro: 'Transmits traditional Reiki Level 2 symbols for distant space-time healing, emotional clearing, and client therapy practice.',
      },
      {
        id: 'level-3',
        label: 'Level 3 (Master)',
        duration: '5 Days',
        priceUsd: 349,
        priceInr: convertUsdToInr(349),
        intro: 'Consecrates the Master symbol (Dai Ko Myo), crystal healing grids, and deep soul-level energetic alignment.',
      },
      {
        id: 'grand-master',
        label: 'Grand Master',
        duration: '7 Days',
        priceUsd: 599,
        priceInr: convertUsdToInr(599),
        intro: 'Full lineage Grand Master initiation authorizing you to transmit attunements and certify Reiki practitioners worldwide.',
      },
    ],
    accent: 'secondary',
    fullOverview:
      'Progress step by step from self-healing palm attunements in Level 1, distant healing symbols in Level 2, Master symbol consecration in Level 3, up to full Grand Master teaching and attunement transmission.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'Levels 1 & 2: Energy Channel & Distance Healing',
        topics: [
          'Sacred Level 1 Attunement & Self-Healing Hand Positions',
          'Level 2 Symbols (Cho Ku Rei, Sei He Ki, Hon Sha Ze Sho Nen)',
          'Etheric Space Clearing & Aura Shielding',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Level 3 & Grand Master Consecration',
        topics: [
          'Master Symbol (Dai Ko Myo) & Crystal Mandala Grids',
          'Grand Master Symbols & Lineage Attunement Protocols',
          'Teaching & Attuning Students In-Person and Remotely',
        ],
      },
    ],
    prerequisites: 'Level 1 requires no prior experience; higher levels build sequentially.',
    certification: 'Traditional Reiki Level 1 / 2 / 3 / Grand Master Certificate',
    nextCohort: 'Weekend Intensives · Kolkata & Online Live',
  },
  {
    id: 'sound-healing',
    path: 'sound-healing',
    title: 'Sound Healing Certification',
    shortTitle: 'Sound Healing',
    kicker: 'Level 1 · Level 2 · Level 3 · Grand Master',
    locationOrMode: 'Kolkata & Online',
    description:
      'Nada Yoga and Tibetan 7-metal singing bowl therapy progressing through Level 1, Level 2, Level 3, and Grand Master sound bath mastery.',
    highlights: ['7-Metal Singing Bowls', 'Nada Bija Mantras', 'Acoustic Immersion'],
    tiers: [
      {
        id: 'level-1',
        label: 'Level 1 Foundation',
        duration: '3 Days',
        priceUsd: 249,
        priceInr: convertUsdToInr(249),
        intro: 'Introduces 7-metal singing bowl acoustics, striking and rim-singing technique, water-charging, and personal sound meditation.',
      },
      {
        id: 'level-2',
        label: 'Level 2 Practitioner',
        duration: '5 Days',
        priceUsd: 399,
        priceInr: convertUsdToInr(399),
        intro: 'Trains 1-on-1 therapeutic bowl placement on the body, aura sweeping with tingshas, and chakra harmonic intervals.',
      },
      {
        id: 'level-3',
        label: 'Level 3 Master Therapy',
        duration: '7 Days',
        priceUsd: 599,
        priceInr: convertUsdToInr(599),
        intro: 'Master orchestrating 60–90 minute group sound baths, Nada Bija vocal resonance, and deep nervous-system reset protocols.',
      },
      {
        id: 'grand-master',
        label: 'Grand Master',
        duration: '10 Days',
        priceUsd: 999,
        priceInr: convertUsdToInr(999),
        intro: 'Complete multi-instrument acoustic mastery certifying graduates to teach and accredit new Sound Healing practitioners.',
      },
    ],
    accent: 'tertiary',
    fullOverview:
      'Work with authentic Himalayan singing bowls, tuning forks, tingshas, and sacred Bija mantras. Progress cleanly from Level 1 bowl harmonics up to Grand Master multi-instrument sound baths and practitioner training.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'Levels 1 & 2: Bowl Harmonics & Self-Healing',
        topics: [
          'Bowl Selection, Striking & Rim-Singing Dynamics',
          'Chakra Frequency Intervals & Binaural Overtones',
          'Water-Charging & Aura Clearing Rituals',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Level 3 & Grand Master: Clinical Sound Baths',
        topics: [
          'On-Body Therapeutic Bowl Placement Protocols',
          'Orchestrating 60–90 Min Group Sound Journeys',
          'Teaching & Certifying Sound Healers',
        ],
      },
    ],
    prerequisites: 'Open to musicians, wellness practitioners, yoga teachers, and seekers.',
    certification: 'Nada Yoga & Sound Healing Level 1 / 2 / 3 / Grand Master Certificate',
    nextCohort: 'Monthly Sanctuary Training · Kolkata & Live Stream',
  },
  {
    id: 'kundalini-activation',
    path: 'kundalini-activation',
    title: 'Kundalini Activation Process (KAP)',
    shortTitle: 'Kundalini Activation (KAP)',
    kicker: 'Level 1 · Level 2 · Level 3 · Grand Master (3yr)',
    locationOrMode: 'Live Online Global & Kolkata',
    description:
      'Safe, lineage-guided Online Kundalini Awakening Course teaching direct shakti transmission and Sushumna alignment across Level 1, Level 2, Level 3, and 3-Year Grand Master mentorship.',
    highlights: ['Sushumna Awakening', 'Granthi Release', '3-Year Grand Master Track'],
    tiers: [
      {
        id: 'level-1',
        label: 'KAP Level 1 Awakening',
        duration: '4 Days',
        priceUsd: 599,
        priceInr: convertUsdToInr(599),
        intro: 'Foundational transmission focusing on Nadi Shuddhi, nervous-system safety, and gentle Muladhara awakening.',
      },
      {
        id: 'level-2',
        label: 'KAP Level 2 Channeling',
        duration: '6 Days',
        priceUsd: 1199,
        priceInr: convertUsdToInr(1199),
        intro: 'Deepens Granthi softening (Brahma, Vishnu, Rudra) and holding clear, grounded shakti space in healing sessions.',
      },
      {
        id: 'level-3',
        label: 'KAP Level 3 Mastery',
        duration: '10 Days',
        priceUsd: 1799,
        priceInr: convertUsdToInr(1799),
        intro: 'Initiates Shambhavi Mudra, mantra seals, and confident facilitation of group and 1-on-1 KAP sessions.',
      },
      {
        id: 'grand-master',
        label: 'KAP Grand Master (3yr Course)',
        duration: '3 Years',
        priceUsd: 599,
        priceInr: convertUsdToInr(599),
        billingPeriod: 'per month (3yr course)',
        intro: 'Three-year direct lineage apprenticeship with Chandra P Kediya cultivating lifelong Sushumna embodiment and master transmission.',
      },
    ],
    exclusiveTag: 'Lineage Transmission',
    accent: 'primary',
    fullOverview:
      'Structured Kundalini Activation Process (KAP) guided by Chandra Prakash Kediya. Progress from Level 1 shakti grounding and Granthi softening up through Level 3 initiation and the immersive 3-year monthly Grand Master lineage apprenticeship.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'Levels 1 & 2: Grounding & Granthi Purification',
        topics: [
          'Nadi Shuddhi, Agnisar & Muladhara Stabilization',
          'Softening Brahma, Vishnu & Rudra Granthis',
          'Sattvic Lifestyle & Nervous System Safety',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Level 3 & 3-Year Grand Master Mentorship',
        topics: [
          'Mantra Seals, Shambhavi Mudra & Sushumna Ascent',
          'Facilitating Safe Group & 1-on-1 KAP Sessions',
          'Long-Term Energetic Integration & Lineage Initiation',
        ],
      },
    ],
    prerequisites: 'Recommended: steady daily breathwork or Level 1 before advanced KAP tiers.',
    certification: 'KAP Level 1 / 2 / 3 / 3-Year Grand Master Credential',
    nextCohort: 'Monthly Cohorts · Kolkata & Online',
  },
  {
    id: 'mindfulness',
    path: 'mindfulness',
    title: 'Mindfulness Certification',
    shortTitle: 'Mindfulness',
    kicker: 'Level 1 · Level 2',
    locationOrMode: 'Kolkata & Online',
    description:
      'Cultivate present-moment awareness, emotional regulation, mindful breath anchoring, and secular-yogic teaching across Level 1 and Level 2.',
    highlights: ['Present Awareness', 'Stress Regulation', 'Guided Facilitation'],
    tiers: [
      {
        id: 'level-1',
        label: 'Mindfulness Level 1',
        duration: '2 Weeks',
        priceUsd: 249,
        priceInr: convertUsdToInr(249),
        intro: 'Establishes everyday present-moment clarity, breath anchoring, somatic body scans, and non-reactive emotional balance.',
      },
      {
        id: 'level-2',
        label: 'Mindfulness Level 2',
        duration: '4 Weeks',
        priceUsd: 449,
        priceInr: convertUsdToInr(449),
        intro: 'Prepares educators and wellness guides to design 4-week and 8-week secular-yogic mindfulness programs for teams and schools.',
      },
    ],
    accent: 'tertiary',
    fullOverview:
      'Rooted in classical Smriti and modern contemplative psychology, our Mindfulness Certification moves from personal clarity and stress resilience in Level 1 to confident group and workplace facilitation in Level 2.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'Level 1: Everyday Awareness & Emotional Balance',
        topics: [
          'Breath Anchoring, Body Scan & Sensory Presence',
          'Observing Thoughts Without Reaction or Suppression',
          'Daily Micro-Practices for Work & Home Calm',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Level 2: Teaching & Group Facilitation',
        topics: [
          'Designing 4-Week & 8-Week Mindfulness Programs',
          'Adapting Sessions for Schools, Teams & Seniors',
          'Voice Pacing, Inquiry Dialogue & Ethics',
        ],
      },
    ],
    prerequisites: 'Open to beginners, professionals, educators, and wellness guides.',
    certification: 'AtmaSaadhaan Mindfulness Level 1 / Level 2 Certificate',
    nextCohort: 'Monthly Cohort · Live Online & Kolkata',
  },
  {
    id: 'yoga-nidra',
    path: 'yoga-nidra',
    title: 'Yoga Nidra Training',
    shortTitle: 'Yoga Nidra',
    kicker: 'Certified Teacher Track',
    locationOrMode: 'Kolkata & Online',
    description:
      'Master conscious yogic sleep, Sankalpa seeding, the 8 classical rotation stages, and deep subconscious restoration.',
    highlights: ['Sankalpa Seeding', '8-Stage Classical Flow', 'Deep Trauma & Sleep Relief'],
    tiers: [
      {
        id: 'certified',
        label: 'Yoga Nidra Certification',
        duration: '3 Weeks',
        priceUsd: 249,
        priceInr: convertUsdToInr(249),
        intro: 'Complete training in the 8 classical stages of Yoga Nidra, Sankalpa intention seeding, therapeutic voice modulation, and insomnia recovery.',
      },
    ],
    accent: 'tertiary',
    fullOverview:
      'Enter the hypnagogic gateway between waking and sleep. This complete certification trains personal insomnia recovery, calm Sankalpa intention work, therapeutic voice pacing, and confident facilitation for students and elders.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'The 8 Classical Stages & Sankalpa Science',
        topics: [
          'Internalization, Body-Part Rotation & Breath Counting',
          'Crafting Authentic Subconscious Sankalpa Resolves',
          'Restorative Practice for Insomnia & Nervous Fatigue',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Therapeutic Scripting & Teaching Practicum',
        topics: [
          'Voice Modulation, Silence Pacing & Chidakasha Imagery',
          'Tailoring Scripts for Elders, Students & Anxiety',
          'Live Guided Facilitation & Audio Creation',
        ],
      },
    ],
    prerequisites: 'Open to all seekers; practiced comfortably lying down or seated.',
    certification: 'AtmaSaadhaan Yoga Nidra Certification',
    nextCohort: 'Monthly Evening Batches · Live Online',
  },
  {
    id: 'swar-vigyan',
    path: 'swar-vigyan',
    title: 'Swar Vigyan TTC',
    shortTitle: 'Swar Vigyan',
    kicker: 'Lunar-Solar Breath Science',
    locationOrMode: 'Kolkata & Online',
    description:
      'Decode the ancient science of Ida (lunar), Pingala (solar), and Sushumna nostril cycles alongside the five elements for aligned daily living.',
    highlights: ['Ida & Pingala Cycles', 'Pancha Tattwa Reading', 'Practical Life Timing'],
    tiers: [
      {
        id: 'certified',
        label: 'Swar Vigyan Certification',
        duration: '3 Weeks',
        priceUsd: 249,
        priceInr: convertUsdToInr(249),
        intro: 'Decodes Ida (lunar), Pingala (solar), and Sushumna nostril cycles alongside Pancha Tattwa rhythms for harmonious daily decision-making.',
      },
    ],
    accent: 'secondary',
    fullOverview:
      'Based on traditional Shiva Swarodaya wisdom and authentic yogic teachings guided by Chandra Prakash Kediya, Swar Vigyan teaches how subtle nostril airflow reflects elemental balance, mental clarity, and supportive timing for daily actions.',
    curriculumModules: [
      {
        moduleNumber: '01',
        title: 'Nadi Rhythms & Elemental (Tattwa) Awareness',
        topics: [
          'Recognizing Ida (Chandra), Pingala (Surya) & Sushumna Flows',
          'Mapping Earth, Water, Fire, Air & Ether Breath Signatures',
          'Morning Alignment Rituals Upon Waking',
        ],
      },
      {
        moduleNumber: '02',
        title: 'Applied Swar Practice & Guidance',
        topics: [
          'Gentle Methods to Balance Nostril Dominance Naturally',
          'Swar Guidelines for Study, Healing, Meditation & Rest',
          'Practical Consultation Case Studies',
        ],
      },
    ],
    prerequisites: 'Open to all yoga practitioners, breathwork students, and seekers.',
    certification: 'AtmaSaadhaan Swar Vigyan Certification',
    nextCohort: 'Monthly Live Cohort · Kolkata & Online',
  },
];

const HEALING_TRACKS = [["reiki","Reiki",8,"Reiki principles|Hand placements|Self practice"],["sound-healing","Sound Healing",8,"Acoustics|Singing bowls|Listening and volume safety"],["kundalini-activation","Kundalini Activation Process (KAP)",12,"Kundalini traditions|Grounding|Consent and screening"],["mindfulness","Mindfulness",8,"Attention|Body scan|Mindful movement"],["yoga-nidra","Yoga Nidra",8,"Relaxation|Sankalpa|Rotation of awareness"],["swar-vigyan","Swar Vigyan",8,"Shiva Swarodaya|Nostril observation|Elemental symbolism"],["crystal-healing","Crystal Healing",8,"Mineral identification|Crystal care|Symbolic layouts"],["akashic-records-and-healing","Akashic Records and Healing",8,"Historical beliefs|Reflective journaling|Guided imagery"],["third-eye-activation","Third Eye Activation",8,"Ajna symbolism|Attention training|Gentle visualization"],["money-reiki","Money Reiki",6,"Money beliefs|Reflective intentions|Financial boundaries"],["shiva-shakti-reiki","Shiva Shakti Reiki",6,"Shiva Shakti symbolism|Meditation|Devotional practice"],["hanuman-reiki","Hanuman Reiki",6,"Hanuman traditions|Devotional reflection|Courage practices"],["ganesh-reiki","Ganesh Reiki",6,"Ganesha symbolism|Intention setting|Devotional meditation"],["narayan-reiki","Narayan Reiki",6,"Narayana traditions|Mantra reflection|Compassion"],["pitra-reiki","Pitra Reiki",6,"Ancestor traditions|Remembrance|Grief-sensitive reflection"],["kundalini-reiki","Kundalini Reiki",8,"Energy traditions|Grounding|Gentle self practice"],["crystal-reiki","Crystal Reiki",6,"Crystal selection|Reiki hand positions|Safe crystal handling"],["chakra-reiki","Chakra Reiki",8,"Chakra traditions|Body awareness|Reiki practice"],["angelic-reiki","Angelic Reiki",6,"Angelic symbolism|Guided imagery|Reflective practice"],["karuna-reiki","Karuna Reiki",8,"Compassion practices|Tradition and lineage|Ethical boundaries"],["usui-reiki","Usui Reiki",8,"Usui history|Five principles|Self Reiki"],["animal-reiki","Animal Reiki",8,"Animal behavior|Noncontact practice|Veterinary referral"],["elemental-reiki","Elemental Reiki",6,"Elemental symbolism|Nature awareness|Grounding"],["distance-reiki","Distance Reiki",6,"Distance practice traditions|Consent|Remote session boundaries"],["trataka","Trataka",6,"Classical texts|Gentle gazing|Eye safety"],["pranic-healing","Pranic Healing",8,"Prana traditions|Noncontact practice|Scope of practice"],["maha-vidya-reiki","Maha Vidya Reiki",8,"Mahavidya traditions|Symbolism|Respectful contemplation"],["planet-healing-reiki","Planet Healing Reiki",6,"Planetary symbolism|Contemplation|Environmental awareness"]] as const;
export const COURSES: CourseItem[] = [
 ...LEGACY_COURSES.filter(c => !HEALING_TRACKS.some(([id]) => id === c.id)),
 ...HEALING_TRACKS.map(([id, name, weeks, topics]): CourseItem => {
 const old = LEGACY_COURSES.find(c => c.id === id);
 const base = weeks === 6 ? 449 : weeks === 12 ? 599 : 549;
 const subjects = topics.split('|');
 return { id, path: id as PagePath, title: name + ' Training', shortTitle: name, kicker: 'Level 1–4', locationOrMode: 'Live Online', description: 'Study '+name+' through progressive theory, guided practice and ethical facilitation.', highlights: ['Four training levels','Guided practice','Assessment'], accent: 'primary', fullOverview: 'Explore '+name+' as a traditional or complementary wellness practice, with structured learning and supervised practice. No medical or spiritual outcomes are guaranteed.', tiers: ['Basic','Intermediate','Advanced','Grand Master'].map((label,i)=>({id: i===3?'grand-master':'level-'+(i+1),label:'Level '+(i+1)+' — '+label,duration: weeks*(i+1)+' Weeks · '+weeks*(i+1)*8+' Hours',priceUsd:base*(i+1),priceInr:convertUsdToInr(base*(i+1)),intro:['Foundations and personal practice','Applied practice and session planning','Advanced supervised facilitation','Teaching methodology and assessed practicum'][i]})), curriculumModules: [...(old?.curriculumModules ?? []), ...['Basic','Intermediate','Advanced','Grand Master'].map((level,i)=>({moduleNumber:'L'+(i+1),title:level+' — '+name,topics:[...subjects.map(s=>s+' — '+['foundations','applied practice','supervised case review','teaching and assessment'][i]),'Consent, safety and professional boundaries','Practice journal and assessment']}))], prerequisites:'Basic is open to beginners; higher levels require prior level or equivalent assessment.', certification:'AtmaSaadhaan internal completion certificate following assessment; not a medical qualification or independent lineage authorization.', nextCohort:'Contact for upcoming cohort' };
 })
];
export const COURSE_NAV_ITEMS: {label: string; path: PagePath}[] = [...LEGACY_COURSE_NAV_ITEMS.filter(n => !HEALING_TRACKS.some(([id]) => id === n.path)), ...HEALING_TRACKS.map(([id,name]) => ({label: name+' (L1–4)',path:id as PagePath}))];

export const PERSONAL_SESSIONS: SessionItem[] = [
  ...([["crystal-healing","Crystal Healing","Crystal symbolism and mindful relaxation"],["akashic-records-and-healing","Akashic Records and Healing","Reflective journaling and guided imagery"],["money-reiki","Money Reiki","Reflection on money beliefs and intentions"],["shiva-shakti-reiki","Shiva Shakti Reiki","Shiva–Shakti symbolism and contemplative practice"],["hanuman-reiki","Hanuman Reiki","Devotional reflection on courage and service"],["ganesh-reiki","Ganesh Reiki","Ganesha symbolism and intention setting"],["narayan-reiki","Narayan Reiki","Narayana devotion and compassion"],["pitra-reiki","Pitra Reiki","Ancestor remembrance and reflective meditation"],["kundalini-reiki","Kundalini Reiki","Gentle grounding and energy-awareness practice"],["crystal-reiki","Crystal Reiki","Reiki practice with symbolic crystal arrangements"],["chakra-reiki","Chakra Reiki","Chakra symbolism and gentle Reiki practice"],["angelic-reiki","Angelic Reiki","Angelic imagery and reflective meditation"],["karuna-reiki","Karuna Reiki","Compassion-focused Reiki practice"],["usui-reiki","Usui Reiki","Traditional Reiki principles and relaxation"],["animal-reiki","Animal Reiki","Noncontact practice respecting animal comfort"],["elemental-reiki","Elemental Reiki","Elemental symbolism and grounding"],["distance-reiki","Distance Reiki","Remote guided Reiki and relaxation"],["pranic-healing","Pranic Healing","Traditional prana awareness and noncontact practice"],["maha-vidya-reiki","Maha Vidya Reiki","Respectful Mahavidya contemplation"],["planet-healing-reiki","Planet Healing Reiki","Planetary symbolism and reflective meditation"]] as const).map(([slug,name,focus]): SessionItem => {
    const premium = ['crystal-healing','akashic-records-and-healing','kundalini-reiki','chakra-reiki','pranic-healing','maha-vidya-reiki'].includes(slug);
    const priceInr = premium ? 3500 : 3000;
    const priceUsd = premium ? 45 : 38;
    return {id:'personal-'+slug,path:('personal-'+slug) as PagePath,title:name+' (1-on-1 Personal Session)',shortTitle:name,durationAndMode:'60 Mins · 1-on-1 · By Appointment',facilitator:'Chandra Prakash Kediya',description:focus+' in a private, guided complementary wellness session.',fullOverview:'Explore '+name+' through '+focus.toLowerCase()+'. Sessions include an introductory discussion, consent-based practice and integration guidance. This is a spiritual wellness practice, not medical, veterinary or financial treatment or a guarantee of outcomes.',priceInr,priceUsd,priceDisplay:premium?'₹3,500':'₹3,000',usdDisplay:String.fromCharCode(36)+priceUsd+' USD',accent:'secondary',visualVariant:'reiki',imageUrl:'/images/courses/'+slug+'.webp',outcomes:[focus,'Individualized guided practice','Practical integration and safety guidance'],availableSlots:[]};
  }),
  {
    id: 'personal-yoga',
    path: 'personal-yoga',
    title: 'Yoga (1-on-1 Personal Session)',
    shortTitle: 'Yoga',
    durationAndMode: '60 Mins · 1-on-1 · By Appointment',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A structured 60-minute one-to-one Hatha & therapeutic posture program assessing spinal alignment, joint mobility, and Shatkarma habits to build a safe, sustainable daily practice.',
    fullOverview:
      'Designed around your physical constitution, flexibility level, and health goals, this private Yoga program replaces generic studio routines with individualized Asana sequencing, Shatkarma cleansing guidance, and mindful breathing cues suitable for beginners, professionals, and elders.',
    priceInr: 2500,
    priceUsd: 32,
    priceDisplay: '₹2,500',
    usdDisplay: '$32 USD',
    accent: 'primary',
    visualVariant: 'yoga-ttc',
    outcomes: [
      'Complete posture, joint-range & spinal alignment assessment',
      'Customized 20–45 minute daily home Asana & Shatkarma program',
      'Safe therapeutic modifications for back, knees, neck & stiffness',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-pranayama',
    path: 'personal-pranayama',
    title: 'Pranayama (1-on-1 Personal Session)',
    shortTitle: 'Pranayama',
    durationAndMode: '60 Mins · 1-on-1 · Zoom / Kolkata',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'Private Live Online Pranayama Classes and Swar Vigyan breath coaching diagnosing nasal dominance, lung capacity, and nervous-system rhythm across USA, UK, Europe & Australia time zones.',
    fullOverview:
      'This individualized Prana Vidya session evaluates your current breathing mechanics, Ida-Pingala nostril balance (Swar Vigyan), and stress triggers—guiding you step by step through calibrated ratios of Anulom Vilom, Bhramari, Ujjayi, and gentle Kumbhaka safely.',
    priceInr: 2500,
    priceUsd: 32,
    priceDisplay: '₹2,500',
    usdDisplay: '$32 USD',
    accent: 'secondary',
    visualVariant: 'pranayama',
    outcomes: [
      'Diaphragmatic breath & nostril dominance (Swar Vigyan) assessment',
      'Tailored Anulom Vilom, Bhramari & safe Kumbhaka breath ratios',
      'Daily breath protocol for anxiety relief, energy & deep sleep',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-meditation',
    path: 'personal-meditation',
    title: 'Meditation (1-on-1 Personal Session)',
    shortTitle: 'Meditation',
    durationAndMode: '60 Mins · 1-on-1 · Zoom / Kolkata',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A guided 1-on-1 Dhyana program helping international and local seekers quiet overthinking, discover their natural meditation anchor, and cultivate effortless daily stillness.',
    fullOverview:
      'Rather than forcing the mind into silence, this private mentoring program matches traditional Himalayan techniques—Trataka, Ajapa Japa, breath-awareness, or Sakshi Bhava (witness consciousness)—to your mental temperament so meditation becomes natural and deeply restorative.',
    priceInr: 2500,
    priceUsd: 32,
    priceDisplay: '₹2,500',
    usdDisplay: '$32 USD',
    accent: 'tertiary',
    visualVariant: 'meditation',
    outcomes: [
      'Diagnostic mapping of your ideal meditation anchor (breath, mantra, or flame)',
      'Live 30-minute guided contemplative immersion with Chandra P Kediya',
      'Practical 15-minute morning or evening home Dhyana blueprint',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-reiki',
    path: 'personal-reiki',
    title: 'Reiki Healing (1-on-1 Personal Session)',
    shortTitle: 'Reiki',
    durationAndMode: '60 Mins · Distance / In-Person',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'One-on-one Spiritual Energy Healing using Usui & Pranic Reiki to dissolve fatigue, soothe emotional heaviness, and restore energetic equilibrium from anywhere in the USA, UK, Europe, or Australia.',
    fullOverview:
      'Combining traditional Usui Reiki lineage symbols with Himalayan pranic scanning, this 60-minute restorative Spiritual Energy Healing session clears stagnant aura tension, supports recovery from emotional burnout, and leaves you with grounded energetic hygiene tools.',
    priceInr: 3000,
    priceUsd: 38,
    priceDisplay: '₹3,000',
    usdDisplay: '$38 USD',
    accent: 'secondary',
    visualVariant: 'reiki',
    outcomes: [
      'Comprehensive bio-field & aura energy scanning',
      '45-minute restorative Usui & Pranic Reiki Spiritual Energy Healing transmission',
      'Simple daily energetic grounding & protection routine',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-chakra-healing',
    path: 'personal-chakra-healing',
    title: 'Chakra Healing (1-on-1 Personal Session)',
    shortTitle: 'Chakra Healing',
    durationAndMode: '60 Mins · 1-on-1 · By Appointment',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A targeted 7-Chakra diagnostic and balancing program identifying blocked or overactive energy centers and harmonizing them through Bija mantras, mudras, and breathwork.',
    fullOverview:
      'Each of the seven primary chakras governs distinct physical, emotional, and spiritual patterns. This focused consultation maps imbalances from Muladhara to Sahasrara and guides you through a personalized somatic, mantra, and breath recalibration.',
    priceInr: 3500,
    priceUsd: 45,
    priceDisplay: '₹3,500',
    usdDisplay: '$45 USD',
    accent: 'primary',
    visualVariant: 'chakra-healing',
    outcomes: [
      'Full 7-Chakra energy balance & emotional blockage mapping',
      'Guided Bija mantra resonance & therapeutic mudra alignment',
      '21-day personalized chakra sadhana plan for sustained harmony',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-sound-healing',
    path: 'personal-sound-healing',
    title: 'Sound Healing (1-on-1 Personal Session)',
    shortTitle: 'Sound Healing',
    durationAndMode: '75 Mins · Private Immersion',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A 75-minute Nada Yoga therapeutic immersion using 7-metal Himalayan singing bowls and vocal Bija overtones to release deep somatic tension and reset the nervous system.',
    fullOverview:
      'Harmonic sound waves travel gently through fascia, breath, and brainwave states where verbal counseling cannot reach. This private acoustic session targets chronic stress, emotional constriction, and fragmented sleep using calibrated Tibetan singing bowl intervals.',
    priceInr: 4500,
    priceUsd: 55,
    priceDisplay: '₹4,500',
    usdDisplay: '$55 USD',
    accent: 'tertiary',
    visualVariant: 'sound-healing',
    outcomes: [
      'Private multi-frequency 7-metal Himalayan singing bowl sound bath',
      'Vagal-nerve calming & subtle chakra resonance tuning',
      'Post-session integration & sound-meditation guidance',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-yoga-nidra',
    path: 'personal-yoga-nidra',
    title: 'Yoga Nidra (1-on-1 Personal Session)',
    shortTitle: 'Yoga Nidra',
    durationAndMode: '60 Mins · 1-on-1 · By Appointment',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A customized conscious yogic sleep and Sankalpa program crafted for chronic insomnia, burnout recovery, and releasing subconscious tension patterns.',
    fullOverview:
      'Through systematic body-rotation, breath awareness, opposite-sensation balancing, and your personal Sankalpa (seed intention), this 1-on-1 Yoga Nidra program guides you into delta-wave stillness while keeping awareness lucid and deeply healed.',
    priceInr: 2500,
    priceUsd: 32,
    priceDisplay: '₹2,500',
    usdDisplay: '$32 USD',
    accent: 'tertiary',
    visualVariant: 'yoga-nidra',
    outcomes: [
      'Personal Sankalpa crafting & nervous-system fatigue check',
      'Live bespoke 40-minute guided Yoga Nidra immersion',
      'Take-home evening relaxation structure for restorative sleep',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-kundalini-awakening',
    path: 'personal-kundalini-awakening',
    title: 'Kundalini Awakening (1-on-1 Session)',
    shortTitle: 'Kundalini Awakening',
    durationAndMode: '75 Mins · Direct Guidance',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A supervised 75-minute classical mentorship program for Granthi softening, Sushumna alignment, safe Shakti grounding, and authentic Kundalini preparation.',
    fullOverview:
      'Whether preparing your body-mind vessel safely or seeking experienced guidance for active energetic experiences, this private session offers traditional Kriya, Bandha, Mudra, and Sattvic lifestyle grounding rooted in Himalayan lineage discipline.',
    priceInr: 5000,
    priceUsd: 62,
    priceDisplay: '₹5,000',
    usdDisplay: '$62 USD',
    accent: 'primary',
    visualVariant: 'kundalini',
    outcomes: [
      'Energetic readiness & Brahma-Vishnu-Rudra Granthi assessment',
      'Safe grounding Kriya, Bandha & mantra seal instruction',
      'Structured daily Sattvic integration roadmap',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-astrology',
    path: 'personal-astrology',
    title: 'Lal-Kitab & Vedic Astrology Consultation (1-on-1)',
    shortTitle: 'Lal-Kitab & Vedic Astrology',
    durationAndMode: '75 Mins · Online / Kolkata',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A specialized 1-on-1 consultation combining Lal-Kitab Astrology (karmic house reading & simple, practical Upay remedies) with Classical Vedic Astrology (Jyotish) Janma Kundali, Nakshatra, and Dasha timing.',
    fullOverview:
      'Chandra Prakash Kediya unites the two great pillars of Indian astrological wisdom—Lal-Kitab Astrology and Classical Vedic Astrology (Jyotish)—in a single transparent 75-minute consultation. Alongside precise Vedic Janma Kundali, Planetary Transit, and Vimshottari Mahadasha timing, your chart is read through the Lal-Kitab lens to identify karmic planetary debts (Rin) and prescribe straightforward, practical everyday remedies (Upay) paired with yogic guidance—completely free from fear-based superstition.',
    priceInr: 4200,
    priceUsd: 52,
    priceDisplay: '₹4,200',
    usdDisplay: '$52 USD',
    accent: 'secondary',
    visualVariant: 'astrology',
    outcomes: [
      'Classical Vedic Astrology (Jyotish): Janma Kundali, Nakshatra & Mahadasha period review',
      'Lal-Kitab Astrology: Karmic house analysis, Rin detection & practical everyday Upay remedies',
      'Clear guidance for career, health, family harmony & spiritual sadhana',
    ],
    availableSlots: [],
  },
];

export const DEFAULT_PROGRAMS_AND_SEVA: ProgramItem[] = [
  {
    id: 'sunday-seva',
    title: 'Sunday Donation-Based Community Meditation',
    badgeText: 'Energy Exchange Required · Not Free',
    scheduleLabel: 'Every Sunday · 6:30 PM IST (8:00 AM EST · 1:00 PM GMT · 2:00 PM CET)',
    nextDate: 'This Upcoming Sunday · 6:30 PM IST · Live on Zoom Worldwide',
    description:
      'Join our global Sunday community gathering at 6:30 PM IST (8:00 AM EST / 1:00 PM GMT / 2:00 PM CET / 11:00 PM AEST). Each live session includes Basic Pranayama, guided Meditation, and Shaktipaath, followed by taking personal queries for everyone attending. This donation-based gathering cannot be free—an intentional energy exchange is needed to honor the practice and sustain ongoing community guidance.',
    accessLabel: 'Voluntary Energy Exchange',
    priceInr: 501,
    priceUsd: 11,
    priceDisplay: 'Suggested: $11 USD / ₹501 (Cannot Be Free)',
    usdDisplay: '$11 USD Suggested (PayPal / Card / UPI)',
    ctaLabel: 'Register & Offer Energy Exchange',
    externalFormUrl: OFFICIAL_LINKS.sundaySessionForm,
    accent: 'tertiary',
    isFree: false,
    highlights: [
      'Session Flow: Basic Pranayama, guided Meditation & Shaktipaath, with taking personal queries for everyone',
      'Every Sunday · 6:30 PM IST / 8:00 AM EST / 1:00 PM GMT / 2:00 PM CET / 11:00 PM AEST',
      'Energy exchange is needed (cannot be attended free of charge) · PayPal, Wise, Card, or UPI in USD/EUR/GBP/AUD/INR',
    ],
  },
  {
    id: '51-day-sadhana-program',
    title: '51-Day Sadhana & Inner Transformation Program',
    badgeText: 'Ongoing Program · Join Anytime',
    subtitleTag: 'Chakra Activation & Kundalini Awakening · Yogic-Tantric Practice',
    scheduleLabel: 'Ongoing Daily Practice · Live Online Worldwide & Kolkata',
    nextDate: 'Active Ongoing Program · 7-Chakra & Kundalini Sadhana',
    description:
      'Join Chandra Prakash Kediya’s ongoing 51-Day Sadhana program dedicated to Chakra Activation and Kundalini Awakening—open worldwide from USA, UK, Europe, Australia, or India. This authentic Yogic-Tantric practice works systematically across the 7 Chakras based on each chakra’s Deity, Planet, Colour, Beej Mantra, and Yogini (Tantra practice). Sessions begin with Asanas and Pranayama, move into dedicated mantras aligned with the specific aspect and chakra being worked on, and conclude with Shaktipaath and personal discussions. Tuition is $249 USD (auto-converted to ₹ INR).',
    accessLabel: 'Ongoing Program · $249 USD Tuition',
    priceInr: convertUsdToInr(249),
    priceUsd: 249,
    priceDisplay: '$249 USD (₹23,406 INR)',
    usdDisplay: '$249 USD · Ongoing 51-Day Program Tuition',
    ctaLabel: 'Join Ongoing 51-Day Program',
    externalFormUrl: OFFICIAL_LINKS.coursesForm,
    accent: 'secondary',
    isFree: false,
    isComingSoon: false,
    highlights: [
      'Chakra Activation & Kundalini Awakening through an ongoing Yogic-Tantric sadhana discipline',
      '7 Chakras worked systematically by Deity, Planet, Colour, Beej Mantra & Yogini (Tantra practice)',
      'Structured session flow: Asanas -> Pranayama -> Dedicated Mantras (for the active aspect & chakra) -> Shaktipaath -> Personal Discussions',
      'Ongoing program ($249 USD / ₹23,406 INR) · Live Zoom across global time zones + full HD replays',
    ],
  },
  {
    id: '7-days-maha-mrityunjaya-mantra',
    title: '7 Days Maha Mrityunjaya Mantra — 60 Minutes Meditation Program',
    badgeText: 'Upcoming 7-Day Program · Worldwide Live',
    subtitleTag: 'Chant · Meditate · Heal',
    dailyDuration: '60 Minutes Daily · 7 Consecutive Days',
    scheduleLabel: 'Daily 60 Mins · EST 7:30 AM · GMT 12:30 PM · CET 1:30 PM · IST 6:00 PM',
    nextDate: 'Upcoming Global Cohort · [ADD REAL DETAIL HERE] · Live on Zoom + HD Replays',
    description:
      'Invoke the Healing Power of Lord Shiva — Remove Negativity, Overcome Fear, and Attain Inner Peace. Practice 60 minutes daily for 7 consecutive days live online worldwide with Chandra Prakash Kediya.',
    mantraText:
      'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात् ॥',
    accessLabel: '7-Day Guided Immersion · $49.99 USD',
    priceInr: convertUsdToInr(49.99),
    priceUsd: 49.99,
    priceDisplay: '$49.99 USD (₹4,699 INR)',
    usdDisplay: '$49.99 USD · Complete 7-Day Program',
    ctaLabel: 'Join the 7-Day Spiritual Journey',
    externalFormUrl: OFFICIAL_LINKS.coursesForm,
    accent: 'primary',
    isFree: false,
    isComingSoon: false,
    posterImage: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_18.38.27__1__7b9d5d4c.jpeg',
    benefits: [
      'Boost Spiritual Energy',
      'Reduce Stress & Anxiety',
      'Enhance Health & Well-being',
      'Awaken Higher Consciousness',
    ],
    highlights: [
      'Invoke the Healing Power of Lord Shiva — Remove Negativity, Overcome Fear & Attain Inner Peace',
      '4 Core Benefits: Boost Spiritual Energy · Reduce Stress & Anxiety · Enhance Health & Well-being · Awaken Higher Consciousness',
      '60 mins daily live online worldwide (EST, GMT, CET, AEST & IST) with HD replays · $49.99 USD',
    ],
  },
  {
    id: '7-days-gayatri-mantra',
    title: '7 Days Gayatri Mantra — 60 Minutes Meditation Program',
    badgeText: 'Upcoming 7-Day Program · Worldwide Live',
    subtitleTag: '“Chant · Meditate · Awaken”',
    dailyDuration: '60 Minutes Daily · 7 Consecutive Days',
    scheduleLabel: 'Daily 60 Mins · EST 8:00 AM · GMT 1:00 PM · CET 2:00 PM · IST 6:30 PM',
    nextDate: 'Upcoming Global Cohort · [ADD REAL DETAIL HERE] · Live on Zoom + HD Replays',
    description:
      '“Chant · Meditate · Awaken” — Immerse in 60 minutes of daily Vedic Gayatri Mantra recitation, breath refinement, and meditative illumination for 7 consecutive days from anywhere in the world.',
    mantraText:
      'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥',
    accessLabel: '7-Day Guided Immersion · $49.99 USD',
    priceInr: convertUsdToInr(49.99),
    priceUsd: 49.99,
    priceDisplay: '$49.99 USD (₹4,699 INR)',
    usdDisplay: '$49.99 USD · Complete 7-Day Program',
    ctaLabel: 'Join the 7-Day Spiritual Journey',
    externalFormUrl: OFFICIAL_LINKS.coursesForm,
    accent: 'secondary',
    isFree: false,
    isComingSoon: false,
    posterImage: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_18.38.27_03aa04c1.jpeg',
    benefits: [
      'Increase Spiritual Energy',
      'Bring Clarity & Peace',
      'Remove Negativity',
      'Awaken Higher Consciousness',
    ],
    highlights: [
      'Authentic Gayatri Mantra Sadhana: Sanskrit precision, pranic steadiness & silent meditation',
      '4 Core Benefits: Increase Spiritual Energy · Bring Clarity & Peace · Remove Negativity · Awaken Higher Consciousness',
      '60 mins daily across USA, UK, Europe, Australia & India time zones with HD replays · $49.99 USD',
    ],
  },
  {
    id: '7-days-ram-naam-japa',
    title: '7 Days Ram Naam Japa — 60 Minutes Meditation Program',
    badgeText: 'Upcoming 7-Day Program · Worldwide Live',
    subtitleTag: 'Chant the Divine Name... Awaken Inner Peace & Bliss',
    dailyDuration: '60 Minutes Daily · 7 Consecutive Days',
    scheduleLabel: 'Daily 60 Mins · EST 9:00 AM · GMT 2:00 PM · CET 3:00 PM · IST 7:30 PM',
    nextDate: 'Upcoming Global Cohort · [ADD REAL DETAIL HERE] · Live on Zoom + HD Replays',
    description:
      'Chant the Divine Name... Awaken Inner Peace & Bliss. Join seekers worldwide for 7 consecutive days of 60-minute heart-centered Ram Naam Japa, gentle breath awareness, and quiet inner joy.',
    accessLabel: '7-Day Guided Immersion · $49.99 USD',
    priceInr: convertUsdToInr(49.99),
    priceUsd: 49.99,
    priceDisplay: '$49.99 USD (₹4,699 INR)',
    usdDisplay: '$49.99 USD · Complete 7-Day Program',
    ctaLabel: 'Join the 7-Day Spiritual Journey',
    externalFormUrl: OFFICIAL_LINKS.coursesForm,
    accent: 'tertiary',
    isFree: false,
    isComingSoon: false,
    posterImage: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_18.38.26_05b139da.jpeg',   
    benefits: [
      'Calm Your Mind',
      'Reduce Stress',
      'Boost Positive Energy',
      'Connect with the Divine',
    ],
    highlights: [
      'Devotional Ram Naam Japa practice for emotional lightness & restorative mental quiet',
      '4 Core Benefits: Calm Your Mind · Reduce Stress · Boost Positive Energy · Connect with the Divine',
      '60 mins daily live online worldwide (EST, GMT, CET, AEST & IST) with HD replays · $49.99 USD',
    ],
  },
];

export function mergeDefaultPrograms(
  savedPrograms?: ProgramItem[] | null
): ProgramItem[] {
  const canonicalById = new Map(
    DEFAULT_PROGRAMS_AND_SEVA.map((item) => [item.id, item])
  );
  if (!Array.isArray(savedPrograms) || savedPrograms.length === 0) {
    return DEFAULT_PROGRAMS_AND_SEVA;
  }

  const seenIds = new Set<string>();
  const merged = savedPrograms.map((item) => {
    seenIds.add(item.id);
    const canonical = canonicalById.get(item.id);
    if (!canonical) return item;
    if (
      item.id === 'sunday-seva' &&
      (!item.description?.includes('Shaktipaath') ||
        !item.description?.toLowerCase().includes('personal quer'))
    ) {
      return canonical;
    }
    if (
      item.id === '51-day-sadhana-program' &&
      (item.priceUsd !== canonical.priceUsd ||
        !item.description?.includes('Chakra Activation') ||
        !item.description?.includes('Yogini'))
    ) {
      return canonical;
    }
    return {
      ...canonical,
      ...item,
      posterImage: canonical.posterImage || item.posterImage,
      benefits: item.benefits && item.benefits.length > 0 ? item.benefits : canonical.benefits,
      subtitleTag: item.subtitleTag || canonical.subtitleTag,
      dailyDuration: item.dailyDuration || canonical.dailyDuration,
      mantraText: item.mantraText || canonical.mantraText,
    };
  });

  for (const canonical of DEFAULT_PROGRAMS_AND_SEVA) {
    if (!seenIds.has(canonical.id)) {
      merged.push(canonical);
    }
  }

  return merged;
}

export const BOOKS_CATALOG_SUMMARY = {
  author: 'Chandra Prakash Kediya',
  totalPublished: 9,
  liveOnAmazon: 8,
  goingLiveInDecember: 1,
  mudrashastraPublished: 7,
  mudrashastraPendingRelease: 4,
};

export const BOOKS: BookItem[] = [
  {
    id: 'pranashastra-breath-bandha-inner-vision',
    title: 'Pranashastra: Breath | Bandha | Inner Vision',
    subtitle: 'Authored by Chandra Prakash Kediya · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'primary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Book 1 of 9 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    description:
      'An experiential study of Pranayama mechanics, energy locks (Bandhas), and subtle inner perception rooted in classical yogic breath science.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $44.99 · HC $59.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      {
        type: 'kindle-plus',
        label: 'Kindle+',
        priceUsd: 0,
        priceInr: 0,
        usdDisplay: '$0.00 (Included)',
        note: 'Kindle Unlimited',
        available: true,
      },
      {
        type: 'kindle-ebook',
        label: 'Kindle eBook',
        priceUsd: 9.99,
        priceInr: convertUsdToInr(9.99),
        usdDisplay: '$9.99 USD',
        available: true,
      },
      {
        type: 'paperback',
        label: 'Paperback',
        priceUsd: 44.99,
        priceInr: convertUsdToInr(44.99),
        usdDisplay: '$44.99 USD',
        available: true,
      },
      {
        type: 'hardcover',
        label: 'Hardcover',
        priceUsd: 59.99,
        priceInr: convertUsdToInr(59.99),
        usdDisplay: '$59.99 USD',
        available: true,
      },
    ],
    coverImage: '/images/pranashastra-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Pranashastra-Breath-Bandha-Inner-Vision-ebook/dp/B0GX53WYDN',
    pages: 165,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Breath Rhythm & Subtle Nadi Pathways',
      'Foundational & Classical Pranayama Techniques',
      'Bandhas (Jalandhara, Uddiyana & Mula)',
      'Cultivating Inner Vision & Mental Stillness',
    ],
    excerpt: [
      'When breath and Bandha are approached with patience rather than strain, Prana becomes a quiet bridge between physical steadiness and contemplative clarity.',
    ],
  },
  {
    id: 'shatkarma-accent-path-to-enlightenment',
    title: 'Shatkarma: Accent Path to Enlightenment',
    subtitle: 'Authored by Chandra Prakash Kediya · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'tertiary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Book 2 of 9 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    description:
      'A practical guide to the six traditional yogic purification practices (Neti, Dhauti, Nauli, Basti, Kapalabhati, Trataka) supporting inner cleanliness and meditative readiness.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $49.99 · HC $89.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      {
        type: 'kindle-plus',
        label: 'Kindle+',
        priceUsd: 0,
        priceInr: 0,
        usdDisplay: '$0.00 (Included)',
        note: 'Kindle Unlimited',
        available: true,
      },
      {
        type: 'kindle-ebook',
        label: 'Kindle eBook',
        priceUsd: 9.99,
        priceInr: convertUsdToInr(9.99),
        usdDisplay: '$9.99 USD',
        available: true,
      },
      {
        type: 'paperback',
        label: 'Paperback',
        priceUsd: 49.99,
        priceInr: convertUsdToInr(49.99),
        usdDisplay: '$49.99 USD',
        available: true,
      },
      {
        type: 'hardcover',
        label: 'Hardcover',
        priceUsd: 89.99,
        priceInr: convertUsdToInr(89.99),
        usdDisplay: '$89.99 USD',
        available: true,
      },
    ],
    coverImage: '/images/shatkarma-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Shatkarma-Enlightenment-Chandra-Prakash-Kediya-ebook/dp/B0GXSNZ6X6',
    pages: 219,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'The Purpose of Classical Shatkarma Hygiene',
      'Neti, Dhauti & Digestive Purification',
      'Nauli, Kapalabhati & Trataka Concentration',
      'Preparing Body & Mind for Pranayama',
    ],
    excerpt: [
      'Classical yoga places purification before intensity—clearing physical dullness gently so breathwork and quiet sitting feel natural.',
    ],
  },
  {
    id: 'mudrashastra-book-1',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 1',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 1 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 1 of Chandra Prakash Kediya’s Mudrashastra series exploring foundational Hasta Mudras, elemental finger pathways, and conscious energy seals.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-1-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Gestures-Mr-Chandra-Kediya/dp/B0GZ6WD51H',
    pages: 165,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Origins & Logic of Mudrashastra',
      'Pancha Tattwa Finger Correspondences',
      'Foundational Hasta Mudras for Daily Balance',
      'Breath Coordination & Seated Practice Notes',
    ],
    excerpt: [
      'Every sacred gesture acts as an intentional circuit—redirecting scattered attention inward with minimal physical effort.',
    ],
  },
  {
    id: 'mudrashastra-book-2',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 2',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 2 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 2 continuing the systematic exploration of classical yogic Mudras for pranic redirection, emotional composure, and breath integration.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-2-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0GYHTKMPR',
    pages: 165,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Pranic Mudras for Vitality & Steadiness',
      'Pairing Hand Seals with Slow Exhalations',
      'Safety, Timing & Posture Alignment',
      'Guided Practice Sequences',
    ],
    excerpt: [
      'Practiced calmly alongside slow breathing, Mudras help steady mental fluctuations without force.',
    ],
  },
  {
    id: 'mudrashastra-book-3',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 3',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 3 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 3 examining intermediate gestures, energetic awareness, and supportive hand seals during restorative and meditative practice.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-3-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0H23H8LWJ',
    pages: 167,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Intermediate Hasta & Mana Mudras',
      'Relaxation, Rest & Evening Practice Applications',
      'Awareness of Subtle Sensation Without Strain',
      'Structured Daily Practice Schedules',
    ],
    excerpt: [
      'Consistency over short daily sessions unlocks clarity more reliably than occasional long efforts.',
    ],
  },
  {
    id: 'mudrashastra-book-4',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 4',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 4 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 4 deepening contemplative applications of Mudrashastra across posture stillness, sensory withdrawal (Pratyahara), and seated focus.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-4-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0H5XCXDX6',
    pages: 165,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Mudras & Pratyahara Withdrawal',
      'Sustaining Focus in Seated Meditation',
      'Balancing Restless & Lethargic States',
      'Reflective Sadhana Notes',
    ],
    excerpt: [
      'When the hands rest in intentional stillness, the nervous system receives an unmistakable cue to settle inward.',
    ],
  },
  {
    id: 'mudrashastra-book-5',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 5',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 5 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 5 covering subtle seals, internal gaze integration, and classical references uniting Mudra practice with breath retention principles.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-5-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0HCW5CC39',
    pages: 166,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Subtle Eye, Tongue & Head Seals',
      'Respecting Contraindications & Gradual Progression',
      'Classical Scriptural Context',
      'Integrating Mudras into Personal Practice',
    ],
    excerpt: [
      'Traditional seals were never meant as mechanical postures—they invite quiet sensitivity to inner equilibrium.',
    ],
  },
  {
    id: 'mudrashastra-book-6',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 6',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 6 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 6 offering extended Mudra sequences tailored for teachers, breathwork students, and meditative practitioners.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-6-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part/dp/B0HP88VLFS',
    pages: 165,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Sequencing Mudras for Guided Classes',
      'Combining Sound, Mantra & Sacred Gestures',
      'Tracking Subtle Habits Across Seasons',
      'Teaching Principles & Grounded Guidance',
    ],
    excerpt: [
      'Teaching Mudrashastra responsibly begins with practicing calmly within one’s own lived rhythm.',
    ],
  },
  {
    id: 'mudrashastra-book-7',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 7',
    subtitle: 'Mudrashastra Series · Authored by Chandra Prakash Kediya',
    tag: 'Live on Amazon',
    tagColor: 'primary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Series',
    statusBadge: 'Live on Amazon',
    description:
      'Volume 7 of the Mudrashastra series continues the study of sacred hand gestures (Mudras): how each seal is formed, what it awakens in body and mind, and how to practise it with steady breath and quiet attention.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle eBook $9.99 · Paperback $29.99 · Hardcover $64.99',
    formatLabel: 'Kindle eBook / Paperback / Hardcover',
    formats: [
      {
        type: 'kindle-plus',
        label: 'Kindle+',
        priceUsd: 0,
        priceInr: 0,
        usdDisplay: '$0.00 (Included)',
        note: 'Kindle Unlimited',
        available: true,
      },
      {
        type: 'kindle-ebook',
        label: 'Kindle eBook',
        priceUsd: 9.99,
        priceInr: convertUsdToInr(9.99),
        usdDisplay: '$9.99 USD',
        available: true,
        releaseDate: '2026-12-05',
      },
      {
        type: 'paperback',
        label: 'Paperback',
        priceUsd: 29.99,
        priceInr: convertUsdToInr(29.99),
        usdDisplay: '$29.99 USD',
        available: true,
        releaseDate: '2026-12-14',
      },
      {
        type: 'hardcover',
        label: 'Hardcover',
        priceUsd: 64.99,
        priceInr: convertUsdToInr(64.99),
        usdDisplay: '$64.99 USD',
        available: true,
        releaseDate: '2026-12-23',
      },
    ],
    coverImage: '/images/mudrashastra-7-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0HSJSWFMH',
    pages: 0,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Continuing the Mudrashastra Tradition',
      'Deep Contemplative & Energetic Seals',
      'Practising Mudras with Breath and Awareness',
      'Roadmap Toward Upcoming Volumes',
    ],
    excerpt: [
      'A Mudra is a doorway: the hands shape the seal, the breath steadies it, and attention lets it do its quiet work.',
    ],
  },
  {
    id: 'mudrashastra-book-8',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 8',
    subtitle: 'Mudrashastra Series · Authored by Chandra Prakash Kediya',
    tag: 'Upcoming',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Series',
    description:
      'Volume 8 of the Mudrashastra series takes the practice of sacred gestures further, building on the earlier volumes. Releasing on Amazon soon.',
    priceInr: 0,
    priceUsd: 0,
    priceDisplay: 'Coming soon',
    usdDisplay: 'Coming soon',
    formatLabel: 'Coming soon',
    formats: [],
    upcoming: true,
    coverImage: '/images/Mudrashastra%20The%20Science%20of%20Sacred%20Gestures%20Part%208%20Ebook%20cover.jpg',
    amazonUrl: 'https://www.amazon.com/gp/product/B0HV2BNM94?ref_=dbs_m_mng_rwt_calw_tkin_7&storeType=ebooks&qid=1796790647&sr=8-4',
    pages: 0,
    language: 'English',
    publishedMonth: 'Upcoming',
    chapters: [],
    excerpt: [],
  },
  {
    id: 'mudrashastra-book-9',
    title: 'Mudrashastra: The Science of Sacred Gestures (Part 9)',
    subtitle: 'Mudrashastra Series · Authored by Chandra Prakash Kediya',
    tag: 'Upcoming',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 9 · February 2027',
    description: 'Explore the Tantric path through sacred Mudras, Shiva–Shakti philosophy, Mantra and ritual integration, guiding practitioners from meditation toward deeper awareness and spiritual union.',
    priceInr: 0,
    priceUsd: 0,
    priceDisplay: 'Coming February 2027',
    usdDisplay: 'Coming February 2027',
    formatLabel: 'Coming February 2027',
    formats: [],
    upcoming: true,
    coverImage: '/images/Mudrashastra%20The%20Science%20of%20Sacred%20Gestures%20Part%209%20Ebook%20cover.jpg',
    amazonUrl: 'https://www.amazon.com/gp/product/B0HV257TNR?ref_=dbs_m_mng_rwt_calw_tkin_8&storeType=ebooks&qid=1796790647&sr=8-4',
    pages: 0,
    language: 'English',
    publishedMonth: 'February 2027',
    chapters: ['Integration, Continuity & Path Awareness','From Meditation to Union','The Tantric Path','Shiva–Shakti Concept','Ritual & Mantra Integration','Tantric Mudras','Sumukha Mudra','Surabhi Mudra'],
    excerpt: ['Awareness transforms technique into experience.'],
  },
];

export const INTERNATIONAL_STUDENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'intl-sarah-usa',
    name: 'Sarah Jenkins',
    initials: 'SJ',
    roleAndLocation: 'Yoga Instructor · Austin, Texas',
    country: 'USA',
    programTag: 'Online Yoga Teacher Training from India (200hr)',
    quote:
      '“Joining the 9:00 AM EST live cohort from Austin felt remarkably personal. Chandra ji didn’t rush through postures—we studied classical Hatha alignment, Patanjali Yoga Sutras, and slow breath transitions at authentic Indian depth.”',
    accent: 'primary',
  },
  {
    id: 'intl-oliver-uk',
    name: 'Oliver Bennett',
    initials: 'OB',
    roleAndLocation: 'Executive Coach · London',
    country: 'UK',
    programTag: 'Live Online Pranayama Classes & Swar Vigyan',
    quote:
      '“Taking Live Online Pranayama Classes at 7:00 AM GMT before my workday in London completely changed how I handle high-pressure meetings. Swar Vigyan gave me practical, grounded tools I actually use daily.”',
    accent: 'secondary',
  },
  {
    id: 'intl-elena-germany',
    name: 'Elena Richter',
    initials: 'ER',
    roleAndLocation: 'Holistic Sound & Bodywork Therapist · Berlin',
    country: 'Germany',
    programTag: 'Spiritual Energy Healing & Tibetan Sound TTC',
    quote:
      '“What sets AtmaSaadhaan apart across Europe and India is restraint and lineage honesty. No theatrical hype—only careful subtle-anatomy instruction, calm nervous-system pacing, and clear guidance.”',
    accent: 'tertiary',
  },
  {
    id: 'intl-liam-australia',
    name: 'Liam O’Connor',
    initials: 'LO',
    roleAndLocation: 'Hospital Physiotherapist · Sydney',
    country: 'Australia',
    programTag: 'Online Kundalini Awakening Course & 1-on-1 Healing',
    quote:
      '“Attending from Sydney in AEST without jetlag was effortless. Every class respected anatomical boundaries, offered clear USD tuition upfront, and included full HD replays whenever hospital rosters shifted.”',
    accent: 'primary',
  },
];

export const FIFTY_ONE_DAY_TESTIMONIALS: TestimonialItem[] = [
  {
    id: '51day-ananya-kolkata',
    name: 'Ananya M.',
    initials: 'AM',
    roleAndLocation: 'Kolkata, India · Online & Sanctuary Participant',
    country: 'India',
    programTag: '51-Day Sadhana Cohort',
    quote:
      '“Joining the 51-day guided routine helped me replace rushed mornings with 25 minutes of slow Pranayama and seated awareness. What stood out most was Chandra ji’s calm, realistic pacing—no exaggerated promises, just steady daily discipline that gradually quieted my mental restlessness.”',
    accent: 'primary',
  },
  {
    id: '51day-rohit-bengaluru',
    name: 'Rohit S.',
    initials: 'RS',
    roleAndLocation: 'Bengaluru, India · Live Online Participant',
    country: 'India',
    programTag: '51-Day Breath & Yoga Nidra Immersion',
    quote:
      '“Over 51 consecutive days of Yoga Nidra and gentle breathwork, my evening wind-down became noticeably calmer and more consistent. Having clear instructions on posture comfort and avoiding strain made it sustainable even alongside long workdays.”',
    accent: 'secondary',
  },
  {
    id: '51day-meera-london',
    name: 'Meera K.',
    initials: 'MK',
    roleAndLocation: 'London · Live Zoom Participant',
    country: 'UK',
    programTag: '51-Day Guided Meditation & Awareness',
    quote:
      '“Seven weeks of daily check-ins, Mudra practice, and unhurried stillness taught me how to notice emotional stress before reacting to it. The sessions feel grounded, respectful, and deeply supportive without ever feeling theatrical.”',
    accent: 'tertiary',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'google-review-guidance',
    name: '5-Star Google Review',
    initials: '5★',
    roleAndLocation: 'Verified Google Listing · Spiritual Guidance & Meditation',
    quote:
      'Seekers highlight Chandra Prakash Kediya’s deep traditional wisdom, practical non-dogmatic approach to Pranayama and breathwork, and compassionate one-on-one support.',
    accent: 'primary',
  },
  {
    id: 'google-review-healing',
    name: '5-Star Google Review',
    initials: '5★',
    roleAndLocation: 'Verified Google Listing · Sound, Chakra & Reiki Healing',
    quote:
      'Participants consistently notice deep relaxation, steadier emotional composure, and quiet mental clarity after Sound Healing, Chakra awareness, and personal sessions.',
    accent: 'secondary',
  },
  {
    id: 'google-review-community',
    name: '5-Star Google Review',
    initials: '5★',
    roleAndLocation: 'Verified Google Listing · Kolkata & Global Online Sangha',
    quote:
      'Reviewed at 5.0 out of 5 stars for creating a peaceful, authentic sanctuary where beginners and experienced practitioners build sustainable daily discipline.',
    accent: 'tertiary',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'choose-authentic-online-yoga-teacher-training-india',
    slug: 'choose-authentic-online-yoga-teacher-training-india',
    title: 'How to Choose an Authentic Online Yoga Teacher Training Course from India',
    seoDescription:
      'Learn how to evaluate an Online Yoga Teacher Training from India: live faculty lineage, USD pricing transparency, and USA/UK/EU/AU time zones.',
    category: 'Online Yoga TTC',
    readTime: '7 min read',
    publishedAt: 'December 2026',
    author: 'Chandra Prakash Kediya',
    summary:
      'A clear evaluation guide for students in the USA, UK, Europe, and Australia seeking authentic Indian yoga lineage, live Zoom mentorship, and structured 100hr to 500hr certification.',
    keyTakeaway:
      'Authentic Online Yoga Teacher Training from India is defined by direct, live mentorship with an experienced teacher rather than pre-recorded video libraries.',
    content: [
      'Searching for an Online Yoga Teacher Training from India can feel overwhelming when dozens of platforms promise rapid certification through automated video portals. For dedicated students across the United States, the United Kingdom, Europe, and Australia, the difference between watching choreography and receiving genuine yogic transmission comes down to live accountability, classical depth, and transparent scheduling.',
      'Traditional yoga in India was never taught as a purely physical workout. Whether you enroll in a foundational 100-Hour course, a 200-Hour Yoga Teacher Training, or a specialized track in Pranayama, Meditation, Kundalini Yoga, or Yoga Nidra, authentic training places equal weight on posture mechanics, breath anatomy, yogic philosophy, and steady personal sadhana.',
      'At AtmaSaadhaan, classes are conducted live from Kolkata over Zoom in small cohorts so faculty can observe alignment, breath cadence, and teaching cues in real time, while accommodating EST (New York), GMT (London), CET (Europe), and AEST (Sydney) time zones cleanly.',
    ],
    sections: [
      {
        heading: 'Live Lineage Mentorship vs. Pre-Recorded Platforms',
        paragraphs: [
          'The most important distinction when evaluating any Online Yoga Teacher Training from India is whether you are paying for passive on-demand recordings or direct interaction with the primary teacher. Yoga philosophy, pranayama timing, and subtle adjustments require real-time observation.',
        ],
        subheadings: [
          {
            title: 'Real-Time Posture and Breath Feedback',
            paragraphs: [
              'During live online training, an experienced Indian master watches how your shoulders elevate during inhalation, whether your spine collapses during seated pranayama, and how clearly you cue transitions when practice-teaching.',
              'Immediate verbal feedback prevents subtle strain patterns from hardening into teaching habits—something pre-recorded courses cannot detect.',
            ],
          },
          {
            title: 'Classical Philosophy Rooted in Practice',
            paragraphs: [
              'Look for a syllabus that integrates Patanjali’s Yoga Sutras, Hatha Yoga Pradipika principles, Mudras, Shatkarma cleansing awareness, and ethical teaching foundations rather than treating philosophy as a disconnected reading quiz.',
            ],
            bullets: [
              'Ask who actually leads the daily live sessions (the founder or rotating junior assistants).',
              'Verify cohort sizes so you have direct Q&A time in every theory and practicum class.',
              'Confirm how missed live sessions are supported with recordings alongside faculty check-ins.',
            ],
          },
        ],
      },
      {
        heading: 'Scheduling, Time Zones, and International Recognition',
        paragraphs: [
          'Overseas students balancing careers and family life need predictable global timings and crystal-clear certification standards before committing several weeks to training.',
        ],
        subheadings: [
          {
            title: 'Checking Live Global Class Timings',
            paragraphs: [
              'Because India Standard Time (IST) bridges Eastern and Western hemispheres effectively, well-structured Indian academies offer dedicated morning and evening Zoom cohorts that align comfortably with New York (EST), London (GMT), Berlin/Paris (CET), and Sydney (AEST).',
            ],
          },
          {
            title: 'What Certificates Represent — Honestly Explained',
            paragraphs: [
              'Reputable programs outline exact contact hours, teaching practicum evaluations, and written/oral assessments upfront. Upon completion, AtmaSaadhaan graduates receive an official completion certificate documenting curriculum hours in classical Indian lineage for holistic wellness teaching worldwide.',
            ],
          },
        ],
      },
      {
        heading: 'Transparent Tuition in USD and Readiness Checklist',
        paragraphs: [
          'Hidden add-on fees or unclear currency conversions create unnecessary friction for international applicants. Insist on transparent USD ($) pricing with flexible modular options.',
        ],
        subheadings: [
          {
            title: 'Comparing 100hr, 200hr, 300hr, and 500hr Tracks',
            paragraphs: [
              'You do not have to jump straight into a 500-Hour commitment if you are balancing full-time work. Starting with a focused 100-Hour module in Pranayama, Meditation, or Yoga Nidra lets you experience the teacher’s voice and clarity firsthand before advancing to full 200hr or 300hr certification.',
            ],
            bullets: [
              'Verify clear USD tuition tiers and international payment options (PayPal, Wise, Card).',
              'Confirm beginner readiness: sincere consistency matters more than extreme physical flexibility.',
              'Speak directly with the academy via a free discovery call before enrolling.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'kundalini-awakening-pranayama-safe-practices-global-students',
    slug: 'kundalini-awakening-pranayama-safe-practices-global-students',
    title: 'Kundalini Awakening & Pranayama: Safe Practices for Modern Global Students',
    seoDescription:
      'Safe, grounded guide to Online Kundalini Awakening Course principles and Live Online Pranayama Classes for modern overseas practitioners.',
    category: 'Kundalini & Pranayama',
    readTime: '8 min read',
    publishedAt: 'December 2026',
    author: 'Chandra Prakash Kediya',
    summary:
      'Why classical Indian breath science emphasizes nervous-system steadiness, gradual progression, and clear faculty guidance over forced intensity in Pranayama and Kundalini Sadhana.',
    keyTakeaway:
      'In authentic Pranayama and Kundalini training, smoothness of breath and mental calm—never dizziness or strain—are the true measures of progress.',
    content: [
      'Across online wellness communities, Kundalini awakening and intense breathwork are frequently marketed as dramatic shortcuts to instant transformation. Yet traditional Indian yogic texts treat Prana and Kundalini energy with utmost respect, emphasizing preparation of the body, nervous system, and daily lifestyle before deeper subtle practices.',
      'For modern professionals joining Live Online Pranayama Classes or an Online Kundalini Awakening Course from high-stress cities like New York, London, Toronto, Berlin, or Sydney, safety and grounding are non-negotiable. Over-forcing breath retention or practicing aggressive kriyas after long screen hours can agitate stress rather than dissolve it.',
      'At AtmaSaadhaan, author Chandra Prakash Kediya—whose book Pranashastra explores ancient breathing science—guides every student step by step so inner stillness unfolds naturally without physical discomfort or sensationalism.',
    ],
    sections: [
      {
        heading: 'Grounding Kundalini Yoga Beyond Sensationalism',
        paragraphs: [
          'Classical Kundalini Sadhana is not about chasing theatrical sensations; it is a disciplined cultivation of awareness along the central subtle channel (Sushumna) supported by posture stability, balanced breath, and ethical clarity.',
        ],
        subheadings: [
          {
            title: 'Preparing the Nervous System First',
            paragraphs: [
              'Before exploring deeper energetic centers (chakras) or subtle locks (bandhas), the autonomic nervous system needs reliable down-regulation. Gentle diaphragmatic breathing, rhythmic spinal movement, and evening Yoga Nidra create a calm baseline.',
            ],
          },
          {
            title: 'Why Steadiness Always Precedes Intensity',
            paragraphs: [
              'When students skip foundational pacing, they often mistake hyperventilation lightheadedness for spiritual awakening. True pranic refinement feels quiet, clear-headed, warm, and deeply settled long after you step off your mat.',
            ],
            bullets: [
              'Always practice breathwork on a relatively empty stomach in a well-ventilated room.',
              'Stop immediately and return to natural nasal breathing if dizziness or jaw tension arises.',
              'Combine subtle energetic practices with nourishing meals, hydration, and regular sleep.',
            ],
          },
        ],
      },
      {
        heading: 'Core Pillars of Live Online Pranayama Classes',
        paragraphs: [
          'Structured Pranayama trains respiratory efficiency while harmonizing the left (Ida/lunar) and right (Pingala/solar) energetic currents taught in Swar Vigyan.',
        ],
        subheadings: [
          {
            title: 'Nadi Shodhana and Breath Symmetry',
            paragraphs: [
              'Alternate nostril breathing (Nadi Shodhana) remains the cornerstone daily practice for modern global students. Performed gently without forcing lung volume, it balances sympathetic arousal after demanding workdays.',
            ],
          },
          {
            title: 'Lengthening Exhalation Before Practicing Kumbhaka',
            paragraphs: [
              'In classical training, comfortable breath retention (Kumbhaka) is introduced only after inhalation and slow exhalation ratios feel effortless. Following a 1:2 exhale cadence naturally invites parasympathetic stillness without straining the heart or lungs.',
            ],
          },
        ],
      },
      {
        heading: 'Building a Sustainable Global Home Sadhana',
        paragraphs: [
          'Whether you join from EST before work or from Europe or Australia in the evening, consistency over 20 quiet minutes daily outperforms sporadic weekend marathons.',
        ],
        subheadings: [
          {
            title: 'When Live Guidance Makes All the Difference',
            paragraphs: [
              'A qualified teacher listens to your subtle cues—adjusting posture cushions, softening throat friction in Ujjayi, or pacing Bhramari (humming bee breath) so your practice supports emotional resilience and steady clarity over months and years.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'online-energy-healing-india-what-to-expect-first-live-session',
    slug: 'online-energy-healing-india-what-to-expect-first-live-session',
    title: 'Online Energy Healing from India: What to Expect in Your First Live Session',
    seoDescription:
      'Discover how 1-on-1 Spiritual Energy Healing, Reiki, Chakra Balancing & Sound Healing via live Zoom works for international clients.',
    category: 'Energy Healing',
    readTime: '6 min read',
    publishedAt: 'December 2026',
    author: 'Chandra Prakash Kediya',
    summary:
      'A transparent, step-by-step walkthrough of what happens before, during, and after a 60-minute private Spiritual Energy Healing, Reiki, or Sound Healing session online.',
    keyTakeaway:
      'Your first live online healing session blends calm conversation, guided breath settling, and contemplative Reiki, Chakra, or Sound resonance—without exaggerated claims.',
    content: [
      'Many first-time seekers in the USA, UK, Europe, and Australia feel curious about Spiritual Energy Healing—including Reiki, Chakra Balancing, Sound Healing, and Guided Yoga Nidra—yet hesitate to book an online session because they do not know what actually happens over Zoom.',
      'In truth, a well-held 1-on-1 online healing session is remarkably grounded, clear, and deeply restful. You remain in the comfort of your own quiet bedroom or study while guided live by an experienced practitioner in India, eliminating travel stress so your nervous system can unwind naturally.',
      'Below is an honest look at how AtmaSaadhaan structures private 60-minute sessions ($32 USD) so you arrive informed, relaxed, and supported.',
    ],
    sections: [
      {
        heading: 'How Live Online Spiritual Energy Healing Works',
        paragraphs: [
          'Traditional yogic and Reiki modalities work with attentive awareness, breath regulation, sound vibration, and subtle energy direction—none of which require physical touch to be experienced calmly.',
        ],
        subheadings: [
          {
            title: 'Intention, Breath Anchoring, and Resonant Sound',
            paragraphs: [
              'Depending on the session you choose—Reiki Healing, Chakra Balancing, Sound Healing, or Kundalini Awareness—your facilitator combines quiet energetic transmission with soothing voice guidance, gentle breath pacing, or resonant bowl frequencies transmitted cleanly through Zoom audio.',
            ],
          },
          {
            title: 'Honest Holistic Support — Complementary to Healthcare',
            paragraphs: [
              'Ethical spiritual healing never replaces licensed physicians, psychologists, or medical treatment. Instead, sessions offer structured restorative space to reduce mental noise, soften emotional heaviness, and reconnect with calm daily balance.',
            ],
          },
        ],
      },
      {
        heading: 'Step-by-Step Walkthrough of Your First 60-Minute Session',
        paragraphs: [
          'Every private consultation at AtmaSaadhaan follows an unhurried three-part rhythm designed to respect both your personal boundaries and global time zone.',
        ],
        subheadings: [
          {
            title: '1. Confidential Intake Conversation (10–15 Minutes)',
            paragraphs: [
              'We begin face-to-face on Zoom to discuss what brought you here—such as persistent workplace stress, restless sleep, creative stagnation, or feeling emotionally scattered—and clarify what mode of support suits your comfort level.',
            ],
          },
          {
            title: '2. Guided Restorative Practice & Healing (35–40 Minutes)',
            paragraphs: [
              'You lie down or sit comfortably with your camera positioned gently nearby while keeping your eyes closed under a light blanket. Through calm vocal cues, Reiki/Chakra focus, and restorative stillness, the session invites deep muscular and mental release.',
            ],
          },
          {
            title: '3. Grounding Integration & Take-Home Practice (10 Minutes)',
            paragraphs: [
              'Before closing, you gently return to seated awareness, share any observations, and receive one simple 5-minute breath or grounding practice you can repeat during your week.',
            ],
          },
        ],
      },
      {
        heading: 'Preparing Your Room for Maximum Calm',
        paragraphs: [
          'You do not need elaborate incense, crystals, or special equipment to benefit from a live online session from India.',
        ],
        subheadings: [
          {
            title: 'Simple Checklist Before Joining Zoom',
            paragraphs: [
              'A quiet space where notifications are silenced for one uninterrupted hour is all that is required.',
            ],
            bullets: [
              'Use comfortable headphones or laptop speakers at a soft volume, especially for Sound Healing.',
              'Keep a glass of warm water and a light throw blanket beside your mat or bed.',
              'Give yourself 15 unhurried minutes after the call before checking emails or driving.',
            ],
          },
        ],
      },
    ],
  },
];

export const SACRED_CENTERS = [
  {
    name: 'AtmaSaadhaan — Kolkata',
    address: 'Kolkata, West Bengal, India',
    focus: 'In-Person Yoga, Pranayama, Personal Spiritual Guidance & Conscious Living',
    hours: 'By Appointment · In-Person in Kolkata & Online Worldwide',
  },
  {
    name: 'Global Online Sanctuary',
    address: 'Live Interactive Zoom Sessions Worldwide',
    focus: 'TTC Courses, 1-on-1 Personal Sessions & Sunday Community Meditation',
    hours: 'Sunday Community Meditation · Flexible Global Time Zones',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'faq-intl-certificates',
    category: 'international-overseas',
    categoryLabel: 'International & Certificates',
    question: 'What certificate do I receive after an Online Yoga Teacher Training from India, and can I teach overseas?',
    answer:
      'Graduates who complete their required live hours, written study reflections, and supervised teaching practicum receive a verified AtmaSaadhaan Certified Teacher or Practitioner Credential (50hr–500hr for Yoga, Pranayama, Meditation, Chakra Healing, and Kundalini Yoga; Level 1 to Grand Master for Reiki, Sound Healing, Mindfulness, and KAP). Certificates document AtmaSaadhaan training completion. External accreditation, employment eligibility and insurance acceptance are not guaranteed; check requirements in your country before teaching.',
  },
  {
    id: 'faq-intl-timezones',
    category: 'international-overseas',
    categoryLabel: 'International & Certificates',
    question: 'Which time zones are live classes held in (EST, GMT, CET, AEST), and what if I miss a live Zoom session?',
    answer:
      'Our academy runs multiple international windows from Kolkata (IST) so students in EST (New York), GMT (London), CET (Europe), and AEST (Sydney) can attend live without overnight fatigue—such as 9:00 AM EST / 2:00 PM GMT / 3:00 PM CET (7:30 PM IST) or 7:00 AM GMT / 8:00 AM CET / 5:00 PM AEST (12:30 PM IST). Every enrolled TTC cohort and Live Online Pranayama Class includes full HD video replays plus direct WhatsApp/Zoom Q&A if work or Daylight Saving shifts conflict.',
  },
  {
    id: 'faq-intl-beginner-readiness',
    category: 'international-overseas',
    categoryLabel: 'International & Certificates',
    question: 'Do I need prior yoga experience or high flexibility to join as a beginner from abroad?',
    answer:
      'Not at all. Foundational 200hr Yoga TTC, Live Online Pranayama Classes, Online Kundalini Awakening Course Level 1, Yoga Nidra, and Spiritual Energy Healing sessions are explicitly adapted for complete beginners, stiff joints, and busy working schedules (ages 16 to 80). Seated chair variations, wall props, and slow breath ratios ensure you never strain your knees, lower back, or nervous system.',
  },
  {
    id: 'faq-51day-status',
    category: '51-day-program',
    categoryLabel: '51-Day Program',
    question: 'Is the 51-Day Sadhana program currently running, and how can international students join?',
    answer:
      'Yes—the 51-Day Sadhana & Inner Transformation program is an ongoing Yogic-Tantric program for Chakra Activation and Kundalini Awakening led by Chandra Prakash Kediya, open to join anytime live online worldwide ($249 USD, auto-converted cleanly to EUR, GBP, AUD, or ₹ INR) or in-person in Kolkata.',
  },
  {
    id: 'faq-51day-expectations',
    category: '51-day-program',
    categoryLabel: '51-Day Program',
    question: 'What kind of practice and structure can I expect in the 51-Day Sadhana routine?',
    answer:
      'In the ongoing 51-Day Sadhana program, we work systematically through all 7 Chakras based on their Deity, Planet, Colour, Beej Mantra, and Yogini (Tantra practice). Each practice starts with Asanas and Pranayama, moves into dedicated mantras aligned with the specific aspect and chakra being worked on, and concludes with Shaktipaath and personal discussions. Progress varies by individual consistency and life rhythm; AtmaSaadhaan never promises guaranteed healing, medical cures, or dramatic overnight spiritual experiences.',
  },
  {
    id: 'faq-energy-exchange-sunday',
    category: 'energy-exchange',
    categoryLabel: 'Energy Exchange',
    question: 'What happens in the Sunday 6:30 PM IST Donation Session, and why is an energy exchange required?',
    answer:
      'Sunday Community Meditation meets every Sunday at 6:30 PM IST (8:00 AM EST · 1:00 PM GMT · 2:00 PM CET · 11:00 PM AEST) live on Zoom, covering Basic Pranayama, guided Meditation, and Shaktipaath, along with taking personal queries for everyone attending. Even though it is donation-based, it cannot be attended free of charge—an intentional energy exchange is needed to honor the shared discipline and sustain AtmaSaadhaan’s educational teachings.',
  },
  {
    id: 'faq-energy-exchange-discounts',
    category: 'energy-exchange',
    categoryLabel: 'Energy Exchange',
    question: 'How do USD ($) payments, PayPal, Wise, Card, EMI, and UPI QR work for overseas students?',
    answer:
      'All courses, Spiritual Energy Healing 1-on-1 sessions, and 51-Day Sadhana tuition are clearly listed in USD ($). Overseas seekers in the USA, UK, Europe, and Australia can check out directly in USD, GBP, EUR, or AUD via PayPal, international Card, 3–12 Month EMI installments (exclusively for TTC courses), or Wise (above $20 USD)—while Indian residents can use UPI QR (₹ INR). TTC courses carry a 20% seeker blessing discount and 1-on-1 sessions carry a 10% discount; Sunday energy exchange and donations carry zero discount.',
  },
  {
    id: 'faq-logistics-online-kolkata',
    category: 'session-logistics',
    categoryLabel: 'Session Logistics',
    question: 'Where is the academy based, and how interactive are live online sessions from overseas?',
    answer:
      'Our physical sanctuary is located in Kolkata, West Bengal, India, while over 70% of our cohorts join via live two-way interactive Zoom from New York, London, Berlin, Toronto, Sydney, Singapore, and Dubai. Chandra Prakash Kediya watches posture alignment, breath pacing, and mudra placement live on camera so online students receive personal corrections identical to in-person guidance.',
  },
  {
    id: 'faq-logistics-one-on-one',
    category: 'session-logistics',
    categoryLabel: 'Session Logistics',
    question: 'Why are no instant time slots listed for 1-on-1 Personal Healing & Astrology Sessions?',
    answer:
      'AtmaSaadhaan does not keep automated calendar slots for 1-on-1 guidance across global time zones. Once you complete your Spiritual Energy Healing or Lal-Kitab & Vedic Astrology request form, we mutually coordinate an ideal morning or evening window in EST, GMT, CET, AEST, or IST via WhatsApp (+91 99032 96390 / +91 88983 40161) or email (atmasaadhaan@gmail.com).',
  },
  {
    id: 'faq-logistics-preparation',
    category: 'session-logistics',
    categoryLabel: 'Session Logistics',
    question: 'What equipment or home setup do I need for live online Yoga TTC or Breathwork classes?',
    answer:
      'You only need a quiet corner at home, a yoga mat or firm chair cushion, comfortable loose clothing, a stable internet connection with camera/microphone on Zoom, and a light blanket for Yoga Nidra relaxation. For Sound Healing TTC, singing bowls can be sourced locally with our sizing guide before Level 2.',
  },
  ...[
  {
    "id": "faq-yoga-ttc-1",
    "category": "yoga-ttc",
    "categoryLabel": "Yoga Teacher Training",
    "question": "Which yoga teacher training level should I choose?",
    "answer": "Start with a foundational course if you are new to yoga or teaching. Advanced training is better suited to students with relevant prior study. Contact us with your experience to confirm the appropriate level and prerequisites."
  },
  {
    "id": "faq-yoga-ttc-2",
    "category": "yoga-ttc",
    "categoryLabel": "Yoga Teacher Training",
    "question": "Can I enroll if I am not flexible?",
    "answer": "Yes. Yoga training is about learning safe movement, alignment, breath and awareness, not achieving advanced postures. Discuss injuries or mobility limitations before enrollment."
  },
  {
    "id": "faq-yoga-ttc-3",
    "category": "yoga-ttc",
    "categoryLabel": "Yoga Teacher Training",
    "question": "Will I learn how to teach a class?",
    "answer": "Teacher training combines personal practice with teaching methodology. Check your chosen syllabus for sequencing, cueing, anatomy, assessment and practicum requirements."
  },
  {
    "id": "faq-yoga-ttc-4",
    "category": "yoga-ttc",
    "categoryLabel": "Yoga Teacher Training",
    "question": "Can I study for personal growth without becoming a teacher?",
    "answer": "Yes. You can study to deepen your own practice even if you do not intend to teach."
  },
  {
    "id": "faq-yoga-ttc-5",
    "category": "yoga-ttc",
    "categoryLabel": "Yoga Teacher Training",
    "question": "Are manuals and assessments included?",
    "answer": "Study resources and assessment requirements vary by course. Review the selected course details and confirm what is included before registering."
  },
  {
    "id": "faq-breath-meditation-1",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "What is the difference between pranayama and meditation?",
    "answer": "Pranayama works with conscious breathing; meditation develops attention and awareness. They complement one another and can be studied separately."
  },
  {
    "id": "faq-breath-meditation-2",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "Can I learn pranayama without yoga experience?",
    "answer": "Yes. Begin with gentle breathing under guidance and progress gradually rather than attempting advanced retention immediately."
  },
  {
    "id": "faq-breath-meditation-3",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "What if breathwork makes me dizzy?",
    "answer": "Stop the technique, return to natural breathing and rest. Do not force breath retention. Seek medical advice for persistent or severe symptoms and inform your teacher."
  },
  {
    "id": "faq-breath-meditation-4",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "Do I need to stop thinking during meditation?",
    "answer": "No. Meditation involves noticing thoughts and returning attention gently, rather than forcing the mind to become blank."
  },
  {
    "id": "faq-breath-meditation-5",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "What is Swar Vigyan?",
    "answer": "Swar Vigyan is a traditional yogic study of breath flow, nostril patterns and their relationship to practice and daily awareness. It is not a medical diagnostic method."
  },
  {
    "id": "faq-breath-meditation-6",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "Can I study mindfulness for everyday life?",
    "answer": "Yes. Mindfulness practices can be integrated into ordinary activities, work and relationships without requiring advanced yoga postures."
  },
  {
    "id": "faq-kundalini-chakra-1",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "How is Kundalini Yoga different from KAP?",
    "answer": "Kundalini Yoga uses structured yogic practices such as movement, breath and meditation. Kundalini Activation Process (KAP) focuses on guided experiential practice and facilitation. Explore the respective training syllabi to choose your path."
  },
  {
    "id": "faq-kundalini-chakra-2",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "What is Shaktipaath?",
    "answer": "Shaktipaath is traditionally understood as transmission of spiritual energy or grace. Experiences differ, and no particular sensation or awakening is guaranteed."
  },
  {
    "id": "faq-kundalini-chakra-3",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "Will Kundalini awaken in one session?",
    "answer": "No specific awakening, timeline or spiritual outcome can be guaranteed. The emphasis is on gradual practice, awareness and integration."
  },
  {
    "id": "faq-kundalini-chakra-4",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "What if I feel nothing during a session?",
    "answer": "Sensations are not a requirement for meaningful practice. You do not need to imitate movements or force an experience."
  },
  {
    "id": "faq-kundalini-chakra-5",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "Can I practice if I have anxiety or a mental health condition?",
    "answer": "Discuss your history with your clinician and facilitator before intensive breathwork or activation. Gentle alternatives may be more appropriate. Stop if distressed; these practices do not replace mental health care."
  },
  {
    "id": "faq-kundalini-chakra-6",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "Can I learn chakra healing without prior experience?",
    "answer": "Foundational study introduces the traditional chakra framework and relevant practices. Confirm the prerequisites for advanced practitioner training."
  },
  {
    "id": "faq-kundalini-chakra-7",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "What should I do after an intense experience?",
    "answer": "Rest, eat normally, stay hydrated and return to gentle everyday activities. Seek professional medical support for severe or persistent symptoms."
  },
  {
    "id": "faq-reiki-sound-1",
    "category": "reiki-sound",
    "categoryLabel": "Reiki & Sound Healing",
    "question": "Do I need experience to learn Reiki?",
    "answer": "Foundational Reiki training is intended to introduce the practice. Confirm level prerequisites before enrolling in advanced certification."
  },
  {
    "id": "faq-reiki-sound-2",
    "category": "reiki-sound",
    "categoryLabel": "Reiki & Sound Healing",
    "question": "Can Reiki be practiced online or at a distance?",
    "answer": "Distance Reiki is part of some Reiki traditions and may be explored in online training. Evidence does not establish it as a treatment for disease."
  },
  {
    "id": "faq-reiki-sound-3",
    "category": "reiki-sound",
    "categoryLabel": "Reiki & Sound Healing",
    "question": "Do I need to buy singing bowls before joining?",
    "answer": "Confirm equipment requirements for your chosen level before buying instruments. Beginners can first learn the fundamentals of sound and listening."
  },
  {
    "id": "faq-reiki-sound-4",
    "category": "reiki-sound",
    "categoryLabel": "Reiki & Sound Healing",
    "question": "Can sound healing be uncomfortable?",
    "answer": "Yes, particularly with sound sensitivity, tinnitus or migraines. Tell the facilitator beforehand, request lower volume and stop if uncomfortable."
  },
  {
    "id": "faq-reiki-sound-5",
    "category": "reiki-sound",
    "categoryLabel": "Reiki & Sound Healing",
    "question": "Can Reiki or sound healing replace medical treatment?",
    "answer": "No. These are complementary wellness practices and should not replace diagnosis, medication or treatment prescribed by a qualified clinician."
  },
  {
    "id": "faq-yoga-nidra-1",
    "category": "yoga-nidra",
    "categoryLabel": "Yoga Nidra",
    "question": "How is Yoga Nidra different from ordinary sleep?",
    "answer": "Yoga Nidra is guided relaxation involving systematic attention and awareness. Falling asleep can happen, but it is not the sole purpose of the practice."
  },
  {
    "id": "faq-yoga-nidra-2",
    "category": "yoga-nidra",
    "categoryLabel": "Yoga Nidra",
    "question": "Do I need to lie flat?",
    "answer": "No. A supported reclining or seated position may be suitable if lying flat is uncomfortable."
  },
  {
    "id": "faq-yoga-nidra-3",
    "category": "yoga-nidra",
    "categoryLabel": "Yoga Nidra",
    "question": "Can I learn to guide Yoga Nidra sessions?",
    "answer": "Yoga Nidra training is available for those wishing to deepen practice and develop guidance skills. Check the syllabus and certification requirements."
  },
  {
    "id": "faq-yoga-nidra-4",
    "category": "yoga-nidra",
    "categoryLabel": "Yoga Nidra",
    "question": "What is a Sankalpa?",
    "answer": "A Sankalpa is a short, meaningful intention used in some Yoga Nidra traditions. It is not a guarantee of a particular outcome."
  },
  {
    "id": "faq-personal-sessions-1",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "How do I choose the right personal session?",
    "answer": "Share your goals and relevant limitations through the personal session inquiry. We can help you choose among yoga, breathwork, meditation, Reiki, chakra healing, sound healing, Yoga Nidra, Kundalini guidance and astrology."
  },
  {
    "id": "faq-personal-sessions-2",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "What happens in my first private session?",
    "answer": "The session begins with discussion of your goals and relevant background, followed by suitable guided practice or consultation. You can ask questions and request adjustments."
  },
  {
    "id": "faq-personal-sessions-3",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "Can I request a gentler practice or stop at any time?",
    "answer": "Yes. Participation is voluntary. Tell the facilitator about discomfort and pause or stop whenever needed."
  },
  {
    "id": "faq-personal-sessions-4",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "How many sessions will I need?",
    "answer": "There is no universal number. Choose further sessions based on your goals, comfort and experience; no guaranteed healing timeline is offered."
  },
  {
    "id": "faq-personal-sessions-5",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "What details are needed for Vedic astrology or Lal-Kitab?",
    "answer": "Provide your birth date, birth time and birthplace as accurately as possible, along with your questions. Mention uncertainty in birth time."
  },
  {
    "id": "faq-personal-sessions-6",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "Can astrology guarantee marriage, wealth or health outcomes?",
    "answer": "No. Astrology is a traditional interpretive practice, not a scientifically reliable prediction method. Use it for reflection rather than replacing medical, legal or financial advice."
  },
  {
    "id": "faq-personal-sessions-7",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "Are private sessions recorded?",
    "answer": "Confirm recording arrangements and consent before the session. Do not assume a recording will be available."
  },
  {
    "id": "faq-personal-sessions-8",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "Can I reschedule a private appointment?",
    "answer": "Contact the team as early as possible. Confirm the applicable rescheduling and cancellation terms before payment."
  },
  {
    "id": "faq-enrollment-1",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "How do I register for a course or program?",
    "answer": "Open the relevant course or program page, review the details and follow its registration instructions. Contact us if you need help choosing a course."
  },
  {
    "id": "faq-enrollment-2",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Can I pay in installments?",
    "answer": "Installment options may be available for eligible teacher training courses. Confirm the current payment terms before enrolling."
  },
  {
    "id": "faq-enrollment-3",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Are fees refundable if I cannot attend?",
    "answer": "Refund and cancellation terms depend on the offering. Request the applicable written terms before paying."
  },
  {
    "id": "faq-enrollment-4",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Can I join during pregnancy or with an injury?",
    "answer": "Consult your healthcare professional and inform the teacher before joining. Some postures, breath retention and intensive practices may be unsuitable."
  },
  {
    "id": "faq-enrollment-5",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Is a certificate automatically issued after payment?",
    "answer": "No. Certification depends on completing the applicable training and assessment requirements. Confirm the credential and its recognition with any employer or professional body."
  },
  {
    "id": "faq-enrollment-6",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Can I ask questions after enrolling?",
    "answer": "Contact the team through the listed support channels. Confirm the support arrangements and duration for your chosen course."
  },
  {
    "id": "faq-enrollment-7",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "What if I miss a class or my internet disconnects?",
    "answer": "Contact the instructor to confirm replay availability, attendance requirements and any make-up options for your course."
  },
  {
    "id": "faq-enrollment-8",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Can I join from another country?",
    "answer": "Online offerings welcome international students. Confirm your local session time, language, payment options and any course-specific requirements."
  },
  {
    "id": "faq-51-day-program-1",
    "category": "51-day-program",
    "categoryLabel": "51-Day & 7-Day Programs",
    "question": "What is the difference between the 51-day and 7-day programs?",
    "answer": "The 51-day program explores a sustained chakra and Kundalini-oriented sadhana. The seven-day offerings focus on specific mantra practices such as Maha Mrityunjaya, Gayatri or Ram Naam Japa."
  },
  {
    "id": "faq-51-day-program-2",
    "category": "51-day-program",
    "categoryLabel": "51-Day & 7-Day Programs",
    "question": "Do I need to know Sanskrit mantras before joining?",
    "answer": "No prior mastery is necessary for foundational mantra practice. Ask for pronunciation guidance and practice at a comfortable pace."
  },
  {
    "id": "faq-51-day-program-3",
    "category": "51-day-program",
    "categoryLabel": "51-Day & 7-Day Programs",
    "question": "Can I attend Sunday meditation before joining a longer program?",
    "answer": "Yes. The donation-based Sunday Community Meditation offers an opportunity to experience guided practice and ask questions before choosing a longer program."
  },
  {
    "id": "faq-51-day-program-4",
    "category": "51-day-program",
    "categoryLabel": "51-Day & 7-Day Programs",
    "question": "What if I miss a day of sadhana?",
    "answer": "Do not force yourself to double the practice. Contact the facilitator for guidance on resuming safely and confirm replay or make-up arrangements."
  }
],
];
+priceUsd+' USD',accent:'secondary',visualVariant:'reiki',imageUrl:'/images/courses/'+slug+'.webp',outcomes:[focus,'Individualized guided practice','Practical integration and safety guidance'],availableSlots:[]};
  }),
  {
    id: 'personal-yoga',
    path: 'personal-yoga',
    title: 'Yoga (1-on-1 Personal Session)',
    shortTitle: 'Yoga',
    durationAndMode: '60 Mins · 1-on-1 · By Appointment',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A structured 60-minute one-to-one Hatha & therapeutic posture program assessing spinal alignment, joint mobility, and Shatkarma habits to build a safe, sustainable daily practice.',
    fullOverview:
      'Designed around your physical constitution, flexibility level, and health goals, this private Yoga program replaces generic studio routines with individualized Asana sequencing, Shatkarma cleansing guidance, and mindful breathing cues suitable for beginners, professionals, and elders.',
    priceInr: 2500,
    priceUsd: 32,
    priceDisplay: '₹2,500',
    usdDisplay: '$32 USD',
    accent: 'primary',
    visualVariant: 'yoga-ttc',
    outcomes: [
      'Complete posture, joint-range & spinal alignment assessment',
      'Customized 20–45 minute daily home Asana & Shatkarma program',
      'Safe therapeutic modifications for back, knees, neck & stiffness',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-pranayama',
    path: 'personal-pranayama',
    title: 'Pranayama (1-on-1 Personal Session)',
    shortTitle: 'Pranayama',
    durationAndMode: '60 Mins · 1-on-1 · Zoom / Kolkata',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'Private Live Online Pranayama Classes and Swar Vigyan breath coaching diagnosing nasal dominance, lung capacity, and nervous-system rhythm across USA, UK, Europe & Australia time zones.',
    fullOverview:
      'This individualized Prana Vidya session evaluates your current breathing mechanics, Ida-Pingala nostril balance (Swar Vigyan), and stress triggers—guiding you step by step through calibrated ratios of Anulom Vilom, Bhramari, Ujjayi, and gentle Kumbhaka safely.',
    priceInr: 2500,
    priceUsd: 32,
    priceDisplay: '₹2,500',
    usdDisplay: '$32 USD',
    accent: 'secondary',
    visualVariant: 'pranayama',
    outcomes: [
      'Diaphragmatic breath & nostril dominance (Swar Vigyan) assessment',
      'Tailored Anulom Vilom, Bhramari & safe Kumbhaka breath ratios',
      'Daily breath protocol for anxiety relief, energy & deep sleep',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-meditation',
    path: 'personal-meditation',
    title: 'Meditation (1-on-1 Personal Session)',
    shortTitle: 'Meditation',
    durationAndMode: '60 Mins · 1-on-1 · Zoom / Kolkata',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A guided 1-on-1 Dhyana program helping international and local seekers quiet overthinking, discover their natural meditation anchor, and cultivate effortless daily stillness.',
    fullOverview:
      'Rather than forcing the mind into silence, this private mentoring program matches traditional Himalayan techniques—Trataka, Ajapa Japa, breath-awareness, or Sakshi Bhava (witness consciousness)—to your mental temperament so meditation becomes natural and deeply restorative.',
    priceInr: 2500,
    priceUsd: 32,
    priceDisplay: '₹2,500',
    usdDisplay: '$32 USD',
    accent: 'tertiary',
    visualVariant: 'meditation',
    outcomes: [
      'Diagnostic mapping of your ideal meditation anchor (breath, mantra, or flame)',
      'Live 30-minute guided contemplative immersion with Chandra P Kediya',
      'Practical 15-minute morning or evening home Dhyana blueprint',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-reiki',
    path: 'personal-reiki',
    title: 'Reiki Healing (1-on-1 Personal Session)',
    shortTitle: 'Reiki',
    durationAndMode: '60 Mins · Distance / In-Person',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'One-on-one Spiritual Energy Healing using Usui & Pranic Reiki to dissolve fatigue, soothe emotional heaviness, and restore energetic equilibrium from anywhere in the USA, UK, Europe, or Australia.',
    fullOverview:
      'Combining traditional Usui Reiki lineage symbols with Himalayan pranic scanning, this 60-minute restorative Spiritual Energy Healing session clears stagnant aura tension, supports recovery from emotional burnout, and leaves you with grounded energetic hygiene tools.',
    priceInr: 3000,
    priceUsd: 38,
    priceDisplay: '₹3,000',
    usdDisplay: '$38 USD',
    accent: 'secondary',
    visualVariant: 'reiki',
    outcomes: [
      'Comprehensive bio-field & aura energy scanning',
      '45-minute restorative Usui & Pranic Reiki Spiritual Energy Healing transmission',
      'Simple daily energetic grounding & protection routine',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-chakra-healing',
    path: 'personal-chakra-healing',
    title: 'Chakra Healing (1-on-1 Personal Session)',
    shortTitle: 'Chakra Healing',
    durationAndMode: '60 Mins · 1-on-1 · By Appointment',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A targeted 7-Chakra diagnostic and balancing program identifying blocked or overactive energy centers and harmonizing them through Bija mantras, mudras, and breathwork.',
    fullOverview:
      'Each of the seven primary chakras governs distinct physical, emotional, and spiritual patterns. This focused consultation maps imbalances from Muladhara to Sahasrara and guides you through a personalized somatic, mantra, and breath recalibration.',
    priceInr: 3500,
    priceUsd: 45,
    priceDisplay: '₹3,500',
    usdDisplay: '$45 USD',
    accent: 'primary',
    visualVariant: 'chakra-healing',
    outcomes: [
      'Full 7-Chakra energy balance & emotional blockage mapping',
      'Guided Bija mantra resonance & therapeutic mudra alignment',
      '21-day personalized chakra sadhana plan for sustained harmony',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-sound-healing',
    path: 'personal-sound-healing',
    title: 'Sound Healing (1-on-1 Personal Session)',
    shortTitle: 'Sound Healing',
    durationAndMode: '75 Mins · Private Immersion',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A 75-minute Nada Yoga therapeutic immersion using 7-metal Himalayan singing bowls and vocal Bija overtones to release deep somatic tension and reset the nervous system.',
    fullOverview:
      'Harmonic sound waves travel gently through fascia, breath, and brainwave states where verbal counseling cannot reach. This private acoustic session targets chronic stress, emotional constriction, and fragmented sleep using calibrated Tibetan singing bowl intervals.',
    priceInr: 4500,
    priceUsd: 55,
    priceDisplay: '₹4,500',
    usdDisplay: '$55 USD',
    accent: 'tertiary',
    visualVariant: 'sound-healing',
    outcomes: [
      'Private multi-frequency 7-metal Himalayan singing bowl sound bath',
      'Vagal-nerve calming & subtle chakra resonance tuning',
      'Post-session integration & sound-meditation guidance',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-yoga-nidra',
    path: 'personal-yoga-nidra',
    title: 'Yoga Nidra (1-on-1 Personal Session)',
    shortTitle: 'Yoga Nidra',
    durationAndMode: '60 Mins · 1-on-1 · By Appointment',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A customized conscious yogic sleep and Sankalpa program crafted for chronic insomnia, burnout recovery, and releasing subconscious tension patterns.',
    fullOverview:
      'Through systematic body-rotation, breath awareness, opposite-sensation balancing, and your personal Sankalpa (seed intention), this 1-on-1 Yoga Nidra program guides you into delta-wave stillness while keeping awareness lucid and deeply healed.',
    priceInr: 2500,
    priceUsd: 32,
    priceDisplay: '₹2,500',
    usdDisplay: '$32 USD',
    accent: 'tertiary',
    visualVariant: 'yoga-nidra',
    outcomes: [
      'Personal Sankalpa crafting & nervous-system fatigue check',
      'Live bespoke 40-minute guided Yoga Nidra immersion',
      'Take-home evening relaxation structure for restorative sleep',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-kundalini-awakening',
    path: 'personal-kundalini-awakening',
    title: 'Kundalini Awakening (1-on-1 Session)',
    shortTitle: 'Kundalini Awakening',
    durationAndMode: '75 Mins · Direct Guidance',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A supervised 75-minute classical mentorship program for Granthi softening, Sushumna alignment, safe Shakti grounding, and authentic Kundalini preparation.',
    fullOverview:
      'Whether preparing your body-mind vessel safely or seeking experienced guidance for active energetic experiences, this private session offers traditional Kriya, Bandha, Mudra, and Sattvic lifestyle grounding rooted in Himalayan lineage discipline.',
    priceInr: 5000,
    priceUsd: 62,
    priceDisplay: '₹5,000',
    usdDisplay: '$62 USD',
    accent: 'primary',
    visualVariant: 'kundalini',
    outcomes: [
      'Energetic readiness & Brahma-Vishnu-Rudra Granthi assessment',
      'Safe grounding Kriya, Bandha & mantra seal instruction',
      'Structured daily Sattvic integration roadmap',
    ],
    availableSlots: [],
  },
  {
    id: 'personal-astrology',
    path: 'personal-astrology',
    title: 'Lal-Kitab & Vedic Astrology Consultation (1-on-1)',
    shortTitle: 'Lal-Kitab & Vedic Astrology',
    durationAndMode: '75 Mins · Online / Kolkata',
    facilitator: 'Chandra Prakash Kediya',
    description:
      'A specialized 1-on-1 consultation combining Lal-Kitab Astrology (karmic house reading & simple, practical Upay remedies) with Classical Vedic Astrology (Jyotish) Janma Kundali, Nakshatra, and Dasha timing.',
    fullOverview:
      'Chandra Prakash Kediya unites the two great pillars of Indian astrological wisdom—Lal-Kitab Astrology and Classical Vedic Astrology (Jyotish)—in a single transparent 75-minute consultation. Alongside precise Vedic Janma Kundali, Planetary Transit, and Vimshottari Mahadasha timing, your chart is read through the Lal-Kitab lens to identify karmic planetary debts (Rin) and prescribe straightforward, practical everyday remedies (Upay) paired with yogic guidance—completely free from fear-based superstition.',
    priceInr: 4200,
    priceUsd: 52,
    priceDisplay: '₹4,200',
    usdDisplay: '$52 USD',
    accent: 'secondary',
    visualVariant: 'astrology',
    outcomes: [
      'Classical Vedic Astrology (Jyotish): Janma Kundali, Nakshatra & Mahadasha period review',
      'Lal-Kitab Astrology: Karmic house analysis, Rin detection & practical everyday Upay remedies',
      'Clear guidance for career, health, family harmony & spiritual sadhana',
    ],
    availableSlots: [],
  },
];

export const DEFAULT_PROGRAMS_AND_SEVA: ProgramItem[] = [
  {
    id: 'sunday-seva',
    title: 'Sunday Donation-Based Community Meditation',
    badgeText: 'Energy Exchange Required · Not Free',
    scheduleLabel: 'Every Sunday · 6:30 PM IST (8:00 AM EST · 1:00 PM GMT · 2:00 PM CET)',
    nextDate: 'This Upcoming Sunday · 6:30 PM IST · Live on Zoom Worldwide',
    description:
      'Join our global Sunday community gathering at 6:30 PM IST (8:00 AM EST / 1:00 PM GMT / 2:00 PM CET / 11:00 PM AEST). Each live session includes Basic Pranayama, guided Meditation, and Shaktipaath, followed by taking personal queries for everyone attending. This donation-based gathering cannot be free—an intentional energy exchange is needed to honor the practice and sustain ongoing community guidance.',
    accessLabel: 'Voluntary Energy Exchange',
    priceInr: 501,
    priceUsd: 11,
    priceDisplay: 'Suggested: $11 USD / ₹501 (Cannot Be Free)',
    usdDisplay: '$11 USD Suggested (PayPal / Card / UPI)',
    ctaLabel: 'Register & Offer Energy Exchange',
    externalFormUrl: OFFICIAL_LINKS.sundaySessionForm,
    accent: 'tertiary',
    isFree: false,
    highlights: [
      'Session Flow: Basic Pranayama, guided Meditation & Shaktipaath, with taking personal queries for everyone',
      'Every Sunday · 6:30 PM IST / 8:00 AM EST / 1:00 PM GMT / 2:00 PM CET / 11:00 PM AEST',
      'Energy exchange is needed (cannot be attended free of charge) · PayPal, Wise, Card, or UPI in USD/EUR/GBP/AUD/INR',
    ],
  },
  {
    id: '51-day-sadhana-program',
    title: '51-Day Sadhana & Inner Transformation Program',
    badgeText: 'Ongoing Program · Join Anytime',
    subtitleTag: 'Chakra Activation & Kundalini Awakening · Yogic-Tantric Practice',
    scheduleLabel: 'Ongoing Daily Practice · Live Online Worldwide & Kolkata',
    nextDate: 'Active Ongoing Program · 7-Chakra & Kundalini Sadhana',
    description:
      'Join Chandra Prakash Kediya’s ongoing 51-Day Sadhana program dedicated to Chakra Activation and Kundalini Awakening—open worldwide from USA, UK, Europe, Australia, or India. This authentic Yogic-Tantric practice works systematically across the 7 Chakras based on each chakra’s Deity, Planet, Colour, Beej Mantra, and Yogini (Tantra practice). Sessions begin with Asanas and Pranayama, move into dedicated mantras aligned with the specific aspect and chakra being worked on, and conclude with Shaktipaath and personal discussions. Tuition is $249 USD (auto-converted to ₹ INR).',
    accessLabel: 'Ongoing Program · $249 USD Tuition',
    priceInr: convertUsdToInr(249),
    priceUsd: 249,
    priceDisplay: '$249 USD (₹23,406 INR)',
    usdDisplay: '$249 USD · Ongoing 51-Day Program Tuition',
    ctaLabel: 'Join Ongoing 51-Day Program',
    externalFormUrl: OFFICIAL_LINKS.coursesForm,
    accent: 'secondary',
    isFree: false,
    isComingSoon: false,
    highlights: [
      'Chakra Activation & Kundalini Awakening through an ongoing Yogic-Tantric sadhana discipline',
      '7 Chakras worked systematically by Deity, Planet, Colour, Beej Mantra & Yogini (Tantra practice)',
      'Structured session flow: Asanas -> Pranayama -> Dedicated Mantras (for the active aspect & chakra) -> Shaktipaath -> Personal Discussions',
      'Ongoing program ($249 USD / ₹23,406 INR) · Live Zoom across global time zones + full HD replays',
    ],
  },
  {
    id: '7-days-maha-mrityunjaya-mantra',
    title: '7 Days Maha Mrityunjaya Mantra — 60 Minutes Meditation Program',
    badgeText: 'Upcoming 7-Day Program · Worldwide Live',
    subtitleTag: 'Chant · Meditate · Heal',
    dailyDuration: '60 Minutes Daily · 7 Consecutive Days',
    scheduleLabel: 'Daily 60 Mins · EST 7:30 AM · GMT 12:30 PM · CET 1:30 PM · IST 6:00 PM',
    nextDate: 'Upcoming Global Cohort · [ADD REAL DETAIL HERE] · Live on Zoom + HD Replays',
    description:
      'Invoke the Healing Power of Lord Shiva — Remove Negativity, Overcome Fear, and Attain Inner Peace. Practice 60 minutes daily for 7 consecutive days live online worldwide with Chandra Prakash Kediya.',
    mantraText:
      'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात् ॥',
    accessLabel: '7-Day Guided Immersion · $49.99 USD',
    priceInr: convertUsdToInr(49.99),
    priceUsd: 49.99,
    priceDisplay: '$49.99 USD (₹4,699 INR)',
    usdDisplay: '$49.99 USD · Complete 7-Day Program',
    ctaLabel: 'Join the 7-Day Spiritual Journey',
    externalFormUrl: OFFICIAL_LINKS.coursesForm,
    accent: 'primary',
    isFree: false,
    isComingSoon: false,
    posterImage: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_18.38.27__1__7b9d5d4c.jpeg',
    benefits: [
      'Boost Spiritual Energy',
      'Reduce Stress & Anxiety',
      'Enhance Health & Well-being',
      'Awaken Higher Consciousness',
    ],
    highlights: [
      'Invoke the Healing Power of Lord Shiva — Remove Negativity, Overcome Fear & Attain Inner Peace',
      '4 Core Benefits: Boost Spiritual Energy · Reduce Stress & Anxiety · Enhance Health & Well-being · Awaken Higher Consciousness',
      '60 mins daily live online worldwide (EST, GMT, CET, AEST & IST) with HD replays · $49.99 USD',
    ],
  },
  {
    id: '7-days-gayatri-mantra',
    title: '7 Days Gayatri Mantra — 60 Minutes Meditation Program',
    badgeText: 'Upcoming 7-Day Program · Worldwide Live',
    subtitleTag: '“Chant · Meditate · Awaken”',
    dailyDuration: '60 Minutes Daily · 7 Consecutive Days',
    scheduleLabel: 'Daily 60 Mins · EST 8:00 AM · GMT 1:00 PM · CET 2:00 PM · IST 6:30 PM',
    nextDate: 'Upcoming Global Cohort · [ADD REAL DETAIL HERE] · Live on Zoom + HD Replays',
    description:
      '“Chant · Meditate · Awaken” — Immerse in 60 minutes of daily Vedic Gayatri Mantra recitation, breath refinement, and meditative illumination for 7 consecutive days from anywhere in the world.',
    mantraText:
      'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥',
    accessLabel: '7-Day Guided Immersion · $49.99 USD',
    priceInr: convertUsdToInr(49.99),
    priceUsd: 49.99,
    priceDisplay: '$49.99 USD (₹4,699 INR)',
    usdDisplay: '$49.99 USD · Complete 7-Day Program',
    ctaLabel: 'Join the 7-Day Spiritual Journey',
    externalFormUrl: OFFICIAL_LINKS.coursesForm,
    accent: 'secondary',
    isFree: false,
    isComingSoon: false,
    posterImage: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_18.38.27_03aa04c1.jpeg',
    benefits: [
      'Increase Spiritual Energy',
      'Bring Clarity & Peace',
      'Remove Negativity',
      'Awaken Higher Consciousness',
    ],
    highlights: [
      'Authentic Gayatri Mantra Sadhana: Sanskrit precision, pranic steadiness & silent meditation',
      '4 Core Benefits: Increase Spiritual Energy · Bring Clarity & Peace · Remove Negativity · Awaken Higher Consciousness',
      '60 mins daily across USA, UK, Europe, Australia & India time zones with HD replays · $49.99 USD',
    ],
  },
  {
    id: '7-days-ram-naam-japa',
    title: '7 Days Ram Naam Japa — 60 Minutes Meditation Program',
    badgeText: 'Upcoming 7-Day Program · Worldwide Live',
    subtitleTag: 'Chant the Divine Name... Awaken Inner Peace & Bliss',
    dailyDuration: '60 Minutes Daily · 7 Consecutive Days',
    scheduleLabel: 'Daily 60 Mins · EST 9:00 AM · GMT 2:00 PM · CET 3:00 PM · IST 7:30 PM',
    nextDate: 'Upcoming Global Cohort · [ADD REAL DETAIL HERE] · Live on Zoom + HD Replays',
    description:
      'Chant the Divine Name... Awaken Inner Peace & Bliss. Join seekers worldwide for 7 consecutive days of 60-minute heart-centered Ram Naam Japa, gentle breath awareness, and quiet inner joy.',
    accessLabel: '7-Day Guided Immersion · $49.99 USD',
    priceInr: convertUsdToInr(49.99),
    priceUsd: 49.99,
    priceDisplay: '$49.99 USD (₹4,699 INR)',
    usdDisplay: '$49.99 USD · Complete 7-Day Program',
    ctaLabel: 'Join the 7-Day Spiritual Journey',
    externalFormUrl: OFFICIAL_LINKS.coursesForm,
    accent: 'tertiary',
    isFree: false,
    isComingSoon: false,
    posterImage: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_18.38.26_05b139da.jpeg',   
    benefits: [
      'Calm Your Mind',
      'Reduce Stress',
      'Boost Positive Energy',
      'Connect with the Divine',
    ],
    highlights: [
      'Devotional Ram Naam Japa practice for emotional lightness & restorative mental quiet',
      '4 Core Benefits: Calm Your Mind · Reduce Stress · Boost Positive Energy · Connect with the Divine',
      '60 mins daily live online worldwide (EST, GMT, CET, AEST & IST) with HD replays · $49.99 USD',
    ],
  },
];

export function mergeDefaultPrograms(
  savedPrograms?: ProgramItem[] | null
): ProgramItem[] {
  const canonicalById = new Map(
    DEFAULT_PROGRAMS_AND_SEVA.map((item) => [item.id, item])
  );
  if (!Array.isArray(savedPrograms) || savedPrograms.length === 0) {
    return DEFAULT_PROGRAMS_AND_SEVA;
  }

  const seenIds = new Set<string>();
  const merged = savedPrograms.map((item) => {
    seenIds.add(item.id);
    const canonical = canonicalById.get(item.id);
    if (!canonical) return item;
    if (
      item.id === 'sunday-seva' &&
      (!item.description?.includes('Shaktipaath') ||
        !item.description?.toLowerCase().includes('personal quer'))
    ) {
      return canonical;
    }
    if (
      item.id === '51-day-sadhana-program' &&
      (item.priceUsd !== canonical.priceUsd ||
        !item.description?.includes('Chakra Activation') ||
        !item.description?.includes('Yogini'))
    ) {
      return canonical;
    }
    return {
      ...canonical,
      ...item,
      posterImage: canonical.posterImage || item.posterImage,
      benefits: item.benefits && item.benefits.length > 0 ? item.benefits : canonical.benefits,
      subtitleTag: item.subtitleTag || canonical.subtitleTag,
      dailyDuration: item.dailyDuration || canonical.dailyDuration,
      mantraText: item.mantraText || canonical.mantraText,
    };
  });

  for (const canonical of DEFAULT_PROGRAMS_AND_SEVA) {
    if (!seenIds.has(canonical.id)) {
      merged.push(canonical);
    }
  }

  return merged;
}

export const BOOKS_CATALOG_SUMMARY = {
  author: 'Chandra Prakash Kediya',
  totalPublished: 9,
  liveOnAmazon: 8,
  goingLiveInDecember: 1,
  mudrashastraPublished: 7,
  mudrashastraPendingRelease: 4,
};

export const BOOKS: BookItem[] = [
  {
    id: 'pranashastra-breath-bandha-inner-vision',
    title: 'Pranashastra: Breath | Bandha | Inner Vision',
    subtitle: 'Authored by Chandra Prakash Kediya · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'primary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Book 1 of 9 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    description:
      'An experiential study of Pranayama mechanics, energy locks (Bandhas), and subtle inner perception rooted in classical yogic breath science.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $44.99 · HC $59.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      {
        type: 'kindle-plus',
        label: 'Kindle+',
        priceUsd: 0,
        priceInr: 0,
        usdDisplay: '$0.00 (Included)',
        note: 'Kindle Unlimited',
        available: true,
      },
      {
        type: 'kindle-ebook',
        label: 'Kindle eBook',
        priceUsd: 9.99,
        priceInr: convertUsdToInr(9.99),
        usdDisplay: '$9.99 USD',
        available: true,
      },
      {
        type: 'paperback',
        label: 'Paperback',
        priceUsd: 44.99,
        priceInr: convertUsdToInr(44.99),
        usdDisplay: '$44.99 USD',
        available: true,
      },
      {
        type: 'hardcover',
        label: 'Hardcover',
        priceUsd: 59.99,
        priceInr: convertUsdToInr(59.99),
        usdDisplay: '$59.99 USD',
        available: true,
      },
    ],
    coverImage: '/images/pranashastra-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Pranashastra-Breath-Bandha-Inner-Vision-ebook/dp/B0GX53WYDN',
    pages: 165,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Breath Rhythm & Subtle Nadi Pathways',
      'Foundational & Classical Pranayama Techniques',
      'Bandhas (Jalandhara, Uddiyana & Mula)',
      'Cultivating Inner Vision & Mental Stillness',
    ],
    excerpt: [
      'When breath and Bandha are approached with patience rather than strain, Prana becomes a quiet bridge between physical steadiness and contemplative clarity.',
    ],
  },
  {
    id: 'shatkarma-accent-path-to-enlightenment',
    title: 'Shatkarma: Accent Path to Enlightenment',
    subtitle: 'Authored by Chandra Prakash Kediya · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'tertiary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Book 2 of 9 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    description:
      'A practical guide to the six traditional yogic purification practices (Neti, Dhauti, Nauli, Basti, Kapalabhati, Trataka) supporting inner cleanliness and meditative readiness.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $49.99 · HC $89.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      {
        type: 'kindle-plus',
        label: 'Kindle+',
        priceUsd: 0,
        priceInr: 0,
        usdDisplay: '$0.00 (Included)',
        note: 'Kindle Unlimited',
        available: true,
      },
      {
        type: 'kindle-ebook',
        label: 'Kindle eBook',
        priceUsd: 9.99,
        priceInr: convertUsdToInr(9.99),
        usdDisplay: '$9.99 USD',
        available: true,
      },
      {
        type: 'paperback',
        label: 'Paperback',
        priceUsd: 49.99,
        priceInr: convertUsdToInr(49.99),
        usdDisplay: '$49.99 USD',
        available: true,
      },
      {
        type: 'hardcover',
        label: 'Hardcover',
        priceUsd: 89.99,
        priceInr: convertUsdToInr(89.99),
        usdDisplay: '$89.99 USD',
        available: true,
      },
    ],
    coverImage: '/images/shatkarma-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Shatkarma-Enlightenment-Chandra-Prakash-Kediya-ebook/dp/B0GXSNZ6X6',
    pages: 219,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'The Purpose of Classical Shatkarma Hygiene',
      'Neti, Dhauti & Digestive Purification',
      'Nauli, Kapalabhati & Trataka Concentration',
      'Preparing Body & Mind for Pranayama',
    ],
    excerpt: [
      'Classical yoga places purification before intensity—clearing physical dullness gently so breathwork and quiet sitting feel natural.',
    ],
  },
  {
    id: 'mudrashastra-book-1',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 1',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 1 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 1 of Chandra Prakash Kediya’s Mudrashastra series exploring foundational Hasta Mudras, elemental finger pathways, and conscious energy seals.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-1-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Gestures-Mr-Chandra-Kediya/dp/B0GZ6WD51H',
    pages: 165,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Origins & Logic of Mudrashastra',
      'Pancha Tattwa Finger Correspondences',
      'Foundational Hasta Mudras for Daily Balance',
      'Breath Coordination & Seated Practice Notes',
    ],
    excerpt: [
      'Every sacred gesture acts as an intentional circuit—redirecting scattered attention inward with minimal physical effort.',
    ],
  },
  {
    id: 'mudrashastra-book-2',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 2',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 2 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 2 continuing the systematic exploration of classical yogic Mudras for pranic redirection, emotional composure, and breath integration.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-2-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0GYHTKMPR',
    pages: 165,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Pranic Mudras for Vitality & Steadiness',
      'Pairing Hand Seals with Slow Exhalations',
      'Safety, Timing & Posture Alignment',
      'Guided Practice Sequences',
    ],
    excerpt: [
      'Practiced calmly alongside slow breathing, Mudras help steady mental fluctuations without force.',
    ],
  },
  {
    id: 'mudrashastra-book-3',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 3',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 3 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 3 examining intermediate gestures, energetic awareness, and supportive hand seals during restorative and meditative practice.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-3-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0H23H8LWJ',
    pages: 167,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Intermediate Hasta & Mana Mudras',
      'Relaxation, Rest & Evening Practice Applications',
      'Awareness of Subtle Sensation Without Strain',
      'Structured Daily Practice Schedules',
    ],
    excerpt: [
      'Consistency over short daily sessions unlocks clarity more reliably than occasional long efforts.',
    ],
  },
  {
    id: 'mudrashastra-book-4',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 4',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 4 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 4 deepening contemplative applications of Mudrashastra across posture stillness, sensory withdrawal (Pratyahara), and seated focus.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-4-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0H5XCXDX6',
    pages: 165,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Mudras & Pratyahara Withdrawal',
      'Sustaining Focus in Seated Meditation',
      'Balancing Restless & Lethargic States',
      'Reflective Sadhana Notes',
    ],
    excerpt: [
      'When the hands rest in intentional stillness, the nervous system receives an unmistakable cue to settle inward.',
    ],
  },
  {
    id: 'mudrashastra-book-5',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 5',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 5 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 5 covering subtle seals, internal gaze integration, and classical references uniting Mudra practice with breath retention principles.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-5-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0HCW5CC39',
    pages: 166,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Subtle Eye, Tongue & Head Seals',
      'Respecting Contraindications & Gradual Progression',
      'Classical Scriptural Context',
      'Integrating Mudras into Personal Practice',
    ],
    excerpt: [
      'Traditional seals were never meant as mechanical postures—they invite quiet sensitivity to inner equilibrium.',
    ],
  },
  {
    id: 'mudrashastra-book-6',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 6',
    subtitle: 'Mudrashastra Series · Kindle+, Kindle eBook, Paperback & Hardcover',
    tag: 'Live on Amazon',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 6 · Live on Amazon',
    statusBadge: 'Live on Amazon',
    seriesNote: '7 of 11 Mudrashastra volumes published; 4 pending release',
    description:
      'Volume 6 offering extended Mudra sequences tailored for teachers, breathwork students, and meditative practitioners.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle+ $0 · eBook $9.99 · PB $29.99 · HC $64.99',
    formatLabel: 'Kindle+ / Kindle eBook / Paperback / Hardcover',
    formats: [
      { type: 'kindle-plus', label: 'Kindle+', priceUsd: 0, priceInr: 0, usdDisplay: '$0.00 (Included)', note: 'Kindle Unlimited', available: true },
      { type: 'kindle-ebook', label: 'Kindle eBook', priceUsd: 9.99, priceInr: convertUsdToInr(9.99), usdDisplay: '$9.99 USD', available: true },
      { type: 'paperback', label: 'Paperback', priceUsd: 29.99, priceInr: convertUsdToInr(29.99), usdDisplay: '$29.99 USD', available: true },
      { type: 'hardcover', label: 'Hardcover', priceUsd: 64.99, priceInr: convertUsdToInr(64.99), usdDisplay: '$64.99 USD', available: true },
    ],
    coverImage: '/images/mudrashastra-6-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part/dp/B0HP88VLFS',
    pages: 165,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Sequencing Mudras for Guided Classes',
      'Combining Sound, Mantra & Sacred Gestures',
      'Tracking Subtle Habits Across Seasons',
      'Teaching Principles & Grounded Guidance',
    ],
    excerpt: [
      'Teaching Mudrashastra responsibly begins with practicing calmly within one’s own lived rhythm.',
    ],
  },
  {
    id: 'mudrashastra-book-7',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 7',
    subtitle: 'Mudrashastra Series · Authored by Chandra Prakash Kediya',
    tag: 'Live on Amazon',
    tagColor: 'primary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Series',
    statusBadge: 'Live on Amazon',
    description:
      'Volume 7 of the Mudrashastra series continues the study of sacred hand gestures (Mudras): how each seal is formed, what it awakens in body and mind, and how to practise it with steady breath and quiet attention.',
    priceInr: convertUsdToInr(9.99),
    priceUsd: 9.99,
    priceDisplay: 'From ₹939 / $9.99 USD',
    usdDisplay: 'Kindle eBook $9.99 · Paperback $29.99 · Hardcover $64.99',
    formatLabel: 'Kindle eBook / Paperback / Hardcover',
    formats: [
      {
        type: 'kindle-plus',
        label: 'Kindle+',
        priceUsd: 0,
        priceInr: 0,
        usdDisplay: '$0.00 (Included)',
        note: 'Kindle Unlimited',
        available: true,
      },
      {
        type: 'kindle-ebook',
        label: 'Kindle eBook',
        priceUsd: 9.99,
        priceInr: convertUsdToInr(9.99),
        usdDisplay: '$9.99 USD',
        available: true,
        releaseDate: '2026-12-05',
      },
      {
        type: 'paperback',
        label: 'Paperback',
        priceUsd: 29.99,
        priceInr: convertUsdToInr(29.99),
        usdDisplay: '$29.99 USD',
        available: true,
        releaseDate: '2026-12-14',
      },
      {
        type: 'hardcover',
        label: 'Hardcover',
        priceUsd: 64.99,
        priceInr: convertUsdToInr(64.99),
        usdDisplay: '$64.99 USD',
        available: true,
        releaseDate: '2026-12-23',
      },
    ],
    coverImage: '/images/mudrashastra-7-cover.jpg',
    amazonUrl: 'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0HSJSWFMH',
    pages: 0,
    language: 'English',
    publishedMonth: 'Live on Amazon',
    chapters: [
      'Continuing the Mudrashastra Tradition',
      'Deep Contemplative & Energetic Seals',
      'Practising Mudras with Breath and Awareness',
      'Roadmap Toward Upcoming Volumes',
    ],
    excerpt: [
      'A Mudra is a doorway: the hands shape the seal, the breath steadies it, and attention lets it do its quiet work.',
    ],
  },
  {
    id: 'mudrashastra-book-8',
    title: 'Mudrashastra: The Science of Sacred Gestures — Book 8',
    subtitle: 'Mudrashastra Series · Authored by Chandra Prakash Kediya',
    tag: 'Upcoming',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Series',
    description:
      'Volume 8 of the Mudrashastra series takes the practice of sacred gestures further, building on the earlier volumes. Releasing on Amazon soon.',
    priceInr: 0,
    priceUsd: 0,
    priceDisplay: 'Coming soon',
    usdDisplay: 'Coming soon',
    formatLabel: 'Coming soon',
    formats: [],
    upcoming: true,
    coverImage: '/images/Mudrashastra%20The%20Science%20of%20Sacred%20Gestures%20Part%208%20Ebook%20cover.jpg',
    amazonUrl: 'https://www.amazon.com/gp/product/B0HV2BNM94?ref_=dbs_m_mng_rwt_calw_tkin_7&storeType=ebooks&qid=1796790647&sr=8-4',
    pages: 0,
    language: 'English',
    publishedMonth: 'Upcoming',
    chapters: [],
    excerpt: [],
  },
  {
    id: 'mudrashastra-book-9',
    title: 'Mudrashastra: The Science of Sacred Gestures (Part 9)',
    subtitle: 'Mudrashastra Series · Authored by Chandra Prakash Kediya',
    tag: 'Upcoming',
    tagColor: 'secondary',
    rating: 'Chandra Prakash Kediya',
    reviewsCount: 'Mudrashastra Vol. 9 · February 2027',
    description: 'Explore the Tantric path through sacred Mudras, Shiva–Shakti philosophy, Mantra and ritual integration, guiding practitioners from meditation toward deeper awareness and spiritual union.',
    priceInr: 0,
    priceUsd: 0,
    priceDisplay: 'Coming February 2027',
    usdDisplay: 'Coming February 2027',
    formatLabel: 'Coming February 2027',
    formats: [],
    upcoming: true,
    coverImage: '/images/Mudrashastra%20The%20Science%20of%20Sacred%20Gestures%20Part%209%20Ebook%20cover.jpg',
    amazonUrl: 'https://www.amazon.com/gp/product/B0HV257TNR?ref_=dbs_m_mng_rwt_calw_tkin_8&storeType=ebooks&qid=1796790647&sr=8-4',
    pages: 0,
    language: 'English',
    publishedMonth: 'February 2027',
    chapters: ['Integration, Continuity & Path Awareness','From Meditation to Union','The Tantric Path','Shiva–Shakti Concept','Ritual & Mantra Integration','Tantric Mudras','Sumukha Mudra','Surabhi Mudra'],
    excerpt: ['Awareness transforms technique into experience.'],
  },
];

export const INTERNATIONAL_STUDENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'intl-sarah-usa',
    name: 'Sarah Jenkins',
    initials: 'SJ',
    roleAndLocation: 'Yoga Instructor · Austin, Texas',
    country: 'USA',
    programTag: 'Online Yoga Teacher Training from India (200hr)',
    quote:
      '“Joining the 9:00 AM EST live cohort from Austin felt remarkably personal. Chandra ji didn’t rush through postures—we studied classical Hatha alignment, Patanjali Yoga Sutras, and slow breath transitions at authentic Indian depth.”',
    accent: 'primary',
  },
  {
    id: 'intl-oliver-uk',
    name: 'Oliver Bennett',
    initials: 'OB',
    roleAndLocation: 'Executive Coach · London',
    country: 'UK',
    programTag: 'Live Online Pranayama Classes & Swar Vigyan',
    quote:
      '“Taking Live Online Pranayama Classes at 7:00 AM GMT before my workday in London completely changed how I handle high-pressure meetings. Swar Vigyan gave me practical, grounded tools I actually use daily.”',
    accent: 'secondary',
  },
  {
    id: 'intl-elena-germany',
    name: 'Elena Richter',
    initials: 'ER',
    roleAndLocation: 'Holistic Sound & Bodywork Therapist · Berlin',
    country: 'Germany',
    programTag: 'Spiritual Energy Healing & Tibetan Sound TTC',
    quote:
      '“What sets AtmaSaadhaan apart across Europe and India is restraint and lineage honesty. No theatrical hype—only careful subtle-anatomy instruction, calm nervous-system pacing, and clear guidance.”',
    accent: 'tertiary',
  },
  {
    id: 'intl-liam-australia',
    name: 'Liam O’Connor',
    initials: 'LO',
    roleAndLocation: 'Hospital Physiotherapist · Sydney',
    country: 'Australia',
    programTag: 'Online Kundalini Awakening Course & 1-on-1 Healing',
    quote:
      '“Attending from Sydney in AEST without jetlag was effortless. Every class respected anatomical boundaries, offered clear USD tuition upfront, and included full HD replays whenever hospital rosters shifted.”',
    accent: 'primary',
  },
];

export const FIFTY_ONE_DAY_TESTIMONIALS: TestimonialItem[] = [
  {
    id: '51day-ananya-kolkata',
    name: 'Ananya M.',
    initials: 'AM',
    roleAndLocation: 'Kolkata, India · Online & Sanctuary Participant',
    country: 'India',
    programTag: '51-Day Sadhana Cohort',
    quote:
      '“Joining the 51-day guided routine helped me replace rushed mornings with 25 minutes of slow Pranayama and seated awareness. What stood out most was Chandra ji’s calm, realistic pacing—no exaggerated promises, just steady daily discipline that gradually quieted my mental restlessness.”',
    accent: 'primary',
  },
  {
    id: '51day-rohit-bengaluru',
    name: 'Rohit S.',
    initials: 'RS',
    roleAndLocation: 'Bengaluru, India · Live Online Participant',
    country: 'India',
    programTag: '51-Day Breath & Yoga Nidra Immersion',
    quote:
      '“Over 51 consecutive days of Yoga Nidra and gentle breathwork, my evening wind-down became noticeably calmer and more consistent. Having clear instructions on posture comfort and avoiding strain made it sustainable even alongside long workdays.”',
    accent: 'secondary',
  },
  {
    id: '51day-meera-london',
    name: 'Meera K.',
    initials: 'MK',
    roleAndLocation: 'London · Live Zoom Participant',
    country: 'UK',
    programTag: '51-Day Guided Meditation & Awareness',
    quote:
      '“Seven weeks of daily check-ins, Mudra practice, and unhurried stillness taught me how to notice emotional stress before reacting to it. The sessions feel grounded, respectful, and deeply supportive without ever feeling theatrical.”',
    accent: 'tertiary',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'google-review-guidance',
    name: '5-Star Google Review',
    initials: '5★',
    roleAndLocation: 'Verified Google Listing · Spiritual Guidance & Meditation',
    quote:
      'Seekers highlight Chandra Prakash Kediya’s deep traditional wisdom, practical non-dogmatic approach to Pranayama and breathwork, and compassionate one-on-one support.',
    accent: 'primary',
  },
  {
    id: 'google-review-healing',
    name: '5-Star Google Review',
    initials: '5★',
    roleAndLocation: 'Verified Google Listing · Sound, Chakra & Reiki Healing',
    quote:
      'Participants consistently notice deep relaxation, steadier emotional composure, and quiet mental clarity after Sound Healing, Chakra awareness, and personal sessions.',
    accent: 'secondary',
  },
  {
    id: 'google-review-community',
    name: '5-Star Google Review',
    initials: '5★',
    roleAndLocation: 'Verified Google Listing · Kolkata & Global Online Sangha',
    quote:
      'Reviewed at 5.0 out of 5 stars for creating a peaceful, authentic sanctuary where beginners and experienced practitioners build sustainable daily discipline.',
    accent: 'tertiary',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'choose-authentic-online-yoga-teacher-training-india',
    slug: 'choose-authentic-online-yoga-teacher-training-india',
    title: 'How to Choose an Authentic Online Yoga Teacher Training Course from India',
    seoDescription:
      'Learn how to evaluate an Online Yoga Teacher Training from India: live faculty lineage, USD pricing transparency, and USA/UK/EU/AU time zones.',
    category: 'Online Yoga TTC',
    readTime: '7 min read',
    publishedAt: 'December 2026',
    author: 'Chandra Prakash Kediya',
    summary:
      'A clear evaluation guide for students in the USA, UK, Europe, and Australia seeking authentic Indian yoga lineage, live Zoom mentorship, and structured 100hr to 500hr certification.',
    keyTakeaway:
      'Authentic Online Yoga Teacher Training from India is defined by direct, live mentorship with an experienced teacher rather than pre-recorded video libraries.',
    content: [
      'Searching for an Online Yoga Teacher Training from India can feel overwhelming when dozens of platforms promise rapid certification through automated video portals. For dedicated students across the United States, the United Kingdom, Europe, and Australia, the difference between watching choreography and receiving genuine yogic transmission comes down to live accountability, classical depth, and transparent scheduling.',
      'Traditional yoga in India was never taught as a purely physical workout. Whether you enroll in a foundational 100-Hour course, a 200-Hour Yoga Teacher Training, or a specialized track in Pranayama, Meditation, Kundalini Yoga, or Yoga Nidra, authentic training places equal weight on posture mechanics, breath anatomy, yogic philosophy, and steady personal sadhana.',
      'At AtmaSaadhaan, classes are conducted live from Kolkata over Zoom in small cohorts so faculty can observe alignment, breath cadence, and teaching cues in real time, while accommodating EST (New York), GMT (London), CET (Europe), and AEST (Sydney) time zones cleanly.',
    ],
    sections: [
      {
        heading: 'Live Lineage Mentorship vs. Pre-Recorded Platforms',
        paragraphs: [
          'The most important distinction when evaluating any Online Yoga Teacher Training from India is whether you are paying for passive on-demand recordings or direct interaction with the primary teacher. Yoga philosophy, pranayama timing, and subtle adjustments require real-time observation.',
        ],
        subheadings: [
          {
            title: 'Real-Time Posture and Breath Feedback',
            paragraphs: [
              'During live online training, an experienced Indian master watches how your shoulders elevate during inhalation, whether your spine collapses during seated pranayama, and how clearly you cue transitions when practice-teaching.',
              'Immediate verbal feedback prevents subtle strain patterns from hardening into teaching habits—something pre-recorded courses cannot detect.',
            ],
          },
          {
            title: 'Classical Philosophy Rooted in Practice',
            paragraphs: [
              'Look for a syllabus that integrates Patanjali’s Yoga Sutras, Hatha Yoga Pradipika principles, Mudras, Shatkarma cleansing awareness, and ethical teaching foundations rather than treating philosophy as a disconnected reading quiz.',
            ],
            bullets: [
              'Ask who actually leads the daily live sessions (the founder or rotating junior assistants).',
              'Verify cohort sizes so you have direct Q&A time in every theory and practicum class.',
              'Confirm how missed live sessions are supported with recordings alongside faculty check-ins.',
            ],
          },
        ],
      },
      {
        heading: 'Scheduling, Time Zones, and International Recognition',
        paragraphs: [
          'Overseas students balancing careers and family life need predictable global timings and crystal-clear certification standards before committing several weeks to training.',
        ],
        subheadings: [
          {
            title: 'Checking Live Global Class Timings',
            paragraphs: [
              'Because India Standard Time (IST) bridges Eastern and Western hemispheres effectively, well-structured Indian academies offer dedicated morning and evening Zoom cohorts that align comfortably with New York (EST), London (GMT), Berlin/Paris (CET), and Sydney (AEST).',
            ],
          },
          {
            title: 'What Certificates Represent — Honestly Explained',
            paragraphs: [
              'Reputable programs outline exact contact hours, teaching practicum evaluations, and written/oral assessments upfront. Upon completion, AtmaSaadhaan graduates receive an official completion certificate documenting curriculum hours in classical Indian lineage for holistic wellness teaching worldwide.',
            ],
          },
        ],
      },
      {
        heading: 'Transparent Tuition in USD and Readiness Checklist',
        paragraphs: [
          'Hidden add-on fees or unclear currency conversions create unnecessary friction for international applicants. Insist on transparent USD ($) pricing with flexible modular options.',
        ],
        subheadings: [
          {
            title: 'Comparing 100hr, 200hr, 300hr, and 500hr Tracks',
            paragraphs: [
              'You do not have to jump straight into a 500-Hour commitment if you are balancing full-time work. Starting with a focused 100-Hour module in Pranayama, Meditation, or Yoga Nidra lets you experience the teacher’s voice and clarity firsthand before advancing to full 200hr or 300hr certification.',
            ],
            bullets: [
              'Verify clear USD tuition tiers and international payment options (PayPal, Wise, Card).',
              'Confirm beginner readiness: sincere consistency matters more than extreme physical flexibility.',
              'Speak directly with the academy via a free discovery call before enrolling.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'kundalini-awakening-pranayama-safe-practices-global-students',
    slug: 'kundalini-awakening-pranayama-safe-practices-global-students',
    title: 'Kundalini Awakening & Pranayama: Safe Practices for Modern Global Students',
    seoDescription:
      'Safe, grounded guide to Online Kundalini Awakening Course principles and Live Online Pranayama Classes for modern overseas practitioners.',
    category: 'Kundalini & Pranayama',
    readTime: '8 min read',
    publishedAt: 'December 2026',
    author: 'Chandra Prakash Kediya',
    summary:
      'Why classical Indian breath science emphasizes nervous-system steadiness, gradual progression, and clear faculty guidance over forced intensity in Pranayama and Kundalini Sadhana.',
    keyTakeaway:
      'In authentic Pranayama and Kundalini training, smoothness of breath and mental calm—never dizziness or strain—are the true measures of progress.',
    content: [
      'Across online wellness communities, Kundalini awakening and intense breathwork are frequently marketed as dramatic shortcuts to instant transformation. Yet traditional Indian yogic texts treat Prana and Kundalini energy with utmost respect, emphasizing preparation of the body, nervous system, and daily lifestyle before deeper subtle practices.',
      'For modern professionals joining Live Online Pranayama Classes or an Online Kundalini Awakening Course from high-stress cities like New York, London, Toronto, Berlin, or Sydney, safety and grounding are non-negotiable. Over-forcing breath retention or practicing aggressive kriyas after long screen hours can agitate stress rather than dissolve it.',
      'At AtmaSaadhaan, author Chandra Prakash Kediya—whose book Pranashastra explores ancient breathing science—guides every student step by step so inner stillness unfolds naturally without physical discomfort or sensationalism.',
    ],
    sections: [
      {
        heading: 'Grounding Kundalini Yoga Beyond Sensationalism',
        paragraphs: [
          'Classical Kundalini Sadhana is not about chasing theatrical sensations; it is a disciplined cultivation of awareness along the central subtle channel (Sushumna) supported by posture stability, balanced breath, and ethical clarity.',
        ],
        subheadings: [
          {
            title: 'Preparing the Nervous System First',
            paragraphs: [
              'Before exploring deeper energetic centers (chakras) or subtle locks (bandhas), the autonomic nervous system needs reliable down-regulation. Gentle diaphragmatic breathing, rhythmic spinal movement, and evening Yoga Nidra create a calm baseline.',
            ],
          },
          {
            title: 'Why Steadiness Always Precedes Intensity',
            paragraphs: [
              'When students skip foundational pacing, they often mistake hyperventilation lightheadedness for spiritual awakening. True pranic refinement feels quiet, clear-headed, warm, and deeply settled long after you step off your mat.',
            ],
            bullets: [
              'Always practice breathwork on a relatively empty stomach in a well-ventilated room.',
              'Stop immediately and return to natural nasal breathing if dizziness or jaw tension arises.',
              'Combine subtle energetic practices with nourishing meals, hydration, and regular sleep.',
            ],
          },
        ],
      },
      {
        heading: 'Core Pillars of Live Online Pranayama Classes',
        paragraphs: [
          'Structured Pranayama trains respiratory efficiency while harmonizing the left (Ida/lunar) and right (Pingala/solar) energetic currents taught in Swar Vigyan.',
        ],
        subheadings: [
          {
            title: 'Nadi Shodhana and Breath Symmetry',
            paragraphs: [
              'Alternate nostril breathing (Nadi Shodhana) remains the cornerstone daily practice for modern global students. Performed gently without forcing lung volume, it balances sympathetic arousal after demanding workdays.',
            ],
          },
          {
            title: 'Lengthening Exhalation Before Practicing Kumbhaka',
            paragraphs: [
              'In classical training, comfortable breath retention (Kumbhaka) is introduced only after inhalation and slow exhalation ratios feel effortless. Following a 1:2 exhale cadence naturally invites parasympathetic stillness without straining the heart or lungs.',
            ],
          },
        ],
      },
      {
        heading: 'Building a Sustainable Global Home Sadhana',
        paragraphs: [
          'Whether you join from EST before work or from Europe or Australia in the evening, consistency over 20 quiet minutes daily outperforms sporadic weekend marathons.',
        ],
        subheadings: [
          {
            title: 'When Live Guidance Makes All the Difference',
            paragraphs: [
              'A qualified teacher listens to your subtle cues—adjusting posture cushions, softening throat friction in Ujjayi, or pacing Bhramari (humming bee breath) so your practice supports emotional resilience and steady clarity over months and years.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'online-energy-healing-india-what-to-expect-first-live-session',
    slug: 'online-energy-healing-india-what-to-expect-first-live-session',
    title: 'Online Energy Healing from India: What to Expect in Your First Live Session',
    seoDescription:
      'Discover how 1-on-1 Spiritual Energy Healing, Reiki, Chakra Balancing & Sound Healing via live Zoom works for international clients.',
    category: 'Energy Healing',
    readTime: '6 min read',
    publishedAt: 'December 2026',
    author: 'Chandra Prakash Kediya',
    summary:
      'A transparent, step-by-step walkthrough of what happens before, during, and after a 60-minute private Spiritual Energy Healing, Reiki, or Sound Healing session online.',
    keyTakeaway:
      'Your first live online healing session blends calm conversation, guided breath settling, and contemplative Reiki, Chakra, or Sound resonance—without exaggerated claims.',
    content: [
      'Many first-time seekers in the USA, UK, Europe, and Australia feel curious about Spiritual Energy Healing—including Reiki, Chakra Balancing, Sound Healing, and Guided Yoga Nidra—yet hesitate to book an online session because they do not know what actually happens over Zoom.',
      'In truth, a well-held 1-on-1 online healing session is remarkably grounded, clear, and deeply restful. You remain in the comfort of your own quiet bedroom or study while guided live by an experienced practitioner in India, eliminating travel stress so your nervous system can unwind naturally.',
      'Below is an honest look at how AtmaSaadhaan structures private 60-minute sessions ($32 USD) so you arrive informed, relaxed, and supported.',
    ],
    sections: [
      {
        heading: 'How Live Online Spiritual Energy Healing Works',
        paragraphs: [
          'Traditional yogic and Reiki modalities work with attentive awareness, breath regulation, sound vibration, and subtle energy direction—none of which require physical touch to be experienced calmly.',
        ],
        subheadings: [
          {
            title: 'Intention, Breath Anchoring, and Resonant Sound',
            paragraphs: [
              'Depending on the session you choose—Reiki Healing, Chakra Balancing, Sound Healing, or Kundalini Awareness—your facilitator combines quiet energetic transmission with soothing voice guidance, gentle breath pacing, or resonant bowl frequencies transmitted cleanly through Zoom audio.',
            ],
          },
          {
            title: 'Honest Holistic Support — Complementary to Healthcare',
            paragraphs: [
              'Ethical spiritual healing never replaces licensed physicians, psychologists, or medical treatment. Instead, sessions offer structured restorative space to reduce mental noise, soften emotional heaviness, and reconnect with calm daily balance.',
            ],
          },
        ],
      },
      {
        heading: 'Step-by-Step Walkthrough of Your First 60-Minute Session',
        paragraphs: [
          'Every private consultation at AtmaSaadhaan follows an unhurried three-part rhythm designed to respect both your personal boundaries and global time zone.',
        ],
        subheadings: [
          {
            title: '1. Confidential Intake Conversation (10–15 Minutes)',
            paragraphs: [
              'We begin face-to-face on Zoom to discuss what brought you here—such as persistent workplace stress, restless sleep, creative stagnation, or feeling emotionally scattered—and clarify what mode of support suits your comfort level.',
            ],
          },
          {
            title: '2. Guided Restorative Practice & Healing (35–40 Minutes)',
            paragraphs: [
              'You lie down or sit comfortably with your camera positioned gently nearby while keeping your eyes closed under a light blanket. Through calm vocal cues, Reiki/Chakra focus, and restorative stillness, the session invites deep muscular and mental release.',
            ],
          },
          {
            title: '3. Grounding Integration & Take-Home Practice (10 Minutes)',
            paragraphs: [
              'Before closing, you gently return to seated awareness, share any observations, and receive one simple 5-minute breath or grounding practice you can repeat during your week.',
            ],
          },
        ],
      },
      {
        heading: 'Preparing Your Room for Maximum Calm',
        paragraphs: [
          'You do not need elaborate incense, crystals, or special equipment to benefit from a live online session from India.',
        ],
        subheadings: [
          {
            title: 'Simple Checklist Before Joining Zoom',
            paragraphs: [
              'A quiet space where notifications are silenced for one uninterrupted hour is all that is required.',
            ],
            bullets: [
              'Use comfortable headphones or laptop speakers at a soft volume, especially for Sound Healing.',
              'Keep a glass of warm water and a light throw blanket beside your mat or bed.',
              'Give yourself 15 unhurried minutes after the call before checking emails or driving.',
            ],
          },
        ],
      },
    ],
  },
];

export const SACRED_CENTERS = [
  {
    name: 'AtmaSaadhaan — Kolkata',
    address: 'Kolkata, West Bengal, India',
    focus: 'In-Person Yoga, Pranayama, Personal Spiritual Guidance & Conscious Living',
    hours: 'By Appointment · In-Person in Kolkata & Online Worldwide',
  },
  {
    name: 'Global Online Sanctuary',
    address: 'Live Interactive Zoom Sessions Worldwide',
    focus: 'TTC Courses, 1-on-1 Personal Sessions & Sunday Community Meditation',
    hours: 'Sunday Community Meditation · Flexible Global Time Zones',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'faq-intl-certificates',
    category: 'international-overseas',
    categoryLabel: 'International & Certificates',
    question: 'What certificate do I receive after an Online Yoga Teacher Training from India, and can I teach overseas?',
    answer:
      'Graduates who complete their required live hours, written study reflections, and supervised teaching practicum receive a verified AtmaSaadhaan Certified Teacher or Practitioner Credential (50hr–500hr for Yoga, Pranayama, Meditation, Chakra Healing, and Kundalini Yoga; Level 1 to Grand Master for Reiki, Sound Healing, Mindfulness, and KAP). Certificates document AtmaSaadhaan training completion. External accreditation, employment eligibility and insurance acceptance are not guaranteed; check requirements in your country before teaching.',
  },
  {
    id: 'faq-intl-timezones',
    category: 'international-overseas',
    categoryLabel: 'International & Certificates',
    question: 'Which time zones are live classes held in (EST, GMT, CET, AEST), and what if I miss a live Zoom session?',
    answer:
      'Our academy runs multiple international windows from Kolkata (IST) so students in EST (New York), GMT (London), CET (Europe), and AEST (Sydney) can attend live without overnight fatigue—such as 9:00 AM EST / 2:00 PM GMT / 3:00 PM CET (7:30 PM IST) or 7:00 AM GMT / 8:00 AM CET / 5:00 PM AEST (12:30 PM IST). Every enrolled TTC cohort and Live Online Pranayama Class includes full HD video replays plus direct WhatsApp/Zoom Q&A if work or Daylight Saving shifts conflict.',
  },
  {
    id: 'faq-intl-beginner-readiness',
    category: 'international-overseas',
    categoryLabel: 'International & Certificates',
    question: 'Do I need prior yoga experience or high flexibility to join as a beginner from abroad?',
    answer:
      'Not at all. Foundational 200hr Yoga TTC, Live Online Pranayama Classes, Online Kundalini Awakening Course Level 1, Yoga Nidra, and Spiritual Energy Healing sessions are explicitly adapted for complete beginners, stiff joints, and busy working schedules (ages 16 to 80). Seated chair variations, wall props, and slow breath ratios ensure you never strain your knees, lower back, or nervous system.',
  },
  {
    id: 'faq-51day-status',
    category: '51-day-program',
    categoryLabel: '51-Day Program',
    question: 'Is the 51-Day Sadhana program currently running, and how can international students join?',
    answer:
      'Yes—the 51-Day Sadhana & Inner Transformation program is an ongoing Yogic-Tantric program for Chakra Activation and Kundalini Awakening led by Chandra Prakash Kediya, open to join anytime live online worldwide ($249 USD, auto-converted cleanly to EUR, GBP, AUD, or ₹ INR) or in-person in Kolkata.',
  },
  {
    id: 'faq-51day-expectations',
    category: '51-day-program',
    categoryLabel: '51-Day Program',
    question: 'What kind of practice and structure can I expect in the 51-Day Sadhana routine?',
    answer:
      'In the ongoing 51-Day Sadhana program, we work systematically through all 7 Chakras based on their Deity, Planet, Colour, Beej Mantra, and Yogini (Tantra practice). Each practice starts with Asanas and Pranayama, moves into dedicated mantras aligned with the specific aspect and chakra being worked on, and concludes with Shaktipaath and personal discussions. Progress varies by individual consistency and life rhythm; AtmaSaadhaan never promises guaranteed healing, medical cures, or dramatic overnight spiritual experiences.',
  },
  {
    id: 'faq-energy-exchange-sunday',
    category: 'energy-exchange',
    categoryLabel: 'Energy Exchange',
    question: 'What happens in the Sunday 6:30 PM IST Donation Session, and why is an energy exchange required?',
    answer:
      'Sunday Community Meditation meets every Sunday at 6:30 PM IST (8:00 AM EST · 1:00 PM GMT · 2:00 PM CET · 11:00 PM AEST) live on Zoom, covering Basic Pranayama, guided Meditation, and Shaktipaath, along with taking personal queries for everyone attending. Even though it is donation-based, it cannot be attended free of charge—an intentional energy exchange is needed to honor the shared discipline and sustain AtmaSaadhaan’s educational teachings.',
  },
  {
    id: 'faq-energy-exchange-discounts',
    category: 'energy-exchange',
    categoryLabel: 'Energy Exchange',
    question: 'How do USD ($) payments, PayPal, Wise, Card, EMI, and UPI QR work for overseas students?',
    answer:
      'All courses, Spiritual Energy Healing 1-on-1 sessions, and 51-Day Sadhana tuition are clearly listed in USD ($). Overseas seekers in the USA, UK, Europe, and Australia can check out directly in USD, GBP, EUR, or AUD via PayPal, international Card, 3–12 Month EMI installments (exclusively for TTC courses), or Wise (above $20 USD)—while Indian residents can use UPI QR (₹ INR). TTC courses carry a 20% seeker blessing discount and 1-on-1 sessions carry a 10% discount; Sunday energy exchange and donations carry zero discount.',
  },
  {
    id: 'faq-logistics-online-kolkata',
    category: 'session-logistics',
    categoryLabel: 'Session Logistics',
    question: 'Where is the academy based, and how interactive are live online sessions from overseas?',
    answer:
      'Our physical sanctuary is located in Kolkata, West Bengal, India, while over 70% of our cohorts join via live two-way interactive Zoom from New York, London, Berlin, Toronto, Sydney, Singapore, and Dubai. Chandra Prakash Kediya watches posture alignment, breath pacing, and mudra placement live on camera so online students receive personal corrections identical to in-person guidance.',
  },
  {
    id: 'faq-logistics-one-on-one',
    category: 'session-logistics',
    categoryLabel: 'Session Logistics',
    question: 'Why are no instant time slots listed for 1-on-1 Personal Healing & Astrology Sessions?',
    answer:
      'AtmaSaadhaan does not keep automated calendar slots for 1-on-1 guidance across global time zones. Once you complete your Spiritual Energy Healing or Lal-Kitab & Vedic Astrology request form, we mutually coordinate an ideal morning or evening window in EST, GMT, CET, AEST, or IST via WhatsApp (+91 99032 96390 / +91 88983 40161) or email (atmasaadhaan@gmail.com).',
  },
  {
    id: 'faq-logistics-preparation',
    category: 'session-logistics',
    categoryLabel: 'Session Logistics',
    question: 'What equipment or home setup do I need for live online Yoga TTC or Breathwork classes?',
    answer:
      'You only need a quiet corner at home, a yoga mat or firm chair cushion, comfortable loose clothing, a stable internet connection with camera/microphone on Zoom, and a light blanket for Yoga Nidra relaxation. For Sound Healing TTC, singing bowls can be sourced locally with our sizing guide before Level 2.',
  },
  ...[
  {
    "id": "faq-yoga-ttc-1",
    "category": "yoga-ttc",
    "categoryLabel": "Yoga Teacher Training",
    "question": "Which yoga teacher training level should I choose?",
    "answer": "Start with a foundational course if you are new to yoga or teaching. Advanced training is better suited to students with relevant prior study. Contact us with your experience to confirm the appropriate level and prerequisites."
  },
  {
    "id": "faq-yoga-ttc-2",
    "category": "yoga-ttc",
    "categoryLabel": "Yoga Teacher Training",
    "question": "Can I enroll if I am not flexible?",
    "answer": "Yes. Yoga training is about learning safe movement, alignment, breath and awareness, not achieving advanced postures. Discuss injuries or mobility limitations before enrollment."
  },
  {
    "id": "faq-yoga-ttc-3",
    "category": "yoga-ttc",
    "categoryLabel": "Yoga Teacher Training",
    "question": "Will I learn how to teach a class?",
    "answer": "Teacher training combines personal practice with teaching methodology. Check your chosen syllabus for sequencing, cueing, anatomy, assessment and practicum requirements."
  },
  {
    "id": "faq-yoga-ttc-4",
    "category": "yoga-ttc",
    "categoryLabel": "Yoga Teacher Training",
    "question": "Can I study for personal growth without becoming a teacher?",
    "answer": "Yes. You can study to deepen your own practice even if you do not intend to teach."
  },
  {
    "id": "faq-yoga-ttc-5",
    "category": "yoga-ttc",
    "categoryLabel": "Yoga Teacher Training",
    "question": "Are manuals and assessments included?",
    "answer": "Study resources and assessment requirements vary by course. Review the selected course details and confirm what is included before registering."
  },
  {
    "id": "faq-breath-meditation-1",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "What is the difference between pranayama and meditation?",
    "answer": "Pranayama works with conscious breathing; meditation develops attention and awareness. They complement one another and can be studied separately."
  },
  {
    "id": "faq-breath-meditation-2",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "Can I learn pranayama without yoga experience?",
    "answer": "Yes. Begin with gentle breathing under guidance and progress gradually rather than attempting advanced retention immediately."
  },
  {
    "id": "faq-breath-meditation-3",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "What if breathwork makes me dizzy?",
    "answer": "Stop the technique, return to natural breathing and rest. Do not force breath retention. Seek medical advice for persistent or severe symptoms and inform your teacher."
  },
  {
    "id": "faq-breath-meditation-4",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "Do I need to stop thinking during meditation?",
    "answer": "No. Meditation involves noticing thoughts and returning attention gently, rather than forcing the mind to become blank."
  },
  {
    "id": "faq-breath-meditation-5",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "What is Swar Vigyan?",
    "answer": "Swar Vigyan is a traditional yogic study of breath flow, nostril patterns and their relationship to practice and daily awareness. It is not a medical diagnostic method."
  },
  {
    "id": "faq-breath-meditation-6",
    "category": "breath-meditation",
    "categoryLabel": "Pranayama, Meditation & Mindfulness",
    "question": "Can I study mindfulness for everyday life?",
    "answer": "Yes. Mindfulness practices can be integrated into ordinary activities, work and relationships without requiring advanced yoga postures."
  },
  {
    "id": "faq-kundalini-chakra-1",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "How is Kundalini Yoga different from KAP?",
    "answer": "Kundalini Yoga uses structured yogic practices such as movement, breath and meditation. Kundalini Activation Process (KAP) focuses on guided experiential practice and facilitation. Explore the respective training syllabi to choose your path."
  },
  {
    "id": "faq-kundalini-chakra-2",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "What is Shaktipaath?",
    "answer": "Shaktipaath is traditionally understood as transmission of spiritual energy or grace. Experiences differ, and no particular sensation or awakening is guaranteed."
  },
  {
    "id": "faq-kundalini-chakra-3",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "Will Kundalini awaken in one session?",
    "answer": "No specific awakening, timeline or spiritual outcome can be guaranteed. The emphasis is on gradual practice, awareness and integration."
  },
  {
    "id": "faq-kundalini-chakra-4",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "What if I feel nothing during a session?",
    "answer": "Sensations are not a requirement for meaningful practice. You do not need to imitate movements or force an experience."
  },
  {
    "id": "faq-kundalini-chakra-5",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "Can I practice if I have anxiety or a mental health condition?",
    "answer": "Discuss your history with your clinician and facilitator before intensive breathwork or activation. Gentle alternatives may be more appropriate. Stop if distressed; these practices do not replace mental health care."
  },
  {
    "id": "faq-kundalini-chakra-6",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "Can I learn chakra healing without prior experience?",
    "answer": "Foundational study introduces the traditional chakra framework and relevant practices. Confirm the prerequisites for advanced practitioner training."
  },
  {
    "id": "faq-kundalini-chakra-7",
    "category": "kundalini-chakra",
    "categoryLabel": "Kundalini, Chakra Healing & KAP",
    "question": "What should I do after an intense experience?",
    "answer": "Rest, eat normally, stay hydrated and return to gentle everyday activities. Seek professional medical support for severe or persistent symptoms."
  },
  {
    "id": "faq-reiki-sound-1",
    "category": "reiki-sound",
    "categoryLabel": "Reiki & Sound Healing",
    "question": "Do I need experience to learn Reiki?",
    "answer": "Foundational Reiki training is intended to introduce the practice. Confirm level prerequisites before enrolling in advanced certification."
  },
  {
    "id": "faq-reiki-sound-2",
    "category": "reiki-sound",
    "categoryLabel": "Reiki & Sound Healing",
    "question": "Can Reiki be practiced online or at a distance?",
    "answer": "Distance Reiki is part of some Reiki traditions and may be explored in online training. Evidence does not establish it as a treatment for disease."
  },
  {
    "id": "faq-reiki-sound-3",
    "category": "reiki-sound",
    "categoryLabel": "Reiki & Sound Healing",
    "question": "Do I need to buy singing bowls before joining?",
    "answer": "Confirm equipment requirements for your chosen level before buying instruments. Beginners can first learn the fundamentals of sound and listening."
  },
  {
    "id": "faq-reiki-sound-4",
    "category": "reiki-sound",
    "categoryLabel": "Reiki & Sound Healing",
    "question": "Can sound healing be uncomfortable?",
    "answer": "Yes, particularly with sound sensitivity, tinnitus or migraines. Tell the facilitator beforehand, request lower volume and stop if uncomfortable."
  },
  {
    "id": "faq-reiki-sound-5",
    "category": "reiki-sound",
    "categoryLabel": "Reiki & Sound Healing",
    "question": "Can Reiki or sound healing replace medical treatment?",
    "answer": "No. These are complementary wellness practices and should not replace diagnosis, medication or treatment prescribed by a qualified clinician."
  },
  {
    "id": "faq-yoga-nidra-1",
    "category": "yoga-nidra",
    "categoryLabel": "Yoga Nidra",
    "question": "How is Yoga Nidra different from ordinary sleep?",
    "answer": "Yoga Nidra is guided relaxation involving systematic attention and awareness. Falling asleep can happen, but it is not the sole purpose of the practice."
  },
  {
    "id": "faq-yoga-nidra-2",
    "category": "yoga-nidra",
    "categoryLabel": "Yoga Nidra",
    "question": "Do I need to lie flat?",
    "answer": "No. A supported reclining or seated position may be suitable if lying flat is uncomfortable."
  },
  {
    "id": "faq-yoga-nidra-3",
    "category": "yoga-nidra",
    "categoryLabel": "Yoga Nidra",
    "question": "Can I learn to guide Yoga Nidra sessions?",
    "answer": "Yoga Nidra training is available for those wishing to deepen practice and develop guidance skills. Check the syllabus and certification requirements."
  },
  {
    "id": "faq-yoga-nidra-4",
    "category": "yoga-nidra",
    "categoryLabel": "Yoga Nidra",
    "question": "What is a Sankalpa?",
    "answer": "A Sankalpa is a short, meaningful intention used in some Yoga Nidra traditions. It is not a guarantee of a particular outcome."
  },
  {
    "id": "faq-personal-sessions-1",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "How do I choose the right personal session?",
    "answer": "Share your goals and relevant limitations through the personal session inquiry. We can help you choose among yoga, breathwork, meditation, Reiki, chakra healing, sound healing, Yoga Nidra, Kundalini guidance and astrology."
  },
  {
    "id": "faq-personal-sessions-2",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "What happens in my first private session?",
    "answer": "The session begins with discussion of your goals and relevant background, followed by suitable guided practice or consultation. You can ask questions and request adjustments."
  },
  {
    "id": "faq-personal-sessions-3",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "Can I request a gentler practice or stop at any time?",
    "answer": "Yes. Participation is voluntary. Tell the facilitator about discomfort and pause or stop whenever needed."
  },
  {
    "id": "faq-personal-sessions-4",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "How many sessions will I need?",
    "answer": "There is no universal number. Choose further sessions based on your goals, comfort and experience; no guaranteed healing timeline is offered."
  },
  {
    "id": "faq-personal-sessions-5",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "What details are needed for Vedic astrology or Lal-Kitab?",
    "answer": "Provide your birth date, birth time and birthplace as accurately as possible, along with your questions. Mention uncertainty in birth time."
  },
  {
    "id": "faq-personal-sessions-6",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "Can astrology guarantee marriage, wealth or health outcomes?",
    "answer": "No. Astrology is a traditional interpretive practice, not a scientifically reliable prediction method. Use it for reflection rather than replacing medical, legal or financial advice."
  },
  {
    "id": "faq-personal-sessions-7",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "Are private sessions recorded?",
    "answer": "Confirm recording arrangements and consent before the session. Do not assume a recording will be available."
  },
  {
    "id": "faq-personal-sessions-8",
    "category": "personal-sessions",
    "categoryLabel": "One-on-One Healing & Astrology",
    "question": "Can I reschedule a private appointment?",
    "answer": "Contact the team as early as possible. Confirm the applicable rescheduling and cancellation terms before payment."
  },
  {
    "id": "faq-enrollment-1",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "How do I register for a course or program?",
    "answer": "Open the relevant course or program page, review the details and follow its registration instructions. Contact us if you need help choosing a course."
  },
  {
    "id": "faq-enrollment-2",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Can I pay in installments?",
    "answer": "Installment options may be available for eligible teacher training courses. Confirm the current payment terms before enrolling."
  },
  {
    "id": "faq-enrollment-3",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Are fees refundable if I cannot attend?",
    "answer": "Refund and cancellation terms depend on the offering. Request the applicable written terms before paying."
  },
  {
    "id": "faq-enrollment-4",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Can I join during pregnancy or with an injury?",
    "answer": "Consult your healthcare professional and inform the teacher before joining. Some postures, breath retention and intensive practices may be unsuitable."
  },
  {
    "id": "faq-enrollment-5",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Is a certificate automatically issued after payment?",
    "answer": "No. Certification depends on completing the applicable training and assessment requirements. Confirm the credential and its recognition with any employer or professional body."
  },
  {
    "id": "faq-enrollment-6",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Can I ask questions after enrolling?",
    "answer": "Contact the team through the listed support channels. Confirm the support arrangements and duration for your chosen course."
  },
  {
    "id": "faq-enrollment-7",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "What if I miss a class or my internet disconnects?",
    "answer": "Contact the instructor to confirm replay availability, attendance requirements and any make-up options for your course."
  },
  {
    "id": "faq-enrollment-8",
    "category": "enrollment",
    "categoryLabel": "Enrollment, Support & Safety",
    "question": "Can I join from another country?",
    "answer": "Online offerings welcome international students. Confirm your local session time, language, payment options and any course-specific requirements."
  },
  {
    "id": "faq-51-day-program-1",
    "category": "51-day-program",
    "categoryLabel": "51-Day & 7-Day Programs",
    "question": "What is the difference between the 51-day and 7-day programs?",
    "answer": "The 51-day program explores a sustained chakra and Kundalini-oriented sadhana. The seven-day offerings focus on specific mantra practices such as Maha Mrityunjaya, Gayatri or Ram Naam Japa."
  },
  {
    "id": "faq-51-day-program-2",
    "category": "51-day-program",
    "categoryLabel": "51-Day & 7-Day Programs",
    "question": "Do I need to know Sanskrit mantras before joining?",
    "answer": "No prior mastery is necessary for foundational mantra practice. Ask for pronunciation guidance and practice at a comfortable pace."
  },
  {
    "id": "faq-51-day-program-3",
    "category": "51-day-program",
    "categoryLabel": "51-Day & 7-Day Programs",
    "question": "Can I attend Sunday meditation before joining a longer program?",
    "answer": "Yes. The donation-based Sunday Community Meditation offers an opportunity to experience guided practice and ask questions before choosing a longer program."
  },
  {
    "id": "faq-51-day-program-4",
    "category": "51-day-program",
    "categoryLabel": "51-Day & 7-Day Programs",
    "question": "What if I miss a day of sadhana?",
    "answer": "Do not force yourself to double the practice. Contact the facilitator for guidance on resuming safely and confirm replay or make-up arrangements."
  }
],
];
