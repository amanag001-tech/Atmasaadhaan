import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Globe,
  Landmark,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import {
  CurrencyMode,
  PagePath,
  PaymentCheckoutContext,
  PaymentGateway,
} from '../types';
import {
  convertUsdToCurrency,
  formatCurrencyAmount,
  normalizeCurrencyCode,
} from '../utils/currencies';
import {
  buildGatewayPaymentUrls,
  formatInr,
  formatUsd,
  getAllowedGateways,
  isEmiAllowedForCheckout,
  normalizeGatewaySelection,
  WISE_MIN_USD,
} from '../utils/pricing';
import {
  buildMailtoNotificationUrl,
  OWNER_NOTIFICATION_EMAIL,
} from '../utils/emailNotifications';
import { getGmailAuthState } from '../utils/gmailAuth';
import { submitNotificationEvent } from '../utils/notificationClient';
import { CardPaymentPanel, EmiOptionsPanel } from './CardAndEmiPanels';
import { CurrencySelector } from './CurrencySelector';
import {
  getCourseVisualVariant,
  MasterPracticeVisual,
} from './MasterPracticeVisual';
import { QuickPaymentPanel } from './QuickPaymentPanel';
import { UpiQrCard } from './UpiQrCard';

interface PaymentPageProps {
  checkout: PaymentCheckoutContext | null;
  onChangeGateway: (gateway: PaymentGateway) => void;
  onChangeCurrency?: (currency: CurrencyMode) => void;
  onNavigate: (path: PagePath, preselectId?: string) => void;
  onPaymentConfirmedLogged?: () => void;
}

export const PaymentPage: React.FC<PaymentPageProps> = ({
  checkout,
  onChangeGateway,
  onChangeCurrency,
  onNavigate,
  onPaymentConfirmedLogged,
}) => {
  const { rate, rates, setSelectedCurrency } = useExchangeRate();
  const [transactionRef, setTransactionRef] = useState('');
  const [submittingPaymentLog, setSubmittingPaymentLog] = useState(false);
  const [paymentSubmitted, setPaymentSubmitted] = useState(false);

  if (!checkout) {
    return (
      <div className="max-w-5xl mx-auto px-5 lg:px-12 py-12 lg:py-16 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
              AtmaSaadhaan Global Payment Desk
            </span>
            <h1 className="font-serif text-3xl lg:text-4xl font-semibold text-on-surface mt-1">
              Multi-Currency Checkout · Live USD Exchange Rates
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('course-registration')}
              className="px-4 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container transition-colors"
            >
              Course Registration
            </button>
            <button
              type="button"
              onClick={() => onNavigate('session-booking')}
              className="px-4 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors"
            >
              1-on-1 Session
            </button>
          </div>
        </div>

        <QuickPaymentPanel
          title="Select Your Local Currency & Pay Instantly"
          subtitle="INR enables UPI & EMI only. International currencies enable PayPal, Direct Website Card Payment (settles to PayPal), EMI, and Wise (above $20 USD)."
          defaultAmountInr={2500}
          allowEmi
        />
      </div>
    );
  }

  const activeCurrency = normalizeCurrencyCode(checkout.currency || 'INR');
  const isDonationCheckout =
    checkout.kind === 'seva' || Boolean(checkout.isDonation);
  const emiAllowed = isEmiAllowedForCheckout({
    kind: checkout.kind,
    isDonation: isDonationCheckout,
  });

  const allowedGateways = getAllowedGateways({
    currency: activeCurrency,
    kind: checkout.kind,
    isDonation: isDonationCheckout,
    amountUsd: checkout.amountUsd,
    amountInr: checkout.amountInr,
    rate,
    rates,
  });

  const activeGateway = normalizeGatewaySelection(checkout.gateway, {
    currency: activeCurrency,
    kind: checkout.kind,
    isDonation: isDonationCheckout,
    amountUsd: checkout.amountUsd,
    amountInr: checkout.amountInr,
    rate,
    rates,
  });

  const localConvertedAmount =
    activeCurrency === 'INR'
      ? checkout.amountInr
      : activeCurrency === 'USD'
      ? checkout.amountUsd
      : checkout.amountLocal ??
        convertUsdToCurrency(checkout.amountUsd, activeCurrency, rates, rate);

  const urls = buildGatewayPaymentUrls({
    amountInr: checkout.amountInr,
    amountUsd: checkout.amountUsd,
    itemTitle: checkout.itemTitle,
    referenceCode: checkout.referenceCode,
    currency: activeCurrency,
    rates,
  });

  const backTarget: PagePath =
    checkout.kind === 'course'
      ? 'course-registration'
      : checkout.kind === 'session'
      ? 'session-booking'
      : checkout.kind === 'program'
      ? 'program-registration'
      : 'donation-seva';

  const gatewayTitle =
    activeGateway === 'upi'
      ? 'Pay via UPI QR (India · ₹ INR)'
      : activeGateway === 'paypal'
      ? `Pay via PayPal (${urls.paypalCurrency})`
      : activeGateway === 'wise'
      ? `Pay via Wise (${urls.wiseCurrency})`
      : activeGateway === 'card'
      ? `Pay Directly by Card (${activeCurrency} → PayPal)`
      : `Pay via Flexible EMI Options (${activeCurrency})`;

  const primaryAmountDisplay =
    activeGateway === 'upi'
      ? formatInr(checkout.amountInr, checkout.billingPeriod)
      : formatCurrencyAmount(
          localConvertedAmount,
          activeCurrency,
          checkout.billingPeriod
        );

  const appliedDiscountPct =
    checkout.discountPercent ?? (checkout.kind === 'session' ? 10 : 20);

  const handleCurrencySwitch = (nextCurr: CurrencyMode) => {
    const code = normalizeCurrencyCode(nextCurr);
    setSelectedCurrency(code);
    onChangeCurrency?.(code);
  };

  return (
    <div className="max-w-5xl mx-auto px-5 lg:px-12 py-12 lg:py-20 flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate(backTarget)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Registration Form</span>
        </button>

        <div className="inline-flex items-center gap-2 text-xs text-tertiary font-semibold">
          <Lock className="w-3.5 h-3.5" />
          <span>Live USD Rate Anchored · Ref {checkout.referenceCode}</span>
        </div>
      </div>

      {/* Top Prefilled Amount Banner + Currency Selector */}
      <section className="bg-surface-container rounded-3xl p-6 lg:p-10 border border-primary/35 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 flex flex-col gap-3">
          <div className="flex flex-col gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>
                {activeCurrency === 'INR'
                  ? isDonationCheckout
                    ? 'INR Checkout · UPI Only'
                    : 'INR Checkout · UPI & EMI Only'
                  : `Global Checkout (${activeCurrency}) · Settles via PayPal / Card / Wise`}
              </span>
            </span>

            {onChangeCurrency && (
              <CurrencySelector
                value={activeCurrency}
                onChange={handleCurrencySwitch}
                testId="payment-currency-selector"
                compact
                showRateHint={false}
                className="max-w-lg"
              />
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-on-surface leading-tight">
            {gatewayTitle}
          </h1>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Offering: <strong className="text-on-surface">{checkout.itemTitle}</strong>
            {checkout.discountApplied && (
              <span className="ml-2 inline-block px-2 py-0.5 rounded bg-tertiary/15 text-tertiary text-[11px] font-bold uppercase">
                {appliedDiscountPct}% Seeker Discount Applied
              </span>
            )}
          </p>

          <div className="flex flex-wrap items-baseline gap-4 pt-2">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-on-surface-variant block">
                Amount Payable Now ({activeCurrency})
              </span>
              <span
                data-testid="payment-prefilled-amount"
                className="font-serif text-4xl sm:text-5xl font-semibold text-primary tabular-nums block mt-0.5"
              >
                {primaryAmountDisplay}
              </span>
              <span className="text-xs text-secondary font-semibold tabular-nums block mt-1">
                USD Anchor: {formatUsd(checkout.amountUsd, checkout.billingPeriod)} · INR Equivalent:{' '}
                {formatInr(checkout.amountInr, checkout.billingPeriod)}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-outline-variant/25 bg-surface-container-low">
          <MasterPracticeVisual
            variant={getCourseVisualVariant(checkout.visualVariant || 'yoga-ttc')}
            compact
            className="h-44 w-full"
            caption={checkout.itemTitle}
          />
        </div>
      </section>

      {/* Payment Option Switcher Tabs (Strictly Rule-Filtered) */}
      <div
        className={`grid gap-3 ${
          allowedGateways.length === 1
            ? 'grid-cols-1 sm:grid-cols-2'
            : allowedGateways.length === 2
            ? 'grid-cols-2'
            : allowedGateways.length === 3
            ? 'grid-cols-1 sm:grid-cols-3'
            : 'grid-cols-2 sm:grid-cols-4'
        }`}
      >
        {allowedGateways.includes('upi') && (
          <button
            type="button"
            data-testid="checkout-tab-upi"
            onClick={() => onChangeGateway('upi')}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
              activeGateway === 'upi'
                ? 'bg-primary-container text-on-primary border-primary shadow-lg'
                : 'bg-surface-container text-on-surface border-outline-variant/20 hover:border-primary/40'
            }`}
          >
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-widest block opacity-85">
                UPI QR (INR ₹)
              </span>
              <span className="font-serif text-lg font-semibold tabular-nums block mt-0.5">
                {formatInr(checkout.amountInr)}
              </span>
            </div>
            <Smartphone className="w-5 h-5 shrink-0" />
          </button>
        )}

        {allowedGateways.includes('paypal') && (
          <button
            type="button"
            data-testid="checkout-tab-paypal"
            onClick={() => onChangeGateway('paypal')}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
              activeGateway === 'paypal'
                ? 'bg-secondary-container text-on-secondary-container border-secondary shadow-lg'
                : 'bg-surface-container text-on-surface border-outline-variant/20 hover:border-secondary/40'
            }`}
          >
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-widest block opacity-85">
                PayPal ({urls.paypalCurrency})
              </span>
              <span className="font-serif text-lg font-semibold tabular-nums block mt-0.5">
                {formatCurrencyAmount(urls.paypalAmount, urls.paypalCurrency)}
              </span>
            </div>
            <Globe className="w-5 h-5 shrink-0" />
          </button>
        )}

        {allowedGateways.includes('card') && (
          <button
            type="button"
            data-testid="checkout-tab-card"
            onClick={() => onChangeGateway('card')}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
              activeGateway === 'card'
                ? 'bg-primary-container text-on-primary border-primary shadow-lg'
                : 'bg-surface-container text-on-surface border-outline-variant/20 hover:border-primary/40'
            }`}
          >
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-widest block opacity-85">
                Card → PayPal
              </span>
              <span className="font-serif text-lg font-semibold tabular-nums block mt-0.5">
                {formatCurrencyAmount(localConvertedAmount, activeCurrency)}
              </span>
            </div>
            <CreditCard className="w-5 h-5 shrink-0" />
          </button>
        )}

        {allowedGateways.includes('wise') && (
          <button
            type="button"
            data-testid="checkout-tab-wise"
            onClick={() => onChangeGateway('wise')}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
              activeGateway === 'wise'
                ? 'bg-tertiary text-on-tertiary border-tertiary shadow-lg'
                : 'bg-surface-container text-on-surface border-outline-variant/20 hover:border-tertiary/40'
            }`}
          >
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-widest block opacity-85">
                Wise (&gt;${WISE_MIN_USD} USD)
              </span>
              <span className="font-serif text-lg font-semibold tabular-nums block mt-0.5">
                {formatCurrencyAmount(urls.wiseAmount, urls.wiseCurrency)}
              </span>
            </div>
            <Landmark className="w-5 h-5 shrink-0" />
          </button>
        )}

        {allowedGateways.includes('emi') && emiAllowed && (
          <button
            type="button"
            data-testid="checkout-tab-emi"
            onClick={() => onChangeGateway('emi')}
            className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 ${
              activeGateway === 'emi'
                ? 'bg-tertiary text-on-tertiary border-tertiary shadow-lg'
                : 'bg-surface-container text-on-surface border-outline-variant/20 hover:border-tertiary/40'
            }`}
          >
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-widest block opacity-85">
                EMI Options
              </span>
              <span className="font-serif text-lg font-semibold tabular-nums block mt-0.5">
                3–12 Months
              </span>
            </div>
            <CalendarClock className="w-5 h-5 shrink-0" />
          </button>
        )}
      </div>

      {/* Main Payment Instructions & Direct Gateway Action */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-surface-container rounded-3xl p-6 lg:p-8 border border-outline-variant/20 flex flex-col gap-6">
          {activeGateway === 'upi' && (
            <UpiQrCard
              amountInr={checkout.amountInr}
              itemTitle={checkout.itemTitle}
              referenceCode={checkout.referenceCode}
            />
          )}

          {activeGateway === 'paypal' && (
            <div data-testid="checkout-paypal-panel" className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                  International PayPal Checkout · USD Rate Anchored
                </span>
                <h2 className="font-serif text-2xl font-semibold text-on-surface">
                  Pay {formatCurrencyAmount(urls.paypalAmount, urls.paypalCurrency, checkout.billingPeriod)} via PayPal
                </h2>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Click below to open AtmaSaadhaan’s verified PayPal checkout with{' '}
                  <strong className="text-secondary">
                    {formatCurrencyAmount(urls.paypalAmount, urls.paypalCurrency)}
                  </strong>{' '}
                  pre-filled ({formatUsd(checkout.amountUsd)} USD live conversion).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-surface-container-low rounded-2xl p-4 border border-outline-variant/20">
                <div>
                  <span className="text-[11px] text-on-surface-variant block">
                    PayPal Account
                  </span>
                  <span className="font-mono text-sm font-bold text-secondary block mt-1">
                    paypal.me/AtmaSaadhaan
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-on-surface-variant block">
                    Settlement Amount ({urls.paypalCurrency})
                  </span>
                  <span className="font-mono text-sm font-bold text-primary tabular-nums block mt-1">
                    {formatCurrencyAmount(urls.paypalAmount, urls.paypalCurrency)}
                  </span>
                </div>
              </div>

              <a
                href={urls.paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
              >
                <span>
                  Open PayPal Checkout (
                  {formatCurrencyAmount(urls.paypalAmount, urls.paypalCurrency)})
                </span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}

          {activeGateway === 'wise' && (
            <div data-testid="checkout-wise-panel" className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
                  Global Wise Business Transfer · Above ${WISE_MIN_USD} USD
                </span>
                <h2 className="font-serif text-2xl font-semibold text-on-surface">
                  Pay {formatCurrencyAmount(urls.wiseAmount, urls.wiseCurrency, checkout.billingPeriod)} via Wise
                </h2>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Zero hidden FX markup. Use the verified Wise Business link below with{' '}
                  <strong className="text-tertiary">
                    {formatCurrencyAmount(urls.wiseAmount, urls.wiseCurrency)}
                  </strong>{' '}
                  pre-filled, and mention reference{' '}
                  <strong className="font-mono text-secondary">{checkout.referenceCode}</strong> in your transfer note.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-surface-container-low rounded-2xl p-4 border border-outline-variant/20">
                <div>
                  <span className="text-[11px] text-on-surface-variant block">
                    Wise Business Handle
                  </span>
                  <span className="font-mono text-xs font-bold text-tertiary block mt-1 break-all">
                    wise.com/pay/business/chandraprakashkedia
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-on-surface-variant block">
                    Exact Transfer Amount &amp; Ref
                  </span>
                  <span className="font-mono text-sm font-bold text-primary tabular-nums block mt-1">
                    {formatCurrencyAmount(urls.wiseAmount, urls.wiseCurrency)} ·{' '}
                    {checkout.referenceCode}
                  </span>
                </div>
              </div>

              <a
                href={urls.wiseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-tertiary text-on-tertiary text-xs font-bold uppercase tracking-wider hover:bg-tertiary-fixed transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>
                  Proceed to Wise ({formatCurrencyAmount(urls.wiseAmount, urls.wiseCurrency)})
                </span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}

          {activeGateway === 'card' && (
            <CardPaymentPanel
              amountInr={checkout.amountInr}
              amountUsd={checkout.amountUsd}
              currency={activeCurrency}
              itemTitle={checkout.itemTitle}
              referenceCode={checkout.referenceCode}
              billingPeriod={checkout.billingPeriod}
              fullName={checkout.fullName}
              email={checkout.email}
              onPaymentCaptured={(txRef) => {
                setTransactionRef(txRef);
                setPaymentSubmitted(true);
                onPaymentConfirmedLogged?.();
              }}
            />
          )}

          {activeGateway === 'emi' && emiAllowed && (
            <EmiOptionsPanel
              courseDuration={checkout.courseDuration}
              amountInr={checkout.amountInr}
              amountUsd={checkout.amountUsd}
              currency={activeCurrency}
              itemTitle={checkout.itemTitle}
              referenceCode={checkout.referenceCode}
              billingPeriod={checkout.billingPeriod}
            />
          )}

          {/* Optional Transaction Reference / UTR Submission */}
          <div className="pt-4 border-t border-outline-variant/20 flex flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface">
              Already Completed Transfer? Log Transaction / UTR Reference
            </span>
            {paymentSubmitted ? (
              <div className="rounded-2xl bg-tertiary/10 border border-tertiary/30 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-tertiary shrink-0 mt-0.5" />
                <div className="text-xs text-on-surface-variant leading-relaxed flex flex-col gap-2">
                  <div>
                    <strong className="text-on-surface block text-sm">
                      Payment Receipt Logged for Verification
                    </strong>
                    Reference <span className="font-mono text-secondary font-semibold">{checkout.referenceCode}</span>
                    {transactionRef.trim() ? ` · Tx ID: ${transactionRef.trim()}` : ''}. Our ashram desk will send your Zoom link &amp; manual to <strong className="text-on-surface">{checkout.email}</strong>.
                  </div>
                  <div>
                    <a
                      href={buildMailtoNotificationUrl({
                        id: checkout.referenceCode,
                        category: 'payment',
                        fullName: checkout.fullName,
                        email: checkout.email,
                        phone: checkout.phone,
                        itemTitle: checkout.itemTitle,
                        preferredMode: checkout.preferredMode,
                        preferredSlot: checkout.preferredSlot,
                        currency: activeCurrency,
                        amountInr: checkout.amountInr,
                        amountUsd: checkout.amountUsd,
                        amountLocal: localConvertedAmount,
                        gateway: activeGateway,
                        referenceCode: checkout.referenceCode,
                        transactionRef:
                          transactionRef.trim() || 'User Confirmed Payment',
                        recipientEmail: OWNER_NOTIFICATION_EMAIL,
                        deliveryStatus: 'pending_gmail_dispatch',
                        deliveryChannel: 'Email App',
                        deliveryMessage: '',
                        createdAt: new Date().toISOString(),
                      })}
                      className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-primary-container text-on-primary font-semibold hover:bg-secondary-container transition-colors"
                    >
                      Send Payment Details via Email App
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={transactionRef}
                  onChange={(e) => setTransactionRef(e.target.value)}
                  placeholder="Enter UPI UTR / PayPal Tx ID / Wise Reference (optional)"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
                />
                <button
                  type="button"
                  disabled={submittingPaymentLog}
                  onClick={async () => {
                    setSubmittingPaymentLog(true);
                    await submitNotificationEvent(
                      {
                        category: 'payment',
                        fullName: checkout.fullName,
                        email: checkout.email,
                        phone: checkout.phone,
                        itemTitle: checkout.itemTitle,
                        preferredMode: checkout.preferredMode,
                        preferredSlot: checkout.preferredSlot,
                        currency: activeCurrency,
                        amountInr: checkout.amountInr,
                        amountUsd: checkout.amountUsd,
                        amountLocal: localConvertedAmount,
                        discountApplied: checkout.discountApplied,
                        gateway: activeGateway,
                        referenceCode: checkout.referenceCode,
                        transactionRef:
                          transactionRef.trim() || 'User Confirmed Payment',
                        notes: `Seeker logged payment confirmation on Payment Checkout (${activeCurrency} · ${activeGateway.toUpperCase()}).`,
                      },
                      getGmailAuthState().accessToken
                    );
                    setSubmittingPaymentLog(false);
                    setPaymentSubmitted(true);
                    onPaymentConfirmedLogged?.();
                  }}
                  className="px-5 py-2.5 rounded-xl bg-surface-container-high text-xs font-semibold text-primary hover:bg-surface-variant disabled:opacity-60 transition-colors whitespace-nowrap"
                >
                  {submittingPaymentLog ? 'Logging...' : 'Confirm Payment Completed'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Seeker & Offering Receipt Summary */}
        <aside className="lg:col-span-5 bg-surface-container-low rounded-3xl p-6 lg:p-8 border border-outline-variant/20 flex flex-col gap-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary">
            <ShieldCheck className="w-4 h-4 text-tertiary" />
            <span>Enrollment &amp; Payment Summary</span>
          </div>

          <div className="flex flex-col gap-3 text-xs border-y border-outline-variant/20 py-4">
            <div className="flex justify-between gap-3">
              <span className="text-on-surface-variant">Seeker Name</span>
              <span className="font-semibold text-on-surface text-right">{checkout.fullName}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-on-surface-variant">Email</span>
              <span className="font-semibold text-on-surface text-right">{checkout.email}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-on-surface-variant">WhatsApp / Phone</span>
              <span className="font-semibold text-on-surface text-right tabular-nums">{checkout.phone}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-on-surface-variant">Attendance Format</span>
              <span className="font-semibold text-on-surface text-right">{checkout.preferredMode}</span>
            </div>
            {checkout.preferredSlot && (
              <div className="flex justify-between gap-3">
                <span className="text-on-surface-variant">Preferred Window</span>
                <span className="font-semibold text-secondary text-right">{checkout.preferredSlot}</span>
              </div>
            )}
            <div className="flex justify-between gap-3">
              <span className="text-on-surface-variant">Selected Currency</span>
              <span className="font-semibold text-primary text-right">{activeCurrency}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-on-surface-variant">Reference Code</span>
              <span className="font-mono font-bold text-primary text-right">{checkout.referenceCode}</span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs text-on-surface-variant">
              <span>Payable ({activeCurrency})</span>
              <span className="font-semibold text-primary tabular-nums">
                {formatCurrencyAmount(localConvertedAmount, activeCurrency, checkout.billingPeriod)}
              </span>
            </div>
            <div className="flex justify-between text-xs text-on-surface-variant">
              <span>USD Anchor</span>
              <span className="font-semibold text-secondary tabular-nums">
                {formatUsd(checkout.amountUsd, checkout.billingPeriod)}
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-surface-container p-4 border border-outline-variant/20 text-[11px] text-on-surface-variant leading-relaxed">
            {emiAllowed
              ? 'Need help with UPI, PayPal Card, Wise, or EMI?'
              : 'Need help with UPI, PayPal Card, or Wise transfer?'}{' '}
            WhatsApp <span className="text-on-surface font-semibold">{OFFICIAL_LINKS.phonePrimary}</span> or email <span className="text-primary font-semibold">{OFFICIAL_LINKS.email}</span> with reference <span className="font-mono text-secondary">{checkout.referenceCode}</span>.
          </div>
        </aside>
      </div>
    </div>
  );
};
