import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { PagePath } from '../types';
import {
  getCourseVisualVariant,
  MasterPracticeVisual,
} from './MasterPracticeVisual';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './Breadcrumbs';
import { MedicalDisclaimer } from './MedicalDisclaimer';

interface PersonalSessionsPageProps {
  selectedSessionId?: string;
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

export const PersonalSessionsPage: React.FC<PersonalSessionsPageProps> = ({
  onNavigate,
}) => {
  const { liveSessions } = useExchangeRate();

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-16 flex flex-col gap-10">
      <Breadcrumbs
        items={[{ label: '1-on-1 Healing Sessions' }]}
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

        <AppLink
          to="session-booking"
          preselectId={liveSessions[0].id}
          onNavigate={onNavigate}
          className="px-5 py-2.5 min-h-[44px] rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-2 whitespace-nowrap"
        >
          <span>Open 1-on-1 Session Booking</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </AppLink>
      </div>

      {/* Header with Visual */}
      <section className="bg-surface-container rounded-3xl p-8 lg:p-10 border border-outline-variant/20 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 flex flex-col gap-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
            Spiritual Energy Healing &amp; 1-on-1 Guidance · USD ($)
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
            Private Spiritual Energy Healing &amp; 1-on-1 Sessions
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Individualized 1-on-1 sessions in <strong className="text-on-surface font-semibold">Spiritual Energy Healing</strong> (Reiki, Chakra &amp; Sound Healing), <strong className="text-on-surface font-semibold">Live Online Pranayama Classes</strong>, Meditation, Yoga Nidra, Online Kundalini Awakening mentorship, and <strong className="text-secondary font-semibold">Lal-Kitab &amp; Vedic Astrology Consultations</strong>. All fees are listed clearly in USD ($) and scheduled mutually across EST (New York), GMT (London), CET (Europe), AEST (Sydney), and IST without promising guaranteed medical or spiritual outcomes.
          </p>
        </div>
        <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-primary/25 shadow-lg">
          <MasterPracticeVisual
            variant="awakened-kundalini"
            className="h-56 w-full"
            caption="Private 1-on-1 Guidance · Chandra Prakash Kediya"
          />
        </div>
      </section>

      {/* 9 Personal Sessions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {liveSessions.map((session) => {
          const isAstrology = session.id === 'personal-astrology';
          return (
            <article
              key={session.id}
              className={`bg-surface-container rounded-2xl overflow-hidden border flex flex-col justify-between shadow-md transition-colors ${
                isAstrology
                  ? 'border-secondary/45 hover:border-secondary'
                  : 'border-outline-variant/20 hover:border-primary/40'
              }`}
            >
              <button
                type="button"
                onClick={() => onNavigate(session.path)}
                aria-label={`View ${session.title} details`}
                className="relative w-full block text-left group"
              >
                {session.imageUrl ? <img src={session.imageUrl} alt={session.shortTitle+' private session'} loading="lazy" className="h-44 w-full object-cover" decoding="async"/> : <MasterPracticeVisual
                  variant={getCourseVisualVariant(session.visualVariant)}
                  compact
                  className="h-44 w-full"
                />}
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded bg-surface-container-lowest/90 text-[10px] font-bold uppercase tracking-wider text-primary">
                    {session.shortTitle} · 1-on-1
                  </span>
                  <span className="px-2.5 py-1 rounded bg-surface-container-lowest/90 text-[10px] font-semibold text-secondary">
                    {session.durationAndMode}
                  </span>
                </div>
              </button>

              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate(session.path)}
                    className="text-left group"
                  >
                    <h2 className="font-serif text-2xl font-semibold text-on-surface group-hover:text-primary transition-colors">
                      {session.title}
                    </h2>
                  </button>

                  {isAstrology && (
                    <div className="rounded-xl bg-secondary/10 border border-secondary/30 px-3 py-2 text-xs text-secondary font-semibold">
                      Specializing in Lal-Kitab Astrology &amp; Classical Vedic Astrology (Jyotish) Consultations
                    </div>
                  )}

                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {session.description}
                  </p>

                  <div className="flex flex-col gap-1.5 pt-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      Program Highlights
                    </span>
                    {session.outcomes.map((out) => (
                      <div
                        key={out}
                        className="flex items-start gap-2 text-xs text-on-surface-variant"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-tertiary shrink-0 mt-0.5" />
                        <span>{out}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-1 pt-2 border-t border-outline-variant/15">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                      <Clock className="w-3.5 h-3.5 text-primary" /> No Open Slots · By Appointment Only
                    </span>
                    <p className="text-xs text-on-surface-variant/85">
                      Scheduled mutually after registration · Standard 1-on-1 session fee.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-on-surface-variant block">
                      1-on-1 Tuition (USD Primary)
                    </span>
                    <span className="font-serif text-xl font-semibold text-primary tabular-nums block">
                      {session.usdDisplay}
                    </span>
                    <span className="text-xs text-secondary font-semibold tabular-nums">
                      {session.priceDisplay}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <AppLink
                      to={session.path}
                      onNavigate={onNavigate}
                      className="px-3 py-2 min-h-[44px] rounded-lg text-xs font-semibold bg-surface-container-low text-on-surface-variant hover:text-primary transition-colors inline-flex items-center"
                    >
                      Details
                    </AppLink>
                    <AppLink
                      to="session-booking"
                      preselectId={session.id}
                      onNavigate={onNavigate}
                      className="px-3.5 py-2 min-h-[44px] rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book</span>
                      <ArrowRight className="w-3 h-3" />
                    </AppLink>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <MedicalDisclaimer />
    </div>
  );
};
