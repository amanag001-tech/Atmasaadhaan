export interface WorldCurrencyOption {
  code: string;
  name: string;
  symbol: string;
  region: string;
  paypalSupported: boolean;
  wiseSupported: boolean;
  zeroDecimal?: boolean;
}

export const PAYPAL_SUPPORTED_CURRENCIES = new Set<string>([
  'USD',
  'EUR',
  'GBP',
  'AUD',
  'CAD',
  'JPY',
  'CHF',
  'NZD',
  'SGD',
  'HKD',
  'SEK',
  'NOK',
  'DKK',
  'PLN',
  'CZK',
  'HUF',
  'ILS',
  'MXN',
  'BRL',
  'MYR',
  'PHP',
  'THB',
  'TWD',
]);

export const WISE_SUPPORTED_CURRENCIES = new Set<string>([
  'USD',
  'EUR',
  'GBP',
  'AUD',
  'CAD',
  'SGD',
  'NZD',
  'JPY',
  'CHF',
  'HKD',
  'SEK',
  'NOK',
  'DKK',
  'PLN',
  'CZK',
  'HUF',
  'MYR',
  'AED',
  'SAR',
  'QAR',
  'ZAR',
  'BRL',
  'MXN',
  'THB',
  'PHP',
  'IDR',
  'TRY',
  'ILS',
]);

export const ZERO_DECIMAL_CURRENCIES = new Set<string>([
  'INR',
  'JPY',
  'KRW',
  'IDR',
  'VND',
  'HUF',
  'TWD',
  'CLP',
]);

export const DEFAULT_USD_FX_RATES: Record<string, number> = {
  USD: 1,
  INR: 94,
  EUR: 0.92,
  GBP: 0.79,
  AUD: 1.54,
  CAD: 1.39,
  SGD: 1.34,
  AED: 3.6725,
  JPY: 154,
  CHF: 0.88,
  NZD: 1.69,
  HKD: 7.78,
  MYR: 4.44,
  THB: 34.5,
  IDR: 15850,
  PHP: 58.6,
  KRW: 1395,
  SAR: 3.75,
  QAR: 3.64,
  KWD: 0.307,
  OMR: 0.385,
  BHD: 0.376,
  ZAR: 18.1,
  SEK: 10.85,
  NOK: 11.05,
  DKK: 6.86,
  PLN: 4.06,
  CZK: 23.4,
  HUF: 382,
  BRL: 5.78,
  MXN: 20.3,
  LKR: 292,
  NPR: 135.5,
  BDT: 119.5,
  TRY: 34.4,
  ILS: 3.72,
  TWD: 32.4,
  CNY: 7.24,
};

export const WORLD_CURRENCIES: WorldCurrencyOption[] = [
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', region: 'India (UPI & EMI Only)', paypalSupported: false, wiseSupported: false, zeroDecimal: true },
  { code: 'USD', name: 'US Dollar', symbol: '$', region: 'United States & Global Anchor', paypalSupported: true, wiseSupported: true },
  { code: 'EUR', name: 'Euro', symbol: '€', region: 'Eurozone (Europe)', paypalSupported: true, wiseSupported: true },
  { code: 'GBP', name: 'British Pound', symbol: '£', region: 'United Kingdom', paypalSupported: true, wiseSupported: true },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', region: 'Australia', paypalSupported: true, wiseSupported: true },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', region: 'Canada', paypalSupported: true, wiseSupported: true },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', region: 'Singapore', paypalSupported: true, wiseSupported: true },
  { code: 'AED', name: 'UAE Dirham', symbol: 'AED', region: 'United Arab Emirates', paypalSupported: false, wiseSupported: true },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', region: 'Japan', paypalSupported: true, wiseSupported: true, zeroDecimal: true },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', region: 'Switzerland', paypalSupported: true, wiseSupported: true },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', region: 'New Zealand', paypalSupported: true, wiseSupported: true },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', region: 'Hong Kong', paypalSupported: true, wiseSupported: true },
  { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', region: 'Malaysia', paypalSupported: true, wiseSupported: true },
  { code: 'THB', name: 'Thai Baht', symbol: '฿', region: 'Thailand', paypalSupported: true, wiseSupported: true },
  { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', region: 'Indonesia', paypalSupported: false, wiseSupported: true, zeroDecimal: true },
  { code: 'PHP', name: 'Philippine Peso', symbol: '₱', region: 'Philippines', paypalSupported: true, wiseSupported: true },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', region: 'South Korea', paypalSupported: false, wiseSupported: false, zeroDecimal: true },
  { code: 'SAR', name: 'Saudi Riyal', symbol: 'SAR', region: 'Saudi Arabia', paypalSupported: false, wiseSupported: true },
  { code: 'QAR', name: 'Qatari Riyal', symbol: 'QAR', region: 'Qatar', paypalSupported: false, wiseSupported: true },
  { code: 'KWD', name: 'Kuwaiti Dinar', symbol: 'KWD', region: 'Kuwait', paypalSupported: false, wiseSupported: false },
  { code: 'OMR', name: 'Omani Rial', symbol: 'OMR', region: 'Oman', paypalSupported: false, wiseSupported: false },
  { code: 'BHD', name: 'Bahraini Dinar', symbol: 'BHD', region: 'Bahrain', paypalSupported: false, wiseSupported: false },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', region: 'South Africa', paypalSupported: false, wiseSupported: true },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', region: 'Sweden', paypalSupported: true, wiseSupported: true },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', region: 'Norway', paypalSupported: true, wiseSupported: true },
  { code: 'DKK', name: 'Danish Krone', symbol: 'kr', region: 'Denmark', paypalSupported: true, wiseSupported: true },
  { code: 'PLN', name: 'Polish Zloty', symbol: 'zł', region: 'Poland', paypalSupported: true, wiseSupported: true },
  { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč', region: 'Czechia', paypalSupported: true, wiseSupported: true },
  { code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', region: 'Hungary', paypalSupported: true, wiseSupported: true, zeroDecimal: true },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', region: 'Brazil', paypalSupported: true, wiseSupported: true },
  { code: 'MXN', name: 'Mexican Peso', symbol: 'MX$', region: 'Mexico', paypalSupported: true, wiseSupported: true },
  { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs', region: 'Sri Lanka', paypalSupported: false, wiseSupported: false },
  { code: 'NPR', name: 'Nepalese Rupee', symbol: 'NPR', region: 'Nepal', paypalSupported: false, wiseSupported: false },
  { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳', region: 'Bangladesh', paypalSupported: false, wiseSupported: false },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺', region: 'Turkey', paypalSupported: false, wiseSupported: true },
  { code: 'ILS', name: 'Israeli Shekel', symbol: '₪', region: 'Israel', paypalSupported: true, wiseSupported: true },
  { code: 'TWD', name: 'Taiwan Dollar', symbol: 'NT$', region: 'Taiwan', paypalSupported: true, wiseSupported: false, zeroDecimal: true },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', region: 'China', paypalSupported: false, wiseSupported: false },
];

const CURRENCY_META_BY_CODE = new Map(
  WORLD_CURRENCIES.map((c) => [c.code, c])
);

export function normalizeCurrencyCode(code?: string): string {
  const clean = String(code || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, 3);
  return clean.length === 3 ? clean : 'INR';
}

export function getCurrencyMeta(code?: string): WorldCurrencyOption {
  const normalized = normalizeCurrencyCode(code);
  const existing = CURRENCY_META_BY_CODE.get(normalized);
  if (existing) return existing;
  return {
    code: normalized,
    name: normalized,
    symbol: normalized,
    region: 'International',
    paypalSupported: PAYPAL_SUPPORTED_CURRENCIES.has(normalized),
    wiseSupported: WISE_SUPPORTED_CURRENCIES.has(normalized),
    zeroDecimal: ZERO_DECIMAL_CURRENCIES.has(normalized),
  };
}

export function getAvailableCurrencies(
  liveRates?: Record<string, number>
): WorldCurrencyOption[] {
  const result = [...WORLD_CURRENCIES];
  if (liveRates) {
    const existingCodes = new Set(result.map((c) => c.code));
    const extras = Object.keys(liveRates)
      .filter((code) => /^[A-Z]{3}$/.test(code) && !existingCodes.has(code) && Number(liveRates[code]) > 0)
      .sort()
      .map((code) => getCurrencyMeta(code));
    result.push(...extras);
  }
  return result;
}

export function getFxRateFromUsd(
  currency: string,
  rates?: Record<string, number>,
  fallbackInrRate = 94
): number {
  const code = normalizeCurrencyCode(currency);
  if (code === 'USD') return 1;
  const fromRates = Number(rates?.[code]);
  if (Number.isFinite(fromRates) && fromRates > 0) {
    return fromRates;
  }
  if (code === 'INR' && Number.isFinite(fallbackInrRate) && fallbackInrRate > 0) {
    return fallbackInrRate;
  }
  const fallback = DEFAULT_USD_FX_RATES[code];
  if (Number.isFinite(fallback) && fallback > 0) {
    return fallback;
  }
  return 1;
}

export function convertUsdToCurrency(
  amountUsd: number,
  currency: string,
  rates?: Record<string, number>,
  fallbackInrRate = 94
): number {
  const cleanUsd = Math.max(0, Number(amountUsd) || 0);
  if (cleanUsd === 0) return 0;
  const code = normalizeCurrencyCode(currency);
  if (code === 'USD') {
    return Number.isInteger(cleanUsd)
      ? cleanUsd
      : Math.round(cleanUsd * 100) / 100;
  }
  const fx = getFxRateFromUsd(code, rates, fallbackInrRate);
  const raw = cleanUsd * fx;
  if (ZERO_DECIMAL_CURRENCIES.has(code)) {
    return Math.round(raw);
  }
  return Math.round(raw * 100) / 100;
}

export function convertCurrencyToUsd(
  amountLocal: number,
  currency: string,
  rates?: Record<string, number>,
  fallbackInrRate = 94
): number {
  const cleanLocal = Math.max(0, Number(amountLocal) || 0);
  if (cleanLocal === 0) return 0;
  const code = normalizeCurrencyCode(currency);
  if (code === 'USD') {
    return Number.isInteger(cleanLocal)
      ? cleanLocal
      : Math.round(cleanLocal * 100) / 100;
  }
  const fx = getFxRateFromUsd(code, rates, fallbackInrRate);
  if (fx <= 0) return cleanLocal;
  const usd = cleanLocal / fx;
  return Math.max(0.01, Math.round(usd * 100) / 100);
}

export function formatCurrencyAmount(
  amount: number,
  currency: string,
  suffix?: string
): string {
  const code = normalizeCurrencyCode(currency);
  const num = Number(amount) || 0;
  if (code === 'INR') {
    const rounded = Math.round(num);
    const base = `₹${rounded.toLocaleString('en-IN')}`;
    return suffix ? `${base} ${suffix}` : base;
  }
  if (code === 'USD') {
    const isWhole = Math.abs(num - Math.round(num)) < 0.005;
    const formatted = isWhole
      ? Math.round(num).toLocaleString('en-US')
      : num.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
    const base = `$${formatted} USD`;
    return suffix ? `${base} ${suffix}` : base;
  }

  const meta = getCurrencyMeta(code);
  const zeroDec = Boolean(meta.zeroDecimal);
  const isWhole = zeroDec || Math.abs(num - Math.round(num)) < 0.005;

  try {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: code,
      minimumFractionDigits: zeroDec ? 0 : isWhole ? 0 : 2,
      maximumFractionDigits: zeroDec ? 0 : 2,
    }).format(zeroDec ? Math.round(num) : num);
    const base = formatted.includes(code) ? formatted : `${formatted} ${code}`;
    return suffix ? `${base} ${suffix}` : base;
  } catch {
    const formatted = zeroDec
      ? Math.round(num).toLocaleString('en-US')
      : num.toLocaleString('en-US', {
          minimumFractionDigits: isWhole ? 0 : 2,
          maximumFractionDigits: 2,
        });
    const base = `${meta.symbol} ${formatted} ${code}`;
    return suffix ? `${base} ${suffix}` : base;
  }
}

export function resolvePayPalChargeDetails(
  amountUsd: number,
  preferredCurrency: string,
  rates?: Record<string, number>
): {
  chargeCurrency: string;
  chargeAmount: number;
  chargeAmountString: string;
  isDirectLocalSettlement: boolean;
  usdEquivalent: number;
} {
  const cleanUsd = Math.max(1, Math.round((Number(amountUsd) || 0) * 100) / 100);
  const code = normalizeCurrencyCode(preferredCurrency);
  const directSupported = code !== 'INR' && PAYPAL_SUPPORTED_CURRENCIES.has(code);
  const chargeCurrency = directSupported ? code : 'USD';
  const rawCharge = directSupported
    ? convertUsdToCurrency(cleanUsd, chargeCurrency, rates)
    : cleanUsd;
  const zeroDec = ZERO_DECIMAL_CURRENCIES.has(chargeCurrency);
  const chargeAmount = zeroDec
    ? Math.max(1, Math.round(rawCharge))
    : Math.max(1, Math.round(rawCharge * 100) / 100);
  const chargeAmountString = zeroDec
    ? String(chargeAmount)
    : chargeAmount.toFixed(2);

  return {
    chargeCurrency,
    chargeAmount,
    chargeAmountString,
    isDirectLocalSettlement: directSupported,
    usdEquivalent: cleanUsd,
  };
}

export function resolveWiseTransferDetails(
  amountUsd: number,
  preferredCurrency: string,
  rates?: Record<string, number>
): {
  wiseCurrency: string;
  wiseAmount: number;
  wiseUrl: string;
} {
  const cleanUsd = Math.max(1, Math.round((Number(amountUsd) || 0) * 100) / 100);
  const code = normalizeCurrencyCode(preferredCurrency);
  const wiseSupported = code !== 'INR' && WISE_SUPPORTED_CURRENCIES.has(code);
  const wiseCurrency = wiseSupported ? code : 'USD';
  const rawAmount = wiseSupported
    ? convertUsdToCurrency(cleanUsd, wiseCurrency, rates)
    : cleanUsd;
  const zeroDec = ZERO_DECIMAL_CURRENCIES.has(wiseCurrency);
  const wiseAmount = zeroDec
    ? Math.max(1, Math.round(rawAmount))
    : Math.max(1, Math.round(rawAmount * 100) / 100);

  return {
    wiseCurrency,
    wiseAmount,
    wiseUrl: `https://wise.com/pay/business/chandraprakashkedia?amount=${wiseAmount}&currency=${wiseCurrency}`,
  };
}

export function getQuickPayPresetsForCurrency(
  currency: string,
  rates?: Record<string, number>,
  fallbackInrRate = 94
): number[] {
  const code = normalizeCurrencyCode(currency);
  if (code === 'INR') return [501, 1100, 2100, 5100, 11000];
  if (code === 'USD') return [11, 21, 51, 108, 251];
  const usdAnchors = [11, 21, 51, 108, 251];
  return usdAnchors.map((usd) => {
    const converted = convertUsdToCurrency(usd, code, rates, fallbackInrRate);
    return ZERO_DECIMAL_CURRENCIES.has(code)
      ? Math.max(1, Math.round(converted))
      : Math.max(1, Math.round(converted));
  });
}
