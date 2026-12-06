import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { COURSES, PERSONAL_SESSIONS } from '../data/atmasaadhaanData';
import { CourseItem, CurrencyMode, SessionItem } from '../types';
import {
  DEFAULT_USD_FX_RATES,
  normalizeCurrencyCode,
} from '../utils/currencies';
import {
  applyExchangeRateToCourses,
  applyExchangeRateToSessions,
  setUsdFxRates,
  setUsdToInrRate,
  USD_TO_INR_RATE,
} from '../utils/pricing';

const SELECTED_CURRENCY_STORAGE_KEY = 'atmasaadhaan_selected_currency_v1';

interface ExchangeRateContextValue {
  rate: number;
  rates: Record<string, number>;
  selectedCurrency: CurrencyMode;
  setSelectedCurrency: (currency: CurrencyMode) => void;
  source: string;
  updatedAt: string;
  isLive: boolean;
  liveCourses: CourseItem[];
  liveSessions: SessionItem[];
  refreshRate: () => Promise<void>;
}

const ExchangeRateContext = createContext<ExchangeRateContextValue>({
  rate: USD_TO_INR_RATE,
  rates: DEFAULT_USD_FX_RATES,
  selectedCurrency: 'USD',
  setSelectedCurrency: () => {},
  source: 'Default baseline',
  updatedAt: '',
  isLive: false,
  liveCourses: COURSES,
  liveSessions: PERSONAL_SESSIONS,
  refreshRate: async () => {},
});

export const ExchangeRateProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [rate, setRate] = useState<number>(USD_TO_INR_RATE);
  const [rates, setRates] = useState<Record<string, number>>({
    ...DEFAULT_USD_FX_RATES,
  });
  const [selectedCurrency, setSelectedCurrencyState] =
    useState<CurrencyMode>('USD');
  const [source, setSource] = useState<string>('AtmaSaadhaan Reference');
  const [updatedAt, setUpdatedAt] = useState<string>('');
  const [isLive, setIsLive] = useState<boolean>(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(SELECTED_CURRENCY_STORAGE_KEY);
      if (stored) {
        setSelectedCurrencyState(normalizeCurrencyCode(stored));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setSelectedCurrency = useCallback((nextCurrency: CurrencyMode) => {
    const code = normalizeCurrencyCode(nextCurrency);
    setSelectedCurrencyState(code);
    try {
      localStorage.setItem(SELECTED_CURRENCY_STORAGE_KEY, code);
    } catch {
      // ignore storage errors
    }
  }, []);

  const applyServerRatePayload = useCallback(
    (
      data: {
        rate?: unknown;
        rates?: Record<string, unknown>;
        source?: unknown;
        updatedAt?: unknown;
        fallback?: unknown;
      } | null
    ) => {
      if (!data) return;
      if (data.rates && typeof data.rates === 'object') {
        const syncedMap = setUsdFxRates(data.rates);
        setRates(syncedMap);
      }
      const numericRate = Number(data.rate ?? data.rates?.INR);
      if (Number.isFinite(numericRate) && numericRate > 10 && numericRate < 500) {
        const synced = setUsdToInrRate(numericRate);
        setRate(synced);
        if (!data.rates) {
          setRates((prev) => ({ ...prev, INR: synced }));
        }
        if (typeof data.source === 'string') setSource(data.source);
        if (typeof data.updatedAt === 'string') setUpdatedAt(data.updatedAt);
        setIsLive(!data.fallback);
      }
    },
    []
  );

  const fetchBrowserDirectRate = useCallback(async () => {
    const directProviders = [
      {
        name: 'ExchangeRate-API (Live Global USD FX)',
        url: 'https://open.er-api.com/v6/latest/USD',
      },
      {
        name: 'Frankfurter ECB (Live Global USD FX)',
        url: 'https://api.frankfurter.app/latest?from=USD',
      },
    ];
    for (const provider of directProviders) {
      try {
        const res = await fetch(provider.url);
        if (!res.ok) continue;
        const json = await res.json();
        const parsedInr = Number(json?.rates?.INR);
        if (Number.isFinite(parsedInr) && parsedInr > 20 && parsedInr < 300) {
          applyServerRatePayload({
            rate: Number(parsedInr.toFixed(2)),
            rates: json?.rates,
            source: provider.name,
            updatedAt: new Date().toISOString(),
            fallback: false,
          });
          return true;
        }
      } catch {
        // Try next provider
      }
    }
    return false;
  }, [applyServerRatePayload]);

  const refreshRate = useCallback(async () => {
    try {
      const res = await fetch('/api/exchange-rate?refresh=1');
      if (res.ok) {
        const data = await res.json();
        applyServerRatePayload(data);
        return;
      }
    } catch {
      // Fall back to direct browser rate lookup
    }
    await fetchBrowserDirectRate();
  }, [applyServerRatePayload, fetchBrowserDirectRate]);

  useEffect(() => {
    let active = true;

    const loadRate = async () => {
      try {
        const res = await fetch('/api/exchange-rate');
        if (res.ok && active) {
          const data = await res.json();
          if (active) {
            applyServerRatePayload(data);
            return;
          }
        }
      } catch {
        // Fall through to direct browser rate lookup
      }
      if (active) {
        await fetchBrowserDirectRate();
      }
    };

    loadRate();
    const timer = window.setInterval(loadRate, 30 * 60 * 1000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [applyServerRatePayload, fetchBrowserDirectRate]);

  const liveCourses = useMemo(
    () => applyExchangeRateToCourses(COURSES, rate),
    [rate]
  );

  const liveSessions = useMemo(
    () => applyExchangeRateToSessions(PERSONAL_SESSIONS, rate),
    [rate]
  );

  const value = useMemo(
    () => ({
      rate,
      rates,
      selectedCurrency,
      setSelectedCurrency,
      source,
      updatedAt,
      isLive,
      liveCourses,
      liveSessions,
      refreshRate,
    }),
    [
      rate,
      rates,
      selectedCurrency,
      setSelectedCurrency,
      source,
      updatedAt,
      isLive,
      liveCourses,
      liveSessions,
      refreshRate,
    ]
  );

  return (
    <ExchangeRateContext.Provider value={value}>
      {children}
    </ExchangeRateContext.Provider>
  );
};

export function useExchangeRate(): ExchangeRateContextValue {
  return useContext(ExchangeRateContext);
}
