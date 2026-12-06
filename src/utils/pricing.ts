import {
  BookItem,
  CourseItem,
  CourseTier,
  CurrencyMode,
  PagePath,
  PaymentGateway,
  ProgramItem,
  SessionItem,
} from '../types.js';
import {
  convertCurrencyToUsd,
  convertUsdToCurrency,
  DEFAULT_USD_FX_RATES,
  getFxRateFromUsd,
  normalizeCurrencyCode,
  resolvePayPalChargeDetails,
  resolveWiseTransferDetails,
} from './currencies.js';

export const TTC_DISCOUNT_CODE = 'BLISS90';
export const BLESSING_CODE = TTC_DISCOUNT_CODE;
export const SESSION_DISCOUNT_CODE = 'SHANTI10';
export const BLESSING_DISCOUNT_RATE = 0.20;
export const SESSION_DISCOUNT_RATE = 0.10;
export const USD_TO_INR_RATE = 94;
export const SEGMENT_DWELL_MS = 90_000;
export const DEFAULT_PAYMENT_GATEWAY: PaymentGateway = 'upi';

let activeUsdToInrRate = USD_TO_INR_RATE;
let activeUsdFxRates: Record<string, number> = { ...DEFAULT_USD_FX_RATES };

export function getUsdToInrRate(): number {
  return activeUsdToInrRate;
}

export function setUsdToInrRate(nextRate: number): number {
  const parsed = Number(nextRate);
  if (Number.isFinite(parsed) && parsed > 10 && parsed < 500) {
    activeUsdToInrRate = Number(parsed.toFixed(4));
    activeUsdFxRates = { ...activeUsdFxRates, INR: activeUsdToInrRate };
  }
  return activeUsdToInrRate;
}

export function getUsdFxRates(): Record<string, number> {
  return activeUsdFxRates;
}

export function setUsdFxRates(nextRates: Record<string, unknown>): Record<string, number> {
  const merged: Record<string, number> = { ...DEFAULT_USD_FX_RATES, USD: 1 };
  if (nextRates && typeof nextRates === 'object') {
    for (const [code, val] of Object.entries(nextRates)) {
      const upper = code.trim().toUpperCase();
      const num = Number(val);
      if (/^[A-Z]{3}$/.test(upper) && Number.isFinite(num) && num > 0) {
        merged[upper] = num;
      }
    }
  }
  if (Number.isFinite(merged.INR) && merged.INR > 10 && merged.INR < 500) {
    activeUsdToInrRate = Number(merged.INR.toFixed(4));
  } else {
    merged.INR = activeUsdToInrRate;
  }
  activeUsdFxRates = merged;
  return activeUsdFxRates;
}

export interface EmiPlanOption {
  months: number;
  label: string;
  annualInterestRate: number;
  isZeroCost: boolean;
  monthlyInr: number;
  monthlyUsd: number;
  totalInr: number;
  totalUsd: number;
}

export const COURSE_PAGE_PATHS: readonly PagePath[] = [
  'ttc-courses',
  'yoga-ttc',
  'pranayama',
  'meditation',
  'reiki',
  'chakra-healing',
  'sound-healing',
  'kundalini-activation',
  'yoga-nidra',
  'kundalini-yoga',
  'mindfulness',
  'swar-vigyan',
  'online-yoga-teacher-training-in-india',
  'live-online-pranayama-classes',
  'online-kundalini-awakening-course',
  'spiritual-energy-healing',
];

export const SESSION_PAGE_PATHS: readonly PagePath[] = [
  'personal-sessions',
  'personal-yoga',
  'personal-pranayama',
  'personal-meditation',
  'personal-reiki',
  'personal-chakra-healing',
  'personal-sound-healing',
  'personal-yoga-nidra',
  'personal-kundalini-awakening',
  'personal-astrology',
];

export function isCourseOrSessionPage(path: PagePath): boolean {
  return (
    COURSE_PAGE_PATHS.includes(path) ||
    SESSION_PAGE_PATHS.includes(path)
  );
}

export function getSegmentDiscountPercent(path: PagePath): number {
  if (COURSE_PAGE_PATHS.includes(path) || path === 'course-registration') {
    return 20;
  }
  if (SESSION_PAGE_PATHS.includes(path) || path === 'session-booking') {
    return 10;
  }
  return 0;
}

export function getDiscountCodeForRate(discountRate?: number): string {
  if (
    typeof discountRate === 'number' &&
    Math.abs(discountRate - SESSION_DISCOUNT_RATE) < 0.01
  ) {
    return SESSION_DISCOUNT_CODE;
  }
  return TTC_DISCOUNT_CODE;
}

export function getSegmentDiscountCode(path: PagePath): string {
  const pct = getSegmentDiscountPercent(path);
  if (pct === 20) return TTC_DISCOUNT_CODE;
  if (pct === 10) return SESSION_DISCOUNT_CODE;
  return '';
}

export function getSegmentKindLabel(path: PagePath): string {
  if (COURSE_PAGE_PATHS.includes(path)) {
    return 'Teacher Training & Certification Courses';
  }
  if (SESSION_PAGE_PATHS.includes(path)) {
    return '1-on-1 Personal Healing & Guidance';
  }
  if (path === 'programs-and-sunday-seva') {
    return 'Group Programs & Sunday Meditation';
  }
  return 'AtmaSaadhaan Sacred Pathways';
}

export function convertUsdToInr(usd: number, rate: number = activeUsdToInrRate): number {
  return Math.round(usd * rate);
}

export function convertInrToUsd(inr: number, rate: number = activeUsdToInrRate): number {
  if (inr <= 0) return 0;
  return Math.max(1, Math.round(inr / rate));
}

export function normalizeDualCurrencyAmount(
  enteredAmount: number,
  currency: CurrencyMode,
  rate: number = activeUsdToInrRate,
  rates: Record<string, number> = activeUsdFxRates
): { amountInr: number; amountUsd: number } {
  const clean = Math.max(0, Number(enteredAmount) || 0);
  if (clean === 0) {
    return { amountInr: 0, amountUsd: 0 };
  }
  const code = normalizeCurrencyCode(currency);
  if (code === 'INR') {
    const roundedInr = Math.round(clean);
    return {
      amountInr: roundedInr,
      amountUsd: convertInrToUsd(roundedInr, rate),
    };
  }
  if (code === 'USD') {
    const roundedUsd = Number.isInteger(clean) ? clean : Math.round(clean * 100) / 100;
    return {
      amountInr: convertUsdToInr(roundedUsd, rate),
      amountUsd: roundedUsd,
    };
  }
  const usdVal = convertCurrencyToUsd(clean, code, rates, rate);
  return {
    amountInr: convertUsdToInr(usdVal, rate),
    amountUsd: usdVal,
  };
}

export function normalizeMultiCurrencyAmount(
  enteredAmount: number,
  currency: CurrencyMode,
  rates: Record<string, number> = activeUsdFxRates,
  inrRate: number = activeUsdToInrRate
): {
  currency: string;
  amountLocal: number;
  amountInr: number;
  amountUsd: number;
  fxRatePerUsd: number;
} {
  const code = normalizeCurrencyCode(currency);
  const clean = Math.max(0, Number(enteredAmount) || 0);
  const fxRatePerUsd = getFxRateFromUsd(code, rates, inrRate);
  if (clean === 0) {
    return {
      currency: code,
      amountLocal: 0,
      amountInr: 0,
      amountUsd: 0,
      fxRatePerUsd,
    };
  }
  const amountUsd = convertCurrencyToUsd(clean, code, rates, inrRate);
  const amountInr =
    code === 'INR' ? Math.round(clean) : convertUsdToInr(amountUsd, inrRate);
  return {
    currency: code,
    amountLocal:
      code === 'INR'
        ? Math.round(clean)
        : Math.round(clean * 100) / 100,
    amountInr,
    amountUsd,
    fxRatePerUsd,
  };
}

export function applyExchangeRateToCourses(
  courses: CourseItem[],
  rate: number = activeUsdToInrRate
): CourseItem[] {
  return courses.map((course) => ({
    ...course,
    tiers: course.tiers.map((tier) => ({
      ...tier,
      priceInr: convertUsdToInr(tier.priceUsd, rate),
    })),
  }));
}

export function applyExchangeRateToSessions(
  sessions: SessionItem[],
  rate: number = activeUsdToInrRate
): SessionItem[] {
  const ratio = rate / USD_TO_INR_RATE;
  return sessions.map((session) => {
    const nextInr =
      rate === USD_TO_INR_RATE
        ? session.priceInr
        : Math.max(100, Math.round(session.priceInr * ratio));
    return {
      ...session,
      priceInr: nextInr,
      priceDisplay: formatInr(nextInr),
    };
  });
}

export function applyExchangeRateToPrograms(
  programs: ProgramItem[],
  rate: number = activeUsdToInrRate
): ProgramItem[] {
  const ratio = rate / USD_TO_INR_RATE;
  return programs.map((program) => {
    if (program.isFree || program.priceInr <= 0) return program;
    if (program.id === '51-day-sadhana-program') {
      const nextInr = convertUsdToInr(program.priceUsd, rate);
      const formattedInr = formatInr(nextInr);
      return {
        ...program,
        priceInr: nextInr,
        priceDisplay: `${formattedInr} / $${program.priceUsd} USD`,
        usdDisplay: `$${program.priceUsd} USD (${formattedInr} · Ongoing Program)`,
      };
    }
    if (program.id.startsWith('7-days-')) {
      const nextInr = convertUsdToInr(program.priceUsd, rate);
      const formattedInr = formatInr(nextInr);
      return {
        ...program,
        priceInr: nextInr,
        priceDisplay: `${formatUsd(program.priceUsd)} (${formattedInr} INR)`,
        usdDisplay: `${formatUsd(program.priceUsd)} · Complete 7-Day Program`,
      };
    }
    const nextInr =
      rate === USD_TO_INR_RATE
        ? program.priceInr
        : Math.max(101, Math.round(program.priceInr * ratio));
    const formattedInr = formatInr(nextInr);
    return {
      ...program,
      priceInr: nextInr,
      priceDisplay: program.id === 'sunday-seva' ? program.priceDisplay : `${formattedInr} Suggested`,
      usdDisplay: program.usdDisplay,
    };
  });
}

export function applyExchangeRateToBooks(
  books: BookItem[],
  rate: number = activeUsdToInrRate
): BookItem[] {
  return books.map((book) => {
    const formats = book.formats?.map((fmt) => ({
      ...fmt,
      priceInr: fmt.priceUsd > 0 ? convertUsdToInr(fmt.priceUsd, rate) : 0,
    }));
    const nextPriceInr = book.priceUsd > 0 ? convertUsdToInr(book.priceUsd, rate) : book.priceInr;
    return {
      ...book,
      priceInr: nextPriceInr,
      priceDisplay:
        nextPriceInr > 0
          ? `${formatInr(nextPriceInr)} est.`
          : book.priceDisplay,
      formats,
    };
  });
}

function computeReducingMonthly(principal: number, months: number, annualRate: number): number {
  if (principal <= 0 || months <= 0) return 0;
  if (annualRate <= 0) return Math.round(principal / months);
  const r = annualRate / 12 / 100;
  const factor = Math.pow(1 + r, months);
  return Math.round((principal * r * factor) / (factor - 1));
}

export function calculateEmiPlans(amountInr: number, amountUsd: number): EmiPlanOption[] {
  const cleanInr = Math.max(1, Math.round(amountInr || 0));
  const cleanUsd = Math.max(1, Math.round(amountUsd || 0));

  const specs = [
    { months: 3, label: '3 Months · 0% No-Cost Split', annualInterestRate: 0, isZeroCost: true },
    { months: 6, label: '6 Months · Standard Card EMI', annualInterestRate: 12, isZeroCost: false },
    { months: 9, label: '9 Months · Bank Credit Card EMI', annualInterestRate: 13, isZeroCost: false },
    { months: 12, label: '12 Months · Extended Card EMI', annualInterestRate: 14, isZeroCost: false },
  ];

  return specs.map((spec) => {
    const monthlyInr = computeReducingMonthly(cleanInr, spec.months, spec.annualInterestRate);
    const monthlyUsd = Math.max(1, computeReducingMonthly(cleanUsd, spec.months, spec.annualInterestRate));
    return {
      months: spec.months,
      label: spec.label,
      annualInterestRate: spec.annualInterestRate,
      isZeroCost: spec.isZeroCost,
      monthlyInr,
      monthlyUsd,
      totalInr: spec.isZeroCost ? cleanInr : monthlyInr * spec.months,
      totalUsd: spec.isZeroCost ? cleanUsd : monthlyUsd * spec.months,
    };
  });
}

export type CheckoutKind = 'course' | 'program' | 'session' | 'seva';

export const WISE_MIN_USD = 20;
export const WISE_MIN_DONATION_USD = WISE_MIN_USD;

export function isEmiAllowedForCheckout(params: {
  kind: CheckoutKind;
  isDonation?: boolean;
}): boolean {
  return !(Boolean(params.isDonation) || params.kind === 'seva');
}

export function isEmiAllowedForKind(kind: CheckoutKind): boolean {
  return isEmiAllowedForCheckout({ kind });
}

export function isWiseAllowedForPayment(params: {
  currency?: CurrencyMode;
  amountUsd?: number;
  amountInr?: number;
  rate?: number;
  rates?: Record<string, number>;
  emiMonthlyUsd?: number;
}): boolean {
  const code = params.currency ? normalizeCurrencyCode(params.currency) : 'USD';
  if (code === 'INR') {
    return false;
  }
  const effectiveRate =
    params.rate && params.rate > 0 ? params.rate : activeUsdToInrRate;
  if (params.emiMonthlyUsd !== undefined) {
    return Number(params.emiMonthlyUsd) > WISE_MIN_USD;
  }
  const usdAmount =
    typeof params.amountUsd === 'number' && params.amountUsd > 0
      ? params.amountUsd
      : typeof params.amountInr === 'number' && params.amountInr > 0
      ? params.amountInr / effectiveRate
      : 0;
  return usdAmount > WISE_MIN_USD;
}

export function getAllowedGateways(params: {
  currency: CurrencyMode;
  kind: CheckoutKind;
  isDonation?: boolean;
  amountUsd: number;
  amountInr?: number;
  rate?: number;
  rates?: Record<string, number>;
}): PaymentGateway[] {
  const code = normalizeCurrencyCode(params.currency);
  const donationFlow = Boolean(params.isDonation) || params.kind === 'seva';
  const emiAllowed = isEmiAllowedForCheckout({
    kind: params.kind,
    isDonation: donationFlow,
  });

  if (code === 'INR') {
    return emiAllowed ? ['upi', 'emi'] : ['upi'];
  }

  const wiseAllowed = isWiseAllowedForPayment({
    currency: code,
    amountUsd: params.amountUsd,
    amountInr: params.amountInr,
    rate: params.rate,
    rates: params.rates,
  });

  const gateways: PaymentGateway[] = ['paypal', 'card'];
  if (wiseAllowed) {
    gateways.push('wise');
  }
  if (emiAllowed) {
    gateways.push('emi');
  }
  return gateways;
}

export function normalizeGatewaySelection(
  gateway: PaymentGateway,
  params: {
    currency: CurrencyMode;
    kind: CheckoutKind;
    isDonation?: boolean;
    amountUsd: number;
    amountInr?: number;
    rate?: number;
    rates?: Record<string, number>;
  }
): PaymentGateway {
  const allowed = getAllowedGateways(params);
  return allowed.includes(gateway) ? gateway : allowed[0];
}

export function getAllowedGatewaysForKind(
  kind: CheckoutKind,
  currency: CurrencyMode = 'INR',
  amountUsd = 500
): PaymentGateway[] {
  return getAllowedGateways({
    currency,
    kind,
    amountUsd,
  });
}

export function normalizeGatewayForKind(
  gateway: PaymentGateway,
  kind: CheckoutKind,
  currency: CurrencyMode = 'INR',
  amountUsd = 500
): PaymentGateway {
  return normalizeGatewaySelection(gateway, {
    currency,
    kind,
    amountUsd,
  });
}

export function isWiseAllowedForDonation(params: {
  currency: CurrencyMode;
  amountInr: number;
  amountUsd: number;
  rate?: number;
}): boolean {
  return isWiseAllowedForPayment({
    currency: params.currency,
    amountInr: params.amountInr,
    amountUsd: params.amountUsd,
    rate: params.rate,
  });
}

export function getAllowedGatewaysForDonation(params: {
  currency: CurrencyMode;
  amountInr: number;
  amountUsd: number;
  rate?: number;
}): PaymentGateway[] {
  return getAllowedGateways({
    currency: params.currency,
    kind: 'seva',
    isDonation: true,
    amountInr: params.amountInr,
    amountUsd: params.amountUsd,
    rate: params.rate,
  });
}

export function normalizeDonationGateway(
  gateway: PaymentGateway,
  params: {
    currency: CurrencyMode;
    amountInr: number;
    amountUsd: number;
    rate?: number;
  }
): PaymentGateway {
  return normalizeGatewaySelection(gateway, {
    currency: params.currency,
    kind: 'seva',
    isDonation: true,
    amountInr: params.amountInr,
    amountUsd: params.amountUsd,
    rate: params.rate,
  });
}

export function getDiscountedTierFees(tier: Pick<CourseTier, 'priceInr' | 'priceUsd'>) {
  const discountInr = Math.round(tier.priceInr * BLESSING_DISCOUNT_RATE);
  const discountUsd = Math.round(tier.priceUsd * BLESSING_DISCOUNT_RATE);
  return {
    baseInr: tier.priceInr,
    baseUsd: tier.priceUsd,
    discountInr,
    discountUsd,
    finalInr: Math.max(0, tier.priceInr - discountInr),
    finalUsd: Math.max(0, tier.priceUsd - discountUsd),
  };
}

export function parseCoursePreselect(
  preselectId: string | undefined,
  courses: CourseItem[]
): { course: CourseItem; tier: CourseTier } {
  const fallbackCourse = courses[0];
  if (!preselectId) {
    return { course: fallbackCourse, tier: fallbackCourse.tiers[0] };
  }

  const [rawCourseId, rawTierId] = preselectId.split(':');
  const matchedCourse =
    courses.find((c) => c.id === rawCourseId) || fallbackCourse;
  const matchedTier =
    matchedCourse.tiers.find((t) => t.id === rawTierId) ||
    matchedCourse.tiers[0];

  return { course: matchedCourse, tier: matchedTier };
}

export function isBlessingCodeValid(
  code: string,
  discountRate: number = BLESSING_DISCOUNT_RATE
): boolean {
  const expectedCode = getDiscountCodeForRate(discountRate);
  return code.trim().toUpperCase() === expectedCode;
}

export function calculateDiscountedPricing(args: {
  baseInr: number;
  baseUsd: number;
  currency: CurrencyMode;
  promoCode: string;
  eligible: boolean;
  discountRate?: number;
  rates?: Record<string, number>;
}) {
  const {
    baseInr,
    baseUsd,
    currency,
    promoCode,
    eligible,
    discountRate = BLESSING_DISCOUNT_RATE,
    rates = activeUsdFxRates,
  } = args;
  const code = normalizeCurrencyCode(currency);
  const expectedCode = getDiscountCodeForRate(discountRate);
  const applied =
    eligible && baseInr > 0 && isBlessingCodeValid(promoCode, discountRate);
  const discountInr = applied ? Math.round(baseInr * discountRate) : 0;
  const discountUsd = applied ? Math.round(baseUsd * discountRate) : 0;

  const finalInr = Math.max(0, baseInr - discountInr);
  const finalUsd = Math.max(0, baseUsd - discountUsd);

  const discountLocal =
    code === 'INR'
      ? discountInr
      : code === 'USD'
      ? discountUsd
      : convertUsdToCurrency(discountUsd, code, rates, activeUsdToInrRate);
  const finalLocal =
    code === 'INR'
      ? finalInr
      : code === 'USD'
      ? finalUsd
      : convertUsdToCurrency(finalUsd, code, rates, activeUsdToInrRate);

  return {
    applied,
    discountCode: applied ? expectedCode : '',
    discountPercent: applied ? Math.round(discountRate * 100) : 0,
    discountInr,
    discountUsd,
    discountLocal,
    finalInr,
    finalUsd,
    finalLocal,
    discountSelected: discountLocal,
    finalSelected: finalLocal,
  };
}

export function formatInr(amount: number, suffix?: string): string {
  const formatted = `₹${amount.toLocaleString('en-IN')}`;
  return suffix ? `${formatted} ${suffix}` : formatted;
}

export function formatUsd(amount: number, suffix?: string): string {
  const hasCents = !Number.isInteger(amount);
  const formatted = `$${amount.toLocaleString('en-US', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  })} USD`;
  return suffix ? `${formatted} ${suffix}` : formatted;
}

export function createCustomProgram(input: {
  title: string;
  badgeText: string;
  scheduleLabel: string;
  nextDate: string;
  description: string;
  priceInr: number;
  priceUsd: number;
  externalFormUrl: string;
  highlightsText: string;
}): ProgramItem {
  const cleanInr = Math.max(0, Math.round(input.priceInr));
  const cleanUsd = Math.max(0, Math.round(input.priceUsd * 100) / 100);
  const isFree = cleanInr === 0 && cleanUsd === 0;
  const highlights = input.highlightsText
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return {
    id: `prog-${Date.now()}`,
    title: input.title.trim(),
    badgeText: input.badgeText.trim() || 'Upcoming Group Program',
    scheduleLabel: input.scheduleLabel.trim() || 'Live Online · IST',
    nextDate: input.nextDate.trim() || 'Upcoming Cohort',
    description: input.description.trim(),
    accessLabel: isFree ? 'Voluntary Donation' : 'Group Program Fee',
    priceInr: cleanInr,
    priceUsd: cleanUsd,
    priceDisplay: isFree ? 'Free / Voluntary Seva' : formatInr(cleanInr),
    usdDisplay: isFree ? 'Voluntary Contribution' : formatUsd(cleanUsd),
    ctaLabel: isFree ? 'Register for Seva' : 'Join Group Program',
    externalFormUrl: input.externalFormUrl.trim(),
    accent: isFree ? 'tertiary' : 'primary',
    isFree,
    highlights:
      highlights.length > 0
        ? highlights
        : ['Live guidance with Chandra Prakash Kediya', 'Open to Kolkata & Global Seekers'],
  };
}

export function buildGatewayPaymentUrls(params: {
  amountInr: number;
  amountUsd: number;
  itemTitle: string;
  referenceCode: string;
  currency?: CurrencyMode;
  rates?: Record<string, number>;
}) {
  const cleanInr = Math.max(1, Math.round(params.amountInr));
  const cleanUsd = Math.max(1, Math.round((Number(params.amountUsd) || 0) * 100) / 100);
  const note = encodeURIComponent(
    `AtmaSaadhaan ${params.referenceCode} - ${params.itemTitle.slice(0, 40)}`
  );

  const paypalSpec = resolvePayPalChargeDetails(
    cleanUsd,
    params.currency || 'USD',
    params.rates || activeUsdFxRates
  );
  const wiseSpec = resolveWiseTransferDetails(
    cleanUsd,
    params.currency || 'USD',
    params.rates || activeUsdFxRates
  );

  return {
    upiUrl: `https://upi.pe/8898340161@okbizaxis?pn=AtmaSaadhaan&am=${cleanInr}&cu=INR&tn=${note}`,
    upiIntentUri: `upi://pay?pa=8898340161@okbizaxis&pn=AtmaSaadhaan&am=${cleanInr}&cu=INR&tn=${note}`,
    paypalUrl: `https://www.paypal.com/paypalme/AtmaSaadhaan/${paypalSpec.chargeAmountString}${paypalSpec.chargeCurrency}`,
    wiseUrl: wiseSpec.wiseUrl,
    paypalCurrency: paypalSpec.chargeCurrency,
    paypalAmount: paypalSpec.chargeAmount,
    wiseCurrency: wiseSpec.wiseCurrency,
    wiseAmount: wiseSpec.wiseAmount,
  };
}

export function getCourseIntakeProfile(courseId: string): {
  experienceLabel: string;
  experienceOptions: string[];
  intentionLabel: string;
  intentionPlaceholder: string;
} {
  switch (courseId) {
    case 'pranayama':
    case 'swar-vigyan':
      return {
        experienceLabel: 'Prior Breathwork / Pranayama Experience',
        experienceOptions: [
          'Beginner (New to structured Pranayama)',
          'Regular Practitioner (1–3 years daily breathwork)',
          'Certified Yoga Teacher deepening subtle Prana Vidya',
        ],
        intentionLabel: 'Respiratory Health & Practice Notes',
        intentionPlaceholder:
          'Share any blood pressure, respiratory, or nasal-dominance goals for safe Kumbhaka & Bandha guidance...',
      };
    case 'reiki':
    case 'chakra-healing':
    case 'sound-healing':
    case 'kundalini-activation':
      return {
        experienceLabel: 'Energy Healing / Attunement Background',
        experienceOptions: [
          'New Seeker starting Level 1 Foundation',
          'Practitioner with Level 1/2 Attunements',
          'Healer / Therapist advancing to Master or Grand Master',
        ],
        intentionLabel: 'Energetic Readiness & Healing Intention',
        intentionPlaceholder:
          'Share your sensitivity, prior Reiki/KAP/Sound training, or specific healing goals...',
      };
    case 'meditation':
    case 'yoga-nidra':
    case 'mindfulness':
      return {
        experienceLabel: 'Current Contemplative / Stillness Practice',
        experienceOptions: [
          'Beginning daily meditation or Yoga Nidra',
          'Consistent personal practice (6+ months)',
          'Wellness educator / coach integrating mindfulness',
        ],
        intentionLabel: 'Sleep, Stress & Awareness Focus',
        intentionPlaceholder:
          'Share any posture needs, sleep restoration goals, or contemplative milestones you seek...',
      };
    default:
      return {
        experienceLabel: 'Prior Yoga & Movement Experience',
        experienceOptions: [
          'Dedicated Beginner (0–1 year practice)',
          'Intermediate Practitioner (1–3 years)',
          'Existing Teacher upgrading to 300hr / 500hr',
        ],
        intentionLabel: 'Physical Notes & Teaching Intention',
        intentionPlaceholder:
          'Share any joint, spine, or health considerations plus your aspiration for teaching Yoga...',
      };
  }
}

