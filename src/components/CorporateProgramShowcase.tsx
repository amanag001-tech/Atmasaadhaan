import React from 'react';
import {
  ArrowRight,
  Building2,
  CalendarRange,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  calculateCorporateProgramFee,
  CORPORATE_BENEFITS,
  CORPORATE_DURATION_OPTIONS,
  CORPORATE_MAX_DAYS,
  CORPORATE_MIN_DAYS,
  CORPORATE_MODE_OPTIONS,
  CORPORATE_PRACTICES,
  CORPORATE_PROBLEMS_SOLVED,
  CorporateDeliveryMode,
  CorporatePracticeId,
  CorporateProgramConfig,
  CorporateSessionDuration,
  resolveTeamTierFromCount,
} from '../utils/corporateProgram';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { formatInr, formatUsd } from '../utils/pricing';

interface CorporateBuilderProps {
  config: CorporateProgramConfig;
  onChange: (next: CorporateProgramConfig) => void;
  onProceedToRegistration?: (config: CorporateProgramConfig) => void;
  compactHeader?: boolean;
}

export const CorporateProgramBuilder: React.FC<CorporateBuilderProps> = ({
  config,
  onChange,
  onProceedToRegistration,
  compactHeader = false,
}) => {
  const { rate } = useExchangeRate();
  const pricing = calculateCorporateProgramFee(config, rate);

  const togglePractice = (id: CorporatePracticeId) => {
    const exists = config.practices.includes(id);
    if (exists && config.practices.length === 1) {
      return;
    }
    const nextPractices = exists
      ? config.practices.filter((item) => item !== id)
      : [...config.practices, id];
    onChange({ ...config, practices: nextPractices });
  };

  return (
    <div
      data-testid="corporate-program-builder"
      className="bg-surface-container rounded-3xl p-6 lg:p-8 border border-primary/25 shadow-xl flex flex-col gap-6"
    >
      {!compactHeader && (
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-outline-variant/20 pb-4">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-secondary">
              <Building2 className="w-3.5 h-3.5" />
              Exclusively for Corporate Companies &amp; Organizations (Employees Only)
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-on-surface">
              Design Your Own Corporate Wellness Program (3 to 21 Days)
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Select your duration (minimum 3 days, maximum 21 days), wellness disciplines, team size, and format. Program fees update automatically based on AtmaSaadhaan’s session &amp; training tiers.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container-low border border-outline-variant/25 px-4 py-2.5 text-right shrink-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-tertiary block">
              Live Rate Conversion
            </span>
            <span className="text-xs font-semibold text-on-surface tabular-nums">
              1 USD = ₹{rate.toFixed(2)} INR
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* 1. Program Duration: Min 3 to Max 21 Days */}
          <div className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="corp-days-range"
                className="text-xs font-bold uppercase tracking-wider text-primary inline-flex items-center gap-1.5"
              >
                <CalendarRange className="w-4 h-4" />
                <span>1. Program Duration (Min 3 Days – Max 21 Days)</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl font-bold text-primary tabular-nums">
                  {pricing.clampedDays} Days
                </span>
                {pricing.durationDiscountPercent > 0 && (
                  <span className="px-2 py-0.5 rounded bg-tertiary/15 text-tertiary text-[11px] font-bold">
                    {pricing.durationDiscountPercent}% Continuity Rate
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <input
                id="corp-days-range"
                data-testid="corp-days-slider"
                type="range"
                min={CORPORATE_MIN_DAYS}
                max={CORPORATE_MAX_DAYS}
                value={pricing.clampedDays}
                onChange={(e) =>
                  onChange({
                    ...config,
                    days: Number(e.target.value),
                  })
                }
                className="flex-1 accent-amber-500 cursor-pointer"
              />
              <div className="flex items-center gap-1.5 shrink-0">
                {[3, 5, 7, 14, 21].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    data-testid={`corp-day-preset-${preset}`}
                    onClick={() => onChange({ ...config, days: preset })}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold tabular-nums transition-colors ${
                      pricing.clampedDays === preset
                        ? 'bg-primary-container text-on-primary'
                        : 'bg-surface-container text-on-surface-variant border border-outline-variant/25 hover:text-on-surface'
                    }`}
                  >
                    {preset}d
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Choose Practices / Modalities (8 requested practices) */}
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                2. Select Modalities to Include ({config.practices.length} Selected)
              </span>
              <span className="text-[11px] text-on-surface-variant">
                Primary discipline anchors daily rate · Additional modalities add 12% curriculum integration
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CORPORATE_PRACTICES.map((practice) => {
                const active = config.practices.includes(practice.id);
                return (
                  <button
                    key={practice.id}
                    type="button"
                    data-testid={`corp-practice-${practice.id}`}
                    aria-pressed={active}
                    onClick={() => togglePractice(practice.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all flex flex-col gap-1.5 ${
                      active
                        ? 'bg-primary-container/15 border-primary text-on-surface shadow-sm'
                        : 'bg-surface-container-low border-outline-variant/20 text-on-surface-variant hover:border-outline-variant/45 hover:text-on-surface'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-on-surface">
                        {practice.label}
                      </span>
                      <span
                        className={`text-[11px] font-bold tabular-nums ${
                          active ? 'text-primary' : 'text-secondary'
                        }`}
                      >
                        ₹{practice.dailyBaseInr.toLocaleString('en-IN')}/day
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-on-surface-variant">
                      {practice.tagline}
                    </p>
                    <span className="text-[10px] font-medium text-tertiary">
                      {practice.solves}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Team Size (+50% per 10 employees), Delivery Mode (Online vs Offline), Session Length */}
          <div className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-4 sm:p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="corp-participating-count"
                className="text-xs font-bold uppercase tracking-wider text-secondary inline-flex items-center gap-1.5"
              >
                <Users className="w-4 h-4" />
                <span>3. Participating Employees (+50% Hike Every 10 People)</span>
              </label>
              <span className="text-xs font-bold text-primary tabular-nums">
                {pricing.bracketLabel} ({pricing.teamMultiplier}x · +{pricing.stepHikePercent}% vs 1–10 base)
              </span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <input
                id="corp-participating-count"
                data-testid="corp-headcount-input"
                type="number"
                min={1}
                max={500}
                value={pricing.headcount}
                onChange={(e) => {
                  const count = Math.max(1, Math.round(Number(e.target.value) || 1));
                  onChange({
                    ...config,
                    participatingCount: count,
                    teamTier: resolveTeamTierFromCount(count),
                  });
                }}
                className="w-28 px-3.5 py-2 rounded-xl bg-surface-container border border-outline-variant/25 text-sm font-semibold text-on-surface tabular-nums focus:outline-none focus:border-primary"
              />
              <div className="flex flex-wrap gap-1.5">
                {[10, 20, 30, 40, 50, 60].map((headPreset) => (
                  <button
                    key={headPreset}
                    type="button"
                    data-testid={`corp-headcount-preset-${headPreset}`}
                    onClick={() =>
                      onChange({
                        ...config,
                        participatingCount: headPreset,
                        teamTier: resolveTeamTierFromCount(headPreset),
                      })
                    }
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold tabular-nums transition-colors ${
                      pricing.headcount === headPreset
                        ? 'bg-primary-container text-on-primary'
                        : 'bg-surface-container text-on-surface-variant border border-outline-variant/25 hover:text-on-surface'
                    }`}
                  >
                    {headPreset} ({1 + 0.5 * (headPreset / 10 - 1)}x)
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="corp-delivery-mode"
                  className="text-xs font-bold uppercase tracking-wider text-secondary"
                >
                  Delivery Format (Online Normal vs Offline Extra)
                </label>
                <select
                  id="corp-delivery-mode"
                  data-testid="corp-mode-select"
                  value={config.mode}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      mode: e.target.value as CorporateDeliveryMode,
                    })
                  }
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
                >
                  {CORPORATE_MODE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="corp-session-duration"
                  className="text-xs font-bold uppercase tracking-wider text-secondary"
                >
                  Daily Session Length
                </label>
                <select
                  id="corp-session-duration"
                  data-testid="corp-session-duration-select"
                  value={config.sessionDuration}
                  onChange={(e) =>
                    onChange({
                      ...config,
                      sessionDuration: e.target.value as CorporateSessionDuration,
                    })
                  }
                  className="px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
                >
                  {CORPORATE_DURATION_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="text-[11px] text-on-surface-variant leading-relaxed">
              <strong className="text-on-surface">{config.mode} Terms:</strong>{' '}
              {pricing.logisticsNotice}
            </p>
          </div>
        </div>

        {/* Right Live Auto-Calculated Corporate Fee Card */}
        <div className="lg:col-span-4 rounded-2xl bg-surface-container-low border border-primary/30 p-5 sm:p-6 flex flex-col gap-4 sticky top-24">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-primary inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Live Program Estimate
            </span>
            <span className="text-[11px] font-semibold text-tertiary">
              Auto-Calculated
            </span>
          </div>

          <div className="border-b border-outline-variant/20 pb-3">
            <span className="text-xs text-on-surface-variant block">
              Total Corporate Program Fee ({pricing.clampedDays} Days · {pricing.headcount} Staff)
            </span>
            <span
              data-testid="corp-live-fee-inr"
              className="font-serif text-3xl font-bold text-primary tabular-nums block mt-0.5"
            >
              {formatInr(pricing.totalInr)}
            </span>
            <span
              data-testid="corp-live-fee-usd"
              className="text-sm font-semibold text-secondary tabular-nums block"
            >
              {formatUsd(pricing.totalUsd)}
            </span>
          </div>

          <div className="flex flex-col gap-2 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-on-surface-variant">1–10 Employees Base Fee</span>
              <span className="font-semibold text-on-surface tabular-nums">
                {formatInr(pricing.baseTenEmployeeInr)}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-on-surface-variant">Team Bracket ({pricing.bracketLabel})</span>
              <span className="font-semibold text-primary tabular-nums">
                {pricing.teamMultiplier}x ({pricing.stepHikePercent === 0 ? 'Base Rate' : `+${pricing.stepHikePercent}% Hike`})
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-on-surface-variant">Effective Per-Day Cost</span>
              <span className="font-semibold text-on-surface tabular-nums">
                {formatInr(pricing.perDayInr)} / ${pricing.perDayUsd} USD
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-on-surface-variant">Approx. Per Employee / Day</span>
              <span className="font-semibold text-tertiary tabular-nums">
                ₹{pricing.perEmployeePerDayInr} / ${pricing.perEmployeePerDayUsd} USD
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-on-surface-variant">Multi-Day Continuity</span>
              <span className="font-semibold text-secondary">
                {pricing.durationDiscountPercent > 0
                  ? `${pricing.durationDiscountPercent}% Savings Included`
                  : 'Standard 3–6 Day Rate'}
              </span>
            </div>
          </div>

          <div
            data-testid="corp-logistics-notice"
            className={`rounded-xl p-3 border flex items-start gap-2 text-[11px] ${
              pricing.includesExtraLogistics
                ? 'bg-secondary/10 border-secondary/35 text-on-surface'
                : 'bg-surface-container border-outline-variant/20 text-on-surface-variant'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
            <span>
              <strong>{config.mode} Mode:</strong> {pricing.logisticsNotice}
            </span>
          </div>

          {onProceedToRegistration && (
            <button
              type="button"
              data-testid="corp-proceed-registration-btn"
              onClick={() => onProceedToRegistration(config)}
              className="w-full py-3.5 px-4 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center justify-center gap-2 shadow-lg shadow-primary-container/20"
            >
              <span>Register Corporate Program</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface CorporateDetailsAndProblemsProps {
  onStartRegistration?: () => void;
}

export const CorporateDetailsAndProblemsSection: React.FC<
  CorporateDetailsAndProblemsProps
> = ({ onStartRegistration }) => {
  return (
    <div className="flex flex-col gap-10">
      {/* Corporate Program Benefits Overview */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
              Why Organizations Choose AtmaSaadhaan
            </span>
            <h2 className="font-serif text-3xl font-semibold text-on-surface mt-1">
              Details &amp; Benefits of Corporate Wellness Programs
            </h2>
            <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
              Modern workplaces experience unseen energetic and nervous-system depletion long before burnout appears in attrition numbers. Exclusively tailored for corporate companies, Chandra Prakash Kediya’s 3 to 21-day guided programs integrate Yoga, Pranayama, Meditation, Sound Healing, Reiki, Chakra Healing, Yoga Nidra, and Kundalini Awakening to create calmer, sharper, and healthier teams.
            </p>
          </div>
          {onStartRegistration && (
            <button
              type="button"
              onClick={onStartRegistration}
              className="px-5 py-2.5 rounded-full bg-secondary text-on-secondary text-xs font-bold uppercase tracking-wider hover:bg-primary-container hover:text-on-primary transition-colors inline-flex items-center gap-1.5"
            >
              <span>Open Corporate Registration Form</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CORPORATE_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-surface-container rounded-2xl p-5 border border-outline-variant/20 flex flex-col gap-2"
            >
              <div className="flex items-center gap-2 text-primary">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <h3 className="font-serif text-lg font-semibold text-on-surface">
                  {benefit.title}
                </h3>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {benefit.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Workplace Problems We Solve */}
      <section className="flex flex-col gap-5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Organizational Challenges Addressed
          </span>
          <h2 className="font-serif text-3xl font-semibold text-on-surface mt-1">
            Workplace Problems We Solve Through Energy &amp; Yogic Sciences
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CORPORATE_PROBLEMS_SOLVED.map((item) => (
            <article
              key={item.id}
              className="bg-surface-container rounded-2xl p-5 sm:p-6 border border-outline-variant/20 flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-xl font-semibold text-on-surface">
                  {item.problemTitle}
                </h3>
                <span className="text-[11px] font-bold text-tertiary bg-surface-container-low px-2.5 py-1 rounded border border-tertiary/25">
                  {item.recommendedPractices}
                </span>
              </div>
              <div className="text-xs text-on-surface-variant leading-relaxed">
                <strong className="text-secondary">Common Symptoms:</strong>{' '}
                {item.workplaceSymptoms}
              </div>
              <div className="text-xs text-on-surface leading-relaxed bg-surface-container-low rounded-xl p-3.5 border border-outline-variant/15">
                <strong className="text-primary">How Our Program Solves It:</strong>{' '}
                {item.howItSolves}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
