import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import {
  CurrencyMode,
  PagePath,
  PaymentCheckoutContext,
  PaymentGateway,
  SeekerRegistration,
} from '../types';
import {
  calculateCorporateProgramFee,
  CORPORATE_AGE_GROUP_OPTIONS,
  CORPORATE_CHALLENGES_OPTIONS,
  CORPORATE_CONFIRMATION_MESSAGE,
  CORPORATE_DURATION_OPTIONS,
  CORPORATE_INDUSTRY_OPTIONS,
  CORPORATE_MAX_DAYS,
  CORPORATE_MIN_DAYS,
  CORPORATE_MODE_OPTIONS,
  CORPORATE_OUTCOMES_OPTIONS,
  CORPORATE_PRACTICES,
  CorporateDeliveryMode,
  CorporatePracticeId,
  CorporateProgramConfig,
  CorporateRegistrationFormInput,
  CorporateSessionDuration,
  createInitialCorporateFormState,
  formatCorporateRegistrationNotes,
  resolveTeamTierFromCount,
  validateCorporateRegistrationForm,
} from '../utils/corporateProgram';
import {
  DEFAULT_PAYMENT_GATEWAY,
  formatInr,
  formatUsd,
  getAllowedGateways,
  normalizeGatewaySelection,
} from '../utils/pricing';
import {
  convertUsdToCurrency,
  formatCurrencyAmount,
  normalizeCurrencyCode,
} from '../utils/currencies';
import { CurrencySelector } from './CurrencySelector';
import {
  CorporateDetailsAndProblemsSection,
  CorporateProgramBuilder,
} from './CorporateProgramShowcase';
import {
  validateEmailAddressStrict,
  validateUserEmailWithServer,
} from '../utils/emailValidation';
import { ValidatedEmailFields } from './ValidatedEmailFields';

interface CorporateRegistrationPageProps {
  initialConfig?: CorporateProgramConfig | null;
  onNavigate: (path: PagePath, preselectId?: string) => void;
  onSaveRegistration: (record: SeekerRegistration) => void;
  onProceedToPayment: (checkout: PaymentCheckoutContext) => void;
}

export const CorporateRegistrationPage: React.FC<
  CorporateRegistrationPageProps
> = ({
  initialConfig,
  onNavigate,
  onSaveRegistration,
  onProceedToPayment,
}) => {
  const { rate, rates, selectedCurrency, setSelectedCurrency } = useExchangeRate();
  const [form, setForm] = useState<CorporateRegistrationFormInput>(() =>
    createInitialCorporateFormState(
      initialConfig
        ? {
            days: initialConfig.days,
            practices: initialConfig.practices,
            preferredMode: initialConfig.mode,
            preferredSessionDuration: initialConfig.sessionDuration,
            participatingEmployees: String(initialConfig.participatingCount || 10),
          }
        : undefined
    )
  );
  const [currency, setCurrency] = useState<CurrencyMode>(() =>
    normalizeCurrencyCode(selectedCurrency || 'INR')
  );
  const [selectedGateway, setSelectedGateway] = useState<PaymentGateway>(
    DEFAULT_PAYMENT_GATEWAY
  );
  const [error, setError] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [confirmed, setConfirmed] = useState<SeekerRegistration | null>(null);

  useEffect(() => {
    if (!initialConfig) return;
    setForm((prev) => ({
      ...prev,
      days: initialConfig.days,
      practices: initialConfig.practices,
      preferredMode: initialConfig.mode,
      preferredSessionDuration: initialConfig.sessionDuration,
      participatingEmployees: String(
        initialConfig.participatingCount || prev.participatingEmployees || '10'
      ),
    }));
  }, [initialConfig]);

  const activeTeamTier = resolveTeamTierFromCount(
    Number(form.participatingEmployees) || 10
  );

  const builderConfig: CorporateProgramConfig = {
    days: form.days,
    practices: form.practices,
    mode: form.preferredMode,
    sessionDuration: form.preferredSessionDuration,
    teamTier: activeTeamTier,
    participatingCount: Number(form.participatingEmployees) || 10,
  };

  const pricing = calculateCorporateProgramFee(builderConfig, rate);

  const selectedPracticeLabels = CORPORATE_PRACTICES.filter((p) =>
    form.practices.includes(p.id)
  ).map((p) => p.label);

  const toggleMultiString = (
    field: 'challenges' | 'expectedOutcomes',
    option: string
  ) => {
    setForm((prev) => {
      const current = prev[field];
      const exists = current.includes(option);
      const next = exists
        ? current.filter((item) => item !== option)
        : [...current, option];
      return { ...prev, [field]: next };
    });
  };

  const togglePractice = (id: CorporatePracticeId) => {
    setForm((prev) => {
      const exists = prev.practices.includes(id);
      if (exists && prev.practices.length === 1 && !prev.needConsultation) {
        return prev;
      }
      return {
        ...prev,
        practices: exists
          ? prev.practices.filter((item) => item !== id)
          : [...prev.practices, id],
      };
    });
  };

  const handleBuilderChange = (next: CorporateProgramConfig) => {
    setForm((prev) => ({
      ...prev,
      days: next.days,
      practices: next.practices,
      preferredMode: next.mode,
      preferredSessionDuration: next.sessionDuration,
      participatingEmployees: String(
        next.participatingCount || prev.participatingEmployees || '25'
      ),
    }));
  };

  const scrollToForm = () => {
    const el = document.getElementById('corporate-registration-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const createCorporateRecord = (): SeekerRegistration | null => {
    setError('');
    const validationError = validateCorporateRegistrationForm(form);
    if (validationError) {
      setError(validationError);
      return null;
    }

    const activeCurr = normalizeCurrencyCode(currency);
    const localAmount =
      activeCurr === 'INR'
        ? pricing.totalInr
        : activeCurr === 'USD'
        ? pricing.totalUsd
        : convertUsdToCurrency(pricing.totalUsd, activeCurr, rates, rate);
    const effectiveGw = normalizeGatewaySelection(selectedGateway, {
      currency: activeCurr,
      kind: 'program',
      isDonation: false,
      amountUsd: pricing.totalUsd,
      amountInr: pricing.totalInr,
      rate,
      rates,
    });

    const record: SeekerRegistration = {
      id: `${Date.now()}`,
      kind: 'program',
      itemTitle: `Corporate Wellness (${pricing.clampedDays} Days · ${selectedPracticeLabels.join(', ')}) — ${form.companyName.trim()}`,
      fullName: `${form.contactPerson.trim()} (${form.companyName.trim()})`,
      email: form.email.trim(),
      phone: form.phone.trim() || 'Not provided',
      preferredMode: `${form.preferredMode} · ${form.preferredSessionDuration}`,
      preferredSlot: form.preferredDate
        ? `Starts ${form.preferredDate} (${pricing.clampedDays} Days)`
        : undefined,
      countryCity: form.cityCountry.trim(),
      experienceLevel: `${form.participatingEmployees} participating / ${form.totalEmployees} employees (${form.employeeAgeGroup})`,
      intentionNotes: formatCorporateRegistrationNotes(form, pricing),
      gatewaySelected: effectiveGw,
      discountApplied: false,
      currency: activeCurr,
      amountPaid: localAmount,
      amountLocal: localAmount,
      amountInr: pricing.totalInr,
      amountUsd: pricing.totalUsd,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      referenceCode: `CORP-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    onSaveRegistration(record);
    return record;
  };

  const handleSubmitCorporateForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const syncEmailCheck = validateEmailAddressStrict(form.email, confirmEmail);
    if (!syncEmailCheck.valid) {
      setError(
        syncEmailCheck.error ||
          'Please check your Corporate Email Address — the email entered looks invalid.'
      );
      return;
    }
    const serverEmailCheck = await validateUserEmailWithServer(
      form.email,
      confirmEmail
    );
    if (!serverEmailCheck.valid) {
      setError(
        serverEmailCheck.error ||
          'Please check your Corporate Email Address — we could not verify its mail server.'
      );
      return;
    }
    const record = createCorporateRecord();
    if (!record) return;
    setConfirmed(record);
  };

  const handleDirectPay = async () => {
    if (!confirmed) {
      const syncEmailCheck = validateEmailAddressStrict(form.email, confirmEmail);
      if (!syncEmailCheck.valid) {
        setError(
          syncEmailCheck.error ||
            'Please check your Corporate Email Address — the email entered looks invalid.'
        );
        return;
      }
      const serverEmailCheck = await validateUserEmailWithServer(
        form.email,
        confirmEmail
      );
      if (!serverEmailCheck.valid) {
        setError(
          serverEmailCheck.error ||
            'Please check your Corporate Email Address — we could not verify its mail server.'
        );
        return;
      }
    }
    const record = confirmed || createCorporateRecord();
    if (!record) return;
    setConfirmed(record);
    const activeCurr = normalizeCurrencyCode(currency);
    const localAmount =
      activeCurr === 'INR'
        ? pricing.totalInr
        : activeCurr === 'USD'
        ? pricing.totalUsd
        : convertUsdToCurrency(pricing.totalUsd, activeCurr, rates, rate);
    const effectiveGw = normalizeGatewaySelection(selectedGateway, {
      currency: activeCurr,
      kind: 'program',
      isDonation: false,
      amountUsd: pricing.totalUsd,
      amountInr: pricing.totalInr,
      rate,
      rates,
    });
    onProceedToPayment({
      gateway: effectiveGw,
      kind: 'program',
      itemTitle: record.itemTitle,
      subtitle: `${form.preferredMode} · ${form.preferredSessionDuration} · ${form.participatingEmployees} Employees`,
      fullName: record.fullName,
      email: record.email,
      phone: record.phone,
      preferredMode: record.preferredMode,
      preferredSlot: record.preferredSlot,
      amountInr: pricing.totalInr,
      amountUsd: pricing.totalUsd,
      amountLocal: localAmount,
      currency: activeCurr,
      discountApplied: false,
      referenceCode: record.referenceCode,
      visualVariant: 'meditation',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-16 flex flex-col gap-12">
      {/* Top Navigation & Header */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('programs-and-sunday-seva')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Programs &amp; Sunday Meditation</span>
          </button>

          <button
            type="button"
            onClick={scrollToForm}
            className="px-4 py-2 rounded-full bg-primary-container text-on-primary text-xs font-bold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5"
          >
            <span>Jump to Registration Form</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <section className="bg-surface-container rounded-3xl p-7 lg:p-10 border border-primary/25 shadow-xl flex flex-col gap-4">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-secondary">
            <Building2 className="w-4 h-4" />
            Exclusively for Corporate Companies for Their Employees · 3 to 21 Days
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
            AtmaSaadhaan Corporate Wellness Programs
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-4xl">
            Designed exclusively for organizations looking to strengthen employee well-being, reduce burnout, improve focus, and nurture emotional resilience. Build a custom <strong className="text-on-surface">3-day to 21-day corporate program</strong> combining Yoga, Pranayama, Meditation, Sound Healing, Reiki, Chakra Healing, Yoga Nidra, and Kundalini Awakening—with live automatic fee calculation calibrated directly from our session &amp; training tiers.
          </p>
          <div className="flex flex-wrap gap-2 text-xs pt-1">
            <span className="px-3 py-1.5 rounded-lg bg-surface-container-low border border-primary/30 text-primary font-semibold">
              Corporate Organizations Only
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/25 text-on-surface-variant">
              Duration: Minimum 3 Days – Maximum 21 Days
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/25 text-on-surface-variant">
              8 Energy &amp; Yogic Modalities
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-surface-container-low border border-outline-variant/25 text-on-surface-variant">
              Online (Zoom) · Offline (On-Site) · Hybrid
            </span>
          </div>
        </section>
      </div>

      {/* Interactive Builder */}
      <CorporateProgramBuilder
        config={builderConfig}
        onChange={handleBuilderChange}
        onProceedToRegistration={scrollToForm}
      />

      {/* Workplace Problems Solved & Benefits */}
      <CorporateDetailsAndProblemsSection onStartRegistration={scrollToForm} />

      {/* Dedicated Corporate Wellness Registration Form */}
      <section id="corporate-registration-form" className="scroll-mt-24 flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
            Dedicated Corporate Registration Form
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-on-surface">
            AtmaSaadhaan Corporate Wellness Registration Form
          </h2>
          <p className="text-sm text-on-surface-variant max-w-3xl leading-relaxed">
            Please fill in your organization details below so our team can design and schedule your customized 3–21 day corporate wellness program. All changes to days, practices, team size, mode, or session duration automatically update the program fee.
          </p>
        </div>

        {confirmed ? (
          <div
            data-testid="corporate-confirmation-card"
            className="bg-surface-container rounded-3xl p-8 lg:p-10 border border-tertiary/35 shadow-xl flex flex-col gap-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-tertiary/15 text-tertiary flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-tertiary block">
                  Corporate Inquiry Registered · Ref {confirmed.referenceCode}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-on-surface mt-1">
                  {confirmed.itemTitle}
                </h3>
                <p className="text-sm text-on-surface-variant mt-2 leading-relaxed max-w-2xl">
                  {CORPORATE_CONFIRMATION_MESSAGE}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-surface-container-low rounded-2xl p-5 border border-outline-variant/20 text-xs">
              <div>
                <span className="text-on-surface-variant block">Organization &amp; Contact</span>
                <strong className="text-on-surface mt-0.5 block">{confirmed.fullName}</strong>
              </div>
              <div>
                <span className="text-on-surface-variant block">Team &amp; Schedule</span>
                <strong className="text-on-surface mt-0.5 block">{confirmed.preferredSlot}</strong>
              </div>
              <div>
                <span className="text-on-surface-variant block">Format</span>
                <strong className="text-on-surface mt-0.5 block">{confirmed.preferredMode}</strong>
              </div>
              <div>
                <span className="text-on-surface-variant block">Calculated Program Fee</span>
                <strong className="text-primary tabular-nums mt-0.5 block">
                  {formatInr(confirmed.amountInr || pricing.totalInr)} /{' '}
                  {formatUsd(confirmed.amountUsd || pricing.totalUsd)}
                </strong>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDirectPay}
                className="px-6 py-3 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>Proceed to Corporate Fee Payment (UPI / PayPal / Wise / Card)</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmed(null)}
                className="px-5 py-3 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors"
              >
                Edit / Submit Another Organization
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmitCorporateForm}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Main Corporate Intake Form */}
            <div className="lg:col-span-8 bg-surface-container rounded-3xl p-6 lg:p-8 border border-outline-variant/20 flex flex-col gap-6">
              {/* Corporate-only acknowledgement */}
              <label className="flex items-start gap-3 p-4 rounded-2xl bg-surface-container-low border border-primary/30 cursor-pointer">
                <input
                  type="checkbox"
                  data-testid="corp-only-checkbox"
                  checked={form.corporateOnlyConfirmed}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      corporateOnlyConfirmed: e.target.checked,
                    }))
                  }
                  className="mt-0.5 accent-amber-500"
                />
                <span className="text-xs text-on-surface leading-relaxed">
                  <strong>Corporate Companies &amp; Employees Only *:</strong> I confirm that this program registration is submitted on behalf of a registered company or organization for its employees/leadership team (3 to 21 day format).
                </span>
              </label>

              {/* Section 1: Company Details */}
              <div className="flex flex-col gap-4 border-b border-outline-variant/20 pb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Section 1 · Company Details
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-company-name"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Company Name *
                    </label>
                    <input
                      id="corp-company-name"
                      type="text"
                      value={form.companyName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, companyName: e.target.value }))
                      }
                      placeholder="e.g., Horizon Systems Pvt. Ltd."
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-industry-type"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Industry Type *
                    </label>
                    <input
                      id="corp-industry-type"
                      list="corp-industry-suggestions"
                      type="text"
                      value={form.industryType}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, industryType: e.target.value }))
                      }
                      placeholder="e.g., IT / Software, Finance, Manufacturing"
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                    <datalist id="corp-industry-suggestions">
                      {CORPORATE_INDUSTRY_OPTIONS.map((ind) => (
                        <option key={ind} value={ind} />
                      ))}
                    </datalist>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-company-address"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Company Address *
                    </label>
                    <textarea
                      id="corp-company-address"
                      rows={2}
                      value={form.companyAddress}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, companyAddress: e.target.value }))
                      }
                      placeholder="Office floor, street, business park..."
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-city-country"
                      className="text-xs font-semibold text-on-surface"
                    >
                      City &amp; Country *
                    </label>
                    <input
                      id="corp-city-country"
                      type="text"
                      value={form.cityCountry}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, cityCountry: e.target.value }))
                      }
                      placeholder="e.g., Bengaluru, India / London, UK"
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Contact Person */}
              <div className="flex flex-col gap-4 border-b border-outline-variant/20 pb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Section 2 · Contact Person
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-contact-person"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Contact Person *
                    </label>
                    <input
                      id="corp-contact-person"
                      type="text"
                      value={form.contactPerson}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, contactPerson: e.target.value }))
                      }
                      placeholder="Full name of coordinator / HR lead"
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-designation"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Designation *
                    </label>
                    <input
                      id="corp-designation"
                      type="text"
                      value={form.designation}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, designation: e.target.value }))
                      }
                      placeholder="e.g., HR Head / People Ops / Director"
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <ValidatedEmailFields
                      email={form.email}
                      onEmailChange={(next) => {
                        setForm((prev) => ({ ...prev, email: next }));
                        if (error) setError('');
                      }}
                      confirmEmail={confirmEmail}
                      onConfirmEmailChange={(next) => {
                        setConfirmEmail(next);
                        if (error) setError('');
                      }}
                      emailId="corp-email"
                      confirmEmailId="corp-confirm-email"
                      emailLabel="Corporate Email Address *"
                      confirmEmailLabel="Confirm Corporate Email *"
                      placeholder="hr@yourcompany.com"
                      inputClassName="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-phone"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Phone / WhatsApp Number (Recommended)
                    </label>
                    <input
                      id="corp-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+91 99032 96390"
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Employee Details */}
              <div className="flex flex-col gap-4 border-b border-outline-variant/20 pb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>Section 3 · Employee Details</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-total-employees"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Total Number of Employees *
                    </label>
                    <input
                      id="corp-total-employees"
                      type="number"
                      min={1}
                      value={form.totalEmployees}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          totalEmployees: e.target.value,
                        }))
                      }
                      placeholder="e.g., 200"
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface tabular-nums focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-participating-employees"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Employees Participating * (+50% / 10 People)
                    </label>
                    <input
                      id="corp-participating-employees"
                      data-testid="corp-form-participating-input"
                      type="number"
                      min={1}
                      value={form.participatingEmployees}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          participatingEmployees: e.target.value,
                        }))
                      }
                      placeholder="e.g., 10 or 20"
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface tabular-nums focus:outline-none focus:border-primary"
                    />
                    <span className="text-[10px] text-secondary font-medium">
                      {pricing.bracketLabel} ({pricing.teamMultiplier}x rate)
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-age-group"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Employee Age Group *
                    </label>
                    <select
                      id="corp-age-group"
                      value={form.employeeAgeGroup}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          employeeAgeGroup: e.target.value,
                        }))
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
                    >
                      {CORPORATE_AGE_GROUP_OPTIONS.map((grp) => (
                        <option key={grp} value={grp}>
                          {grp}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 4: Program Requirements */}
              <div className="flex flex-col gap-4 border-b border-outline-variant/20 pb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Section 4 · Program Requirements (Min 3 – Max 21 Days)
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-form-days"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Number of Days (3–21) *
                    </label>
                    <input
                      id="corp-form-days"
                      data-testid="corp-form-days-input"
                      type="number"
                      min={CORPORATE_MIN_DAYS}
                      max={CORPORATE_MAX_DAYS}
                      value={form.days}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          days: Math.min(
                            CORPORATE_MAX_DAYS,
                            Math.max(CORPORATE_MIN_DAYS, Number(e.target.value) || CORPORATE_MIN_DAYS)
                          ),
                        }))
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface tabular-nums focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-form-mode"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Preferred Mode *
                    </label>
                    <select
                      id="corp-form-mode"
                      value={form.preferredMode}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredMode: e.target.value as CorporateDeliveryMode,
                        }))
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
                    >
                      {CORPORATE_MODE_OPTIONS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-form-session-len"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Preferred Session Duration *
                    </label>
                    <select
                      id="corp-form-session-len"
                      value={form.preferredSessionDuration}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          preferredSessionDuration:
                            e.target.value as CorporateSessionDuration,
                        }))
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
                    >
                      {CORPORATE_DURATION_OPTIONS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="corp-preferred-date"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Preferred Start Date *
                    </label>
                    <input
                      id="corp-preferred-date"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, preferredDate: e.target.value }))
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-on-surface">
                    Which program practices are you interested in? * (Select one or more)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {CORPORATE_PRACTICES.map((p) => {
                      const checked = form.practices.includes(p.id);
                      return (
                        <label
                          key={p.id}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs cursor-pointer transition-colors ${
                            checked
                              ? 'bg-primary-container/15 border-primary text-on-surface font-semibold'
                              : 'bg-surface-container-low border-outline-variant/20 text-on-surface-variant'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => togglePractice(p.id)}
                            className="accent-amber-500"
                          />
                          <span>{p.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  <label className="flex items-center gap-2 text-xs text-on-surface-variant cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={form.needConsultation}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          needConsultation: e.target.checked,
                        }))
                      }
                      className="accent-amber-500"
                    />
                    <span>Not sure / Also include 15-min consultation to finalize practice mix</span>
                  </label>
                </div>
              </div>

              {/* Section 5: Problem Identification & Outcomes */}
              <div className="flex flex-col gap-4">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Section 5 · Problem Identification &amp; Expected Outcomes
                </span>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-on-surface">
                    What challenges are your employees currently facing? *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CORPORATE_CHALLENGES_OPTIONS.map((ch) => {
                      const checked = form.challenges.includes(ch);
                      return (
                        <label
                          key={ch}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs cursor-pointer transition-colors ${
                            checked
                              ? 'bg-secondary/15 border-secondary text-on-surface font-semibold'
                              : 'bg-surface-container-low border-outline-variant/20 text-on-surface-variant'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleMultiString('challenges', ch)}
                            className="accent-amber-500"
                          />
                          <span>{ch}</span>
                        </label>
                      );
                    })}
                  </div>
                  {form.challenges.includes('Other') && (
                    <input
                      type="text"
                      value={form.otherChallengeNote}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          otherChallengeNote: e.target.value,
                        }))
                      }
                      placeholder="Describe other workplace challenges..."
                      className="px-4 py-2 rounded-xl bg-surface-container-low border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
                    />
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-on-surface">
                    What outcomes are you expecting? *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {CORPORATE_OUTCOMES_OPTIONS.map((out) => {
                      const checked = form.expectedOutcomes.includes(out);
                      return (
                        <label
                          key={out}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs cursor-pointer transition-colors ${
                            checked
                              ? 'bg-tertiary/15 border-tertiary text-on-surface font-semibold'
                              : 'bg-surface-container-low border-outline-variant/20 text-on-surface-variant'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleMultiString('expectedOutcomes', out)
                            }
                            className="accent-emerald-500"
                          />
                          <span>{out}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="corp-specific-requirements"
                    className="text-xs font-semibold text-on-surface"
                  >
                    Any specific requirements or notes? *
                  </label>
                  <textarea
                    id="corp-specific-requirements"
                    rows={3}
                    value={form.specificRequirements}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        specificRequirements: e.target.value,
                      }))
                    }
                    placeholder="Share preferred time slots (e.g., 8:30 AM or 5:30 PM IST), shifts, language preferences, or leadership retreat details..."
                    className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {error && (
                <p
                  data-testid="corp-form-error"
                  className="text-xs text-error font-semibold"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  data-testid="corp-submit-btn"
                  className="px-6 py-3.5 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-2 shadow-lg shadow-primary-container/20"
                >
                  <span>Submit Corporate Program Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Sticky Corporate Summary & Direct Payment Panel */}
            <aside className="lg:col-span-4 bg-surface-container rounded-3xl p-6 border border-primary/25 shadow-xl flex flex-col gap-5 sticky top-24">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Corporate Fee Summary
                </span>
                <CurrencySelector
                  value={currency}
                  onChange={(nextCurr) => {
                    const code = normalizeCurrencyCode(nextCurr);
                    setCurrency(code);
                    setSelectedCurrency(code);
                    setSelectedGateway((prev) =>
                      normalizeGatewaySelection(prev, {
                        currency: code,
                        kind: 'program',
                        isDonation: false,
                        amountUsd: pricing.totalUsd,
                        amountInr: pricing.totalInr,
                        rate,
                        rates,
                      })
                    );
                  }}
                  testId="corp-currency-selector"
                  compact
                />
              </div>

              <div className="border-b border-outline-variant/20 pb-4 flex flex-col gap-1">
                <h3 className="font-serif text-xl font-semibold text-on-surface">
                  {form.companyName.trim() || 'Custom Corporate Program'}
                </h3>
                <span className="text-xs text-on-surface-variant">
                  {pricing.clampedDays} Days · {form.preferredSessionDuration} ·{' '}
                  {form.preferredMode}
                </span>
              </div>

              <div className="flex flex-col gap-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">Practices</span>
                  <span className="text-on-surface font-semibold text-right">
                    {selectedPracticeLabels.join(', ') || 'Consultation'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">Participating Employees</span>
                  <span className="text-on-surface font-semibold tabular-nums text-right">
                    {form.participatingEmployees || 10} ({pricing.bracketLabel} · {pricing.teamMultiplier}x)
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">1–10 Employees Base</span>
                  <span className="text-on-surface font-semibold tabular-nums">
                    {formatInr(pricing.baseTenEmployeeInr)}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-on-surface-variant">Daily Equivalent</span>
                  <span className="text-on-surface font-semibold tabular-nums">
                    {formatInr(pricing.perDayInr)} / ${pricing.perDayUsd} USD
                  </span>
                </div>
                {pricing.durationDiscountPercent > 0 && (
                  <div className="flex justify-between gap-2 text-tertiary font-semibold">
                    <span>Multi-Day Continuity ({pricing.clampedDays}d)</span>
                    <span>{pricing.durationDiscountPercent}% Applied</span>
                  </div>
                )}
              </div>

              <div
                className={`rounded-xl p-3 border text-[11px] leading-relaxed ${
                  pricing.includesExtraLogistics
                    ? 'bg-secondary/10 border-secondary/35 text-on-surface'
                    : 'bg-surface-container-low border-outline-variant/20 text-on-surface-variant'
                }`}
              >
                <strong className="text-primary">{form.preferredMode} Terms:</strong>{' '}
                {pricing.logisticsNotice}
              </div>

              <div className="rounded-2xl bg-surface-container-low p-4 border border-outline-variant/20 flex justify-between items-baseline">
                <span className="text-xs font-semibold text-on-surface">
                  Total ({normalizeCurrencyCode(currency)})
                </span>
                <div className="text-right">
                  <span className="font-serif text-2xl font-bold text-primary tabular-nums block">
                    {formatCurrencyAmount(
                      normalizeCurrencyCode(currency) === 'INR'
                        ? pricing.totalInr
                        : convertUsdToCurrency(pricing.totalUsd, currency, rates, rate),
                      currency
                    )}
                  </span>
                  <span className="text-xs font-semibold text-secondary tabular-nums block">
                    {formatUsd(pricing.totalUsd)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                  Payment Method ({normalizeCurrencyCode(currency)})
                </span>
                {(() => {
                  const allowedGws = getAllowedGateways({
                    currency,
                    kind: 'program',
                    isDonation: false,
                    amountUsd: pricing.totalUsd,
                    amountInr: pricing.totalInr,
                    rate,
                    rates,
                  });
                  const activeGw = normalizeGatewaySelection(selectedGateway, {
                    currency,
                    kind: 'program',
                    isDonation: false,
                    amountUsd: pricing.totalUsd,
                    amountInr: pricing.totalInr,
                    rate,
                    rates,
                  });
                  const labels: Record<PaymentGateway, string> = {
                    upi: 'UPI (₹)',
                    paypal: 'PayPal',
                    wise: 'Wise',
                    card: 'Card → PayPal',
                    emi: 'EMI',
                  };
                  return (
                    <div
                      className={`grid gap-1.5 ${
                        allowedGws.length === 2
                          ? 'grid-cols-2'
                          : allowedGws.length === 3
                          ? 'grid-cols-3'
                          : 'grid-cols-2 sm:grid-cols-4'
                      }`}
                    >
                      {allowedGws.map((gw) => (
                        <button
                          key={gw}
                          type="button"
                          onClick={() => setSelectedGateway(gw)}
                          className={`px-2 py-2 rounded-lg text-[11px] font-bold border transition-colors ${
                            activeGw === gw
                              ? 'bg-primary-container text-on-primary border-primary'
                              : 'bg-surface-container-low text-on-surface-variant border-outline-variant/20 hover:text-on-surface'
                          }`}
                        >
                          {labels[gw]}
                        </button>
                      ))}
                    </div>
                  );
                })()}
              </div>

              <button
                type="button"
                data-testid="corp-direct-pay-btn"
                onClick={handleDirectPay}
                className="w-full py-3.5 px-4 rounded-full bg-surface-container-high border border-primary/35 text-on-surface text-xs font-bold uppercase tracking-wider hover:bg-primary-container hover:text-on-primary transition-colors inline-flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>Proceed to Corporate Payment</span>
              </button>

              <div className="flex items-start gap-2 text-[11px] text-on-surface-variant leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                <span>
                  Corporate registrations are emailed directly to{' '}
                  <strong className="text-on-surface">atmasaadhaan@gmail.com</strong> with your chosen days, practices, and employee goals.
                </span>
              </div>
            </aside>
          </form>
        )}
      </section>
    </div>
  );
};
