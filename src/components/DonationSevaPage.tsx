import React, { useState } from 'react';
import {
  CheckCircle2,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { CurrencyMode, SeekerRegistration } from '../types';
import {
  convertUsdToCurrency,
  formatCurrencyAmount,
  getQuickPayPresetsForCurrency,
  normalizeCurrencyCode,
} from '../utils/currencies';
import {
  buildMailtoNotificationUrl,
  OWNER_NOTIFICATION_EMAIL,
} from '../utils/emailNotifications';
import {
  formatInr,
  formatUsd,
  normalizeMultiCurrencyAmount,
  WISE_MIN_USD,
} from '../utils/pricing';
import { CurrencySelector } from './CurrencySelector';
import { MasterPracticeVisual } from './MasterPracticeVisual';
import { QuickPaymentPanel } from './QuickPaymentPanel';
import {
  validateEmailAddressStrict,
  validateUserEmailWithServer,
} from '../utils/emailValidation';
import { ValidatedEmailFields } from './ValidatedEmailFields';

interface DonationSevaPageProps {
  onSaveRegistration: (record: SeekerRegistration) => void;
}

const SEVA_CAUSES = [
  {
    id: 'sunday-seva-fund',
    title: 'Sunday Community Meditation & Practice (6:30 PM IST)',
    description:
      'Supports our Sunday 6:30 PM IST donation-based community meditation sessions (energy exchange required; sessions cannot be free).',
  },
  {
    id: 'content-publishing',
    title: 'Educational Content & Spiritual Books',
    description:
      'Helps create educational yogic content and publish spiritual books on Yoga, Pranayama, Mudras, and Mantras.',
  },
  {
    id: 'kolkata-seva',
    title: 'AtmaSaadhaan General Seva Fund (Kolkata)',
    description:
      'Sustains ongoing spiritual guidance, community gatherings, and seeker scholarships.',
  },
];

export const DonationSevaPage: React.FC<DonationSevaPageProps> = ({
  onSaveRegistration,
}) => {
  const { rate, rates, selectedCurrency, setSelectedCurrency } = useExchangeRate();
  const [selectedCause, setSelectedCause] = useState(SEVA_CAUSES[0].id);
  const [currency, setCurrency] = useState<CurrencyMode>(() =>
    normalizeCurrencyCode(selectedCurrency || 'INR')
  );
  const [enteredAmount, setEnteredAmount] = useState<number>(() => {
    const startCurr = normalizeCurrencyCode(selectedCurrency || 'INR');
    return startCurr === 'INR'
      ? 1100
      : convertUsdToCurrency(12, startCurr, rates, rate);
  });
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sankalpaNote, setSankalpaNote] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const activeCurrency = normalizeCurrencyCode(currency);
  const normalized = normalizeMultiCurrencyAmount(
    Math.max(1, enteredAmount || 1),
    activeCurrency,
    rates,
    rate
  );
  const presets = getQuickPayPresetsForCurrency(activeCurrency, rates, rate);
  const formattedTotal = formatCurrencyAmount(
    normalized.amountLocal,
    activeCurrency
  );

  const selectedCauseObj =
    SEVA_CAUSES.find((c) => c.id === selectedCause) || SEVA_CAUSES[0];

  const handleCurrencyChange = (nextCurr: CurrencyMode) => {
    const code = normalizeCurrencyCode(nextCurr);
    setCurrency(code);
    setSelectedCurrency(code);
    const nextVal =
      code === 'INR'
        ? Math.max(1, Math.round(normalized.amountInr))
        : convertUsdToCurrency(Math.max(1, normalized.amountUsd), code, rates, rate);
    setEnteredAmount(nextVal);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || normalized.amountLocal <= 0) {
      setError('Please enter your name and a valid seva amount.');
      return;
    }
    const syncEmailCheck = validateEmailAddressStrict(email, confirmEmail);
    if (!syncEmailCheck.valid) {
      setError(
        syncEmailCheck.error ||
          'Please check your email address — the email entered looks invalid.'
      );
      return;
    }

    setSubmitting(true);
    const serverEmailCheck = await validateUserEmailWithServer(email, confirmEmail);
    setSubmitting(false);
    if (!serverEmailCheck.valid) {
      setError(
        serverEmailCheck.error ||
          'Please check your email address — we could not verify its mail server.'
      );
      return;
    }

    const refCode = `SEVA-${Math.floor(100000 + Math.random() * 900000)}`;
    onSaveRegistration({
      id: `${Date.now()}`,
      kind: 'seva',
      itemTitle: selectedCauseObj.title,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || 'Not provided',
      preferredMode: sankalpaNote.trim()
        ? `Sankalpa: ${sankalpaNote.trim()}`
        : 'Voluntary Seva Contribution',
      intentionNotes: sankalpaNote.trim() || undefined,
      discountApplied: false,
      currency: activeCurrency,
      amountPaid: normalized.amountLocal,
      amountLocal: normalized.amountLocal,
      amountInr: normalized.amountInr,
      amountUsd: normalized.amountUsd,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      referenceCode: refCode,
    });
    setConfirmedRef(refCode);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 lg:px-12 py-12 lg:py-20 flex flex-col gap-10">
      <div className="bg-surface-container rounded-3xl p-7 lg:p-10 border border-outline-variant/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 flex flex-col gap-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
            Donation · AtmaSaadhaan · No EMI Options on Donations
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl font-semibold text-on-surface leading-tight">
            Voluntary Donation &amp; Sacred Seva
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Contribute in any world currency at live US Dollar exchange rates. Select <strong>INR</strong> for instant UPI QR (no EMI on donations), or any <strong>international currency</strong> for PayPal &amp; Direct Card Checkout — with Wise unlocking for contributions above ${WISE_MIN_USD} USD.
          </p>
        </div>
        <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-primary/25 shadow-xl">
          <MasterPracticeVisual
            variant="meditation"
            className="h-56 w-full"
            caption="Sunday Seva & Sacred Offering"
          />
        </div>
      </div>

      {/* Interactive Payment Panel (Strict Donation Rules: No EMI; INR=UPI only; Other=PayPal, Card, Wise if >$20 USD) */}
      <QuickPaymentPanel
        title="Enter Amount & Choose Payment Option"
        subtitle={`INR mode supports UPI only. Other world currencies support PayPal and Website Card payment (no EMI on donations), and unlock Wise when contribution is above $${WISE_MIN_USD} USD.`}
        itemTitle={selectedCauseObj.title}
        defaultAmountInr={normalized.amountInr}
        defaultCurrency={activeCurrency}
        allowEmi={false}
        donationRules
        onAmountChange={({ currency: c, amountLocal }) => {
          setCurrency(normalizeCurrencyCode(c));
          setEnteredAmount(amountLocal);
        }}
      />

      {confirmedRef ? (
        <div className="bg-surface-container rounded-3xl p-8 lg:p-10 border border-tertiary/30 flex flex-col gap-5">
          <div className="flex items-center gap-3 text-tertiary">
            <CheckCircle2 className="w-7 h-7" />
            <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-on-surface">
              Gratitude for Your Seva Pledge ({formattedTotal})
            </h2>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Your contribution record of{' '}
            <strong className="text-primary tabular-nums">{formattedTotal}</strong> ({formatUsd(normalized.amountUsd)})
            has been saved in your Seeker Sanctuary under reference{' '}
            <span className="font-mono text-secondary font-bold">{confirmedRef}</span>. Use the payment option above to complete your offering if not already completed.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={buildMailtoNotificationUrl({
                id: confirmedRef,
                category: 'seva',
                fullName: fullName.trim(),
                email: email.trim(),
                phone: phone.trim() || undefined,
                itemTitle: selectedCauseObj.title,
                currency: activeCurrency,
                amountInr: normalized.amountInr,
                amountUsd: normalized.amountUsd,
                amountLocal: normalized.amountLocal,
                amountPaid: normalized.amountLocal,
                notes: sankalpaNote.trim() || undefined,
                referenceCode: confirmedRef,
                recipientEmail: OWNER_NOTIFICATION_EMAIL,
                deliveryStatus: 'pending_gmail_dispatch',
                deliveryChannel: 'Email App',
                deliveryMessage: '',
                createdAt: new Date().toISOString(),
              })}
              className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container transition-colors"
            >
              Send Seva Details via Email ({OFFICIAL_LINKS.email})
            </a>
            <button
              type="button"
              onClick={() => {
                setConfirmedRef(null);
                setSankalpaNote('');
              }}
              className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors"
            >
              Record Another Offering
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-surface-container rounded-3xl p-6 lg:p-10 border border-outline-variant/20 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-secondary block mb-3">
                1. Choose Seva Cause
              </label>
              <div className="flex flex-col gap-3">
                {SEVA_CAUSES.map((cause) => (
                  <button
                    key={cause.id}
                    type="button"
                    onClick={() => setSelectedCause(cause.id)}
                    className={`text-left p-4 rounded-xl border transition-colors ${
                      selectedCause === cause.id
                        ? 'bg-surface-container-high border-primary text-on-surface'
                        : 'bg-surface-container-low border-outline-variant/20 text-on-surface-variant hover:border-outline-variant/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-lg font-semibold text-on-surface">
                        {cause.title}
                      </span>
                      {selectedCause === cause.id && (
                        <HeartHandshake className="w-4 h-4 text-primary shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-on-surface-variant mt-1">
                      {cause.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <label className="text-xs font-bold uppercase tracking-wider text-secondary">
                  2. Select Local Currency &amp; Amount ({activeCurrency})
                </label>
                <span className="text-xs text-on-surface-variant tabular-nums">
                  {formatUsd(normalized.amountUsd)} · {formatInr(normalized.amountInr)}
                </span>
              </div>

              <CurrencySelector
                value={activeCurrency}
                onChange={handleCurrencyChange}
                testId="donation-currency-selector"
                compact
                isDonation
              />

              <div className="flex flex-wrap gap-2">
                {presets.map((amt) => {
                  const active = enteredAmount === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setEnteredAmount(amt)}
                      className={`px-4 py-2.5 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                        active
                          ? 'bg-primary-container text-on-primary'
                          : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface border border-outline-variant/20'
                      }`}
                    >
                      {formatCurrencyAmount(amt, activeCurrency)}
                    </button>
                  );
                })}
              </div>
              <input
                type="number"
                min={1}
                step={activeCurrency === 'INR' ? '1' : '0.01'}
                placeholder={`Enter custom amount in ${activeCurrency}`}
                value={enteredAmount}
                onChange={(e) => setEnteredAmount(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="w-4 h-4" />
              <span>Record Seva Contribution</span>
            </div>

            <div className="flex flex-col gap-3">
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container border border-outline-variant/25 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary"
              />
              <ValidatedEmailFields
                layout="stack"
                email={email}
                onEmailChange={(next) => {
                  setEmail(next);
                  if (error) setError('');
                }}
                confirmEmail={confirmEmail}
                onConfirmEmailChange={(next) => {
                  setConfirmEmail(next);
                  if (error) setError('');
                }}
                emailId="seva-email"
                confirmEmailId="seva-confirm-email"
                placeholder="yourname@gmail.com"
                inputClassName="w-full px-3.5 py-2.5 rounded-lg bg-surface-container border border-outline-variant/25 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary"
              />
              <input
                type="tel"
                placeholder="WhatsApp / Phone Number (Optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container border border-outline-variant/25 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary"
              />
              <textarea
                rows={3}
                placeholder="Prayer or Sankalpa Note (Optional)"
                value={sankalpaNote}
                onChange={(e) => setSankalpaNote(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container border border-outline-variant/25 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary resize-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                data-testid="seva-form-error"
                className="text-xs font-semibold text-error bg-error/10 border border-error/25 rounded-lg px-3 py-2"
              >
                {error}
              </p>
            )}

            <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between text-sm">
              <span className="text-on-surface-variant">Contribution ({activeCurrency})</span>
              <span className="font-serif text-2xl font-semibold text-primary tabular-nums">
                {formattedTotal}
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container disabled:opacity-60 transition-colors"
            >
              {submitting ? 'Verifying Email...' : 'Log Seva Offering'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
