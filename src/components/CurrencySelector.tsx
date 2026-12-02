import React, { useMemo } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { CurrencyMode } from '../types';
import {
  getAvailableCurrencies,
  getFxRateFromUsd,
  normalizeCurrencyCode,
} from '../utils/currencies';

interface CurrencySelectorProps {
  value: CurrencyMode;
  onChange: (nextCurrency: CurrencyMode) => void;
  testId?: string;
  compact?: boolean;
  showRateHint?: boolean;
  isDonation?: boolean;
  className?: string;
}

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  value,
  onChange,
  testId = 'currency-selector',
  compact = false,
  showRateHint = true,
  isDonation = false,
  className = '',
}) => {
  const { rates, rate, isLive } = useExchangeRate();
  const activeCode = normalizeCurrencyCode(value);

  const currencies = useMemo(() => getAvailableCurrencies(rates), [rates]);
  const fxRate = getFxRateFromUsd(activeCode, rates, rate);
  const quickPicks = useMemo(() => {
    const base = ['INR', 'USD', 'EUR', 'GBP'];
    if (!base.includes(activeCode)) {
      return ['INR', 'USD', activeCode];
    }
    return base;
  }, [activeCode]);

  const formattedFx =
    activeCode === 'USD'
      ? '1 USD = $1.00 USD'
      : `1 USD = ${fxRate >= 100 ? fxRate.toFixed(0) : fxRate.toFixed(2)} ${activeCode}`;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <div className="flex flex-wrap items-center gap-1.5">
        <div className="inline-flex items-center gap-1 p-0.5 bg-surface-container rounded-lg border border-outline-variant/20">
          {quickPicks.map((code) => (
            <button
              key={code}
              type="button"
              data-testid={`${testId}-pill-${code}`}
              onClick={() => onChange(code)}
              className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors ${
                activeCode === code
                  ? 'bg-primary-container text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {code}
            </button>
          ))}
        </div>

        <div className="relative flex-1 min-w-[165px]">
          <Globe className="w-3.5 h-3.5 text-primary pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2" />
          <select
            aria-label="Select local payment currency"
            data-testid={testId}
            value={activeCode}
            onChange={(e) => onChange(normalizeCurrencyCode(e.target.value))}
            className={`w-full appearance-none pl-8 pr-7 ${
              compact ? 'py-1.5 text-[11px]' : 'py-2 text-xs'
            } rounded-lg bg-surface-container border border-outline-variant/25 font-semibold text-on-surface focus:outline-none focus:border-primary`}
          >
            {currencies.map((curr) => {
              const r = getFxRateFromUsd(curr.code, rates, rate);
              const rateDisplay =
                curr.code === 'USD'
                  ? '$1 Base'
                  : `${r >= 100 ? r.toFixed(0) : r.toFixed(2)}/$`;
              return (
                <option key={curr.code} value={curr.code}>
                  {curr.code} ({curr.symbol}) · {curr.name} [{rateDisplay}]
                </option>
              );
            })}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-primary pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {showRateHint && (
        <span
          data-testid={`${testId}-rate-hint`}
          className="text-[10px] text-on-surface-variant tabular-nums"
        >
          {isLive ? 'Live FX' : 'Reference FX'}:{' '}
          <strong className="text-secondary">{formattedFx}</strong> ·{' '}
          {activeCode === 'INR'
            ? isDonation
              ? 'INR Mode: UPI Only (No EMI)'
              : 'INR Mode: UPI & EMI Only'
            : isDonation
            ? 'International Mode: PayPal, Card & Wise (>$20 USD) · No EMI'
            : 'International Mode: PayPal, Card, Wise (>$20 USD) & EMI'}
        </span>
      )}
    </div>
  );
};
