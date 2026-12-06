import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BOOKS,
  BOOKS_CATALOG_SUMMARY,
  COURSES,
  DEFAULT_PROGRAMS_AND_SEVA,
  FIFTY_ONE_DAY_TESTIMONIALS,
  HOME_FAQS,
  PERSONAL_SESSIONS,
} from '../data/atmasaadhaanData';
import {
  applyExchangeRateToBooks,
  applyExchangeRateToCourses,
  applyExchangeRateToPrograms,
  applyExchangeRateToSessions,
  buildGatewayPaymentUrls,
  calculateDiscountedPricing,
  calculateEmiPlans,
  convertInrToUsd,
  convertUsdToInr,
  COURSE_PAGE_PATHS,
  createCustomProgram,
  DEFAULT_PAYMENT_GATEWAY,
  formatInr,
  formatUsd,
  getAllowedGateways,
  getAllowedGatewaysForDonation,
  getAllowedGatewaysForKind,
  getCourseIntakeProfile,
  getDiscountedTierFees,
  getSegmentDiscountCode,
  getSegmentDiscountPercent,
  getSegmentKindLabel,
  getUsdToInrRate,
  isCourseOrSessionPage,
  isEmiAllowedForCheckout,
  isEmiAllowedForKind,
  isWiseAllowedForDonation,
  isWiseAllowedForPayment,
  normalizeDonationGateway,
  normalizeDualCurrencyAmount,
  normalizeGatewayForKind,
  normalizeGatewaySelection,
  normalizeMultiCurrencyAmount,
  parseCoursePreselect,
  SEGMENT_DWELL_MS,
  SESSION_DISCOUNT_CODE,
  SESSION_DISCOUNT_RATE,
  SESSION_PAGE_PATHS,
  setUsdToInrRate,
  TTC_DISCOUNT_CODE,
  USD_TO_INR_RATE,
} from './pricing';

test('convertUsdToInr converts USD at the fixed 94 exchange rate', () => {
  assert.equal(USD_TO_INR_RATE, 94);
  assert.equal(convertUsdToInr(559), 52546);
  assert.equal(convertUsdToInr(249), 23406);
  assert.equal(convertUsdToInr(1799), 169106);
});

test('COURSES catalog has all 11 TTC disciplines with updated tiers and billing', () => {
  assert.equal(COURSES.length, 11);

  const yoga = COURSES.find((c) => c.id === 'yoga-ttc');
  assert.ok(yoga);
  assert.deepEqual(
    yoga.tiers.map((t) => [t.id, t.priceUsd, t.priceInr]),
    [
      ['200hr', 559, 52546],
      ['300hr', 859, 80746],
      ['500hr', 1399, 131506],
    ]
  );

  const kap = COURSES.find((c) => c.id === 'kundalini-activation');
  assert.ok(kap);
  const kapGm = kap.tiers.find((t) => t.id === 'grand-master');
  assert.ok(kapGm);
  assert.equal(kapGm.priceUsd, 599);
  assert.equal(kapGm.priceInr, 56306);
  assert.equal(kapGm.billingPeriod, 'per month (3yr course)');

  assert.ok(COURSES.some((c) => c.id === 'mindfulness' && c.tiers.length === 2));
  assert.ok(COURSES.some((c) => c.id === 'swar-vigyan' && c.tiers[0].priceUsd === 249));
});

test('parseCoursePreselect resolves both course and specific hour/level tier', () => {
  const { course, tier } = parseCoursePreselect('yoga-ttc:300hr', COURSES);
  assert.equal(course.id, 'yoga-ttc');
  assert.equal(tier.id, '300hr');
  assert.equal(tier.priceUsd, 859);
  assert.equal(tier.priceInr, 80746);
});

test('parseCoursePreselect falls back cleanly when preselectId is missing or partial', () => {
  const partial = parseCoursePreselect('reiki', COURSES);
  assert.equal(partial.course.id, 'reiki');
  assert.equal(partial.tier.id, 'level-1');
  assert.equal(partial.tier.priceUsd, 249);

  const empty = parseCoursePreselect(undefined, COURSES);
  assert.equal(empty.course.id, 'yoga-ttc');
  assert.equal(empty.tier.id, '200hr');
});

test('getDiscountedTierFees and calculateDiscountedPricing enforce 20% TTC, 10% 1-on-1, and 0% Donation', () => {
  const tierFees = getDiscountedTierFees({ priceInr: 52546, priceUsd: 559 });
  assert.equal(tierFees.discountUsd, 112);
  assert.equal(tierFees.finalUsd, 447);
  assert.equal(tierFees.discountInr, 10509);
  assert.equal(tierFees.finalInr, 42037);

  const ttcResult = calculateDiscountedPricing({
    baseInr: 52546,
    baseUsd: 559,
    currency: 'INR',
    promoCode: ' bliss90 ',
    eligible: true,
  });
  assert.equal(ttcResult.applied, true);
  assert.equal(ttcResult.discountPercent, 20);
  assert.equal(ttcResult.discountInr, 10509);
  assert.equal(ttcResult.finalInr, 42037);

  assert.equal(SESSION_DISCOUNT_RATE, 0.1);
  assert.equal(getSegmentDiscountCode('yoga-ttc'), 'BLISS90');
  assert.equal(getSegmentDiscountCode('personal-yoga'), 'SHANTI10');
  assert.equal(getSegmentDiscountCode('donation-seva'), '');

  const sessionResult = calculateDiscountedPricing({
    baseInr: 3500,
    baseUsd: 45,
    currency: 'INR',
    promoCode: SESSION_DISCOUNT_CODE,
    eligible: true,
    discountRate: SESSION_DISCOUNT_RATE,
  });
  assert.equal(sessionResult.applied, true);
  assert.equal(sessionResult.discountPercent, 10);
  assert.equal(sessionResult.discountCode, 'SHANTI10');
  assert.equal(sessionResult.discountInr, 350);
  assert.equal(sessionResult.finalInr, 3150);
  assert.equal(sessionResult.discountUsd, 5);
  assert.equal(sessionResult.finalUsd, 40);

  // BLISS90 must not apply to 10% 1-on-1 sessions; SHANTI10 must not apply to 20% TTC courses
  const crossSession = calculateDiscountedPricing({
    baseInr: 3500,
    baseUsd: 45,
    currency: 'INR',
    promoCode: TTC_DISCOUNT_CODE,
    eligible: true,
    discountRate: SESSION_DISCOUNT_RATE,
  });
  assert.equal(crossSession.applied, false);
  assert.equal(crossSession.finalInr, 3500);

  const crossTtc = calculateDiscountedPricing({
    baseInr: 52546,
    baseUsd: 559,
    currency: 'INR',
    promoCode: SESSION_DISCOUNT_CODE,
    eligible: true,
  });
  assert.equal(crossTtc.applied, false);
  assert.equal(crossTtc.finalUsd, 559);

  const donationNoDiscount = calculateDiscountedPricing({
    baseInr: 501,
    baseUsd: 6,
    currency: 'INR',
    promoCode: 'BLISS90',
    eligible: false,
  });
  assert.equal(donationNoDiscount.applied, false);
  assert.equal(donationNoDiscount.discountPercent, 0);
  assert.equal(donationNoDiscount.discountInr, 0);
  assert.equal(donationNoDiscount.finalInr, 501);
});

test('calculateDiscountedPricing ignores invalid codes or zero amount', () => {
  const zeroResult = calculateDiscountedPricing({
    baseInr: 0,
    baseUsd: 0,
    currency: 'INR',
    promoCode: 'BLISS90',
    eligible: true,
  });
  assert.equal(zeroResult.applied, false);
  assert.equal(zeroResult.finalInr, 0);

  const wrongCode = calculateDiscountedPricing({
    baseInr: 52546,
    baseUsd: 559,
    currency: 'INR',
    promoCode: 'WRONG',
    eligible: true,
  });
  assert.equal(wrongCode.applied, false);
  assert.equal(wrongCode.finalInr, 52546);
});

test('createCustomProgram formats dual INR/USD fees and energy exchange', () => {
  const paid = createCustomProgram({
    title: 'Equinox Breath Circle',
    badgeText: 'Upcoming Workshop',
    scheduleLabel: 'Sat · 7:00 AM IST',
    nextDate: 'March 21',
    description: 'Guided pranayama and sound meditation.',
    priceInr: 1500,
    priceUsd: 20,
    externalFormUrl: '',
    highlightsText: 'Live practice\nQ&A',
  });
  assert.equal(paid.isFree, false);
  assert.equal(paid.priceDisplay, formatInr(1500));
  assert.equal(paid.usdDisplay, formatUsd(20));
  assert.deepEqual(paid.highlights, ['Live practice', 'Q&A']);

  const free = createCustomProgram({
    title: 'Special Sunday Meditation',
    badgeText: 'Community',
    scheduleLabel: 'Sunday 6:30 PM IST',
    nextDate: 'This Sunday',
    description: 'Community meditation.',
    priceInr: 0,
    priceUsd: 0,
    externalFormUrl: '',
    highlightsText: '',
  });
  assert.equal(free.isFree, true);
  assert.equal(free.priceDisplay, 'Free / Voluntary Seva');
});

test('buildGatewayPaymentUrls embeds exact INR and USD amounts into UPI, PayPal, and Wise links', () => {
  const urls = buildGatewayPaymentUrls({
    amountInr: 64597,
    amountUsd: 687,
    itemTitle: 'Yoga TTC — 300hr Advanced TTC',
    referenceCode: 'ATMA-123456',
  });
  assert.match(urls.upiUrl, /am=64597/);
  assert.match(urls.upiUrl, /cu=INR/);
  assert.match(urls.upiIntentUri, /am=64597/);
  assert.equal(urls.paypalUrl, 'https://www.paypal.com/paypalme/AtmaSaadhaan/687.00USD');
  assert.equal(urls.wiseUrl, 'https://wise.com/pay/business/chandraprakashkedia?amount=687&currency=USD');
});

test('getCourseIntakeProfile returns discipline-specific intake prompts', () => {
  const breath = getCourseIntakeProfile('pranayama');
  assert.match(breath.experienceLabel, /Breathwork/);
  const energy = getCourseIntakeProfile('reiki');
  assert.match(energy.experienceLabel, /Energy Healing/);
  const meditation = getCourseIntakeProfile('yoga-nidra');
  assert.match(meditation.intentionLabel, /Sleep/);
});

test('isCourseOrSessionPage enables 90s popup at 20% for TTC and 10% for sessions, never for donation pages', () => {
  assert.equal(SEGMENT_DWELL_MS, 90_000);

  for (const path of COURSE_PAGE_PATHS) {
    assert.equal(isCourseOrSessionPage(path), true);
    assert.equal(getSegmentDiscountPercent(path), 20);
  }
  for (const path of SESSION_PAGE_PATHS) {
    assert.equal(isCourseOrSessionPage(path), true);
    assert.equal(getSegmentDiscountPercent(path), 10);
  }
  assert.equal(isCourseOrSessionPage('programs-and-sunday-seva'), false);
  assert.equal(getSegmentDiscountPercent('donation-seva'), 0);
  assert.equal(getSegmentDiscountPercent('program-registration'), 0);

  assert.equal(isCourseOrSessionPage('home'), false);
  assert.equal(isCourseOrSessionPage('about-us'), false);
  assert.equal(isCourseOrSessionPage('blogs'), false);
  assert.equal(isCourseOrSessionPage('books'), false);
  assert.equal(isCourseOrSessionPage('contact-us'), false);

  assert.match(getSegmentKindLabel('yoga-ttc'), /Teacher Training/);
  assert.match(getSegmentKindLabel('personal-reiki'), /Personal Healing/);
});

test('1-on-1 sessions have no open slots, brief program details, and Lal-Kitab & Vedic Astrology highlight', () => {
  assert.equal(PERSONAL_SESSIONS.length, 9);
  for (const session of PERSONAL_SESSIONS) {
    assert.deepEqual(session.availableSlots, []);
    assert.ok(session.description.length > 40);
    assert.ok(session.outcomes.length >= 3);
  }

  const astrology = PERSONAL_SESSIONS.find((s) => s.id === 'personal-astrology');
  assert.ok(astrology);
  assert.match(astrology.title, /Lal-Kitab/i);
  assert.match(astrology.title, /Vedic Astrology/i);
});

test('Programs enforce Sunday 6:30 PM IST energy exchange (not free), 51-day ongoing program, and 3 new $49.99 USD 7-day Mantra programs without removed legacy items', () => {
  const sunday = DEFAULT_PROGRAMS_AND_SEVA.find((p) => p.id === 'sunday-seva');
  assert.ok(sunday);
  assert.match(sunday.scheduleLabel, /6:30 PM IST/);
  assert.equal(sunday.isFree, false);

  const fiftyOne = DEFAULT_PROGRAMS_AND_SEVA.find(
    (p) => p.id === '51-day-sadhana-program'
  );
  assert.ok(fiftyOne);
  assert.equal(fiftyOne.isComingSoon, false);
  assert.match(fiftyOne.badgeText, /Ongoing/i);
  assert.equal(fiftyOne.priceUsd, 249);
  assert.equal(fiftyOne.priceInr, 23406);

  const expectedSevenDayIds = [
    '7-days-maha-mrityunjaya-mantra',
    '7-days-gayatri-mantra',
    '7-days-ram-naam-japa',
  ];
  for (const id of expectedSevenDayIds) {
    const found = DEFAULT_PROGRAMS_AND_SEVA.find((p) => p.id === id);
    assert.ok(found, `Missing 7-day program: ${id}`);
    assert.equal(found.priceUsd, 49.99);
    assert.ok(found.posterImage && found.posterImage.startsWith('/assets/aistudio/'));
  }

  assert.equal(
    DEFAULT_PROGRAMS_AND_SEVA.some(
      (p) =>
        p.id === 'prana-frequency-reset' ||
        p.id === 'full-moon-sound-chakra'
    ),
    false
  );
});

test('BOOKS contains exact 9 published titles under Chandra Prakash Kediya without unoffered books, and 51-day testimonials exist', () => {
  assert.equal(BOOKS.length, 9);
  assert.equal(BOOKS_CATALOG_SUMMARY.totalPublished, 9);
  assert.equal(BOOKS_CATALOG_SUMMARY.liveOnAmazon, 8);
  assert.equal(BOOKS_CATALOG_SUMMARY.goingLiveInDecember, 1);
  assert.equal(BOOKS_CATALOG_SUMMARY.mudrashastraPublished, 7);
  assert.equal(BOOKS_CATALOG_SUMMARY.mudrashastraPendingRelease, 4);

  const pranaBook = BOOKS.find((b) => b.title === 'Pranashastra: Breath | Bandha | Inner Vision');
  assert.ok(pranaBook);
  assert.equal(
    pranaBook.amazonUrl,
    'https://www.amazon.com/Pranashastra-Breath-Bandha-Inner-Vision-ebook/dp/B0GX53WYDN'
  );
  assert.equal(pranaBook.coverImage, '/images/pranashastra-cover.jpg');
  assert.equal(pranaBook.formats?.length, 4);
  assert.equal(pranaBook.formats?.find((f) => f.type === 'paperback')?.priceUsd, 44.99);
  assert.equal(pranaBook.formats?.find((f) => f.type === 'hardcover')?.priceUsd, 59.99);

  const shatkarmaBook = BOOKS.find((b) => b.title === 'Shatkarma: Accent Path to Enlightenment');
  assert.ok(shatkarmaBook);
  assert.equal(
    shatkarmaBook.amazonUrl,
    'https://www.amazon.com/Shatkarma-Enlightenment-Chandra-Prakash-Kediya-ebook/dp/B0GXSNZ6X6'
  );
  assert.equal(shatkarmaBook.coverImage, '/images/shatkarma-cover.jpg');
  assert.equal(shatkarmaBook.formats?.find((f) => f.type === 'paperback')?.priceUsd, 49.99);
  assert.equal(shatkarmaBook.formats?.find((f) => f.type === 'hardcover')?.priceUsd, 89.99);

  const mudra1 = BOOKS.find((b) => b.id === 'mudrashastra-book-1');
  assert.equal(mudra1?.amazonUrl, 'https://www.amazon.com/Mudrashastra-Gestures-Mr-Chandra-Kediya/dp/B0GZ6WD51H');
  assert.equal(mudra1?.coverImage, '/images/mudrashastra-1-cover.jpg');
  assert.equal(mudra1?.formats?.find((f) => f.type === 'hardcover')?.priceUsd, 64.99);

  const mudra7 = BOOKS.find((b) => b.id === 'mudrashastra-book-7');
  assert.equal(
    mudra7?.amazonUrl,
    'https://www.amazon.com/Mudrashastra-Science-Sacred-Gestures-Part-ebook/dp/B0HSJSWFMH'
  );
  assert.equal(mudra7?.coverImage, '/images/mudrashastra-7-cover.jpg');
  assert.equal(
    BOOKS.filter((b) => b.title.startsWith('Mudrashastra: The Science of Sacred Gestures')).length,
    7
  );
  assert.equal(
    BOOKS.some((b) => /swar vigyan|architecture of kundalini|blockage/i.test(b.title)),
    false
  );
  assert.equal(BOOKS.filter((b) => b.statusBadge === 'Live on Amazon').length, 8);
  assert.equal(BOOKS.filter((b) => b.statusBadge === 'Going Live in Dec').length, 1);

  assert.equal(FIFTY_ONE_DAY_TESTIMONIALS.length, 3);
});

test('all course tiers across all 11 TTC courses include detailed intro descriptions', () => {
  for (const course of COURSES) {
    assert.ok(course.tiers.length >= 1);
    for (const tier of course.tiers) {
      assert.ok(
        typeof tier.intro === 'string' && tier.intro.trim().length > 25,
        `Missing intro on ${course.id}:${tier.id}`
      );
    }
  }
});

test('DEFAULT_PAYMENT_GATEWAY is upi and dual-currency normalization + EMI plans work accurately', () => {
  assert.equal(DEFAULT_PAYMENT_GATEWAY, 'upi');
  assert.equal(convertInrToUsd(9400), 100);

  const fromInr = normalizeDualCurrencyAmount(4700, 'INR');
  assert.deepEqual(fromInr, { amountInr: 4700, amountUsd: 50 });

  const fromUsd = normalizeDualCurrencyAmount(50, 'USD');
  assert.deepEqual(fromUsd, { amountInr: 4700, amountUsd: 50 });

  const plans = calculateEmiPlans(9000, 96);
  assert.equal(plans.length, 4);
  assert.deepEqual(
    plans.map((p) => p.months),
    [3, 6, 9, 12]
  );
  assert.equal(plans[0].isZeroCost, true);
  assert.equal(plans[0].monthlyInr, 3000);
  assert.equal(plans[0].monthlyUsd, 32);
  assert.ok(plans[1].monthlyInr > 0 && plans[1].totalInr >= 9000);
});

test('HOME_FAQS covers 51-day program, energy exchange, session logistics, and realistic expectations', () => {
  assert.ok(HOME_FAQS.length >= 6);
  const categories = new Set(HOME_FAQS.map((f) => f.category));
  assert.equal(categories.has('51-day-program'), true);
  assert.equal(categories.has('energy-exchange'), true);
  assert.equal(categories.has('session-logistics'), true);

  const combinedText = HOME_FAQS.map((f) => `${f.question} ${f.answer}`).join(' ');
  assert.match(combinedText, /51-Day/i);
  assert.match(combinedText, /6:30 PM IST/i);
  assert.match(combinedText, /energy exchange/i);
  assert.match(combinedText, /Kolkata/i);
  assert.match(combinedText, /never promises guaranteed healing/i);
});

test('dynamic USD->INR exchange rate automatically updates courses, sessions, programs, books, and conversions', () => {
  try {
    setUsdToInrRate(85);
    assert.equal(getUsdToInrRate(), 85);
    assert.equal(convertUsdToInr(10), 850);
    assert.deepEqual(normalizeDualCurrencyAmount(100, 'USD'), {
      amountInr: 8500,
      amountUsd: 100,
    });

    const updatedCourses = applyExchangeRateToCourses(COURSES, 85);
    const yogaCourse = updatedCourses.find((c) => c.id === 'yoga-ttc');
    assert.ok(yogaCourse);
    assert.equal(yogaCourse.tiers[0].priceUsd, 559);
    assert.equal(yogaCourse.tiers[0].priceInr, 47515);

    const updatedBooks = applyExchangeRateToBooks(BOOKS, 85);
    const pranaBook = updatedBooks.find((b) => b.id === 'pranashastra-breath-bandha-inner-vision');
    assert.ok(pranaBook?.formats);
    assert.equal(pranaBook.formats.find((f) => f.type === 'kindle-ebook')?.priceInr, 849);
    assert.equal(pranaBook.formats.find((f) => f.type === 'paperback')?.priceInr, 3824);
    assert.equal(pranaBook.formats.find((f) => f.type === 'hardcover')?.priceInr, 5099);

    const updatedSessions = applyExchangeRateToSessions(PERSONAL_SESSIONS, 85);
    const defaultSession = PERSONAL_SESSIONS[0];
    const scaledSession = updatedSessions[0];
    assert.ok(scaledSession.priceInr < defaultSession.priceInr);
    assert.equal(
      scaledSession.priceInr,
      Math.round(defaultSession.priceInr * (85 / USD_TO_INR_RATE))
    );

    const updatedPrograms = applyExchangeRateToPrograms(DEFAULT_PROGRAMS_AND_SEVA, 85);
    const fiftyOneDefault = DEFAULT_PROGRAMS_AND_SEVA.find((p) => p.id === '51-day-sadhana-program');
    const fiftyOneScaled = updatedPrograms.find((p) => p.id === '51-day-sadhana-program');
    assert.ok(fiftyOneDefault && fiftyOneScaled);
    assert.equal(fiftyOneScaled.priceUsd, 249);
    assert.equal(fiftyOneScaled.priceInr, 21165);
    assert.ok(fiftyOneScaled.priceInr < fiftyOneDefault.priceInr);
  } finally {
    setUsdToInrRate(USD_TO_INR_RATE);
  }
});

test('INR allows ONLY UPI & EMI (non-donations) or ONLY UPI (donations with zero EMI)', () => {
  assert.equal(isEmiAllowedForCheckout({ kind: 'course', isDonation: false }), true);
  assert.equal(isEmiAllowedForCheckout({ kind: 'session', isDonation: false }), true);
  assert.equal(isEmiAllowedForCheckout({ kind: 'program', isDonation: false }), true);
  assert.equal(isEmiAllowedForCheckout({ kind: 'seva', isDonation: false }), false);
  assert.equal(isEmiAllowedForCheckout({ kind: 'program', isDonation: true }), false);

  assert.deepEqual(
    getAllowedGateways({ currency: 'INR', kind: 'course', amountUsd: 500 }),
    ['upi', 'emi']
  );
  assert.deepEqual(
    getAllowedGateways({ currency: 'INR', kind: 'session', amountUsd: 50 }),
    ['upi', 'emi']
  );
  assert.deepEqual(
    getAllowedGateways({ currency: 'INR', kind: 'program', amountUsd: 249 }),
    ['upi', 'emi']
  );
  assert.deepEqual(
    getAllowedGateways({ currency: 'INR', kind: 'seva', isDonation: true, amountUsd: 50 }),
    ['upi']
  );
  assert.deepEqual(
    getAllowedGateways({ currency: 'INR', kind: 'program', isDonation: true, amountUsd: 50 }),
    ['upi']
  );

  // Backwards-compatible kind helpers default to INR non-donation
  assert.equal(isEmiAllowedForKind('course'), true);
  assert.equal(isEmiAllowedForKind('seva'), false);
  assert.deepEqual(getAllowedGatewaysForKind('course', 'INR', 500), ['upi', 'emi']);
  assert.equal(normalizeGatewayForKind('paypal', 'course', 'INR', 500), 'upi');
  assert.equal(normalizeGatewayForKind('emi', 'seva', 'INR', 100), 'upi');
});

test('Non-INR currencies show PayPal + Card (+ EMI when non-donation), and Wise strictly above $20 USD', () => {
  // Non-donation <= $20 USD (e.g. $20 exact): PayPal, Card, EMI (no Wise, no UPI)
  assert.equal(
    isWiseAllowedForPayment({ currency: 'EUR', amountUsd: 20 }),
    false
  );
  assert.deepEqual(
    getAllowedGateways({ currency: 'EUR', kind: 'session', amountUsd: 20 }),
    ['paypal', 'card', 'emi']
  );

  // Non-donation > $20 USD (e.g. $20.50 USD): PayPal, Card, Wise, EMI (no UPI)
  assert.equal(
    isWiseAllowedForPayment({ currency: 'GBP', amountUsd: 20.5 }),
    true
  );
  assert.deepEqual(
    getAllowedGateways({ currency: 'GBP', kind: 'course', amountUsd: 400 }),
    ['paypal', 'card', 'wise', 'emi']
  );

  // Donation <= $20 USD in USD/EUR/AUD: PayPal + Card ONLY (no Wise, no EMI, no UPI)
  assert.deepEqual(
    getAllowedGateways({ currency: 'USD', kind: 'seva', isDonation: true, amountUsd: 11 }),
    ['paypal', 'card']
  );
  assert.deepEqual(
    getAllowedGateways({ currency: 'EUR', kind: 'seva', isDonation: true, amountUsd: 20 }),
    ['paypal', 'card']
  );

  // Donation > $20 USD (e.g. $21 USD): PayPal + Card + Wise (still NO EMI!)
  assert.deepEqual(
    getAllowedGateways({ currency: 'USD', kind: 'seva', isDonation: true, amountUsd: 21 }),
    ['paypal', 'card', 'wise']
  );
  assert.deepEqual(
    getAllowedGatewaysForDonation({ currency: 'AUD', amountInr: 2350, amountUsd: 25, rate: 94 }),
    ['paypal', 'card', 'wise']
  );

  // INR donations never show Wise or EMI even above $20
  assert.equal(
    isWiseAllowedForDonation({ currency: 'INR', amountInr: 5100, amountUsd: 54, rate: 94 }),
    false
  );
  assert.deepEqual(
    getAllowedGatewaysForDonation({ currency: 'INR', amountInr: 5100, amountUsd: 54, rate: 94 }),
    ['upi']
  );

  // EMI installment monthly Wise threshold check
  assert.equal(isWiseAllowedForPayment({ currency: 'EUR', emiMonthlyUsd: 18 }), false);
  assert.equal(isWiseAllowedForPayment({ currency: 'EUR', emiMonthlyUsd: 20 }), false);
  assert.equal(isWiseAllowedForPayment({ currency: 'EUR', emiMonthlyUsd: 21 }), true);

  // Normalization guards
  assert.equal(
    normalizeGatewaySelection('upi', { currency: 'EUR', kind: 'course', amountUsd: 400 }),
    'paypal'
  );
  assert.equal(
    normalizeGatewaySelection('emi', { currency: 'USD', kind: 'seva', isDonation: true, amountUsd: 50 }),
    'paypal'
  );
  assert.equal(
    normalizeDonationGateway('wise', { currency: 'USD', amountInr: 1880, amountUsd: 20, rate: 94 }),
    'paypal'
  );
  assert.equal(
    normalizeDonationGateway('wise', { currency: 'USD', amountInr: 1974, amountUsd: 21, rate: 94 }),
    'wise'
  );

  // Multi-currency normalization round-trips with USD anchor
  const eurNorm = normalizeMultiCurrencyAmount(92, 'EUR', { EUR: 0.92, INR: 94 }, 94);
  assert.equal(eurNorm.currency, 'EUR');
  assert.equal(eurNorm.amountLocal, 92);
  assert.equal(eurNorm.amountUsd, 100);
  assert.equal(eurNorm.amountInr, 9400);
});

test('Sunday Donation, 51-Day Chakra/Kundalini Sadhana, and Mudrashastra Book 7 edition dates match user specifications', () => {
  const sunday = DEFAULT_PROGRAMS_AND_SEVA.find((p) => p.id === 'sunday-seva');
  assert.ok(sunday);
  const sundayText = `${sunday.description} ${sunday.highlights.join(' ')}`;
  assert.match(sundayText, /Basic Pranayama/i);
  assert.match(sundayText, /Meditation/i);
  assert.match(sundayText, /Shaktipaath/i);
  assert.match(sundayText, /personal quer/i);

  const fiftyOne = DEFAULT_PROGRAMS_AND_SEVA.find((p) => p.id === '51-day-sadhana-program');
  assert.ok(fiftyOne);
  const fiftyOneText = `${fiftyOne.subtitleTag || ''} ${fiftyOne.description} ${fiftyOne.highlights.join(' ')}`;
  assert.match(fiftyOneText, /Chakra Activation/i);
  assert.match(fiftyOneText, /Kundalini Awakening/i);
  assert.match(fiftyOneText, /7 Chakras/i);
  assert.match(fiftyOneText, /Deity/i);
  assert.match(fiftyOneText, /Planet/i);
  assert.match(fiftyOneText, /Colour/i);
  assert.match(fiftyOneText, /Beej Mantra/i);
  assert.match(fiftyOneText, /Yogini/i);
  assert.match(fiftyOneText, /Asanas/i);
  assert.match(fiftyOneText, /Pranayama/i);
  assert.match(fiftyOneText, /Shaktipaath/i);
  assert.match(fiftyOneText, /personal discussions/i);
  assert.match(fiftyOneText, /Ongoing/i);

  const book7 = BOOKS.find((b) => b.id === 'mudrashastra-book-7');
  assert.ok(book7?.formats);
  const ebook = book7.formats.find((f) => f.type === 'kindle-ebook');
  const paperback = book7.formats.find((f) => f.type === 'paperback');
  const hardcover = book7.formats.find((f) => f.type === 'hardcover');
  assert.match(`${ebook?.usdDisplay} ${ebook?.note}`, /5th|Dec 5/i);
  assert.match(`${paperback?.usdDisplay} ${paperback?.note}`, /Dec 14/i);
  assert.match(`${paperback?.note}`, /14th/i);
  assert.match(`${hardcover?.usdDisplay} ${hardcover?.note}`, /Dec 23/i);
  assert.match(`${hardcover?.note}`, /23rd/i);
});



