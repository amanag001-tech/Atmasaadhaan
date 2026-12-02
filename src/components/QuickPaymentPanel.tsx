import React, { useEffect, useState } from 'react';
import {
  CalendarClock,
  CreditCard,
  ExternalLink,
  Globe,
  Landmark,
  Smartphone,
} from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { CurrencyMode, PaymentGateway } from '../types';
import {
  convertUsdToCurrency,
  formatCurrencyAmount,
  getCurrencyMeta,
  getQuickPayPresetsForCurrency,
  normalizeCurrencyCode,
} from '../utils/currencies';
import {
  buildGatewayPaymentUrls,
  convertInrToUsd,
  DEFAULT_PAYMENT_GATEWAY,
  formatInr,
  formatUsd,
  getAllowedGateways,
  isWiseAllowedForPayment,
  normalizeGatewaySelection,
  normalizeMultiCurrencyAmount,
  WISE_MIN_USD,
} from '../utils/pricing';
import { CardPaymentPanel, EmiOptionsPanel } from './CardAndEmiPanels';
import { CurrencySelector } from './CurrencySelector';
import { UpiQrCard } from './UpiQrCard';

interface QuickPaymentPanelProps {
  title?: string;
  subtitle?: string;
  itemTitle?: string;
  defaultAmountInr?: number;
  defaultCurrency?: CurrencyMode;
  compact?: boolean;
  allowEmi?: boolean;
  donationRules?: boolean;
  onAmountChange?: (amount: {
    currency: CurrencyMode;
    amountLocal: number;
    amountInr: number;
    amountUsd: number;
  }) => void;
}

export const QuickPaymentPanel: React.FC<QuickPaymentPanelProps> = ({
  title = 'Instant Offering & Multi-Mode Payment',
  subtitle,
  itemTitle = 'AtmaSaadhaan Sacred Offering',
  defaultAmountInr = 1100,
  defaultCurrency,
  compact = false,
  allowEmi = true,
  donationRules = false,
  onAmountChange,
}) => {
  const { rate, rates, selectedCurrency, setSelectedCurrency } = useExchangeRate();
  const [localCurrency, setLocalCurrency] = useState<CurrencyMode>(() =>
    normalizeCurrencyCode(defaultCurrency || selectedCurrency || 'INR')
  );

  // Sync if parent explicitly drives defaultCurrency prop (e.g. DonationSevaPage)
  useEffect(() => {
    if (defaultCurrency) {
      const nextCode = normalizeCurrencyCode(defaultCurrency);
      if (nextCode !== localCurrency) {
        setLocalCurrency(nextCode);
        const convertedVal =
          nextCode === 'INR'
            ? Math.max(1, Math.round(defaultAmountInr))
            : convertUsdToCurrency(convertInrToUsd(defaultAmountInr, rate), nextCode, rates, rate);
        setEnteredAmount(convertedVal);
      }
    }
  }, [defaultCurrency, defaultAmountInr, localCurrency, rate, rates]);

  const activeCurrency = normalizeCurrencyCode(localCurrency);
  const currencyMeta = getCurrencyMeta(activeCurrency);
  const effectiveAllowEmi = donationRules ? false : allowEmi;

  const [enteredAmount, setEnteredAmount] = useState<number>(() => {
    const startCurr = normalizeCurrencyCode(defaultCurrency || selectedCurrency || 'INR');
    if (startCurr === 'INR') return defaultAmountInr;
    const usd = convertInrToUsd(defaultAmountInr, rate);
    return convertUsdToCurrency(usd, startCurr, rates, rate);
  });

  const [gateway, setGateway] = useState<PaymentGateway>(DEFAULT_PAYMENT_GATEWAY);

  const normalized = normalizeMultiCurrencyAmount(
    Math.max(0.01, enteredAmount || 1),
    activeCurrency,
    rates,
    rate
  );

  const rawAllowedGateways = getAllowedGateways({
    currency: activeCurrency,
    kind: donationRules ? 'seva' : 'course',
    isDonation: donationRules,
    amountUsd: normalized.amountUsd,
    amountInr: normalized.amountInr,
    rate,
    rates,
  });

  const allowedGateways = effectiveAllowEmi
    ? rawAllowedGateways
    : rawAllowedGateways.filter((g) => g !== 'emi');

  const wiseUnlocked = isWiseAllowedForPayment({
    currency: activeCurrency,
    amountUsd: normalized.amountUsd,
    amountInr: normalized.amountInr,
    rate,
    rates,
  });

  const activeGateway: PaymentGateway = normalizeGatewaySelection(gateway, {
    currency: activeCurrency,
    kind: donationRules ? 'seva' : 'course',
    isDonation: donationRules,
    amountUsd: normalized.amountUsd,
    amountInr: normalized.amountInr,
    rate,
    rates,
  });
  const finalGateway = allowedGateways.includes(activeGateway)
    ? activeGateway
    : allowedGateways[0];

  const urls = buildGatewayPaymentUrls({
    amountInr: normalized.amountInr,
    amountUsd: normalized.amountUsd,
    itemTitle,
    referenceCode: 'ATMA-DIRECT',
    currency: activeCurrency,
    rates,
  });

  const presets = getQuickPayPresetsForCurrency(activeCurrency, rates, rate);

  const effectiveSubtitle =
    subtitle ??
    (activeCurrency === 'INR'
      ? donationRules
        ? 'In INR mode, UPI QR (₹ INR) is active (no EMI on donations).'
        : 'In INR mode, UPI QR and EMI options are available.'
      : donationRules
      ? `In ${activeCurrency} mode, pay via PayPal or Website Card (no EMI on donations). Wise unlocks above $${WISE_MIN_USD} USD.`
      : `In ${activeCurrency} mode, pay via PayPal, Website Card, or EMI. Wise unlocks when payment is above $${WISE_MIN_USD} USD.`);

  const handleSetCurrency = (nextCurrency: CurrencyMode) => {
    const code = normalizeCurrencyCode(nextCurrency);
    setLocalCurrency(code);
    setSelectedCurrency(code);

    const convertedVal =
      code === 'INR'
        ? Math.max(1, Math.round(normalized.amountInr))
        : convertUsdToCurrency(Math.max(1, normalized.amountUsd), code, rates, rate);

    setEnteredAmount(convertedVal);
    const nextNorm = normalizeMultiCurrencyAmount(convertedVal, code, rates, rate);
    const nextAllowed = getAllowedGateways({
      currency: code,
      kind: donationRules ? 'seva' : 'course',
      isDonation: donationRules,
      amountUsd: nextNorm.amountUsd,
      amountInr: nextNorm.amountInr,
      rate,
      rates,
    }).filter((g) => (effectiveAllowEmi ? true : g !== 'emi'));
    setGateway((prev) => (nextAllowed.includes(prev) ? prev : nextAllowed[0]));

    onAmountChange?.({
      currency: code,
      amountLocal: nextNorm.amountLocal,
      amountInr: nextNorm.amountInr,
      amountUsd: nextNorm.amountUsd,
    });
  };

  const handleSetAmount = (val: number) => {
    const clean =
      activeCurrency === 'INR'
        ? Math.max(1, Math.round(val || 1))
        : Math.max(1, Math.round((val || 1) * 100) / 100);
    setEnteredAmount(clean);
    const nextNorm = normalizeMultiCurrencyAmount(clean, activeCurrency, rates, rate);
    onAmountChange?.({
      currency: activeCurrency,
      amountLocal: nextNorm.amountLocal,
      amountInr: nextNorm.amountInr,
      amountUsd: nextNorm.amountUsd,
    });
  };

  return (
    <div
      data-testid="quick-payment-panel"
      className="bg-surface-container-low rounded-3xl p-5 sm:p-7 border border-outline-variant/25 flex flex-col gap-6"
    >
      {/* Header + Global Local Currency Selector */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary block">
            {activeCurrency === 'INR'
              ? donationRules
                ? 'INR Currency Selected · UPI Only (No EMI in Donations)'
                : 'INR Currency Selected · UPI & EMI Options Only'
              : wiseUnlocked
              ? `${activeCurrency} Selected · Above $${WISE_MIN_USD} USD (Wise Unlocked)`
              : `${activeCurrency} Selected · Wise Unlocks Above $${WISE_MIN_USD} USD`}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-on-surface mt-0.5">
            {title}
          </h3>
          {effectiveSubtitle && (
            <p className="text-xs text-on-surface-variant mt-1 max-w-2xl leading-relaxed">
              {effectiveSubtitle}
            </p>
          )}
        </div>

        <CurrencySelector
          value={activeCurrency}
          onChange={handleSetCurrency}
          testId="quick-currency-selector"
          compact
          isDonation={!effectiveAllowEmi}
          className="lg:max-w-sm"
        />
      </div>

      {/* Step 1: Enter Amount + Presets */}
      <div className="bg-surface-container rounded-2xl p-4 sm:p-5 border border-outline-variant/20 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="quick-pay-amount-input"
            className="text-xs font-bold uppercase tracking-wider text-secondary"
          >
            1. Enter Amount ({currencyMeta.name} · {activeCurrency})
          </label>
          <span className="text-xs text-on-surface-variant tabular-nums">
            Live USD Anchor:{' '}
            <strong className="text-secondary">{formatUsd(normalized.amountUsd)}</strong>
            {activeCurrency !== 'INR' && (
              <>
                {' '}
                · <strong className="text-primary">{formatInr(normalized.amountInr)}</strong>
              </>
            )}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {presets.map((amt, idx) => {
            const active = enteredAmount === amt;
            return (
              <button
                key={amt}
                type="button"
                data-testid={`quick-preset-${idx}`}
                onClick={() => handleSetAmount(amt)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                  active
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface border border-outline-variant/20'
                }`}
              >
                {formatCurrencyAmount(amt, activeCurrency)}
              </button>
            );
          })}
          <div className="flex items-center gap-2 flex-1 min-w-[190px]">
            <span className="text-xs font-bold text-primary pl-2">
              {currencyMeta.symbol}
            </span>
            <input
              id="quick-pay-amount-input"
              data-testid="quick-pay-amount-input"
              type="number"
              min={1}
              step={activeCurrency === 'INR' ? '1' : '0.01'}
              value={enteredAmount}
              onChange={(e) => {
                const raw = Number(e.target.value);
                setEnteredAmount(Number.isFinite(raw) ? Math.max(1, raw) : 1);
                if (Number.isFinite(raw) && raw >= 1) {
                  const nextNorm = normalizeMultiCurrencyAmount(
                    raw,
                    activeCurrency,
                    rates,
                    rate
                  );
                  onAmountChange?.({
                    currency: activeCurrency,
                    amountLocal: nextNorm.amountLocal,
                    amountInr: nextNorm.amountInr,
                    amountUsd: nextNorm.amountUsd,
                  });
                }
              }}
              aria-label="Enter payment amount"
              className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm font-semibold text-on-surface tabular-nums focus:outline-none focus:border-primary"
            />
          </div>
        </div>
      </div>

      {/* Step 2: Strict Rule-Filtered Payment Options */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">
            2. Available Payment Options ({activeCurrency})
          </span>
          {activeCurrency !== 'INR' && (
            <span className="text-[11px] text-on-surface-variant">
              {wiseUnlocked
                ? `Above $${WISE_MIN_USD} USD — Wise transfer unlocked alongside PayPal & Card.`
                : `PayPal & Website Card active · Wise unlocks when payment is above $${WISE_MIN_USD} USD.`}
            </span>
          )}
        </div>

        <div
          className={`grid gap-2.5 ${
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
              data-testid="quick-gw-upi"
              onClick={() => setGateway('upi')}
              className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-1.5 ${
                finalGateway === 'upi'
                  ? 'bg-primary-container text-on-primary border-primary shadow-lg'
                  : 'bg-surface-container text-on-surface border-outline-variant/20 hover:border-primary/40'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-90">
                  UPI QR (INR ₹)
                </span>
                <Smartphone className="w-4 h-4 shrink-0" />
              </div>
              <span className="font-serif text-lg font-semibold tabular-nums">
                {formatInr(normalized.amountInr)}
              </span>
            </button>
          )}

          {allowedGateways.includes('paypal') && (
            <button
              type="button"
              data-testid="quick-gw-paypal"
              onClick={() => setGateway('paypal')}
              className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-1.5 ${
                finalGateway === 'paypal'
                  ? 'bg-secondary-container text-on-secondary-container border-secondary shadow-lg'
                  : 'bg-surface-container text-on-surface border-outline-variant/20 hover:border-secondary/40'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-90">
                  PayPal ({urls.paypalCurrency})
                </span>
                <Globe className="w-4 h-4 shrink-0" />
              </div>
              <span className="font-serif text-lg font-semibold tabular-nums">
                {formatCurrencyAmount(urls.paypalAmount, urls.paypalCurrency)}
              </span>
            </button>
          )}

          {allowedGateways.includes('card') && (
            <button
              type="button"
              data-testid="quick-gw-card"
              onClick={() => setGateway('card')}
              className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-1.5 ${
                finalGateway === 'card'
                  ? 'bg-primary-container text-on-primary border-primary shadow-lg'
                  : 'bg-surface-container text-on-surface border-outline-variant/20 hover:border-primary/40'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-90">
                  Card → PayPal
                </span>
                <CreditCard className="w-4 h-4 shrink-0" />
              </div>
              <span className="font-serif text-lg font-semibold tabular-nums">
                {formatCurrencyAmount(normalized.amountLocal, activeCurrency)}
              </span>
            </button>
          )}

          {allowedGateways.includes('wise') && (
            <button
              type="button"
              data-testid="quick-gw-wise"
              onClick={() => setGateway('wise')}
              className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-1.5 ${
                finalGateway === 'wise'
                  ? 'bg-tertiary text-on-tertiary border-tertiary shadow-lg'
                  : 'bg-surface-container text-on-surface border-outline-variant/20 hover:border-tertiary/40'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-90">
                  Wise (&gt;$20 USD)
                </span>
                <Landmark className="w-4 h-4 shrink-0" />
              </div>
              <span className="font-serif text-lg font-semibold tabular-nums">
                {formatCurrencyAmount(urls.wiseAmount, urls.wiseCurrency)}
              </span>
            </button>
          )}

          {allowedGateways.includes('emi') && (
            <button
              type="button"
              data-testid="quick-gw-emi"
              onClick={() => setGateway('emi')}
              className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-1.5 ${
                finalGateway === 'emi'
                  ? 'bg-tertiary text-on-tertiary border-tertiary shadow-lg'
                  : 'bg-surface-container text-on-surface border-outline-variant/20 hover:border-tertiary/40'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-90">
                  EMI Options
                </span>
                <CalendarClock className="w-4 h-4 shrink-0" />
              </div>
              <span className="font-serif text-lg font-semibold tabular-nums">
                From{' '}
                {formatCurrencyAmount(
                  Math.max(1, normalized.amountLocal / 12),
                  activeCurrency
                )}
                /mo
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Active Payment Option Output Panel */}
      <div className="bg-surface-container rounded-2xl p-5 border border-outline-variant/20">
        {finalGateway === 'upi' && (
          <UpiQrCard
            amountInr={normalized.amountInr}
            itemTitle={itemTitle}
            referenceCode="ATMA-DIRECT"
            compact={compact}
          />
        )}

        {finalGateway === 'paypal' && (
          <div
            data-testid="paypal-usd-panel"
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          >
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                PayPal Checkout · Live USD Anchor ({formatUsd(normalized.amountUsd)})
              </span>
              <h4 className="font-serif text-2xl font-semibold text-on-surface tabular-nums">
                Pay {formatCurrencyAmount(urls.paypalAmount, urls.paypalCurrency)} via PayPal
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Handle: <span className="font-mono text-secondary">paypal.me/AtmaSaadhaan</span> · Charge{' '}
                <strong className="text-secondary tabular-nums">
                  {formatCurrencyAmount(urls.paypalAmount, urls.paypalCurrency)}
                </strong>{' '}
                (Live equivalent of {formatUsd(normalized.amountUsd)}).
              </p>
            </div>
            <a
              href={urls.paypalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-6 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>
                Open PayPal ({formatCurrencyAmount(urls.paypalAmount, urls.paypalCurrency)})
              </span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {finalGateway === 'wise' && (
          <div
            data-testid="wise-usd-panel"
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          >
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
                Wise Business Transfer · Unlocked Above ${WISE_MIN_USD} USD
              </span>
              <h4 className="font-serif text-2xl font-semibold text-on-surface tabular-nums">
                Pay {formatCurrencyAmount(urls.wiseAmount, urls.wiseCurrency)} via Wise
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Handle:{' '}
                <span className="font-mono text-tertiary">
                  wise.com/pay/business/chandraprakashkedia
                </span>{' '}
                · Exact amount{' '}
                <strong className="text-tertiary tabular-nums">
                  {formatCurrencyAmount(urls.wiseAmount, urls.wiseCurrency)}
                </strong>{' '}
                ({formatUsd(normalized.amountUsd)} USD live rate).
              </p>
            </div>
            <a
              href={urls.wiseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 px-6 rounded-full bg-tertiary text-on-tertiary text-xs font-bold uppercase tracking-wider hover:bg-tertiary-fixed transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>
                Open Wise ({formatCurrencyAmount(urls.wiseAmount, urls.wiseCurrency)})
              </span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {finalGateway === 'card' && (
          <CardPaymentPanel
            amountInr={normalized.amountInr}
            amountUsd={normalized.amountUsd}
            currency={activeCurrency}
            itemTitle={itemTitle}
            compact={compact}
          />
        )}

        {finalGateway === 'emi' && effectiveAllowEmi && (
          <EmiOptionsPanel
            amountInr={normalized.amountInr}
            amountUsd={normalized.amountUsd}
            currency={activeCurrency}
            itemTitle={itemTitle}
            compact={compact}
          />
        )}
      </div>
    </div>
  );
};
