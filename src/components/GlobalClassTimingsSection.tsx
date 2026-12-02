import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Clock,
  Globe,
  Video,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { PagePath } from '../types';

interface GlobalClassTimingsSectionProps {
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

type FocusZone = 'all' | 'est' | 'gmt' | 'cet' | 'aest';

interface GlobalTimingRow {
  id: string;
  program: string;
  audienceWindow: string;
  cadence: string;
  ist: string;
  est: string;
  gmt: string;
  cet: string;
  aest: string;
  actionPath: PagePath;
  preselectId?: string;
  actionLabel: string;
}

const ZONE_FILTERS: { id: FocusZone; label: string; city: string }[] = [
  { id: 'all', label: 'All Time Zones', city: 'Global View' },
  { id: 'est', label: 'EST (New York)', city: 'USA / Canada' },
  { id: 'gmt', label: 'GMT (London)', city: 'United Kingdom' },
  { id: 'cet', label: 'CET (Europe)', city: 'Berlin / Paris' },
  { id: 'aest', label: 'AEST (Sydney)', city: 'Australia' },
];

const GLOBAL_TIMING_ROWS: GlobalTimingRow[] = [
  {
    id: 'ttc-us-eu',
    program: 'Online Yoga Teacher Training from India (200–500hr)',
    audienceWindow: 'Americas Morning · UK & Europe Afternoon',
    cadence: 'Mon–Fri Live Zoom + HD Replay',
    ist: '7:30 PM IST',
    est: '9:00 AM EST',
    gmt: '2:00 PM GMT',
    cet: '3:00 PM CET',
    aest: '12:00 AM (+1)',
    actionPath: 'course-registration',
    preselectId: 'yoga-ttc:200hr',
    actionLabel: 'Enroll ($559)',
  },
  {
    id: 'pranayama-eu-au',
    program: 'Live Online Pranayama Classes & Hatha Alignment',
    audienceWindow: 'UK & Europe Morning · Australia Evening',
    cadence: 'Weekday Cohorts + Full Replays',
    ist: '12:30 PM IST',
    est: '2:00 AM (Replay)',
    gmt: '7:00 AM GMT',
    cet: '8:00 AM CET',
    aest: '5:00 PM AEST',
    actionPath: 'pranayama',
    actionLabel: 'View Track ($399+)',
  },
  {
    id: 'kundalini-us-au',
    program: 'Online Kundalini Awakening Course (KAP) & Yoga Nidra',
    audienceWindow: 'USA Evening · Australia Morning',
    cadence: 'Guided Practice + Live Q&A',
    ist: '5:30 AM IST',
    est: '7:00 PM (Prev Eve)',
    gmt: '12:00 AM (Replay)',
    cet: '1:00 AM (Replay)',
    aest: '10:00 AM AEST',
    actionPath: 'kundalini-activation',
    actionLabel: 'View Track ($599+)',
  },
  {
    id: 'sunday-meditation',
    program: 'Sunday Community Meditation (Energy Exchange Required)',
    audienceWindow: 'Weekly Global Sangha Gathering',
    cadence: 'Every Sunday · Live Interactive Zoom',
    ist: '6:30 PM IST',
    est: '8:00 AM EST',
    gmt: '1:00 PM GMT',
    cet: '2:00 PM CET',
    aest: '11:00 PM AEST',
    actionPath: 'program-registration',
    preselectId: 'sunday-seva',
    actionLabel: 'Join ($11 Sugg.)',
  },
  {
    id: 'healing-1on1',
    program: 'Spiritual Energy Healing & Lal-Kitab Astrology (1-on-1)',
    audienceWindow: 'USA, UK, Europe & Australia Private Slots',
    cadence: 'Mutually Coordinated (6 AM–10:30 PM IST)',
    ist: '6:00 AM–10:30 PM',
    est: '7:30 PM–12:00 PM',
    gmt: '6:00 AM–5:00 PM',
    cet: '7:00 AM–6:00 PM',
    aest: '10:30 AM–9:00 PM',
    actionPath: 'session-booking',
    preselectId: 'personal-reiki',
    actionLabel: 'Book ($32+ USD)',
  },
];

export const GlobalClassTimingsSection: React.FC<
  GlobalClassTimingsSectionProps
> = ({ onNavigate }) => {
  const [focusZone, setFocusZone] = useState<FocusZone>('all');

  const zoneColClass = (zone: Exclude<FocusZone, 'all'>) =>
    focusZone === zone
      ? 'bg-primary/12 text-primary font-bold border-primary/30'
      : 'text-on-surface font-medium';

  return (
    <section
      id="global-class-timings"
      aria-labelledby="global-timings-heading"
      className="max-w-7xl mx-auto px-5 lg:px-12 py-16 lg:py-20"
    >
      <div className="bg-surface-container rounded-3xl p-6 sm:p-10 lg:p-12 border border-outline-variant/25 shadow-xl flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="text-[11px] font-bold text-primary uppercase tracking-widest inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>USA · UK · Europe · Australia · India</span>
            </span>
            <h2
              id="global-timings-heading"
              className="font-serif text-3xl lg:text-[40px] font-medium text-on-surface leading-tight"
            >
              Live Global Class Timings
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Every live class streams directly from Kolkata, India via two-way interactive Zoom—scheduled across practical morning and evening windows in EST (New York), GMT (London), CET (Europe), and AEST (Sydney) alongside IST.
            </p>
          </div>

          <div
            role="group"
            aria-label="Highlight your local time zone"
            className="flex flex-wrap gap-2"
          >
            {ZONE_FILTERS.map((zone) => {
              const active = focusZone === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFocusZone(zone.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-primary-container text-on-primary border-primary'
                      : 'bg-surface-container-low text-on-surface-variant border-outline-variant/25 hover:text-on-surface hover:border-primary/40'
                  }`}
                >
                  {zone.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Timetable */}
        <div className="hidden lg:block overflow-x-auto rounded-2xl border border-outline-variant/20 bg-surface-container-low">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/25 text-[11px] uppercase tracking-wider text-on-surface-variant bg-surface-container-high/50">
                <th scope="col" className="py-4 px-5 font-bold">
                  Course / Live Practice
                </th>
                <th
                  scope="col"
                  className={`py-4 px-4 font-bold tabular-nums transition-colors ${
                    focusZone === 'est' ? 'text-primary bg-primary/10' : ''
                  }`}
                >
                  EST (New York)
                </th>
                <th
                  scope="col"
                  className={`py-4 px-4 font-bold tabular-nums transition-colors ${
                    focusZone === 'gmt' ? 'text-primary bg-primary/10' : ''
                  }`}
                >
                  GMT (London)
                </th>
                <th
                  scope="col"
                  className={`py-4 px-4 font-bold tabular-nums transition-colors ${
                    focusZone === 'cet' ? 'text-primary bg-primary/10' : ''
                  }`}
                >
                  CET (Europe)
                </th>
                <th
                  scope="col"
                  className={`py-4 px-4 font-bold tabular-nums transition-colors ${
                    focusZone === 'aest' ? 'text-primary bg-primary/10' : ''
                  }`}
                >
                  AEST (Sydney)
                </th>
                <th scope="col" className="py-4 px-4 font-bold tabular-nums text-secondary">
                  IST (India)
                </th>
                <th scope="col" className="py-4 px-5 font-bold text-right">
                  Tuition / Join
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/15 text-xs">
              {GLOBAL_TIMING_ROWS.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-surface-container/60 transition-colors"
                >
                  <td className="py-4 px-5 max-w-xs">
                    <span className="font-serif text-base font-semibold text-on-surface block leading-snug">
                      {row.program}
                    </span>
                    <span className="text-xs text-on-surface-variant block mt-1">
                      {row.audienceWindow} · {row.cadence}
                    </span>
                  </td>
                  <td
                    className={`py-4 px-4 font-mono tabular-nums whitespace-nowrap ${zoneColClass(
                      'est'
                    )}`}
                  >
                    {row.est}
                  </td>
                  <td
                    className={`py-4 px-4 font-mono tabular-nums whitespace-nowrap ${zoneColClass(
                      'gmt'
                    )}`}
                  >
                    {row.gmt}
                  </td>
                  <td
                    className={`py-4 px-4 font-mono tabular-nums whitespace-nowrap ${zoneColClass(
                      'cet'
                    )}`}
                  >
                    {row.cet}
                  </td>
                  <td
                    className={`py-4 px-4 font-mono tabular-nums whitespace-nowrap ${zoneColClass(
                      'aest'
                    )}`}
                  >
                    {row.aest}
                  </td>
                  <td className="py-4 px-4 font-mono tabular-nums whitespace-nowrap text-secondary font-semibold">
                    {row.ist}
                  </td>
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onNavigate(row.actionPath, row.preselectId)}
                      className="px-3.5 py-2 rounded-lg bg-surface-container-high hover:bg-primary-container hover:text-on-primary text-primary text-xs font-semibold transition-colors inline-flex items-center gap-1"
                    >
                      <span>{row.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile / Tablet Responsive Schedule Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
          {GLOBAL_TIMING_ROWS.map((row) => (
            <article
              key={row.id}
              className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <h3 className="font-serif text-xl font-semibold text-on-surface leading-snug">
                  {row.program}
                </h3>
                <p className="text-xs text-on-surface-variant">
                  {row.audienceWindow} · {row.cadence}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs border-y border-outline-variant/15 py-3">
                <div
                  className={`p-2 rounded-lg ${
                    focusZone === 'est' ? 'bg-primary/15 text-primary' : 'bg-surface-container'
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant block">
                    EST (New York)
                  </span>
                  <span className="font-mono font-semibold tabular-nums">
                    {row.est}
                  </span>
                </div>
                <div
                  className={`p-2 rounded-lg ${
                    focusZone === 'gmt' ? 'bg-primary/15 text-primary' : 'bg-surface-container'
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant block">
                    GMT (London)
                  </span>
                  <span className="font-mono font-semibold tabular-nums">
                    {row.gmt}
                  </span>
                </div>
                <div
                  className={`p-2 rounded-lg ${
                    focusZone === 'cet' ? 'bg-primary/15 text-primary' : 'bg-surface-container'
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant block">
                    CET (Europe)
                  </span>
                  <span className="font-mono font-semibold tabular-nums">
                    {row.cet}
                  </span>
                </div>
                <div
                  className={`p-2 rounded-lg ${
                    focusZone === 'aest' ? 'bg-primary/15 text-primary' : 'bg-surface-container'
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant block">
                    AEST (Sydney)
                  </span>
                  <span className="font-mono font-semibold tabular-nums">
                    {row.aest}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-secondary font-semibold tabular-nums">
                  IST: {row.ist}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(row.actionPath, row.preselectId)}
                  className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>{row.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Timezone DST & HD Replay Assurance Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-outline-variant/20 text-xs text-on-surface-variant">
          <div className="flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-on-surface">Daylight Saving Note:</strong> India Standard Time (IST) stays constant year-round. During EDT, BST, CEST, and AEDT summer months, local class clocks shift by +1 hour; your Zoom invite syncs automatically.
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <Video className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
            <div className="flex flex-col gap-1.5">
              <p className="leading-relaxed">
                <strong className="text-on-surface">Full HD Replays &amp; Live Zoom Room:</strong> Busy work shifts or travel? Every TTC class and guided meditation includes private on-demand video replays plus two-way live Zoom sessions.
              </p>
              {/* SWAP ZOOM URL HERE: Edit OFFICIAL_LINKS.liveZoomClassroomUrl in src/data/atmasaadhaanData.ts */}
              <a
                href={OFFICIAL_LINKS.liveZoomClassroomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-primary hover:text-secondary underline underline-offset-4 self-start"
              >
                Join Live Zoom Classroom
              </a>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-on-surface">1-on-1 Scheduling Flexibility:</strong> Private Spiritual Energy Healing &amp; Astrology appointments are matched directly to your EST, GMT, CET, or AEST morning/evening window.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
