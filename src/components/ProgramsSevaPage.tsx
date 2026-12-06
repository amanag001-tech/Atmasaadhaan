import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Edit3,
  Globe,
  HeartHandshake,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Users,
  Video,
  X,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { PagePath, ProgramItem } from '../types';
import {
  createCustomProgram,
  formatInr,
  formatUsd,
} from '../utils/pricing';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './Breadcrumbs';
import {
  getProgramVisualVariant,
  MasterPracticeVisual,
} from './MasterPracticeVisual';
import { MedicalDisclaimer } from './MedicalDisclaimer';
import {
  CorporateDetailsAndProblemsSection,
  CorporateProgramBuilder,
} from './CorporateProgramShowcase';
import { CorporateProgramConfig } from '../utils/corporateProgram';

interface ProgramsSevaPageProps {
  programs: ProgramItem[];
  onUpdatePrograms: (next: ProgramItem[]) => void;
  onResetPrograms: () => void;
  onNavigate: (path: PagePath, preselectId?: string) => void;
  onOpenCorporateProgram?: (config: CorporateProgramConfig) => void;
}

export const ProgramsSevaPage: React.FC<ProgramsSevaPageProps> = ({
  programs,
  onUpdatePrograms,
  onResetPrograms,
  onNavigate,
  onOpenCorporateProgram,
}) => {
  const [corporateConfig, setCorporateConfig] =
    useState<CorporateProgramConfig>({
      days: 7,
      practices: ['yoga', 'pranayama', 'meditation'],
      mode: 'Online',
      sessionDuration: '60–90 mins',
      teamTier: '1-10',
      participatingCount: 10,
    });
  const [manageOpen, setManageOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [badgeText, setBadgeText] = useState('Upcoming Group Program');
  const [scheduleLabel, setScheduleLabel] = useState('Every Sunday · 6:30 PM IST');
  const [nextDate, setNextDate] = useState('');
  const [description, setDescription] = useState('');
  const [priceInr, setPriceInr] = useState('1500');
  const [priceUsd, setPriceUsd] = useState('20');
  const [externalFormUrl, setExternalFormUrl] = useState(
    OFFICIAL_LINKS.coursesForm
  );
  const [highlightsText, setHighlightsText] = useState(
    'Guided live session with Chandra Prakash Kediya\nOpen to Kolkata & global Zoom participants'
  );
  const [programMode, setProgramMode] = useState<'donation' | 'paid'>('paid');
  const [formError, setFormError] = useState('');

  const sundayProgram =
    programs.find((p) => p.id === 'sunday-seva') || programs[0];

  const resetFormFields = () => {
    setEditingId(null);
    setTitle('');
    setProgramMode('paid');
    setBadgeText('Upcoming Group Program');
    setScheduleLabel('Every Sunday · 6:30 PM IST');
    setNextDate('');
    setDescription('');
    setPriceInr('1500');
    setPriceUsd('20');
    setExternalFormUrl(OFFICIAL_LINKS.coursesForm);
    setHighlightsText(
      'Guided live session with Chandra Prakash Kediya\nOpen to Kolkata & global Zoom participants'
    );
    setFormError('');
  };

  const handleStartEdit = (prog: ProgramItem) => {
    setManageOpen(true);
    setEditingId(prog.id);
    setTitle(prog.title);
    setProgramMode(prog.isFree ? 'donation' : 'paid');
    setBadgeText(prog.badgeText);
    setScheduleLabel(prog.scheduleLabel);
    setNextDate(prog.nextDate);
    setDescription(prog.description);
    setPriceInr(String(prog.priceInr));
    setPriceUsd(String(prog.priceUsd));
    setExternalFormUrl(prog.externalFormUrl);
    setHighlightsText(prog.highlights.join('\n'));
    setFormError('');
  };

  const handleSaveProgram = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!title.trim() || !description.trim() || !nextDate.trim()) {
      setFormError(
        'Please enter program title, upcoming date/session note, and description.'
      );
      return;
    }

    const parsedInr = programMode === 'donation' ? 0 : Number(priceInr) || 0;
    const parsedUsd = programMode === 'donation' ? 0 : Number(priceUsd) || 0;
    const built = createCustomProgram({
      title,
      badgeText,
      scheduleLabel,
      nextDate,
      description,
      priceInr: parsedInr,
      priceUsd: parsedUsd,
      externalFormUrl:
        externalFormUrl ||
        (programMode === 'donation'
          ? OFFICIAL_LINKS.sundaySessionForm
          : OFFICIAL_LINKS.coursesForm),
      highlightsText,
    });

    if (editingId) {
      const updated = programs.map((item) =>
        item.id === editingId
          ? {
              ...built,
              id: item.id,
              ctaLabel: item.ctaLabel,
              accent: item.accent,
            }
          : item
      );
      onUpdatePrograms(updated);
    } else {
      onUpdatePrograms([...programs, built]);
    }

    resetFormFields();
    setManageOpen(false);
  };

  const handleDeleteProgram = (id: string) => {
    onUpdatePrograms(programs.filter((p) => p.id !== id));
    if (editingId === id) {
      resetFormFields();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-20 flex flex-col gap-12">
      <Breadcrumbs
        items={[{ label: 'Programs, 7-Day Mantra & 51-Day Sadhana' }]}
        onNavigate={(path) => onNavigate(path)}
      />
      {/* Header modeled around Sunday Donation-Based Community Meditation */}
      <section className="bg-surface-container rounded-3xl p-8 lg:p-10 border border-outline-variant/20 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
            Live Global Sangha · Energy Exchange &amp; 51-Day Sadhana
          </span>
          <h1 className="font-serif text-4xl lg:text-[44px] font-semibold text-on-surface leading-tight">
            Sunday Global Community Meditation &amp; 51-Day Sadhana
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Practice live online with Chandra Prakash Kediya every Sunday at <strong className="text-on-surface">8:00 AM EST · 1:00 PM GMT · 2:00 PM CET · 11:00 PM AEST · 6:30 PM IST</strong> for <strong className="text-on-surface">Basic Pranayama, Meditation, Shaktipaath, and personal queries for everyone</strong>—or join the ongoing <strong className="text-secondary">51-Day Sadhana Program ($249 USD)</strong> for <strong className="text-on-surface">Chakra Activation &amp; Kundalini Awakening</strong> (7 Chakras by Deity, Planet, Colour, Beej Mantra &amp; Yogini Tantra: Asanas, Pranayama, dedicated Mantras, Shaktipaath &amp; personal discussions). Sunday community sessions require a conscious <strong className="text-tertiary">energy exchange (suggested $11 USD / ₹501)</strong>.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-on-surface-variant pt-1">
            <span className="inline-flex items-center gap-1.5 text-tertiary font-semibold tabular-nums">
              <Video className="w-4 h-4" /> Sun 8 AM EST · 1 PM GMT · 2 PM CET · 6:30 PM IST
            </span>
            <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
              <Users className="w-4 h-4" /> Open Worldwide (Ages 16–80)
            </span>
            <span className="inline-flex items-center gap-1.5 text-secondary font-semibold">
              <HeartHandshake className="w-4 h-4" /> Conscious Energy Exchange
            </span>
          </div>
        </div>

        <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-primary/25 shadow-lg">
          <MasterPracticeVisual
            variant="meditation"
            className="h-64 w-full"
            caption="Sunday Meditation · 6:30 PM IST"
          />
        </div>

        <div className="lg:col-span-4 bg-surface-container-low rounded-2xl p-6 border border-tertiary/25 flex flex-col gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-tertiary">
            Sunday Session Registration (Not Free)
          </span>
          <p className="font-serif text-2xl font-semibold text-on-surface">
            {sundayProgram ? sundayProgram.scheduleLabel : 'Sundays · 8:00 AM EST / 1:00 PM GMT / 6:30 PM IST'}
          </p>
          <p className="text-xs text-primary font-semibold">
            {sundayProgram ? sundayProgram.nextDate : 'Live on Zoom · Replay Included'}
          </p>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Energy exchange is needed to attend (suggested $11 USD / ₹501 via PayPal, Card, Wise, or UPI).
          </p>
          <AppLink
            to="program-registration"
            preselectId="sunday-seva"
            onNavigate={onNavigate}
            className="w-full py-3 min-h-[44px] rounded-full bg-tertiary text-on-tertiary text-xs font-bold hover:bg-tertiary-fixed transition-colors flex items-center justify-center gap-2"
          >
            <span>Register &amp; Offer Energy Exchange</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </AppLink>
          {/* SWAP SUNDAY ZOOM URL HERE: Update OFFICIAL_LINKS.sundayZoomClassroomUrl in src/data/atmasaadhaanData.ts */}
          <a
            href={OFFICIAL_LINKS.sundayZoomClassroomUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center text-xs font-semibold text-primary hover:text-secondary underline underline-offset-4"
          >
            Open Sunday Zoom Classroom Link
          </a>
        </div>
      </section>

      {/* Schedule Management Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-on-surface">
            Active &amp; Upcoming Group Schedule ({programs.length})
          </h2>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Update upcoming batch dates, Sunday meditation notes, or post new group programs anytime.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              document
                .getElementById('corporate-wellness-programs')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="px-4 py-2.5 rounded-full bg-secondary/20 border border-secondary/35 text-secondary text-xs font-semibold hover:bg-secondary hover:text-on-secondary transition-colors inline-flex items-center gap-1.5"
          >
            <span>Corporate Program (3–21 Days)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (manageOpen) {
                setManageOpen(false);
                resetFormFields();
              } else {
                resetFormFields();
                setManageOpen(true);
              }
            }}
            className="px-4 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5"
          >
            {manageOpen ? (
              <>
                <X className="w-3.5 h-3.5" />
                <span>Close Schedule Editor</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Update Programs &amp; Sunday Session</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              onResetPrograms();
              resetFormFields();
            }}
            className="px-3.5 py-2.5 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>
      </div>

      {/* Interactive Schedule Editor Panel */}
      {manageOpen && (
        <form
          onSubmit={handleSaveProgram}
          className="bg-surface-container rounded-3xl p-6 lg:p-8 border border-primary/30 shadow-xl flex flex-col gap-5"
        >
          <div className="flex items-center justify-between gap-4 border-b border-outline-variant/20 pb-3">
            <h3 className="font-serif text-xl font-semibold text-primary">
              {editingId
                ? 'Edit Program / Sunday Session Update'
                : 'Add New Upcoming Group Program'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={resetFormFields}
                className="text-xs font-semibold text-secondary hover:text-primary"
              >
                Switch to Add New
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-on-surface-variant mr-2">
              Program Format:
            </span>
            <button
              type="button"
              onClick={() => {
                setProgramMode('donation');
                setBadgeText('Donation-Based Community Program');
                setPriceInr('0');
                setPriceUsd('0');
                setExternalFormUrl(OFFICIAL_LINKS.sundaySessionForm);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                programMode === 'donation'
                  ? 'bg-tertiary text-on-tertiary'
                  : 'bg-surface-container-low text-on-surface-variant border border-outline-variant/20'
              }`}
            >
              Sunday Donation-Based Style (Voluntary)
            </button>
            <button
              type="button"
              onClick={() => {
                setProgramMode('paid');
                setBadgeText('Upcoming Group Program');
                if (priceInr === '0') setPriceInr('1500');
                if (priceUsd === '0') setPriceUsd('20');
                setExternalFormUrl(OFFICIAL_LINKS.coursesForm);
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                programMode === 'paid'
                  ? 'bg-primary-container text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant border border-outline-variant/20'
              }`}
            >
              Group Intensive / Paid (INR &amp; USD)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="prog-title"
                className="text-xs font-semibold text-on-surface"
              >
                Program Title *
              </label>
              <input
                id="prog-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., New Moon Breathwork & Yoga Nidra"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="prog-date"
                className="text-xs font-semibold text-on-surface"
              >
                Upcoming Date / Batch Update *
              </label>
              <input
                id="prog-date"
                type="text"
                value={nextDate}
                onChange={(e) => setNextDate(e.target.value)}
                placeholder="e.g., Sunday, Dec 6 · Live on Zoom"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="prog-schedule"
                className="text-xs font-semibold text-on-surface"
              >
                Schedule Timing
              </label>
              <input
                id="prog-schedule"
                type="text"
                value={scheduleLabel}
                onChange={(e) => setScheduleLabel(e.target.value)}
                placeholder="e.g., Every Sunday · 6:30 PM IST"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="prog-badge"
                className="text-xs font-semibold text-on-surface"
              >
                Category Badge
              </label>
              <input
                id="prog-badge"
                type="text"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                placeholder="Donation-Based Community Program / Upcoming Group Cohort"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            {programMode === 'paid' && (
              <>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="prog-inr"
                    className="text-xs font-semibold text-on-surface"
                  >
                    Fee in INR (₹)
                  </label>
                  <input
                    id="prog-inr"
                    type="number"
                    min={0}
                    value={priceInr}
                    onChange={(e) => setPriceInr(e.target.value)}
                    className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="prog-usd"
                    className="text-xs font-semibold text-on-surface"
                  >
                    Fee in USD ($)
                  </label>
                  <input
                    id="prog-usd"
                    type="number"
                    min={0}
                    value={priceUsd}
                    onChange={(e) => setPriceUsd(e.target.value)}
                    className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="prog-desc"
                className="text-xs font-semibold text-on-surface"
              >
                Program Description *
              </label>
              <textarea
                id="prog-desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe focus, practices, and who can attend..."
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="prog-highlights"
                className="text-xs font-semibold text-on-surface"
              >
                Key Highlights (one per line)
              </label>
              <textarea
                id="prog-highlights"
                rows={3}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {formError && <p className="text-xs text-error">{formError}</p>}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container transition-colors"
            >
              {editingId ? 'Save Program Update' : 'Publish Upcoming Program'}
            </button>
            <button
              type="button"
              onClick={() => {
                setManageOpen(false);
                resetFormFields();
              }}
              className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Promoted Worldwide 7-Day Sacred Mantra Meditation Programs ($49.99 USD) */}
      {(() => {
        const sevenDayMantraPrograms = programs.filter((p) =>
          p.id.startsWith('7-days-')
        );
        const regularPrograms = programs.filter(
          (p) => !p.id.startsWith('7-days-')
        );
        return (
          <>
            {sevenDayMantraPrograms.length > 0 && (
              <section
                id="upcoming-7-day-mantra-programs"
                aria-labelledby="seven-day-mantra-heading"
                className="flex flex-col gap-7"
              >
                <div className="rounded-3xl bg-gradient-to-br from-primary/12 via-surface-container to-secondary/10 border border-primary/30 p-6 lg:p-9 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
                      <Sparkles className="w-4 h-4" />
                      <span>
                        Upcoming 7-Day Live Global Intensives · $49.99 USD Each
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary tabular-nums">
                      <Globe className="w-3.5 h-3.5" />
                      <span>
                        USA (EST) · UK (GMT) · Europe (CET) · Australia (AEST) · India (IST)
                      </span>
                    </span>
                  </div>
                  <h2
                    id="seven-day-mantra-heading"
                    className="font-serif text-3xl lg:text-4xl font-semibold text-on-surface leading-tight"
                  >
                    7 Days Sacred Mantra &amp; Meditation Journeys (60 Mins Daily)
                  </h2>
                  <p className="text-base text-on-surface-variant leading-relaxed max-w-3xl">
                    Begin a focused 7-day daily sadhana guided live on Zoom by Chandra Prakash Kediya with full HD replays for every global time zone. Choose Maha Mrityunjaya Mantra, Gayatri Mantra, or Ram Naam Japa—each complete 7-day immersion is{' '}
                    <strong className="text-primary font-semibold">$49.99 USD</strong> (worldwide Card, PayPal, Wise, or UPI).
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
                  {sevenDayMantraPrograms.map((program) => (
                    <article
                      key={program.id}
                      data-testid={`program-card-${program.id}`}
                      className="bg-surface-container rounded-3xl overflow-hidden border border-primary/30 flex flex-col justify-between shadow-lg hover:-translate-y-1 transition-transform duration-200"
                    >
                      <div className="flex flex-col">
                        <div className="relative bg-surface-container-lowest">
                          {program.posterImage ? (
                            <img
                              src={program.posterImage}
                              alt={`${program.title} — ${program.dailyDuration || '60 Minutes Daily Meditation Program'} by AtmaSaadhaan`}
                              loading="lazy"
                              className="w-full aspect-square object-cover"
                            />
                          ) : (
                            <MasterPracticeVisual
                              variant={getProgramVisualVariant(
                                program.id,
                                program.title
                              )}
                              compact
                              className="h-64 w-full"
                            />
                          )}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                            <span className="px-3 py-1 rounded-full bg-surface-container-lowest/95 text-[11px] font-bold uppercase tracking-wider text-primary border border-primary/30">
                              {program.badgeText}
                            </span>
                            <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary text-xs font-bold tabular-nums shadow">
                              {formatUsd(program.priceUsd)}
                            </span>
                          </div>
                        </div>

                        <div className="p-6 flex flex-col gap-3.5">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-secondary font-semibold mb-1.5">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{program.nextDate}</span>
                              {program.dailyDuration && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{program.dailyDuration}</span>
                                </>
                              )}
                            </div>
                            <h3 className="font-serif text-2xl font-semibold text-on-surface leading-snug">
                              {program.title}
                            </h3>
                            {program.subtitleTag && (
                              <p className="text-xs font-semibold text-primary mt-1">
                                “{program.subtitleTag}”
                              </p>
                            )}
                          </div>

                          <p className="text-xs text-on-surface-variant font-medium">
                            {program.scheduleLabel}
                          </p>

                          {program.mantraText && (
                            <blockquote className="rounded-xl bg-surface-container-low border border-outline-variant/25 px-3.5 py-2.5 text-xs font-serif italic text-on-surface leading-relaxed">
                              {program.mantraText}
                            </blockquote>
                          )}

                          <p className="text-sm text-on-surface-variant leading-relaxed">
                            {program.description}
                          </p>

                          {program.benefits && program.benefits.length > 0 && (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                              {program.benefits.map((benefit) => (
                                <li
                                  key={benefit}
                                  className="flex items-start gap-1.5 text-xs text-on-surface font-medium"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-tertiary shrink-0 mt-0.5" />
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-outline-variant/20 bg-surface-container-low flex items-center justify-between gap-3">
                        <div>
                          <span className="text-[11px] text-on-surface-variant block">
                            7-Day Complete Fee
                          </span>
                          <span className="font-serif text-xl font-bold text-primary tabular-nums block">
                            {formatUsd(program.priceUsd)}
                          </span>
                          <span className="text-xs text-secondary font-semibold tabular-nums">
                            {formatInr(program.priceInr)} INR
                          </span>
                        </div>
                        <a
                          href={`/program-registration?item=${encodeURIComponent(program.id)}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('program-registration', program.id);
                          }}
                          className="px-4 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-bold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shadow-md"
                        >
                          <span>Join 7-Day Journey</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Regular & Community Programs Grid — Sunday 6:30 PM IST & Ongoing 51-Day Program */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {regularPrograms.map((program) => {
                const isDonationSession = program.id === 'sunday-seva';
                const isOngoing51Day = program.id === '51-day-sadhana-program';
                return (
                  <article
                    key={program.id}
                    className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 flex flex-col justify-between shadow-md"
                  >
                    <div>
                      <div className="relative">
                        {program.posterImage ? (
                          <img
                            src={program.posterImage}
                            alt={program.title}
                            loading="lazy"
                            className="h-44 w-full object-cover"
                          />
                        ) : (
                          <MasterPracticeVisual
                            variant={getProgramVisualVariant(
                              program.id,
                              program.title
                            )}
                            compact
                            className="h-44 w-full"
                          />
                        )}
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-surface-container-lowest/90 ${
                              isDonationSession
                                ? 'text-tertiary'
                                : program.isComingSoon || isOngoing51Day
                                ? 'text-secondary'
                                : 'text-primary'
                            }`}
                          >
                            {program.badgeText}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              aria-label={`Edit '${program.title}'`}
                              onClick={() => handleStartEdit(program)}
                              className="p-1.5 rounded-md bg-surface-container-lowest/90 text-on-surface-variant hover:text-primary transition-colors"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            {program.id !== 'sunday-seva' && (
                              <button
                                type="button"
                                aria-label={`Delete '${program.title}'`}
                                onClick={() => handleDeleteProgram(program.id)}
                                className="p-1.5 rounded-md bg-surface-container-lowest/90 text-on-surface-variant hover:text-error transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="p-6 pb-4 flex flex-col gap-3.5">
                        <div>
                          <h3 className="font-serif text-2xl font-semibold text-on-surface">
                            {program.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 text-xs mt-1.5 text-secondary font-semibold">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {program.nextDate}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="text-on-surface-variant">
                              {program.scheduleLabel}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-on-surface-variant leading-relaxed">
                          {program.description}
                        </p>

                        <ul className="flex flex-col gap-2 pt-1">
                          {program.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-on-surface-variant"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-tertiary shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-outline-variant/20 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] text-on-surface-variant block">
                          {program.accessLabel}
                        </span>
                        <span className="font-serif text-lg font-semibold text-primary tabular-nums block">
                          {program.isComingSoon
                            ? program.usdDisplay || program.priceDisplay
                            : isDonationSession
                            ? 'Energy Exchange · From $11 USD'
                            : formatUsd(program.priceUsd)}
                        </span>
                        <span className="text-xs text-secondary font-semibold tabular-nums">
                          {program.isComingSoon || isDonationSession
                            ? program.priceDisplay
                            : formatInr(program.priceInr)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {program.isComingSoon ? (
                          <span className="px-4 py-2 rounded-lg text-xs font-semibold bg-surface-container-high text-secondary border border-secondary/30 whitespace-nowrap">
                            Announcing Soon
                          </span>
                        ) : (
                          <a
                            href={`/program-registration?item=${encodeURIComponent(program.id)}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate('program-registration', program.id);
                            }}
                            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1 whitespace-nowrap ${
                              isDonationSession
                                ? 'bg-tertiary text-on-tertiary hover:bg-tertiary-fixed'
                                : 'bg-primary-container text-on-primary hover:bg-secondary-container hover:text-on-secondary-container'
                            }`}
                          >
                            <span>
                              {isDonationSession
                                ? 'Donate & Register'
                                : isOngoing51Day
                                ? 'Join Ongoing Program'
                                : 'Register & Pay'}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>
          </>
        );
      })()}

      {/* Corporate Wellness Programs (Exclusively for Corporate Companies · 3 to 21 Days) */}
      <section
        id="corporate-wellness-programs"
        className="scroll-mt-24 pt-4 border-t border-outline-variant/20 flex flex-col gap-10"
      >
        <CorporateProgramBuilder
          config={corporateConfig}
          onChange={setCorporateConfig}
          onProceedToRegistration={(cfg) => {
            if (onOpenCorporateProgram) {
              onOpenCorporateProgram(cfg);
            } else {
              onNavigate('corporate-programs');
            }
          }}
        />

        <CorporateDetailsAndProblemsSection
          onStartRegistration={() => {
            if (onOpenCorporateProgram) {
              onOpenCorporateProgram(corporateConfig);
            } else {
              onNavigate('corporate-programs');
            }
          }}
        />
      </section>

      <MedicalDisclaimer />
    </div>
  );
};
