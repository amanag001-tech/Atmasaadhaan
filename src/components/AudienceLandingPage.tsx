import React from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Globe,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import { PagePath } from '../types';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './Breadcrumbs';
import { MedicalDisclaimer } from './MedicalDisclaimer';
import { MasterPracticeVisual, PracticeVisualVariant } from './MasterPracticeVisual';

export type AudienceSlug =
  | 'yoga-for-beginners-and-seniors'
  | 'yoga-for-women-and-housewives'
  | 'yoga-for-working-professionals'
  | 'yoga-for-students-and-gen-z';

interface AudienceConfig {
  slug: AudienceSlug;
  eyebrow: string;
  title: string;
  subtitle: string;
  visualVariant: PracticeVisualVariant;
  visualCaption: string;
  keyBenefits: string[];
  adaptationsHeading: string;
  adaptations: { title: string; detail: string }[];
  timings: { region: string; localWindow: string; istEquivalent: string }[];
  recommendedTracks: {
    title: string;
    note: string;
    path: PagePath;
    preselectId?: string;
    cta: string;
  }[];
}

const AUDIENCE_CONTENT: Record<AudienceSlug, AudienceConfig> = {
  'yoga-for-beginners-and-seniors': {
    slug: 'yoga-for-beginners-and-seniors',
    eyebrow: 'Gentle Mobility · Chair Yoga · Joint Safety · Ages 18 to 80+',
    title: 'Yoga, Chair Yoga & Gentle Breathwork for Beginners & Seniors',
    subtitle:
      'Start safely without prior flexibility, floor-kneeling discomfort, or acrobatic poses. Study Live Online Pranayama Classes, restorative Yoga Nidra, and seated Hatha alignment with Chandra Prakash Kediya at an unhurried, knee- and spine-friendly pace.',
    visualVariant: 'yoga-nidra',
    visualCaption: 'Chair & Prop-Supported Sadhana · Live Worldwide',
    keyBenefits: [
      'Chair-yoga and wall-supported posture options with zero floor pressure',
      'Gentle joint mobility and steady balance without breath-holding strain',
      'Large readable typography (use A+ in the top bar anytime) and calm audio cues',
      'Direct step-by-step live Zoom posture checking from Kolkata across every time zone',
    ],
    adaptationsHeading: 'How We Support Beginners & Older Adults Safely',
    adaptations: [
      {
        title: 'Chair Yoga & Cushion Modifications',
        detail:
          'Every foundational movement can be performed seated in a supportive chair or with bolster cushions under the knees and ankles—honoring arthritis, stiff hips, or balance needs.',
      },
      {
        title: 'Gentle Nasal Breathwork (No Strain)',
        detail:
          'Instead of intense breath retentions, beginners start with comfortable belly breathing and balanced Nadi Shodhana to lower stress and ease evening stiffness.',
      },
      {
        title: 'Conscious Relaxation & Deeper Sleep',
        detail:
          'Guided Yoga Nidra and soothing Bhakti mantra recitations calm mental overactivity without getting up and down from the mat.',
      },
    ],
    timings: [
      { region: 'USA / Canada (EST)', localWindow: '7:30 AM – 8:30 AM EST', istEquivalent: '6:00 PM IST' },
      { region: 'UK & Europe (GMT / CET)', localWindow: '12:30 PM GMT / 1:30 PM CET', istEquivalent: '6:00 PM IST' },
      { region: 'Australia (AEST)', localWindow: '5:00 PM – 6:00 PM AEST', istEquivalent: '12:30 PM IST' },
      { region: 'India Sanctuary (IST)', localWindow: '6:00 PM – 7:00 PM IST', istEquivalent: 'Kolkata & Zoom' },
    ],
    recommendedTracks: [
      {
        title: 'Yoga Nidra (1-on-1 Personal Session) — $32 USD',
        note: 'Custom seated or lying-down relaxation crafted around your energy and sleep.',
        path: 'session-booking',
        preselectId: 'personal-yoga-nidra',
        cta: 'Book 1-on-1 Session',
      },
      {
        title: '7 Days Ram Naam Japa Meditation — $49.99 USD',
        note: 'Comfortably seated 60-minute daily chant & calm mind Immersion worldwide.',
        path: 'program-registration',
        preselectId: '7-days-ram-naam-japa',
        cta: 'Join 7-Day Program',
      },
      {
        title: '200hr Foundational Yoga TTC — $559 USD',
        note: 'Open to sincere beginners who want authentic Indian foundations at home.',
        path: 'yoga-ttc',
        cta: 'Explore Yoga TTC',
      },
    ],
  },
  'yoga-for-women-and-housewives': {
    slug: 'yoga-for-women-and-housewives',
    eyebrow: 'Inner Balance · Hormonal Calm · Meaningful Self-Care · Live Online',
    title: 'Yoga, Mindfulness & Energy Healing for Women & Housewives',
    subtitle:
      'Carve out a peaceful sacred hour for yourself without long commutes. Reconnect with your physical vitality, calm emotional caretaking fatigue, and explore certified holistic paths—including Reiki, Sound Healing, Yoga Nidra, and Online Yoga Teacher Training from India.',
    visualVariant: 'chakra-healing',
    visualCaption: 'Nurturing Prana & Emotional Harmony · Live Worldwide',
    keyBenefits: [
      'Flexible mid-morning and afternoon schedules tailored around family responsibilities',
      'Gentle pelvic, spinal & lower-back release plus restorative pranayama cycles',
      'Build an independent wellness teaching skill (Yoga, Mindfulness, or Reiki TTC)',
      'Warm, private 1-on-1 Emotional & Chakra Healing support from the comfort of home',
    ],
    adaptationsHeading: 'Designed Around Real Household & Life Rhythms',
    adaptations: [
      {
        title: 'Restorative Space for Emotional Balance',
        detail:
          'When you spend every day caring for loved ones, uninterrupted quiet is rare. Live guided Pranayama and Chakra meditation replenish nervous-system reserves gently.',
      },
      {
        title: 'HD Session Replays Included',
        detail:
          'If school runs, guests, or household priorities interrupt a live class, full cohort video recordings let you practice seamlessly the same afternoon or evening.',
      },
      {
        title: 'Pathway to Teach Worldwide from Home',
        detail:
          'Many homemakers start with 100hr–200hr Yoga, Mindfulness, or Reiki certification and go on to guide local community or online wellness batches with confidence.',
      },
    ],
    timings: [
      { region: 'India Mid-Morning Window', localWindow: '10:30 AM – 11:30 AM IST', istEquivalent: '10:30 AM IST' },
      { region: 'UK & Europe Morning/Noon', localWindow: '8:00 AM GMT / 1:00 PM GMT', istEquivalent: '1:30 PM / 6:30 PM IST' },
      { region: 'USA Morning Window', localWindow: '9:00 AM – 10:00 AM EST', istEquivalent: '7:30 PM IST' },
      { region: 'Australia Afternoon/Evening', localWindow: '4:30 PM – 5:30 PM AEST', istEquivalent: '12:00 PM IST' },
    ],
    recommendedTracks: [
      {
        title: '7 Days Gayatri Mantra Meditation — $49.99 USD',
        note: 'Daily 60 minutes to invite clarity, peace, and higher spiritual radiance.',
        path: 'program-registration',
        preselectId: '7-days-gayatri-mantra',
        cta: 'Join 7-Day Program',
      },
      {
        title: 'Chakra Healing (1-on-1 Personal Session) — $45 USD',
        note: 'Private 60-minute energetic alignment, Bija mantra, and emotional release.',
        path: 'session-booking',
        preselectId: 'personal-chakra-healing',
        cta: 'Book 1-on-1 Healing',
      },
      {
        title: 'Reiki & Mindfulness Certification — USD Tiers',
        note: 'Learn self-healing and gentle distance facilitation from Level 1 upwards.',
        path: 'reiki',
        cta: 'View Reiki TTC',
      },
    ],
  },
  'yoga-for-working-professionals': {
    slug: 'yoga-for-working-professionals',
    eyebrow: 'Stress Reset · Focus & Sleep · Pre-Work & Evening Global Batches',
    title: 'Yoga, Pranayama & Sound Healing for Working Professionals',
    subtitle:
      'Undo hours of desk posture, screen fatigue, and chronic workplace pressure before or after shifts in New York, London, Berlin, Toronto, Sydney, Singapore, or Bengaluru. Practice grounded Swar Vigyan breath cycles and deep sound relaxation built for high-responsibility careers.',
    visualVariant: 'pranayama',
    visualCaption: 'Pre-Work & Post-Work Nervous System Reset',
    keyBenefits: [
      'Neck, upper-back & wrist release plus steady breathing mechanics for high-focus meetings',
      'Practical Swar Vigyan nostril-cycle timing for natural energy without extra caffeine',
      'Scheduled cleanly around 9-to-5 office hours in EST, GMT, CET, AEST & IST',
      'Private 75-minute Sound Healing or Lal-Kitab & Vedic Astrology career clarity sessions',
    ],
    adaptationsHeading: 'Practical Tools Without Mystical Fluff',
    adaptations: [
      {
        title: '20-Minute High-Impact Daily Protocols',
        detail:
          'You do not need two free hours every morning. Learn focused 20-minute Pranayama and spinal decompression sequences you can apply directly before opening your laptop.',
      },
      {
        title: 'Evening Vagal Recovery & Sleep Hygiene',
        detail:
          'Slow Bhramari (humming breath) and Yoga Nidra down-regulate evening cortisol spikes so racing project thoughts turn into restorative sleep.',
      },
      {
        title: 'Structured 51-Day & 7-Day Sprints',
        detail:
          'If willpower fades mid-quarter, structured 7-day Mantra programs ($49.99 USD) and the ongoing 51-Day Sadhana keep daily discipline automatic.',
      },
    ],
    timings: [
      { region: 'US East Coast (Before Work)', localWindow: '7:30 AM – 8:30 AM EST', istEquivalent: '6:00 PM IST' },
      { region: 'London & Europe (Pre-Office)', localWindow: '7:00 AM GMT / 8:00 AM CET', istEquivalent: '12:30 PM IST' },
      { region: 'Sydney / Melbourne (Evening)', localWindow: '5:30 PM – 6:30 PM AEST', istEquivalent: '1:00 PM IST' },
      { region: 'India Tech / Corporate Hubs', localWindow: '7:30 PM – 8:30 PM IST', istEquivalent: 'Evening Zoom' },
    ],
    recommendedTracks: [
      {
        title: 'Pranayama (100hr–500hr Live Online Classes)',
        note: 'Master diaphragmatic resilience, Nadi Shodhana, and Swar Vigyan energy cycles.',
        path: 'pranayama',
        cta: 'Explore Pranayama',
      },
      {
        title: 'Sound Healing (1-on-1 Personal Session) — $55 USD',
        note: '75-minute Tibetan bowl immersion releasing deep somatic workplace tension.',
        path: 'session-booking',
        preselectId: 'personal-sound-healing',
        cta: 'Book Sound Session',
      },
      {
        title: '7 Days Maha Mrityunjaya Mantra — $49.99 USD',
        note: 'Reduce stress & anxiety across 7 focused 60-minute live global evenings/mornings.',
        path: 'program-registration',
        preselectId: '7-days-maha-mrityunjaya-mantra',
        cta: 'Join 7-Day Program',
      },
    ],
  },
  'yoga-for-students-and-gen-z': {
    slug: 'yoga-for-students-and-gen-z',
    eyebrow: 'Mental Clarity · Exam Calm · Digital Detox · Transparent USD Pricing',
    title: 'Yoga, Meditation & Mindfulness for Students & Gen Z',
    subtitle:
      'Cut through notification overload, late-night doomscrolling, and academic or early-career anxiety with honest, science-friendly yogic breathwork and classical stillness taught straight from India—zero toxic positivity, zero complicated jargon.',
    visualVariant: 'meditation',
    visualCaption: 'Focus, Emotional Grounding & Real Calm · Live Zoom',
    keyBenefits: [
      'Noticeably sharper attention span before exams, coding sprints, or creative projects',
      'Reset disrupted sleep schedules with 25-minute guided Yoga Nidra audio sessions',
      'Approachable pricing starting at $11 USD Sunday Seva, $32 USD 1-on-1 & $49.99 7-Day sprints',
      'Friendly global peer sangha across university time zones worldwide',
    ],
    adaptationsHeading: 'Built for Modern Attention & Study Demands',
    adaptations: [
      {
        title: 'Rebuilding Deep Focus Without Burnout',
        detail:
          'Single-pointed Trataka and simple Nadi Shodhana routines quiet scattered mental tabs naturally within 10 minutes before study blocks.',
      },
      {
        title: 'Direct Honest Teachers — No Hype',
        detail:
          'Questions about physiology, psychology, and classic Sanskrit philosophy are welcomed openly in live Q&A without dogma.',
      },
      {
        title: 'Accessible Entry Points & Recordings',
        detail:
          'Start small with a 7-Day Mantra Meditation ($49.99 USD) or a single 1-on-1 Meditation session ($32 USD) around campus timetables.',
      },
    ],
    timings: [
      { region: 'US Campus Morning / Noon', localWindow: '9:00 AM – 10:00 AM EST', istEquivalent: '7:30 PM IST' },
      { region: 'UK & Europe Afternoon', localWindow: '2:00 PM GMT / 3:00 PM CET', istEquivalent: '7:30 PM IST' },
      { region: 'Australia Evening Campus', localWindow: '6:00 PM – 7:00 PM AEST', istEquivalent: '1:30 PM IST' },
      { region: 'India Student Batches', localWindow: '6:30 PM – 7:30 PM IST', istEquivalent: 'Live + Replays' },
    ],
    recommendedTracks: [
      {
        title: 'Meditation (1-on-1 Personal Session) — $32 USD',
        note: 'Discover which contemplation method fits your mind (breath, sound, or stillness).',
        path: 'session-booking',
        preselectId: 'personal-meditation',
        cta: 'Book 1-on-1 Guidance',
      },
      {
        title: 'Mindfulness Certification (Level 1–2)',
        note: 'Practical attention training & emotional steadiness with global recognition.',
        path: 'mindfulness',
        cta: 'Explore Mindfulness',
      },
      {
        title: '51-Day Sadhana Transformation — $249 USD',
        note: 'Turn scattered resolutions into a real 51-day grounded daily ritual.',
        path: '51-day-sadhana',
        cta: 'View 51-Day Program',
      },
    ],
  },
};

interface AudienceLandingPageProps {
  slug: AudienceSlug;
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

export const AudienceLandingPage: React.FC<AudienceLandingPageProps> = ({
  slug,
  onNavigate,
}) => {
  const cfg = AUDIENCE_CONTENT[slug];

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-10 lg:py-16 flex flex-col gap-12">
      <Breadcrumbs
        items={[{ label: cfg.title }]}
        onNavigate={(path) => onNavigate(path)}
      />

      {/* Hero Intro */}
      <section className="bg-surface-container rounded-3xl p-7 lg:p-11 border border-outline-variant/25 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            {cfg.eyebrow}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface leading-[1.12]">
            {cfg.title}
          </h1>
          <p className="text-[18px] text-on-surface-variant leading-relaxed">
            {cfg.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <AppLink
              to="contact-us"
              onNavigate={onNavigate}
              className="px-6 py-3.5 min-h-[44px] rounded-full bg-primary-container text-on-primary text-sm font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-2"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book a Free Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
            <AppLink
              to="ttc-courses"
              onNavigate={onNavigate}
              className="px-6 py-3.5 min-h-[44px] rounded-full bg-surface-container-lowest border border-outline-variant/35 text-on-surface text-sm font-semibold hover:border-primary hover:text-primary transition-colors inline-flex items-center gap-2"
            >
              <span>Explore Courses</span>
            </AppLink>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-primary/25 shadow-lg">
          <MasterPracticeVisual
            variant={cfg.visualVariant}
            className="h-64 lg:h-72 w-full"
            caption={cfg.visualCaption}
          />
        </div>
      </section>

      {/* Benefits Grid & Adaptations */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-surface-container-low rounded-3xl p-7 border border-outline-variant/20 flex flex-col gap-4">
          <span className="text-xs font-bold uppercase tracking-widest text-tertiary inline-flex items-center gap-1.5">
            <HeartHandshake className="w-4 h-4" />
            <span>Key Benefits</span>
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-on-surface">
            Why This Path Works for You
          </h2>
          <ul className="flex flex-col gap-3 pt-1">
            {cfg.keyBenefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2.5 text-base text-on-surface-variant leading-relaxed"
              >
                <CheckCircle2 className="w-5 h-5 text-tertiary shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-5">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-on-surface">
            {cfg.adaptationsHeading}
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {cfg.adaptations.map((item) => (
              <div
                key={item.title}
                className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-2"
              >
                <h3 className="font-serif text-xl font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Time-Zone Friendly Global Schedule */}
      <section className="bg-surface-container rounded-3xl p-7 lg:p-9 border border-outline-variant/25 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
              <Globe className="w-4 h-4" />
              <span>Worldwide Live Zoom Timings</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-on-surface">
              Time-Zone Friendly Live Schedule (EST · GMT · CET · AEST · IST)
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-tertiary bg-surface-container-low px-3.5 py-2 rounded-xl border border-tertiary/30">
            <Clock className="w-4 h-4" />
            <span>HD Replays Provided Worldwide</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cfg.timings.map((slot) => (
            <div
              key={slot.region}
              className="rounded-2xl bg-surface-container-low p-5 border border-outline-variant/20 flex flex-col gap-1.5"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                {slot.region}
              </span>
              <span className="font-serif text-lg font-semibold text-on-surface">
                {slot.localWindow}
              </span>
              <span className="text-xs text-on-surface-variant">
                Kolkata Live Window: {slot.istEquivalent}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Programs & Sessions */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-bold uppercase tracking-widest text-primary inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>Recommended Starting Points</span>
          </span>
          <h2 className="font-serif text-3xl font-semibold text-on-surface">
            Choose Your Guided Pathway (Transparent USD Pricing)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cfg.recommendedTracks.map((track) => (
            <div
              key={track.title}
              className="bg-surface-container rounded-2xl p-6 border border-outline-variant/25 flex flex-col justify-between gap-5 shadow-md"
            >
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-xl font-semibold text-on-surface">
                  {track.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {track.note}
                </p>
              </div>
              <AppLink
                to={track.path}
                preselectId={track.preselectId}
                onNavigate={onNavigate}
                className="px-5 py-3 min-h-[44px] rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>{track.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </AppLink>
            </div>
          ))}
        </div>
      </section>

      <MedicalDisclaimer />
    </div>
  );
};
