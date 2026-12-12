import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  UserCheck,
} from 'lucide-react';
import { PagePath, SessionItem } from '../types';
import {
  getCourseVisualVariant,
  MasterPracticeVisual,
} from './MasterPracticeVisual';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './Breadcrumbs';
import { MedicalDisclaimer } from './MedicalDisclaimer';

interface PersonalSessionDetailPageProps {
  session: SessionItem;
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

export const PersonalSessionDetailPage: React.FC<
  PersonalSessionDetailPageProps
> = ({ session, onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-16 flex flex-col gap-12">
      <Breadcrumbs
        items={[
          { label: '1-on-1 Healing Sessions', path: 'personal-sessions' },
          { label: session.title },
        ]}
        onNavigate={onNavigate}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <AppLink
          to="personal-sessions"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All 1-on-1 Personal Sessions</span>
        </AppLink>

        <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
          {session.title} · Private 1-on-1 Pathway
        </span>
      </div>

      {/* Hero Section */}
      <section className="bg-surface-container rounded-3xl p-6 lg:p-10 border border-outline-variant/20 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <div className="rounded-2xl overflow-hidden border border-outline-variant/25 shadow-2xl">
            {session.imageUrl ? <img src={session.imageUrl} alt={session.shortTitle+' private session'} fetchPriority="high" className="h-[380px] w-full object-cover" decoding="async"/> : <MasterPracticeVisual
              variant={getCourseVisualVariant(session.visualVariant)}
              className="h-[380px] w-full"
              caption={`${session.shortTitle} · 1-on-1 Guidance`}
            />}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold uppercase tracking-widest text-primary">
              {session.durationAndMode}
            </span>
            <span className="text-on-surface-variant/40" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-secondary font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              Live Online (EST · GMT · CET · AEST) &amp; Kolkata
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-on-surface leading-tight">
            {session.title}
          </h1>

          <p className="text-base text-on-surface-variant leading-relaxed">
            {session.fullOverview}
          </p>

          {session.id === 'personal-astrology' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl bg-surface-container-low border border-secondary/35 p-4 flex flex-col gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                  Lal-Kitab Astrology Consultations
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Karmic house analysis, planetary debt (Rin) diagnostics, and simple, practical everyday Upay remedies rooted in authentic Lal-Kitab principles.
                </p>
              </div>
              <div className="rounded-xl bg-surface-container-low border border-primary/35 p-4 flex flex-col gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  Vedic Astrology (Jyotish) Consultations
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Comprehensive Janma Kundali, Lagna, Nakshatra, Transit, and Vimshottari Mahadasha timing paired with balanced Vedic mantra &amp; Swar Vigyan guidance.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              Program Details &amp; What You Receive
            </span>
            {session.outcomes.map((outcome) => (
              <div
                key={outcome}
                className="flex items-start gap-2.5 text-sm text-on-surface-variant"
              >
                <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <span>{outcome}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Card (No Open Slots · Mutual Appointment) */}
        <div className="lg:col-span-3 bg-surface-container-low rounded-2xl p-5 border border-outline-variant/20 flex flex-col gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary block">
              Standard 1-on-1 Tuition (USD)
            </span>
            <span className="font-serif text-3xl font-semibold text-primary tabular-nums mt-1 block">
              {session.usdDisplay}
            </span>
            <span className="text-sm font-semibold text-secondary tabular-nums block">
              {session.priceDisplay}
            </span>
          </div>

          <div className="flex flex-col gap-3 text-xs border-y border-outline-variant/20 py-4">
            <div className="flex items-start gap-2">
              <UserCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-on-surface block">
                  Guide &amp; Facilitator
                </span>
                <span className="text-on-surface-variant">{session.facilitator}</span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-on-surface block">
                  Mutual Global Time Zone Booking
                </span>
                <p className="text-on-surface-variant mt-1 leading-relaxed">
                  Private 1-on-1 sessions are coordinated personally in your local time zone (EST, GMT, CET, AEST, or IST) via WhatsApp or Email after registration. Guided Spiritual Energy Healing and contemplative education never promise guaranteed outcomes.
                </p>
              </div>
            </div>
          </div>

          <AppLink
            to="session-booking"
            preselectId={session.id}
            onNavigate={onNavigate}
            className="w-full py-3.5 px-4 min-h-[44px] rounded-full bg-primary-container text-on-primary font-semibold text-xs hover:bg-secondary-container hover:text-on-secondary-container transition-colors flex items-center justify-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book 1-on-1 Session</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </AppLink>
        </div>
      </section>

      <MedicalDisclaimer />
    </div>
  );
};
