import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { CourseItem, PagePath } from '../types';
import { formatInr, formatUsd } from '../utils/pricing';
import {
  getCourseVisualVariant,
  MasterPracticeVisual,
} from './MasterPracticeVisual';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './Breadcrumbs';
import { MedicalDisclaimer } from './MedicalDisclaimer';

interface CourseDetailPageProps {
  course: CourseItem;
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  course,
  onNavigate,
}) => {
  const { rate } = useExchangeRate();
  const [selectedTierId, setSelectedTierId] = useState<string>(
    course.tiers[0].id
  );

  useEffect(() => {
    setSelectedTierId(course.tiers[0].id);
  }, [course.id]);

  const activeTier =
    course.tiers.find((t) => t.id === selectedTierId) || course.tiers[0];

  const tierIndex = Math.max(0, course.tiers.findIndex(t => t.id === activeTier.id));
  const levelBased = course.kicker === 'Level 1–4';
  const ajapa = activeTier.id === 'ajapa-japa';
  const ajapaModules = [
    {moduleNumber:'1',title:'Ajapa Japa foundations',topics:['Natural breath observation','Soham mantra awareness','Comfortable meditation posture']},
    {moduleNumber:'2',title:'Guided practice',topics:['Gentle breath-mantra coordination','Traditional inner awareness','Daily practice journal']},
    {moduleNumber:'3',title:'Teaching and integration',topics:['Guided meditation sequencing','Consent and adaptations','Practice demonstration and assessment']}
  ];
  const selectedModules = ajapa ? ajapaModules : levelBased
    ? course.curriculumModules.filter(m => m.moduleNumber === 'L'+(tierIndex+1))
    : course.curriculumModules.slice(0, Math.max(1, Math.ceil(course.curriculumModules.length * (tierIndex+1) / course.tiers.filter(t=>t.id!=='ajapa-japa').length)));
  const selectedHighlights = ajapa ? ['Soham mantra awareness','Natural breath-mantra coordination','Guided Ajapa Japa practice','Teaching ethics and assessment'] : activeTier.highlights ?? [activeTier.intro,...selectedModules.map(m=>m.title).slice(0,4)];
  const selectedOverview = activeTier.overview ?? (ajapa ? 'Explore classical Ajapa Japa through natural breath awareness, Soham mantra, guided meditation and responsible teaching practice.' : activeTier.intro+' '+course.fullOverview);
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-16 flex flex-col gap-12">
      <Breadcrumbs
        items={[
          { label: 'TTC Courses', path: 'ttc-courses' },
          { label: course.title },
        ]}
        onNavigate={onNavigate}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <AppLink
          to="ttc-courses"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All TTC Courses</span>
        </AppLink>

        <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
          {course.title} · Dedicated Course Guide
        </span>
      </div>

      {/* Course Hero Card with Course-Specific Master Practice Image */}
      <section className="bg-surface-container rounded-3xl p-6 lg:p-10 border border-outline-variant/20 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <div className="rounded-2xl overflow-hidden border border-outline-variant/25 shadow-2xl">
            {["reiki","sound-healing","kundalini-activation","mindfulness","yoga-nidra","swar-vigyan","crystal-healing","akashic-records-and-healing","third-eye-activation","money-reiki","shiva-shakti-reiki","hanuman-reiki","ganesh-reiki","narayan-reiki","pitra-reiki","kundalini-reiki","crystal-reiki","chakra-reiki","angelic-reiki","karuna-reiki","usui-reiki","animal-reiki","elemental-reiki","distance-reiki","trataka","pranic-healing","maha-vidya-reiki","planet-healing-reiki"].includes(course.id) ? <img src={'/images/courses/'+course.id+'.webp'} alt={course.title+' instructor artwork'} className="h-[380px] w-full object-cover" decoding="async" fetchPriority="high"/> : activeTier.id === 'ajapa-japa' || course.yogamarga || course.specialized || course.pranamarga ? <img src={'/images/'+(activeTier.id === 'ajapa-japa' ? 'ajapa-japa' : course.id)+'.jpg'} alt={course.title+' — illustrative training scene'} className="h-[380px] w-full object-cover" decoding="async"/> : <MasterPracticeVisual variant={getCourseVisualVariant(course.id)} className="h-[380px] w-full" caption={course.title+' · Chandra P Kediya'}/>}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold uppercase tracking-widest text-primary">
              {course.kicker}
            </span>
            <span className="text-on-surface-variant/40" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-secondary font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              {course.locationOrMode}
            </span>
            {course.exclusiveTag && (
              <>
                <span className="text-on-surface-variant/40" aria-hidden="true">
                  ·
                </span>
                <span className="text-tertiary font-bold uppercase tracking-wider">
                  {course.exclusiveTag}
                </span>
              </>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-on-surface leading-tight">
            {course.title}
          </h1>

          <p className="text-base text-on-surface-variant leading-relaxed">
            {selectedOverview}
          </p>

          {/* Interactive Hour / Level Tier Drop Box */}
          <div className="flex flex-col gap-3 pt-1">
            <label
              htmlFor={`course-detail-tier-${course.id}`}
              className="text-xs font-bold uppercase tracking-wider text-secondary"
            >
              Select Certification Track / Level
            </label>
            <div className="relative">
              <select
                id={`course-detail-tier-${course.id}`}
                value={activeTier.id}
                onChange={(e) => setSelectedTierId(e.target.value)}
                className="w-full appearance-none pl-4 pr-10 py-3 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm font-semibold text-on-surface focus:outline-none focus:border-primary cursor-pointer"
              >
                {course.tiers.map((tier) => (
                  <option key={tier.id} value={tier.id}>
                    {tier.label} ({tier.duration}) —{' '}
                    {formatUsd(tier.priceUsd, tier.billingPeriod)} /{' '}
                    {formatInr(tier.priceInr, tier.billingPeriod)}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-primary pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {course.tiers.map((tier) => {
                const isSelected = tier.id === activeTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    aria-pressed={isSelected}
                    className={`p-3 rounded-xl text-left border transition-colors ${
                      isSelected
                        ? 'bg-primary-container/20 border-primary text-on-surface'
                        : 'bg-surface-container-low border-outline-variant/20 text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="text-xs font-bold block text-primary">
                      {tier.label}
                    </span>
                    <span className="text-[11px] block mt-0.5 tabular-nums">
                      {tier.duration} · {formatUsd(tier.priceUsd, tier.billingPeriod)} ·{' '}
                      {formatInr(tier.priceInr, tier.billingPeriod)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <section aria-live="polite" className="rounded-xl border border-outline-variant/20 bg-surface-container-low p-4 flex flex-col gap-3">
            <h2 className="font-serif text-xl font-semibold">{activeTier.label} — {course.shortTitle}</h2>
            <p className="text-sm text-on-surface-variant">{selectedOverview}</p>
            <h3 className="text-sm font-bold">Selected training curriculum</h3>
            {selectedModules.map(mod => (
              <div key={mod.moduleNumber}>
                <h4 className="text-sm font-semibold">{mod.title}</h4>
                <ul className="list-disc pl-5 text-sm text-on-surface-variant">
                  {mod.topics.map(topic => <li key={topic}>{topic}</li>)}
                </ul>
              </div>
            ))}
            <h3 className="text-sm font-bold">Program highlights</h3>
            <ul className="list-disc pl-5 text-sm text-on-surface-variant">
              {selectedHighlights.map(h => <li key={h}>{h}</li>)}
            </ul>
            <p className="text-xs text-on-surface-variant">Training duration: {activeTier.duration}</p>
          </section>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {selectedHighlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant/15"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-tertiary" />
                <span>{h}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Enrollment Summary Card (Standard Course Tuition Only) */}
        <div className="lg:col-span-3 bg-surface-container-low rounded-2xl p-5 border border-outline-variant/20 flex flex-col gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary block">
              {activeTier.label} ({activeTier.duration})
            </span>
            <span className="font-serif text-2xl font-semibold text-primary tabular-nums mt-1.5 block">
              {formatUsd(activeTier.priceUsd, activeTier.billingPeriod)}
            </span>
            <span className="text-sm font-semibold text-secondary tabular-nums block">
              {formatInr(activeTier.priceInr, activeTier.billingPeriod)}
            </span>
            <span className="text-[11px] text-on-surface-variant mt-1 block">
              PayPal, Card, Wise &amp; UPI accepted · Live rate ₹{rate}/$1 USD
            </span>
          </div>

          <div className="flex flex-col gap-3 text-xs border-y border-outline-variant/20 py-4">
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-on-surface block">
                  Upcoming Cohort
                </span>
                <span className="text-on-surface-variant">{course.nextCohort}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Award className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-on-surface block">
                  Certification
                </span>
                <span className="text-on-surface-variant">{course.certification}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-on-surface block">
                  Eligibility
                </span>
                <span className="text-on-surface-variant">{course.prerequisites}</span>
              </div>
            </div>
          </div>

          <AppLink
            to="course-registration"
            preselectId={`${course.id}:${activeTier.id}`}
            onNavigate={onNavigate}
            className="w-full py-3.5 px-4 min-h-[44px] rounded-full bg-primary-container text-on-primary font-semibold text-xs hover:bg-secondary-container hover:text-on-secondary-container transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Register &amp; Enrol ({activeTier.label})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </AppLink>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${OFFICIAL_LINKS.phonePrimary.replace(/\s+/g, '')}`}
              className="py-2 px-3 rounded-xl bg-surface-container text-on-surface text-[11px] font-semibold border border-outline-variant/20 hover:border-primary/40 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-primary" />
              <span>Call</span>
            </a>
            <a
              href={OFFICIAL_LINKS.whatsappPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-3 rounded-xl bg-surface-container text-on-surface text-[11px] font-semibold border border-outline-variant/20 hover:border-tertiary/40 flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-tertiary" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Who It Is For, Format/Location, How to Enrol & Realistic Expectations */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6" aria-label="Course Eligibility, Format and Enrolment Guide">
        <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Who It Is For &amp; Prerequisites
          </span>
          <h2 className="font-serif text-xl font-semibold text-on-surface">
            Beginners to Dedicated Teachers
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {course.prerequisites} Practices are taught in progressive tiers ({course.kicker}) so every student moves safely at their own pace without physical strain.
          </p>
        </div>

        <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
            Format &amp; Location Options
          </span>
          <h2 className="font-serif text-xl font-semibold text-on-surface">
            Live Online Global (EST · GMT · CET · AEST) &amp; Kolkata
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Taught live on interactive Zoom timed for the USA (EST), UK (GMT), Europe (CET), Australia (AEST), and India (IST)—with downloadable HD Zoom replays included in every cohort plus direct Q&amp;A with Chandra Prakash Kediya.
          </p>
        </div>

        <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
            How to Enrol &amp; Expectations
          </span>
          <h2 className="font-serif text-xl font-semibold text-on-surface">
            Direct Registration · Grounded Practice
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Select your track above and complete the individual registration form to pay via UPI, PayPal, or Wise. Training builds structured skill and calm awareness without promising guaranteed spiritual or medical outcomes.
          </p>
        </div>
      </section>

      {/* Course Tracks & Hour Certifications Introduction */}
      <section className="flex flex-col gap-6" aria-label="Course Tracks and Certifications">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Course Tracks &amp; Certifications
          </span>
          <h2 className="font-serif text-3xl font-medium text-on-surface mt-1">
            Introduction to {course.title} Levels ({course.kicker})
          </h2>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            course.tiers.length === 1
              ? 'md:grid-cols-1 max-w-2xl'
              : course.tiers.length === 2
              ? 'md:grid-cols-2'
              : course.tiers.length === 3
              ? 'md:grid-cols-3'
              : 'md:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {course.tiers.map((tier) => {
            const isSelected = tier.id === activeTier.id;
            return (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 border flex flex-col justify-between gap-4 transition-colors ${
                  isSelected
                    ? 'bg-surface-container-high border-primary ring-1 ring-primary/35 shadow-lg'
                    : 'bg-surface-container border-outline-variant/20'
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      {tier.duration}
                    </span>
                    {isSelected && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-tertiary">
                        Selected Track
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-on-surface">
                    {tier.label}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {tier.intro}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between gap-3">
                  <div>
                    <span className="font-serif text-lg font-semibold text-primary tabular-nums block">
                      {formatUsd(tier.priceUsd, tier.billingPeriod)}
                    </span>
                    <span className="text-xs font-semibold text-secondary tabular-nums block">
                      {formatInr(tier.priceInr, tier.billingPeriod)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('course-registration', `${course.id}:${tier.id}`)
                    }
                    className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>Register</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curriculum Syllabus */}
      <section className="flex flex-col gap-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Sacred Curriculum
          </span>
          <h2 className="font-serif text-3xl font-medium text-on-surface mt-1">
            Structured Path of Mastery
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {selectedModules.map((mod) => (
            <div
              key={mod.moduleNumber}
              className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-4"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-primary tabular-nums">
                  {mod.moduleNumber}.
                </span>
                <h3 className="font-serif text-xl font-semibold text-on-surface">
                  {mod.title}
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5">
                {mod.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 text-sm text-on-surface-variant"
                  >
                    <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <MedicalDisclaimer />
    </div>
  );
};
