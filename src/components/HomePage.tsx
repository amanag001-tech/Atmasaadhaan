import React, { useState, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Flower2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShoppingCart,
  Sparkles,
  Star,
} from 'lucide-react';
import kundaliniHeroImg from '../assets/images/kundalini_awakening_hero_1795853603687.jpg';
import {
  BOOKS_CATALOG_SUMMARY,
  FIFTY_ONE_DAY_TESTIMONIALS,
  INTERNATIONAL_STUDENT_TESTIMONIALS,
  OFFICIAL_LINKS,
  SOCIAL_CHANNELS,
  TESTIMONIALS,
} from '../data/atmasaadhaanData';
import { useExchangeRate } from '../context/ExchangeRateContext';
import {
  BlogPost,
  BookFormatOption,
  BookItem,
  OfferingDirectoryTab,
  PagePath,
  ProgramItem,
} from '../types';
import {
  formatInr,
  formatUsd,
} from '../utils/pricing';
import {
  DEFAULT_GOOGLE_LISTING_SNAPSHOT,
  GoogleListingSnapshot,
  mergeLiveGoogleReviews,
  StudentStoryItem,
} from '../utils/testimonials';
import { AiSanctuaryAssistant } from './AiSanctuaryAssistant';
import { AppLink } from './AppLink';
import { BookCoverArt } from './BookCoverArt';
import { BookExcerptModal } from './BookExcerptModal';
import { BookFormatsGrid } from './BookFormatsGrid';
import { BrandEmblem } from './BrandEmblem';
import { FaqSection } from './FaqSection';
import { GlobalClassTimingsSection } from './GlobalClassTimingsSection';
import { InquiryWeb3Form } from './InquiryWeb3Form';
import {
  getCourseVisualVariant,
  getProgramVisualVariant,
  MasterPracticeVisual,
} from './MasterPracticeVisual';
import { MedicalDisclaimer } from './MedicalDisclaimer';
import { QuickPaymentPanel } from './QuickPaymentPanel';
import {
  ClientGooglePlaceSnapshot,
  SacredLocationMap,
} from './SacredLocationMap';
import { SocialChannelImage } from './SocialIcons';

interface HomePageProps {
  onNavigate: (path: PagePath, preselectId?: string) => void;
  programs: ProgramItem[];
  books: BookItem[];
  blogs: BlogPost[];
  submittedStories?: StudentStoryItem[];
  syncedGoogleReviews?: StudentStoryItem[];
  googleListing?: GoogleListingSnapshot;
  onEnquiryLogged?: () => void;
  onPlaceDetailsSynced?: (snapshot: ClientGooglePlaceSnapshot) => void;
}

const GoogleMark: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);

function OfferingSlider({title,all,items,onNavigate}:{title:string;all:PagePath;items:{id:string;title:string;description:string;variant:ReturnType<typeof getCourseVisualVariant>;detail:PagePath;action:PagePath;preselect?:string;meta:string}[];onNavigate:HomePageProps['onNavigate']}) {
  const track=useRef<HTMLDivElement>(null);
  const move=(direction:number)=>{const el=track.current;if(el)el.scrollBy({left:direction*(el.firstElementChild?.getBoundingClientRect().width || el.clientWidth),behavior:'smooth'});};
  return <section className="flex flex-col gap-5"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-serif text-2xl sm:text-3xl">{title}</h3><div className="flex items-center gap-2"><AppLink to={all} onNavigate={onNavigate} className="text-primary text-sm font-semibold px-3">View all →</AppLink><button type="button" aria-label={'Previous '+title} onClick={()=>move(-1)} className="rounded-full border border-primary/40 w-11 h-11 text-primary">←</button><button type="button" aria-label={'Next '+title} onClick={()=>move(1)} className="rounded-full bg-primary-container text-on-primary w-11 h-11">→</button></div></div><div ref={track} tabIndex={0} aria-label={title+' carousel'} className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth">{items.map(item=><article key={item.id} className="snap-start shrink-0 w-[88%] sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)] rounded-2xl overflow-hidden border border-outline-variant/25 bg-surface-container flex flex-col"><AppLink to={item.detail} onNavigate={onNavigate}>{(item.id === "specialized-yoga-ttc" || item.id === "yogamarga-ttc" || item.id === "pranamarga-ttc") ? <img src={item.id==="pranamarga-ttc"?"/images/pranamarga-ttc.jpg":item.id==="yogamarga-ttc"?"/images/yogamarga-ttc.jpg":"/images/specialized-yoga-yttc.jpg"} alt="Specialized Yoga TTC — instructor illustration" loading="lazy" decoding="async" className="h-44 w-full object-cover"/> : <MasterPracticeVisual variant={item.variant} compact className="h-44 w-full"/>}</AppLink><div className="p-5 flex flex-col gap-3 flex-1"><span className="text-xs text-secondary font-semibold">{item.meta}</span><h4 className="font-serif text-xl font-semibold">{item.title}</h4><p className="text-sm text-on-surface-variant line-clamp-3">{item.description}</p><div className="mt-auto flex gap-3 items-center"><AppLink to={item.detail} onNavigate={onNavigate} className="text-primary text-sm">Details</AppLink><AppLink to={item.action} preselectId={item.preselect} onNavigate={onNavigate} className="rounded-full bg-primary-container text-on-primary px-5 py-2.5 text-sm font-semibold">{(item.action==='specialized-yoga-ttc'||item.action==='yogamarga-ttc'||item.action==='pranamarga-ttc')?'Explore':item.action==='session-booking'?'Book':item.action==='programs-and-sunday-seva'?'View program':'Enroll'} →</AppLink></div></div></article>)}</div><p className="text-xs text-on-surface-variant">Swipe or use the arrows to explore more.</p></section>;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  programs,
  books,
  blogs,
  submittedStories = [],
  syncedGoogleReviews = [],
  googleListing = DEFAULT_GOOGLE_LISTING_SNAPSHOT,
  onEnquiryLogged,
  onPlaceDetailsSynced,
}) => {
  const { rate, liveCourses, liveSessions } = useExchangeRate();
  const [offeringTab, setOfferingTab] = useState(0);
  const [previewBook, setPreviewBook] = useState<BookItem | null>(null);
  const [selectedFormatByBook, setSelectedFormatByBook] = useState<
    Record<string, BookFormatOption['type']>
  >({});

  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full overflow-hidden bg-sacred-mandala">
        {/* Ambient Cosmic & Saffron Background Glows */}
        <div
          className="absolute -top-44 right-[8%] w-[680px] h-[680px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -top-32 left-[12%] w-[560px] h-[560px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"
          aria-hidden="true"
        />

        {/* Global Sangha Schedule Strip */}
        <div className="w-full bg-surface-container-low/95 border-b border-outline-variant/15 px-5 lg:px-12 py-2.5">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-primary font-semibold">
              <span className="tracking-wide uppercase text-primary">
                Live Weekly Sangha
              </span>
              <span className="text-on-surface-variant/40" aria-hidden="true">
                |
              </span>
              <span className="text-on-surface font-normal tabular-nums">
                Sunday Community Meditation: 8:00 AM EST · 1:00 PM GMT · 2:00 PM CET · 11:00 PM AEST · 6:30 PM IST (Energy Exchange Required)
              </span>
            </div>
            <AppLink
              to="program-registration"
              preselectId="sunday-seva"
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors font-bold uppercase tracking-wider whitespace-nowrap shrink-0 py-1"
            >
              <span>Sunday Registration</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </AppLink>
          </div>
        </div>

        {/* SECTION 1: HERO — INTERNATIONAL ONLINE INDIAN LINEAGE */}
        <section className="max-w-7xl mx-auto px-5 lg:px-12 pt-7 pb-12 lg:pt-10 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Command Headline, Lineage & Focused Action */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-secondary tracking-wider uppercase">
                <Flower2 className="w-4 h-4 text-primary shrink-0" />
                <span>AtmaSaadhaan · Authentic Indian Yoga Lineage · Worldwide Live</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[48px] font-semibold text-on-surface leading-[1.12] tracking-tight">
                Online Yoga Teacher Training from India &amp; Live Spiritual Guidance
              </h1>

              <p className="text-base leading-relaxed text-on-surface-variant max-w-xl">
                Guided live from Kolkata, India by Himalayan practitioner <strong className="text-on-surface font-semibold">Chandra Prakash Kediya</strong>, AtmaSaadhaan brings classical <strong className="text-on-surface font-semibold">Online Yoga Teacher Training from India</strong>, <strong className="text-on-surface font-semibold">Live Online Pranayama Classes</strong>, a grounded <strong className="text-on-surface font-semibold">Online Kundalini Awakening Course</strong>, and compassionate <strong className="text-on-surface font-semibold">Spiritual Energy Healing</strong> directly to students across the USA, UK, Europe, and Australia.
              </p>

              {/* Primary Discovery Call & Course Exploration Row */}
              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <AppLink
                  to="contact-us"
                  onNavigate={onNavigate}
                  className="px-6 py-3.5 min-h-[44px] rounded-full bg-primary-container text-on-primary font-semibold text-sm shadow-lg shadow-primary-container/20 hover:bg-secondary-container hover:text-on-secondary-container transition-all inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Free Discovery Call</span>
                </AppLink>
                <AppLink
                  to="ttc-courses"
                  onNavigate={onNavigate}
                  className="px-6 py-3.5 min-h-[44px] rounded-full bg-surface-container-high border border-outline-variant/35 text-on-surface font-semibold text-sm hover:border-primary/50 hover:text-primary transition-all inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>

              {/* Direct Enrollment, Phone & WhatsApp Quick Access */}
              <div className="flex flex-wrap items-center gap-2.5">
                <AppLink
                  to="course-registration"
                  onNavigate={onNavigate}
                  className="px-4 py-2.5 min-h-[44px] rounded-full bg-surface-container border border-primary/30 text-primary font-semibold text-xs hover:bg-primary-container hover:text-on-primary transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Enroll Now</span>
                </AppLink>
                <a
                  href={`tel:${OFFICIAL_LINKS.phonePrimary.replace(/\s+/g, '')}`}
                  className="px-4 py-2.5 min-h-[44px] rounded-full bg-surface-container-high border border-outline-variant/25 text-on-surface font-semibold text-xs hover:border-primary/50 hover:text-primary transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-primary" />
                  <span>Call {OFFICIAL_LINKS.phonePrimary}</span>
                </a>
                <a
                  href={OFFICIAL_LINKS.whatsappPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 min-h-[44px] rounded-full bg-tertiary text-on-tertiary font-semibold text-xs hover:bg-tertiary-fixed transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Global</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-on-surface-variant">
                <AppLink
                  to="programs-and-sunday-seva"
                  onNavigate={onNavigate}
                  className="hover:text-primary transition-colors inline-flex items-center gap-1 py-1"
                >
                  <span>New 7-Day Mantra Programs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </AppLink>
                <span aria-hidden="true" className="text-outline-variant">·</span>
                <AppLink
                  to="session-booking"
                  onNavigate={onNavigate}
                  className="hover:text-secondary transition-colors inline-flex items-center gap-1 py-1"
                >
                  <Calendar className="w-3.5 h-3.5 text-secondary" />
                  <span>Book 1-on-1 Healing</span>
                </AppLink>
              </div>

              {/* Qualifications, Global Time Zones & USD Trust Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 mt-0.5 border-t border-outline-variant/20">
                <div className="flex flex-col bg-surface-container-low/90 p-4 rounded-2xl border border-outline-variant/15">
                  <span className="font-serif text-xl font-semibold text-primary">
                    Indian Lineage · 15+ Yrs
                  </span>
                  <span className="text-xs text-on-surface-variant mt-1">
                    Authentic Hatha, Pranayama, KAP &amp; Spiritual Energy Healing
                  </span>
                </div>
                <div className="flex flex-col bg-surface-container-low/90 p-4 rounded-2xl border border-outline-variant/15">
                  <span className="font-serif text-xl font-semibold text-secondary tabular-nums">
                    EST · GMT · CET · AEST
                  </span>
                  <span className="text-xs text-on-surface-variant mt-1">
                    Live Zoom Windows Globally + Full HD Replays
                  </span>
                </div>
                <div className="flex flex-col bg-surface-container-low/90 p-4 rounded-2xl border border-outline-variant/15">
                  <span className="font-serif text-xl font-semibold text-tertiary tabular-nums">
                    5.0★ Google
                  </span>
                  <span className="text-xs text-on-surface-variant mt-1">
                    International enrollment · 9 Amazon Books
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Full Cosmic Awakened Kundalini Master Artwork */}
            <div className="lg:col-span-6 relative flex flex-col items-center">
              {/* Concentric Sacred Yantra Aura */}
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                aria-hidden="true"
              >
                <div className="w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-indigo-500/25 via-primary/20 to-tertiary/10 blur-3xl" />
                <svg
                  className="w-[490px] h-[490px] text-primary/15 animate-yantra"
                  fill="none"
                  viewBox="0 0 100 100"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="48"
                    stroke="currentColor"
                    strokeDasharray="2 3"
                    strokeWidth="0.4"
                  />
                  <circle cx="50" cy="50" r="41" stroke="currentColor" strokeWidth="0.3" />
                  <polygon points="50,14 81,74 19,74" stroke="currentColor" strokeWidth="0.35" />
                  <polygon points="50,86 81,26 19,26" stroke="currentColor" strokeWidth="0.35" />
                </svg>
              </div>

              {/* Clean Full-Frame Cosmic Portrait Card (Zero Corner Overlap) */}
              <div className="relative z-10 w-full max-w-[430px] rounded-3xl overflow-hidden bg-surface-container-lowest border border-primary/35 shadow-[0_24px_70px_rgba(12,10,36,0.85)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={kundaliniHeroImg}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    alt="Chandra P Kediya in lotus meditation with cosmic awakened Kundalini Shakti and seven luminous chakras"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="px-6 py-4 bg-surface-container/95 border-t border-primary/20 flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="font-serif text-lg font-semibold text-primary leading-tight">
                      Chandra P Kediya
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      Himalayan Guide · Awakened Kundalini Shakti
                    </span>
                  </div>
                  <AppLink
                    to="about-founder"
                    onNavigate={onNavigate}
                    className="px-3.5 py-2 min-h-[44px] rounded-lg bg-surface-container-high text-xs font-semibold text-secondary hover:text-primary border border-outline-variant/25 transition-colors whitespace-nowrap shrink-0 inline-flex items-center"
                  >
                    Lineage →
                  </AppLink>
                </div>
              </div>
            </div>
          </div>

          {/* Official Emblem & Sacred Sanctuary Bar */}
          <div className="mt-12 bg-surface-container rounded-3xl p-6 lg:px-10 lg:py-7 border border-outline-variant/25 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <BrandEmblem showCrestCard className="shrink-0" />
              <div className="flex flex-col gap-1.5 max-w-xl">
                <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                  AtmaSaadhaan · Official Crest &amp; Promise
                </span>
                <h2 className="font-serif text-2xl font-semibold text-on-surface">
                  Bridging Classical Scriptures with Modern Conscious Living
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Rooted in the Upanishads, Yoga Sutras, Hatha Yoga Pradipika, Bhagavad Gita, and Classical Tantra—welcoming seekers aged 16 to 80.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <AppLink
                to="introduction-institute"
                onNavigate={onNavigate}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-surface-container-high text-on-surface text-xs font-semibold border border-outline-variant/25 hover:border-primary/50 hover:text-primary transition-colors whitespace-nowrap inline-flex items-center"
              >
                Introduction of Institute
              </AppLink>
              <AppLink
                to="donation-seva"
                onNavigate={onNavigate}
                className="px-4 py-2.5 min-h-[44px] rounded-xl bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors whitespace-nowrap inline-flex items-center"
              >
                Donate &amp; Support
              </AppLink>
            </div>
          </div>
        </section>

        {/* SECTION 1C: WHO IT IS FOR — INCLUSIVE WORLDWIDE PATHWAYS */}
        <section
          aria-labelledby="who-it-is-for-heading"
          className="max-w-7xl mx-auto px-5 lg:px-12 pb-14 lg:pb-20"
        >
          <div className="flex flex-col gap-8">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                Inclusive Practices Across Ages 16 to 80+
              </span>
              <h2
                id="who-it-is-for-heading"
                className="font-serif text-3xl lg:text-[40px] font-medium text-on-surface leading-tight"
              >
                Who AtmaSaadhaan Is Designed For
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Whether you are beginning yoga from a chair, balancing home and family care, dissolving work burnout, or seeking deep study focus, live sessions adapt to your body and local time zone.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  to: 'yoga-for-beginners-and-seniors' as PagePath,
                  tag: 'Chair & Joint Safe · Ages 18–80+',
                  title: 'Beginners & Seniors',
                  desc: 'Gentle mobility, chair-supported postures, safe nasal Pranayama, and large A+ readability without floor strain.',
                },
                {
                  to: 'yoga-for-women-and-housewives' as PagePath,
                  tag: 'Flexible Home Windows',
                  title: 'Women & Housewives',
                  desc: 'Mid-morning & evening Sadhana supporting vitality, emotional lightness, hormone balance, and restful Yoga Nidra.',
                },
                {
                  to: 'yoga-for-working-professionals' as PagePath,
                  tag: 'EST · GMT · CET · AEST',
                  title: 'Working Professionals',
                  desc: 'Release desk stiffness, soothe high-pressure stress, and restore executive sleep in 20–60 minute live slots.',
                },
                {
                  to: 'yoga-for-students-and-gen-z' as PagePath,
                  tag: 'Focus & Anxiety Relief',
                  title: 'Students & Gen Z',
                  desc: 'Sharpen study concentration, steady digital overwhelm, and build calm breath habits with Trataka & Mantras.',
                },
              ].map((card) => (
                <AppLink
                  key={card.to}
                  to={card.to}
                  onNavigate={onNavigate}
                  className="bg-surface-container rounded-2xl p-6 border border-outline-variant/25 hover:border-primary/50 shadow-sm flex flex-col justify-between gap-4 transition-all group"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary">
                      {card.tag}
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-on-surface group-hover:text-primary transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-primary inline-flex items-center gap-1 pt-2">
                    <span>Explore Dedicated Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </AppLink>
              ))}
            </div>
          </div>
        </section>

        <section id="offerings-ttc" className="max-w-7xl w-full mx-auto px-5 lg:px-12 py-16 flex flex-col gap-12">
          <div><span className="text-xs font-bold uppercase tracking-widest text-primary">Discover your path</span><h2 className="font-serif text-4xl mt-2">Explore AtmaSaadhaan</h2><p className="text-on-surface-variant mt-2">Find your next course, private session or guided program. Fees are available during enrollment.</p></div>
          <div role="tablist" aria-label="Explore offerings" className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl p-2 bg-surface-container border border-outline-variant/25">
            {['Teacher Training & Courses','One-on-One Sessions','Programs & Sunday Meditation'].map((label,index)=><button key={label} id={'offering-tab-'+index} type="button" role="tab" aria-selected={offeringTab===index} aria-controls="offering-tab-panel" onClick={()=>setOfferingTab(index)} className={'rounded-xl px-4 py-3 min-h-[48px] text-sm font-semibold transition-colors '+(offeringTab===index?'bg-primary-container text-on-primary shadow-md':'text-on-surface-variant hover:bg-surface-container-high hover:text-primary')}>{label}</button>)}
          </div>
          <div id="offering-tab-panel" role="tabpanel" aria-labelledby={'offering-tab-'+offeringTab}>
          {[
            {title:'Teacher Training & Courses', all:'ttc-courses' as PagePath, items:[...liveCourses.filter(c=>!c.specialized && !c.yogamarga && !c.pranamarga).map(c=>({id:c.id,title:c.title,description:c.description,variant:getCourseVisualVariant(c.id),detail:c.path,action:'course-registration' as PagePath,preselect:c.id as string|undefined,meta:c.kicker})),{id:'specialized-yoga-ttc',title:'Specialized Yoga TTC',description:'Explore ten specialized yoga teacher training disciplines.',variant:getCourseVisualVariant('yoga-ttc'),detail:'specialized-yoga-ttc' as PagePath,action:'specialized-yoga-ttc' as PagePath,preselect:undefined,meta:'10 Specializations'},{id:'yogamarga-ttc',title:'YogaMarga — The Twelve Paths of Yoga TTC',description:'From Zero Knowledge to Mastery. Twelve intensive yoga paths.',variant:getCourseVisualVariant('yoga-ttc'),detail:'yogamarga-ttc' as PagePath,action:'yogamarga-ttc' as PagePath,preselect:undefined,meta:'12 Yoga Paths'},{id:'pranamarga-ttc',title:'PranaMarga — Specialized Breathwork TTC',description:'Seven focused breathwork training courses.',variant:getCourseVisualVariant('pranayama'),detail:'pranamarga-ttc' as PagePath,action:'pranamarga-ttc' as PagePath,preselect:undefined,meta:'7 Breathwork Courses'}]},
            {title:'One-on-One Sessions',all:'personal-sessions' as PagePath,items:liveSessions.map(c=>({id:c.id,title:c.title,description:c.description,variant:getCourseVisualVariant(c.visualVariant),detail:c.path,action:'session-booking' as PagePath,preselect:c.id,meta:c.durationAndMode}))},
            {title:'Programs & Sunday Meditation',all:'programs-and-sunday-seva' as PagePath,items:programs.map(c=>({id:c.id,title:c.title,description:c.description,variant:getProgramVisualVariant(c.id,c.title),detail:'programs-and-sunday-seva' as PagePath,action:(c.isComingSoon?'programs-and-sunday-seva':'program-registration') as PagePath,preselect:c.isComingSoon?undefined:c.id,meta:c.scheduleLabel}))}
          ].filter((_,index)=>index===offeringTab).map(group=><OfferingSlider key={group.all} {...group} onNavigate={onNavigate}/>)}
          </div>
        </section>

        {/* DEDICATED SECTION: LIVE GLOBAL CLASS TIMINGS (EST, GMT, CET, AEST & IST) */}
        <GlobalClassTimingsSection onNavigate={onNavigate} />

        {/* SECTION 3: ABOUT THE TEACHER & AUTHENTIC INDIAN LINEAGE */}
        <section
          aria-labelledby="about-lineage-heading"
          className="max-w-7xl mx-auto px-5 lg:px-12 py-16 lg:py-24"
        >
          <div className="bg-surface-container rounded-3xl p-8 lg:p-14 border border-outline-variant/20 shadow-xl relative overflow-hidden">
            <div
              className="absolute -right-24 -bottom-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl bg-surface-container-lowest border border-outline-variant/20">
                  <MasterPracticeVisual
                    variant="awakened-kundalini"
                    fullImage
                    className="h-[440px] w-full"
                    caption="Chandra P Kediya · Awakened Kundalini"
                  />
                  <div className="p-4 bg-surface-container-high text-center">
                    <span className="font-serif text-xl font-semibold text-primary block">
                      Chandra Prakash Kediya
                    </span>
                    <span className="text-[11px] font-bold text-on-surface-variant tracking-wider uppercase">
                      Himalayan Yoga Lineage · Kolkata, India
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
                    Direct From India · Unbroken Contemplative Heritage
                  </span>
                  <h2
                    id="about-lineage-heading"
                    className="font-serif text-3xl lg:text-[40px] font-medium text-on-surface leading-tight"
                  >
                    About the Teacher &amp; Authentic Indian Lineage
                  </h2>
                </div>

                <p className="text-base text-on-surface-variant leading-relaxed">
                  Trained in quiet Himalayan contemplation and guiding from <strong className="text-on-surface font-semibold">Kolkata, India</strong>, <strong className="text-on-surface font-semibold">Chandra Prakash Kediya</strong> bridges scriptural Indian lineage—the <em>Upanishads</em>, <em>Patanjali Yoga Sutras</em>, <em>Hatha Yoga Pradipika</em>, and <em>Shiva Swarodaya</em>—with attentive live online coaching for modern practitioners worldwide.
                </p>

                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Unlike pre-recorded fitness apps or commercialized retreats, every <strong className="text-on-surface font-semibold">Online Yoga Teacher Training from India</strong>, <strong className="text-on-surface font-semibold">Live Online Pranayama Class</strong>, <strong className="text-on-surface font-semibold">Online Kundalini Awakening Course</strong>, and <strong className="text-on-surface font-semibold">Spiritual Energy Healing</strong> session is personally overseen by Chandra ji with clear posture corrections, breath safety, and 9 authored books on Amazon.
                </p>

                <blockquote className="p-5 rounded-xl bg-surface-container-low border border-outline-variant/20 text-primary font-serif text-lg lg:text-xl italic leading-relaxed">
                  “Explore Within. Awaken Within. Transform Within. Authentic Indian yoga never asks you to abandon daily life—it clears inner blockages so clarity and stillness walk with you everywhere.”
                </blockquote>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <AppLink
                    to="introduction-institute"
                    onNavigate={onNavigate}
                    className="px-5 py-3 min-h-[44px] rounded-full bg-surface-container-low border border-primary/25 text-primary text-xs font-semibold hover:bg-surface-container-high transition-all inline-flex items-center gap-2"
                  >
                    <span>Introduction of the Institute</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                  <AppLink
                    to="about-institute"
                    onNavigate={onNavigate}
                    className="px-6 py-3 min-h-[44px] rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-all inline-flex items-center gap-2"
                  >
                    <span>Learn More: Institute</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                  <AppLink
                    to="about-founder"
                    onNavigate={onNavigate}
                    className="px-6 py-3 min-h-[44px] rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-all inline-flex items-center gap-2"
                  >
                    <span>Learn More: Founder</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3B: WHY ATMASAADHAAN & HOW IT WORKS (3 SIMPLE STEPS) */}
        <section
          aria-labelledby="why-atmasaadhaan-heading"
          className="max-w-7xl mx-auto px-5 lg:px-12 pb-16 lg:pb-20 flex flex-col gap-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-surface-container rounded-3xl p-8 border border-outline-variant/25 flex flex-col gap-5">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                Why Seekers Choose AtmaSaadhaan
              </span>
              <h2
                id="why-atmasaadhaan-heading"
                className="font-serif text-3xl font-medium text-on-surface leading-tight"
              >
                Why AtmaSaadhaan
              </h2>
              <ul className="flex flex-col gap-3.5 text-sm text-on-surface-variant leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <span>
                    <strong className="text-on-surface">Authentic Indian Lineage Directly from Kolkata:</strong>{' '}
                    Classical Hatha, Pranayama, Mudrashastra, and Kundalini safety guided live by Chandra Prakash Kediya—never pre-recorded app automation.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-secondary mt-2 shrink-0" />
                  <span>
                    <strong className="text-on-surface">Interactive Alignment in Global Time Zones:</strong>{' '}
                    Small two-way Zoom cohorts scheduled cleanly for EST, GMT, CET, AEST, and IST with full HD video replays.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-tertiary mt-2 shrink-0" />
                  <span>
                    <strong className="text-on-surface">Transparent Enrollment &amp; Ethical Clarity:</strong>{' '}
                    View fees and applicable offers during enrollment.
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 bg-surface-container rounded-3xl p-8 border border-outline-variant/25 flex flex-col gap-5">
              <span className="text-xs font-bold uppercase tracking-widest text-tertiary">
                How It Works · 3 Simple Steps
              </span>
              <h2 className="font-serif text-3xl font-medium text-on-surface leading-tight">
                Begin in Three Simple Steps
              </h2>
              <ol className="flex flex-col gap-4">
                {[
                  {
                    step: '01',
                    title: 'Book a Free Discovery Call or Select Your Program',
                    detail:
                      'Clarify your health background, schedule window, and goals—or enroll directly in TTC, 1-on-1 Healing, 7-Day Mantra, or 51-Day Sadhana.',
                  },
                  {
                    step: '02',
                    title: 'Join Live on Zoom in Your Local Time Zone',
                    detail:
                      'Receive direct WhatsApp/email onboarding with your private Zoom classroom link and bilingual practice support.',
                  },
                  {
                    step: '03',
                    title: 'Integrate Daily with Replays & Certification',
                    detail:
                      'Practice with lifetime HD replays, direct Q&A, and earn verified AtmaSaadhaan certification upon completing your TTC practicum.',
                  },
                ].map((s) => (
                  <li
                    key={s.step}
                    className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/20 flex items-start gap-3.5"
                  >
                    <span className="font-mono text-sm font-bold text-primary bg-primary/15 px-2.5 py-1 rounded-lg shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-on-surface">
                        {s.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mt-0.5">
                        {s.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* SECTION 4: SPIRITUAL BOOKS ON AMAZON */}
        <section className="w-full bg-surface-container-low py-16 lg:py-24 border-y border-outline-variant/15">
          <div className="max-w-7xl mx-auto px-5 lg:px-12 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
                  Published Under Chandra Prakash Kediya on Amazon
                </span>
                <h2 className="font-serif text-3xl lg:text-[40px] font-medium text-on-surface leading-tight">
                  Books by Chandra Prakash Kediya ({BOOKS_CATALOG_SUMMARY.totalPublished} Published)
                </h2>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  {BOOKS_CATALOG_SUMMARY.liveOnAmazon} books live on Amazon and {BOOKS_CATALOG_SUMMARY.goingLiveInDecember} going live in December—covering{' '}
                  <strong className="text-on-surface">Pranashastra: Breath | Bandha | Inner Vision</strong>,{' '}
                  <strong className="text-on-surface">Shatkarma: Accent Path to Enlightenment</strong>, and{' '}
                  <strong className="text-on-surface">Mudrashastra: The Science of Sacred Gestures</strong> ({BOOKS_CATALOG_SUMMARY.mudrashastraPublished} published, {BOOKS_CATALOG_SUMMARY.mudrashastraPendingRelease} pending release).
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('books')}
                  className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
                >
                  View All {books.length} Books
                </button>
                <a
                  href={OFFICIAL_LINKS.amazonBooks}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-secondary text-sm font-semibold flex items-center gap-1.5 self-start md:self-auto transition-colors"
                >
                  <span>Amazon Store (amoz.onl/6E0)</span>
                  <BookOpen className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {books.slice(0, 3).map((book) => (
                <article
                  key={book.id}
                  className="flex flex-col bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 shadow-lg hover:-translate-y-1 transition-transform duration-200"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewBook(book)}
                    className="h-72 bg-surface-container-high relative overflow-hidden flex items-center justify-center p-4 w-full group"
                  >
                    <BookCoverArt
                      book={book}
                      className="group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-surface-container-lowest/90 text-[11px] font-bold text-tertiary">
                      {book.statusBadge || book.tag}
                    </span>
                  </button>

                  <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-1.5 text-secondary text-xs">
                        <Star className="w-3.5 h-3.5 text-secondary" />
                        <span className="font-semibold">
                          {book.reviewsCount}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl lg:text-2xl font-semibold text-on-surface">
                        {book.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {book.description}
                      </p>

                      {book.formats && book.formats.length > 0 && (
                        <BookFormatsGrid
                          formats={book.formats}
                          exchangeRate={rate}
                          compact
                          selectedType={selectedFormatByBook[book.id] || 'kindle-ebook'}
                          onSelectType={(t) =>
                            setSelectedFormatByBook((prev) => ({
                              ...prev,
                              [book.id]: t,
                            }))
                          }
                        />
                      )}
                    </div>

                    <div className="pt-4 flex items-center justify-between gap-3 border-t border-surface-variant/30">
                      <div>
                        <span className="font-serif text-sm font-semibold text-primary block">
                          {book.priceDisplay}
                        </span>
                        <span className="text-[11px] text-secondary font-sans font-semibold block">
                          {book.usdDisplay}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewBook(book)}
                          className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors"
                        >
                          Details
                        </button>
                        <a
                          href={book.amazonUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors flex items-center gap-1.5 whitespace-nowrap"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Amazon</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: PERSONAL SESSIONS, SUNDAY MEDITATION & BLOGS OVERVIEW */}
        <section className="max-w-7xl mx-auto px-5 lg:px-12 py-16 lg:py-24">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                Guided Practice &amp; Wisdom Library
              </span>
              <h2 className="font-serif text-3xl lg:text-[40px] font-medium text-on-surface leading-tight">
                Personal Guidance, Sunday Meditation &amp; Blogs
              </h2>
              <p className="text-base text-on-surface-variant">
                Every pathway of AtmaSaadhaan in one place—explore individualized 1-on-1 consultations, weekly community meditation, and practical yogic essays.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Personal Sessions Summary Card */}
              <article className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 flex flex-col justify-between">
                <div>
                  <MasterPracticeVisual
                    variant="chakra-healing"
                    compact
                    className="h-44 w-full"
                  />
                  <div className="p-7 pb-4 flex flex-col gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      1-on-1 Spiritual Energy Healing &amp; Guidance
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-on-surface">
                      Private Healing &amp; Astrology
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Individualized live online Spiritual Energy Healing (Reiki, Chakra, Sound), Yoga, Live Pranayama, Kundalini Awakening &amp; Lal-Kitab + Vedic Astrology Consultations—scheduled in your EST, GMT, CET, or AEST time zone.
                    </p>
                  </div>
                </div>
                <div className="px-7 py-5 flex flex-wrap gap-2 border-t border-outline-variant/15">
                  <AppLink
                    to="session-booking"
                    onNavigate={onNavigate}
                    className="px-4 py-2 min-h-[44px] rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Book Personal Session</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                  <AppLink
                    to="personal-sessions"
                    onNavigate={onNavigate}
                    className="px-4 py-2 min-h-[44px] rounded-lg bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center"
                  >
                    View All Sessions
                  </AppLink>
                </div>
              </article>

              {/* Sunday Community Meditation Card */}
              <article className="bg-surface-container rounded-2xl overflow-hidden border border-tertiary/25 flex flex-col justify-between">
                <div>
                  <MasterPracticeVisual
                    variant="meditation"
                    compact
                    className="h-44 w-full"
                  />
                  <div className="p-7 pb-4 flex flex-col gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary tabular-nums">
                      Sundays · 8 AM EST · 1 PM GMT · 2 PM CET · 6:30 PM IST
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-on-surface">
                      Sunday Community Meditation
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Weekly live session with <strong className="text-on-surface font-medium">Basic Pranayama, Meditation, Shaktipaath &amp; personal queries for everyone</strong>. Energy exchange is required. Explore the ongoing 51-Day Chakra &amp; Kundalini Sadhana.
                    </p>
                  </div>
                </div>
                <div className="px-7 py-5 flex flex-wrap gap-2 border-t border-outline-variant/15">
                  <AppLink
                    to="program-registration"
                    preselectId="sunday-seva"
                    onNavigate={onNavigate}
                    className="px-4 py-2 min-h-[44px] rounded-lg bg-tertiary text-on-tertiary text-xs font-semibold hover:bg-tertiary-fixed transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Sunday Session Registration</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                  <AppLink
                    to="programs-and-sunday-seva"
                    onNavigate={onNavigate}
                    className="px-4 py-2 min-h-[44px] rounded-lg bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center"
                  >
                    View Programs
                  </AppLink>
                </div>
              </article>

              {/* Blogs & Teachings Summary Card */}
              <article className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 flex flex-col justify-between">
                <div>
                  <MasterPracticeVisual
                    variant="swar-vigyan"
                    compact
                    className="h-44 w-full"
                  />
                  <div className="p-7 pb-4 flex flex-col gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      AtmaSaadhaan Blog · Study Guides
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-on-surface">
                      Blog &amp; Teachings
                    </h3>
                    <ul className="flex flex-col gap-2 text-xs text-on-surface-variant">
                      {blogs.slice(0, 3).map((post) => (
                        <li key={post.id}>
                          <AppLink
                            to="blog"
                            preselectId={post.slug || post.id}
                            onNavigate={onNavigate}
                            className="text-left hover:text-primary transition-colors line-clamp-1 block py-0.5"
                          >
                            · {post.title} ({post.readTime})
                          </AppLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-7 py-5 border-t border-outline-variant/15">
                  <AppLink
                    to="blog"
                    onNavigate={onNavigate}
                    className="px-4 py-2 min-h-[44px] rounded-lg bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-primary-container hover:text-on-primary transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Explore All Blog Articles</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 6: DONATION (PAYMENT GATEWAYS) & SOCIAL CONNECT */}
        <section className="w-full bg-surface-container-low py-16 lg:py-24 border-y border-outline-variant/15">
          <div className="max-w-7xl mx-auto px-5 lg:px-12 flex flex-col gap-12">
            {/* Donation & Payment */}
            <div className="bg-surface-container rounded-3xl p-8 lg:p-10 border border-outline-variant/20 flex flex-col gap-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl flex flex-col gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
                    Donation — AtmaSaadhaan · Voluntary Contributions
                  </span>
                  <h2 className="font-serif text-3xl font-medium text-on-surface">
                    Donate to Educational Content, Books &amp; Community Meditation
                  </h2>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Your voluntary donation helps create educational content, publish spiritual books, and sustain Sunday Community Meditation sessions (6:30 PM IST, where reciprocal energy exchange is required).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('donation-seva')}
                  className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors shrink-0 self-start"
                >
                  Open Donation Page
                </button>
              </div>

              <QuickPaymentPanel
                title="Donate via UPI (INR), PayPal (USD), or Wise ($20+)"
                subtitle="Under $20 USD: UPI only for ₹ INR and PayPal only for foreign currency ($). Contributions of $20 USD or above unlock Wise."
                itemTitle="AtmaSaadhaan Voluntary Seva & Sunday Meditation Support"
                defaultAmountInr={1100}
                compact
                donationRules
              />
            </div>

            {/* Connect Across All Social Channels (Image-Only Icons, No Google Listing Here) */}
            <div className="bg-surface-container rounded-3xl p-8 border border-outline-variant/20 flex flex-col gap-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                    Connect With AtmaSaadhaan
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-on-surface mt-1">
                    Official Channels, WhatsApp &amp; Email
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('contact-us')}
                  className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors self-start"
                >
                  Open Contact Page
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                {SOCIAL_CHANNELS.map((channel) => (
                  <a
                    key={channel.name}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open AtmaSaadhaan on ${channel.name}`}
                    title={channel.name}
                    className="w-16 h-16 rounded-2xl bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/25 hover:border-primary/50 hover:-translate-y-0.5 flex items-center justify-center transition-all shadow-md"
                  >
                    <SocialChannelImage
                      name={channel.name}
                      className="w-10 h-10"
                    />
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-outline-variant/20">
                <a
                  href={OFFICIAL_LINKS.whatsappPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full bg-tertiary text-on-tertiary text-xs font-semibold hover:bg-tertiary-fixed transition-colors inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp {OFFICIAL_LINKS.phonePrimary}</span>
                </a>
                <a
                  href={OFFICIAL_LINKS.whatsappSecondary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-tertiary" />
                  <span>WhatsApp {OFFICIAL_LINKS.phoneSecondary}</span>
                </a>
                <a
                  href={`mailto:${OFFICIAL_LINKS.email}`}
                  className="px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-primary" />
                  <span>{OFFICIAL_LINKS.email}</span>
                </a>
              </div>
            </div>

            {/* International Course & Session Inquiry Form (Web3Forms) */}
            <div
              id="global-inquiry-form"
              className="bg-surface-container rounded-3xl p-8 lg:p-10 border border-outline-variant/20"
            >
              <InquiryWeb3Form
                idPrefix="home-inquiry"
                sourceLabel="Home Page Global Inquiry Form"
                heading="Ask a Question or Request Live Course Guidance"
                subheading="Send us your Full Name, Email, Country / Time Zone, and Course of Interest—whether joining from the USA, UK, Europe, Australia, or India."
                onEnquiryLogged={onEnquiryLogged}
              />
            </div>

            {/* Interactive Google Map on Home Page */}
            <SacredLocationMap
              title="Visit Kolkata Sanctuary or Connect Worldwide"
              onPlaceDetailsSynced={onPlaceDetailsSynced}
            />
          </div>
        </section>

        {/* AI SPIRITUAL COMPANION & GUIDED AUDIO STUDIO */}
        <AiSanctuaryAssistant onNavigate={onNavigate} />

        {/* SECTION 7: WHAT INTERNATIONAL STUDENTS SAY & GOOGLE REVIEWS */}
        <section
          className="max-w-7xl mx-auto px-5 lg:px-12 py-16 lg:py-24"
          aria-labelledby="testimonials-section-heading"
        >
          <div className="flex flex-col gap-12">
            {/* International Students Reflections (USA, UK, Germany, Australia) */}
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
              <span className="text-[11px] font-bold text-primary uppercase tracking-widest">
                Global Sangha Voices · USA · UK · Germany · Australia
              </span>
              <h2
                id="testimonials-section-heading"
                className="font-serif text-3xl lg:text-[40px] font-medium text-on-surface leading-tight"
              >
                What International Students Say
              </h2>
              <p className="text-base text-on-surface-variant">
                Verified reflections from international graduates and seekers across the USA, UK, Germany, and Australia who studied Online Yoga Teacher Training from India, Live Online Pranayama Classes, and Spiritual Energy Healing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {INTERNATIONAL_STUDENT_TESTIMONIALS.map((item) => {
                const avatarTone =
                  item.accent === 'primary'
                    ? 'bg-primary/20 text-primary'
                    : item.accent === 'secondary'
                    ? 'bg-secondary/20 text-secondary'
                    : 'bg-tertiary/20 text-tertiary';

                return (
                  <article
                    key={item.id}
                    className="bg-surface-container rounded-2xl p-6 flex flex-col justify-between gap-6 border border-outline-variant/25 shadow-md"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                          {item.country}
                        </span>
                        <div className="flex items-center gap-0.5 text-secondary" aria-label="Rated 5 stars">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-3 h-3 fill-secondary text-secondary"
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-secondary leading-snug">
                        {item.programTag}
                      </span>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {item.quote}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 pt-4 border-t border-surface-variant/30">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-serif font-semibold text-sm shrink-0 ${avatarTone}`}
                      >
                        {item.initials}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-bold text-on-surface">
                          {item.name}
                        </span>
                        <span className="text-xs text-on-surface-variant leading-snug">
                          {item.roleAndLocation} · {item.country}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* 51-Day Program Student Reflections */}
            <div className="pt-4 border-t border-outline-variant/15 flex flex-col gap-6">
              <div className="text-center max-w-xl mx-auto flex flex-col gap-1">
                <span className="text-[11px] font-bold text-secondary uppercase tracking-widest">
                  51-Day Sadhana Reflections
                </span>
                <h3 className="font-serif text-2xl font-medium text-on-surface">
                  Consistency Over Seven Weeks
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {FIFTY_ONE_DAY_TESTIMONIALS.map((item) => {
                  const avatarTone =
                    item.accent === 'primary'
                      ? 'bg-primary/20 text-primary'
                      : item.accent === 'secondary'
                      ? 'bg-secondary/20 text-secondary'
                      : 'bg-tertiary/20 text-tertiary';

                  return (
                    <article
                      key={item.id}
                      className="bg-surface-container rounded-2xl p-6 flex flex-col justify-between gap-6 border border-outline-variant/20 shadow-md"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                            {item.programTag || '51-Day Program'}
                          </span>
                          <Quote className="w-4 h-4 text-primary/70 shrink-0" />
                        </div>
                        <p className="text-sm text-on-surface-variant leading-relaxed">
                          {item.quote}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 pt-4 border-t border-surface-variant/30">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-serif font-semibold text-sm shrink-0 ${avatarTone}`}
                        >
                          {item.initials}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-on-surface">
                            {item.name}
                          </span>
                          <span className="text-xs text-on-surface-variant">
                            {item.roleAndLocation}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <p className="text-center text-xs text-on-surface-variant/85 max-w-3xl mx-auto">
              Note on realistic expectations: Individual experiences reflect consistent daily practice and supportive instruction; AtmaSaadhaan does not promise guaranteed healing or specific spiritual outcomes.
            </p>

            {/* Live Submitted Student Stories (auto-updates sitewide as soon as any student posts) */}
            {submittedStories.length > 0 && (
              <div className="pt-4 border-t border-outline-variant/15 flex flex-col gap-6">
                <div className="text-center max-w-xl mx-auto flex flex-col gap-1">
                  <span className="text-[11px] font-bold text-tertiary uppercase tracking-widest">
                    Latest Live Student Stories
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-on-surface">
                    Recently Shared by Seekers
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {submittedStories.slice(0, 3).map((item) => {
                    const avatarTone =
                      item.accent === 'primary'
                        ? 'bg-primary/20 text-primary'
                        : item.accent === 'secondary'
                        ? 'bg-secondary/20 text-secondary'
                        : 'bg-tertiary/20 text-tertiary';

                    return (
                      <article
                        key={item.id}
                        className="bg-surface-container rounded-2xl p-6 flex flex-col justify-between gap-6 border border-tertiary/30 shadow-md"
                      >
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary">
                              {item.programTitle}
                            </span>
                            <div className="flex items-center gap-0.5 text-secondary">
                              {Array.from({ length: item.rating }).map((_, idx) => (
                                <Star
                                  key={idx}
                                  className="w-3 h-3 fill-secondary text-secondary"
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-on-surface-variant leading-relaxed">
                            {item.quote}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 pt-4 border-t border-surface-variant/30">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-serif font-semibold text-sm shrink-0 ${avatarTone}`}
                          >
                            {item.initials}
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="text-xs font-bold text-on-surface truncate">
                              {item.name}
                            </span>
                            <span className="text-xs text-on-surface-variant truncate">
                              {item.roleAndLocation}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Verified Google Listing Bar (Auto-synced live via Google Places) */}
            <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-3 pt-4">
              <div className="inline-flex flex-wrap items-center justify-center gap-3 p-3.5 bg-surface-container rounded-2xl border border-primary/30 shadow-md mx-auto">
                <a
                  href={googleListing.placeUri || OFFICIAL_LINKS.googleListing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-surface-container-high hover:text-primary transition-colors"
                >
                  <GoogleMark className="w-4 h-4 shrink-0" />
                  <span className="text-xs font-semibold text-on-surface">
                    Google Listing
                  </span>
                </a>
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center text-secondary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-secondary text-secondary"
                      />
                    ))}
                  </div>
                  <span className="font-serif text-lg font-semibold text-primary leading-none tabular-nums">
                    {googleListing.rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    {googleListing.userRatingCount} Google Reviews · {googleListing.syncSource === 'cached' ? 'Saved count' : 'Synced count'}
                  </span>
                </div>
                <a
                  href={googleListing.reviewsUri || OFFICIAL_LINKS.googleListing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors"
                >
                  <span>View Google Reviews</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={googleListing.writeAReviewUri || OFFICIAL_LINKS.googleListing}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-high border border-outline-variant/25 text-secondary text-xs font-semibold hover:border-primary hover:text-primary transition-colors"
                >
                  <span>Write a Review</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mergeLiveGoogleReviews(
                TESTIMONIALS.map((item) => ({
                  id: item.id,
                  name: item.name,
                  initials: item.initials,
                  roleAndLocation: item.roleAndLocation,
                  programTitle: 'Verified Google 5.0★ Review',
                  category: 'google' as const,
                  cohortOrDate: 'Google Listing',
                  rating: 5,
                  outcome: 'Rated 5.0 out of 5 stars on Google.',
                  quote: item.quote,
                  accent: item.accent,
                  isVerifiedGoogle: true,
                  reviewUri: googleListing.reviewsUri || OFFICIAL_LINKS.googleListing,
                })),
                syncedGoogleReviews
              )
                .slice(0, 6)
                .map((item) => {
                  const avatarTone =
                    item.accent === 'primary'
                      ? 'bg-primary/20 text-primary'
                      : item.accent === 'secondary'
                      ? 'bg-secondary/20 text-secondary'
                      : 'bg-tertiary/20 text-tertiary';

                  return (
                    <article
                      key={item.id}
                      className="bg-surface-container rounded-2xl p-6 flex flex-col justify-between gap-6 border border-outline-variant/20 hover:border-primary/40 shadow-md transition-colors group"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between pb-1">
                          <div className="flex items-center gap-0.5 text-secondary">
                            {Array.from({ length: item.rating }).map((_, i) => (
                              <Star
                                key={i}
                                className="w-3.5 h-3.5 fill-secondary text-secondary"
                              />
                            ))}
                            <span className="ml-1.5 text-xs font-bold text-primary tabular-nums">
                              {item.rating.toFixed(1)}
                            </span>
                          </div>
                          <a
                            href={
                              item.reviewUri ||
                              googleListing.reviewsUri ||
                              OFFICIAL_LINKS.googleListing
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-surface-container-high text-[11px] text-on-surface hover:text-primary transition-colors font-semibold"
                          >
                            <GoogleMark className="w-3.5 h-3.5 shrink-0" />
                            <span>Google Review</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </div>
                        <p className="text-sm text-on-surface-variant leading-relaxed">
                          {item.quote}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 pt-4 border-t border-surface-variant/30">
                        {item.authorPhotoUri ? (
                          <img
                            src={item.authorPhotoUri}
                            alt={item.name}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full object-cover shrink-0 border border-outline-variant/30"
                          />
                        ) : (
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-serif font-semibold text-sm shrink-0 ${avatarTone}`}
                          >
                            {item.initials}
                          </div>
                        )}
                        <div className="flex flex-col min-w-0">
                          {item.authorUri ? (
                            <a
                              href={item.authorUri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-bold text-on-surface hover:text-primary truncate"
                            >
                              {item.name}
                            </a>
                          ) : (
                            <span className="text-xs font-bold text-on-surface truncate">
                              {item.name}
                            </span>
                          )}
                          <span className="text-xs text-on-surface-variant">
                            {item.roleAndLocation}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <AppLink
                to="testimonials"
                onNavigate={onNavigate}
                className="px-6 py-3 min-h-[44px] rounded-full bg-surface-container-high border border-outline-variant/25 text-primary text-xs font-semibold hover:border-primary hover:bg-primary-container hover:text-on-primary transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Read All Student Stories &amp; Share Your Story Live</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </AppLink>
            </div>
          </div>
        </section>

        {/* SECTION 8: FREQUENTLY ASKED QUESTIONS */}
        <FaqSection onNavigate={onNavigate} />

        {/* SECTION 9: MEDICAL DISCLAIMER & FINAL CALL TO ACTION */}
        <section className="max-w-7xl mx-auto px-5 lg:px-12 pb-16 lg:pb-24 flex flex-col gap-8">
          <MedicalDisclaimer />

          <div className="bg-surface-container rounded-3xl p-8 lg:p-12 border border-primary/25 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                Ready to Begin Your Practice?
              </span>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-on-surface leading-tight">
                Start with a Free Discovery Call or Join an Upcoming Global Cohort
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Connect live with Chandra Prakash Kediya to choose your ideal Online Yoga TTC, Live Pranayama window, 7-Day Mantra Immersion, or 1-on-1 Healing Session.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <AppLink
                to="contact-us"
                onNavigate={onNavigate}
                className="px-6 py-3.5 min-h-[44px] rounded-full bg-primary-container text-on-primary text-sm font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Free Discovery Call</span>
              </AppLink>
              <AppLink
                to="ttc-courses"
                onNavigate={onNavigate}
                className="px-6 py-3.5 min-h-[44px] rounded-full bg-surface-container-high border border-outline-variant/30 text-on-surface text-sm font-semibold hover:border-primary hover:text-primary transition-colors inline-flex items-center gap-2"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>
          </div>
        </section>
      </div>

      <BookExcerptModal book={previewBook} onClose={() => setPreviewBook(null)} />
    </div>
  );
};
