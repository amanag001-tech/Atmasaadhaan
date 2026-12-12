import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  MapPin,
} from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { PagePath } from '../types';
import { formatInr, formatUsd } from '../utils/pricing';
import {
  getCourseVisualVariant,
  MasterPracticeVisual,
} from './MasterPracticeVisual';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './Breadcrumbs';
import { MedicalDisclaimer } from './MedicalDisclaimer';

interface TtcCoursesPageProps {
  specializedOnly?: boolean;
  yogamargaOnly?: boolean;
  pranamargaOnly?: boolean;
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

export const TtcCoursesPage: React.FC<TtcCoursesPageProps> = ({
  onNavigate, specializedOnly = false, yogamargaOnly = false, pranamargaOnly = false,
}) => {
  const { rate, liveCourses } = useExchangeRate();
  const [selectedTierByCourse, setSelectedTierByCourse] = useState<
    Record<string, string>
  >(() =>
    Object.fromEntries(liveCourses.map((c) => [c.id, c.tiers[0].id]))
  );

  const pranaCourses=liveCourses.filter(c=>c.pranamarga);
  const [pranaId,setPranaId]=useState('nadi-shodhana-yttc');
  const selectedPrana=pranaCourses.find(c=>c.id===pranaId)||pranaCourses[0];
  const margaCourses = liveCourses.filter(c=>c.yogamarga);
  const [margaId,setMargaId]=useState('hatha-yttc');
  const selectedMarga=margaCourses.find(c=>c.id===margaId)||margaCourses[0];
  const specializations = liveCourses.filter(c=>c.specialized);
  const [specializationId,setSpecializationId]=useState('multidisciplinary-yttc');
  const selectedSpecialization=specializations.find(c=>c.id===specializationId)||specializations[0];
  const handleOpenCourse = (courseId: string) => {
    const target = liveCourses.find((c) => c.id === courseId);
    if (target) {
      onNavigate(target.path);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-16 flex flex-col gap-10">
      <Breadcrumbs
        items={[{ label: 'All TTC Courses' }]}
        onNavigate={onNavigate}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <AppLink
          to="home"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Awakening Portal</span>
        </AppLink>

        <div className="flex flex-wrap items-center gap-3">
          {/* Quick Jump Dropbox to Open Any Single Course Page */}
          <div className="relative">
            <select
              aria-label="Jump to any TTC Course"
              value=""
              onChange={(e) => {
                if (e.target.value) handleOpenCourse(e.target.value);
              }}
              className="appearance-none pl-4 pr-9 py-2.5 min-h-[44px] rounded-full bg-surface-container border border-outline-variant/30 text-xs font-semibold text-on-surface focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="">All TTC Courses (Select Course)</option>
              {liveCourses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title} ({c.kicker})
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-primary pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
          </div>

          <AppLink
            to="course-registration"
            preselectId={liveCourses[0].id}
            onNavigate={onNavigate}
            className="px-5 py-2.5 min-h-[44px] rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5"
          >
            <span>Open Course Registration Form</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </AppLink>
        </div>
      </div>

      {/* Header with Visual Banner */}
      <section className="bg-surface-container rounded-3xl p-8 lg:p-10 border border-outline-variant/20 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 flex flex-col gap-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
            Online Yoga Teacher Training from India · USA · UK · Europe · Australia
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
            {pranamargaOnly ? 'PranaMarga — Specialized Breathwork TTC' : yogamargaOnly ? 'YogaMarga — The Twelve Paths of Yoga TTC' : 'Online Yoga Teacher Training from India & Specialized & Foundational Training'}
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Study authentic Indian yoga lineage live on Zoom—including Yoga TTC, Live Online Pranayama Classes, Online Kundalini Awakening Course tracks, Meditation, and Spiritual Energy Healing. Use any course dropdown below to compare hours and levels. Tuition is clearly listed in USD ($) with live INR conversion (₹{rate}/$1 USD) and PayPal, Card, or Wise checkout.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5 text-secondary font-semibold">
              <Award className="w-4 h-4" />
              <span>AtmaSaadhaan Certified Teacher Credentials</span>
            </span>
            <span>·</span>
            <span>Live Online (EST · GMT · CET · AEST) &amp; Kolkata</span>
            <span>·</span>
            <span>50hr – 500hr &amp; Level 1 – Grand Master</span>
          </div>
        </div>
        <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-primary/25 shadow-lg">
          {pranamargaOnly ? <img src="/images/pranamarga-ttc.jpg" alt="PranaMarga breathwork training" className="w-full h-56 object-cover"/> : yogamargaOnly ? <img src="/images/yogamarga-ttc.jpg" alt="YogaMarga twelve paths of yoga" className="w-full h-56 object-cover" /> : <MasterPracticeVisual
            variant="yoga-ttc"
            className="h-56 w-full"
            caption="Yoga Teacher Training · Chandra P Kediya"
          />}
        </div>
      </section>

      {/* 11 TTC Courses Grid with Interactive Drop Box Selector for Every Course */}

      {[specializedOnly].map(specialized=><section key={String(specialized)} className="flex flex-col gap-5"><h2 className="font-serif text-3xl">{pranamargaOnly?'Specialized Breathwork Training':yogamargaOnly?'The Twelve Paths of Yoga':specialized?'Specialized Yoga Teacher Training':'Foundational & Advanced Teacher Training'}</h2><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {liveCourses.filter(c=>pranamargaOnly ? c.pranamarga : yogamargaOnly ? c.yogamarga : !c.pranamarga && !c.yogamarga && Boolean(c.specialized)===specialized).map((course) => {
          const activeTierId =
            selectedTierByCourse[course.id] || course.tiers[0].id;
          const activeTier =
            course.tiers.find((t) => t.id === activeTierId) || course.tiers[0];

          const accentText =
            course.accent === 'primary'
              ? 'text-primary'
              : course.accent === 'secondary'
              ? 'text-secondary'
              : 'text-tertiary';

          const tierIndex = Math.max(0, course.tiers.findIndex(t => t.id === activeTier.id));
          const isAjapa = activeTier.id === 'ajapa-japa';
          const cardDescription = activeTier.overview ?? activeTier.intro ?? course.description;
          const cardHighlights = isAjapa ? ['Natural breath observation','Soham mantra awareness','Guided Ajapa Japa practice','Teaching demonstration and assessment'] : activeTier.highlights ?? [
            activeTier.intro,
            ...course.curriculumModules.slice(Math.floor(tierIndex * course.curriculumModules.length / course.tiers.length), Math.max(1, Math.ceil((tierIndex+1)*course.curriculumModules.length/course.tiers.length))).map(m=>m.title).slice(0,3)
          ];
          const selectId = `ttc-tier-select-${course.id}`;

          return (
            <article
              key={course.id}
              className="flex flex-col bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 shadow-md transition-colors hover:border-primary/40"
            >
              <button
                type="button"
                onClick={() => onNavigate(course.path)}
                aria-label={`View ${course.title} details and syllabus`}
                className="relative w-full block text-left group"
              >
                {["reiki","sound-healing","kundalini-activation","mindfulness","yoga-nidra","swar-vigyan","crystal-healing","akashic-records-and-healing","third-eye-activation","money-reiki","shiva-shakti-reiki","hanuman-reiki","ganesh-reiki","narayan-reiki","pitra-reiki","kundalini-reiki","crystal-reiki","chakra-reiki","angelic-reiki","karuna-reiki","usui-reiki","animal-reiki","elemental-reiki","distance-reiki","trataka","pranic-healing","maha-vidya-reiki","planet-healing-reiki"].includes(course.id) ? <img src={'/images/courses/'+course.id+'.webp'} alt={course.title+' instructor artwork'} loading="lazy" decoding="async" className="h-44 w-full object-cover"/> : activeTier.id === 'ajapa-japa' ? <img src="/images/ajapa-japa.jpg" alt="Ajapa Japa meditation" className="h-44 w-full object-cover" loading="lazy"/> : (course.specialized || course.yogamarga || course.pranamarga) ? <img src={'/images/'+course.id+'.jpg'} alt={course.title+' — illustrative yoga training scene'} loading="lazy" decoding="async" className="h-44 w-full object-cover"/> : <MasterPracticeVisual variant={getCourseVisualVariant(course.id)} compact className="h-44 w-full"/>}
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded bg-surface-container-lowest/90 text-[10px] font-bold uppercase tracking-wider text-primary">
                    {course.shortTitle}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-surface-container-lowest/90 text-[10px] font-semibold text-secondary">
                    {course.kicker}
                  </span>
                </div>
              </button>

              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                    <span className={`font-bold uppercase tracking-wide ${accentText}`}>
                      {course.kicker}
                    </span>
                    <span className="flex items-center gap-1 text-on-surface-variant font-medium whitespace-nowrap shrink-0">
                      <MapPin className="w-3.5 h-3.5 text-secondary" />
                      <span>{course.locationOrMode}</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(course.path)}
                    className="text-left group"
                  >
                    <h2 className="font-serif text-2xl font-semibold text-on-surface group-hover:text-primary transition-colors">
                      {course.title}
                    </h2>
                  </button>

                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {cardDescription}
                  </p>

                  {/* Interactive Certification Drop Box */}
                  <div className="pt-1 flex flex-col gap-1.5">
                    <label
                      htmlFor={selectId}
                      className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant"
                    >
                      {course.yogamarga ? 'Intensive Training' : 'Select Level / Hours'} ({activeTier.duration})
                    </label>
                    <div className="relative">
                      <select
                        id={selectId}
                        aria-label={`Select level or hours for ${course.title}`}
                        value={activeTier.id}
                        onChange={(e) =>
                          setSelectedTierByCourse((prev) => ({
                            ...prev,
                            [course.id]: e.target.value,
                          }))
                        }
                        className="w-full appearance-none pl-3.5 pr-9 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs font-semibold text-on-surface focus:outline-none focus:border-primary cursor-pointer"
                      >
                        {course.tiers.map((tier) => (
                          <option key={tier.id} value={tier.id}>
                            {tier.label} — {formatUsd(tier.priceUsd, tier.billingPeriod)} ({formatInr(tier.priceInr, tier.billingPeriod)})
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-primary pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="pt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-on-surface-variant">
                    {cardHighlights.map((h) => (
                      <span key={h} className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-tertiary" />
                        <span>{h}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-surface-variant/30 flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-on-surface-variant block">
                      {activeTier.label}
                    </span>
                    <span className="font-serif text-xl font-semibold text-primary tabular-nums block leading-tight mt-0.5">
                      {formatUsd(activeTier.priceUsd, activeTier.billingPeriod)}
                    </span>
                    <span className="text-xs text-secondary font-semibold tabular-nums block">
                      {formatInr(activeTier.priceInr, activeTier.billingPeriod)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <AppLink
                      to={course.path}
                      onNavigate={onNavigate}
                      className="px-3 py-2 min-h-[44px] rounded-lg text-xs font-semibold bg-surface-container-low text-on-surface-variant hover:text-primary transition-colors inline-flex items-center gap-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </AppLink>
                    <AppLink
                      to="course-registration"
                      preselectId={`${course.id}:${activeTier.id}`}
                      onNavigate={onNavigate}
                      className="px-3.5 py-2 min-h-[44px] rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <span>Enroll</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </AppLink>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      {!specializedOnly && !yogamargaOnly && !pranamargaOnly && selectedSpecialization && <article className="flex flex-col bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 shadow-md">
        <AppLink to="specialized-yoga-ttc" onNavigate={onNavigate}><img key={selectedSpecialization.id} src={'/images/'+selectedSpecialization.id+'.jpg'} alt={selectedSpecialization.title+" — instructor illustration"} loading="lazy" decoding="async" className="h-44 w-full object-cover"/></AppLink>
        <div className="p-6 flex flex-col gap-4 flex-1">
          <h2 className="font-serif text-2xl font-semibold">Specialized Yoga TTC</h2>
          <p className="text-sm text-on-surface-variant">Choose from ten focused yoga teacher training disciplines.</p>
          <label htmlFor="specialized-course-select" className="text-xs font-bold uppercase tracking-wide">Select Specialization</label>
          <div className="relative"><select id="specialized-course-select" value={selectedSpecialization.id} onChange={e=>setSpecializationId(e.target.value)} className="w-full appearance-none pl-3.5 pr-9 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs font-semibold">
            {specializations.map(c=><option key={c.id} value={c.id}>{c.title} — {formatUsd(c.tiers[0].priceUsd)} ({formatInr(c.tiers[0].priceInr)})</option>)}
          </select><ChevronDown className="w-4 h-4 text-primary pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"/></div>
          <p className="text-sm">{selectedSpecialization.description}</p><button type="button" className="self-start text-xs font-semibold text-primary underline" onClick={async()=>{const url='https://atmasaadhaan.com/'+selectedSpecialization.id;try{if(navigator.share){await navigator.share({title:selectedSpecialization.title+' | AtmaSaadhaan',url});}else{await navigator.clipboard.writeText(url);window.alert('Course link copied.');}}catch{/* User cancelled or sharing unavailable. */}}}>Share this course</button>
          <div className="mt-auto pt-4 border-t border-outline-variant/25 flex flex-wrap items-center justify-between gap-3"><div><span className="font-serif text-xl text-primary font-semibold">{formatUsd(selectedSpecialization.tiers[0].priceUsd)}</span><span className="block text-xs text-secondary">{formatInr(selectedSpecialization.tiers[0].priceInr)}</span></div><div className="flex gap-2"><AppLink to={selectedSpecialization.path} onNavigate={onNavigate} className="px-3 py-2 rounded-lg bg-surface-container-low text-xs font-semibold">Details</AppLink><AppLink to="course-registration" preselectId={selectedSpecialization.id+':'+selectedSpecialization.tiers[0].id} onNavigate={onNavigate} className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold">Enroll →</AppLink></div></div>
          <AppLink to="specialized-yoga-ttc" onNavigate={onNavigate} className="text-xs text-primary font-semibold">View all specializations →</AppLink>
        </div>
      </article>}
      {!specializedOnly && !yogamargaOnly && !pranamargaOnly && selectedMarga && <article className="flex flex-col bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 shadow-md">
        <AppLink to="yogamarga-ttc" onNavigate={onNavigate}><img src={'/images/'+selectedMarga.id+'.jpg'} alt="YogaMarga — The Twelve Paths of Yoga TTC — instructor illustration" loading="lazy" decoding="async" className="h-44 w-full object-cover"/></AppLink>
        <div className="p-6 flex flex-col gap-4 flex-1">
          <h2 className="font-serif text-2xl font-semibold">YogaMarga — The Twelve Paths of Yoga TTC</h2>
          <p className="text-sm text-on-surface-variant">From Zero Knowledge to Mastery · 12 intensive yoga paths.</p>
          <label htmlFor="marga-course-select" className="text-xs font-bold uppercase tracking-wide">Select Yoga Path</label>
          <div className="relative"><select id="marga-course-select" value={selectedMarga.id} onChange={e=>setMargaId(e.target.value)} className="w-full appearance-none pl-3.5 pr-9 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs font-semibold">
            {margaCourses.map(c=><option key={c.id} value={c.id}>{c.title} — {formatUsd(c.tiers[0].priceUsd)} ({formatInr(c.tiers[0].priceInr)})</option>)}
          </select><ChevronDown className="w-4 h-4 text-primary pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"/></div>
          <p className="text-sm">{selectedMarga.description}</p><button type="button" className="self-start text-xs font-semibold text-primary underline" onClick={async()=>{const url='https://atmasaadhaan.com/'+selectedMarga.id;try{if(navigator.share){await navigator.share({title:selectedMarga.title+' | AtmaSaadhaan',url});}else{await navigator.clipboard.writeText(url);window.alert('Course link copied.');}}catch{/* User cancelled or sharing unavailable. */}}}>Share this course</button>
          <div className="mt-auto pt-4 border-t border-outline-variant/25 flex flex-wrap items-center justify-between gap-3"><div><span className="font-serif text-xl text-primary font-semibold">{formatUsd(selectedMarga.tiers[0].priceUsd)}</span><span className="block text-xs text-secondary">{formatInr(selectedMarga.tiers[0].priceInr)}</span></div><div className="flex gap-2"><AppLink to={selectedMarga.path} onNavigate={onNavigate} className="px-3 py-2 rounded-lg bg-surface-container-low text-xs font-semibold">Details</AppLink><AppLink to="course-registration" preselectId={selectedMarga.id+':'+selectedMarga.tiers[0].id} onNavigate={onNavigate} className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold">Enroll →</AppLink></div></div>
          <AppLink to="yogamarga-ttc" onNavigate={onNavigate} className="text-xs text-primary font-semibold">View all yoga paths →</AppLink>
        </div>
      </article>}
      {!specializedOnly && !yogamargaOnly && !pranamargaOnly && selectedPrana && <article className="flex flex-col bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 shadow-md">
        <AppLink to="pranamarga-ttc" onNavigate={onNavigate}><img src={'/images/'+selectedPrana.id+'.jpg'} alt="PranaMarga — Specialized Breathwork TTC — instructor illustration" loading="lazy" decoding="async" className="h-44 w-full object-cover"/></AppLink>
        <div className="p-6 flex flex-col gap-4 flex-1">
          <h2 className="font-serif text-2xl font-semibold">PranaMarga — Specialized Breathwork TTC</h2>
          <p className="text-sm text-on-surface-variant">Seven focused breathwork teacher training courses.</p>
          <label htmlFor="prana-course-select" className="text-xs font-bold uppercase tracking-wide">Select Yoga Path</label>
          <div className="relative"><select id="prana-course-select" value={selectedPrana.id} onChange={e=>setPranaId(e.target.value)} className="w-full appearance-none pl-3.5 pr-9 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/30 text-xs font-semibold">
            {pranaCourses.map(c=><option key={c.id} value={c.id}>{c.title} — {formatUsd(c.tiers[0].priceUsd)} ({formatInr(c.tiers[0].priceInr)})</option>)}
          </select><ChevronDown className="w-4 h-4 text-primary pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"/></div>
          <p className="text-sm">{selectedPrana.description}</p><button type="button" className="self-start text-xs font-semibold text-primary underline" onClick={async()=>{const url='https://atmasaadhaan.com/'+selectedPrana.id;try{if(navigator.share){await navigator.share({title:selectedPrana.title+' | AtmaSaadhaan',url});}else{await navigator.clipboard.writeText(url);window.alert('Course link copied.');}}catch{/* User cancelled or sharing unavailable. */}}}>Share this course</button>
          <div className="mt-auto pt-4 border-t border-outline-variant/25 flex flex-wrap items-center justify-between gap-3"><div><span className="font-serif text-xl text-primary font-semibold">{formatUsd(selectedPrana.tiers[0].priceUsd)}</span><span className="block text-xs text-secondary">{formatInr(selectedPrana.tiers[0].priceInr)}</span></div><div className="flex gap-2"><AppLink to={selectedPrana.path} onNavigate={onNavigate} className="px-3 py-2 rounded-lg bg-surface-container-low text-xs font-semibold">Details</AppLink><AppLink to="course-registration" preselectId={selectedPrana.id+':'+selectedPrana.tiers[0].id} onNavigate={onNavigate} className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold">Enroll →</AppLink></div></div>
          <AppLink to="pranamarga-ttc" onNavigate={onNavigate} className="text-xs text-primary font-semibold">View all breathwork courses →</AppLink>
        </div>
      </article>}
      </div></section>)}

      <MedicalDisclaimer />
    </div>
  );
};
