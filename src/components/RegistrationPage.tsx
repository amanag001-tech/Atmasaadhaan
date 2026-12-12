import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Compass,
  CreditCard,
  Globe,
  Landmark,
  Loader2,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { useExchangeRate } from '../context/ExchangeRateContext';
import {
  CurrencyMode,
  PagePath,
  PaymentCheckoutContext,
  PaymentGateway,
  ProgramItem,
  SadhakFormSchema,
  SadhakUploadedFile,
  SeekerRegistration,
} from '../types';
import {
  formatBirthChartForEmail,
  generateBirthChart,
  UTC_OFFSET_OPTIONS,
} from '../utils/astrologyChart';
import {
  BirthPlaceResult,
  formatUtcOffsetLabel,
  lookupTimezoneByCoords,
  resolveUtcOffsetFromIana,
  searchLocalBirthPlaces,
} from '../utils/birthPlaceSearch';
import {
  BLESSING_DISCOUNT_RATE,
  calculateDiscountedPricing,
  DEFAULT_PAYMENT_GATEWAY,
  formatInr,
  formatUsd,
  getAllowedGateways,
  getCourseIntakeProfile,
  getDiscountedTierFees,
  isEmiAllowedForCheckout,
  isWiseAllowedForPayment,
  normalizeGatewaySelection,
  normalizeMultiCurrencyAmount,
  parseCoursePreselect,
  SESSION_DISCOUNT_CODE,
  SESSION_DISCOUNT_RATE,
  TTC_DISCOUNT_CODE,
  WISE_MIN_USD,
} from '../utils/pricing';
import {
  convertUsdToCurrency,
  formatCurrencyAmount,
  normalizeCurrencyCode,
  resolvePayPalChargeDetails,
  resolveWiseTransferDetails,
  ZERO_DECIMAL_CURRENCIES,
} from '../utils/currencies';
import {
  ASTROLOGY_FOCUS_TOPICS,
  ASTROLOGY_GENDER_OPTIONS,
  ASTROLOGY_MARITAL_STATUS_OPTIONS,
  ASTROLOGY_TIME_ACCURACY_OPTIONS,
  AstrologyConsultationIntakeInput,
  createInitialAstrologyForm,
  createInitialHealingSessionForm,
  formatAstrologyIntakeNotes,
  formatHealingSessionNotes,
  HEALING_CHALLENGES_OPTIONS,
  HEALING_EMOTIONAL_STATE_OPTIONS,
  HEALING_GENDER_OPTIONS,
  HEALING_INTEREST_OPTIONS,
  HEALING_PRIOR_EXPERIENCE_OPTIONS,
  HEALING_SESSION_CONFIRMATION_MESSAGE,
  HealingSessionIntakeInput,
  resolveDefaultHealingTypeForSession,
  validateAstrologyForm,
  validateHealingSessionForm,
} from '../utils/sessionForms';
import {
  createInitialSundayFormState,
  formatSundaySadhanaNotes,
  SUNDAY_CONFIRMATION_BLESSING,
  SUNDAY_DECLARATION_STATEMENTS,
  SUNDAY_GENDER_OPTIONS,
  SUNDAY_HEALTH_ANSWER_OPTIONS,
  SUNDAY_HEARD_ABOUT_OPTIONS,
  SUNDAY_INTENTION_OPTIONS,
  SUNDAY_PRIOR_PRACTICES_OPTIONS,
  SUNDAY_SESSION_META,
  SundaySadhanaFormInput,
  validateSundaySadhanaForm,
} from '../utils/sundayForm';
import {
  createInitialSadhakAnswers,
  DEFAULT_SADHAK_FORM_SCHEMA,
  formatSadhakRegistrationNotes,
  SadhakFormAnswers,
  validateSadhakFormSubmission,
} from '../utils/sadhakForm';
import { BirthChartPreview } from './BirthChartPreview';
import { CurrencySelector } from './CurrencySelector';
import {
  getCourseVisualVariant,
  getProgramVisualVariant,
  MasterPracticeVisual,
} from './MasterPracticeVisual';
import { SadhakRegistrationSection, registrationDocumentContents } from './SadhakRegistrationSection';
import {
  normalizeEmailInput,
  STANDARD_EMAIL_REGEX,
  validateEmailAddressStrict,
  validateUserEmailWithServer,
} from '../utils/emailValidation';
import { ValidatedEmailFields } from './ValidatedEmailFields';

interface RegistrationPageProps {
  mode: 'course-registration' | 'program-registration' | 'session-booking';
  programs: ProgramItem[];
  preselectId?: string;
  autoApplyBlessing?: boolean;
  onNavigate: (path: PagePath, preselectId?: string) => void;
  onSaveRegistration: (record: SeekerRegistration) => void;
  onProceedToPayment: (checkout: PaymentCheckoutContext) => void;
}

const SUNDAY_INR_PRESETS = [251, 501, 1100, 2100];
const SUNDAY_USD_PRESETS = [5, 11, 21, 51];

export const RegistrationPage: React.FC<RegistrationPageProps> = ({
  mode,
  programs,
  preselectId,
  autoApplyBlessing = false,
  onNavigate,
  onSaveRegistration,
  onProceedToPayment,
}) => {
  const { rate, rates, selectedCurrency, setSelectedCurrency, liveCourses, liveSessions } =
    useExchangeRate();
  const selectablePrograms = programs.filter((p) => !p.isComingSoon);
  const initialCourseState = parseCoursePreselect(preselectId, liveCourses);

  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    initialCourseState.course.id
  );
  const [selectedTierId, setSelectedTierId] = useState<string>(
    initialCourseState.tier.id
  );
  const [selectedOtherId, setSelectedOtherId] = useState<string>(() => {
    if (preselectId && !preselectId.includes(':')) return preselectId;
    if (mode === 'session-booking') return liveSessions[0].id;
    return selectablePrograms[0]?.id || 'sunday-seva';
  });

  const [currency, setCurrency] = useState<CurrencyMode>(() =>
    normalizeCurrencyCode(selectedCurrency || 'INR')
  );
  const [donationAmount, setDonationAmount] = useState<number>(() => {
    const startCurr = normalizeCurrencyCode(selectedCurrency || 'INR');
    return startCurr === 'INR'
      ? 501
      : convertUsdToCurrency(6, startCurr, rates, rate);
  });
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [emailSubmitAttempted, setEmailSubmitAttempted] = useState(false);
  const [phone, setPhone] = useState('');
  const [countryCity, setCountryCity] = useState('');
  const [preferredMode, setPreferredMode] = useState('Live Online (Zoom)');
  const [preferredSlot, setPreferredSlot] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('');
  const [intentionNotes, setIntentionNotes] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [promoCode, setPromoCode] = useState(
    mode === 'session-booking'
      ? SESSION_DISCOUNT_CODE
      : mode === 'course-registration' || autoApplyBlessing
      ? TTC_DISCOUNT_CODE
      : ''
  );
  const [error, setError] = useState('');
  const [selectedGateway, setSelectedGateway] = useState<PaymentGateway>(
    DEFAULT_PAYMENT_GATEWAY
  );
  const [gatewayPickerOpen, setGatewayPickerOpen] = useState(false);
  const [pendingRecord, setPendingRecord] = useState<SeekerRegistration | null>(
    null
  );
  const [confirmed, setConfirmed] = useState<SeekerRegistration | null>(null);
  const [sundayForm, setSundayForm] = useState<SundaySadhanaFormInput>(() =>
    createInitialSundayFormState()
  );
  const [healingForm, setHealingForm] = useState<HealingSessionIntakeInput>(
    () => createInitialHealingSessionForm(preselectId)
  );
  const [astrologyForm, setAstrologyForm] =
    useState<AstrologyConsultationIntakeInput>(() =>
      createInitialAstrologyForm()
    );
  const [showManualCoords, setShowManualCoords] = useState(false);
  const [birthPlaceSuggestions, setBirthPlaceSuggestions] = useState<
    BirthPlaceResult[]
  >(() => searchLocalBirthPlaces('', '', '', 12));
  const [birthPlaceDropdownOpen, setBirthPlaceDropdownOpen] = useState(false);
  const [birthPlaceSearching, setBirthPlaceSearching] = useState(false);
  const [manualCoordsPinned, setManualCoordsPinned] = useState(false);
  const [resolvedPlaceLabel, setResolvedPlaceLabel] = useState('');
  const lastPickedPlaceRef = useRef<string>('');
  const [sadhakSchema, setSadhakSchema] = useState<SadhakFormSchema>(
    DEFAULT_SADHAK_FORM_SCHEMA
  );
  const [isSadhakSynced, setIsSadhakSynced] = useState(false);
  const [sadhakAnswers, setSadhakAnswers] = useState<SadhakFormAnswers>(() =>
    createInitialSadhakAnswers(DEFAULT_SADHAK_FORM_SCHEMA)
  );
  const [sadhakUploadedFiles, setSadhakUploadedFiles] = useState<
    SadhakUploadedFile[]
  >([]);

  const toggleSundayMultiOption = (
    field: 'heardAbout' | 'priorPractices' | 'primaryIntentions',
    option: string
  ) => {
    setSundayForm((prev) => {
      const current = prev[field];
      const exists = current.includes(option);
      let next: string[];
      if (field === 'priorPractices') {
        if (option === 'None') {
          next = exists ? [] : ['None'];
        } else {
          const withoutNone = current.filter((item) => item !== 'None');
          next = exists
            ? withoutNone.filter((item) => item !== option)
            : [...withoutNone, option];
        }
      } else {
        next = exists
          ? current.filter((item) => item !== option)
          : [...current, option];
      }
      return { ...prev, [field]: next };
    });
    setPendingRecord(null);
  };

  const toggleHealingMultiOption = (
    field: 'priorExperiences' | 'currentChallenges',
    option: string
  ) => {
    setHealingForm((prev) => {
      const current = prev[field];
      const exists = current.includes(option);
      let next: string[];
      if (option === 'None') {
        next = exists ? [] : ['None'];
      } else {
        const withoutNone = current.filter((item) => item !== 'None');
        next = exists
          ? withoutNone.filter((item) => item !== option)
          : [...withoutNone, option];
      }
      return { ...prev, [field]: next };
    });
    setPendingRecord(null);
  };

  const toggleAstrologyFocus = (topic: string) => {
    setAstrologyForm((prev) => {
      const exists = prev.focusTopics.includes(topic);
      return {
        ...prev,
        focusTopics: exists
          ? prev.focusTopics.filter((t) => t !== topic)
          : [...prev.focusTopics, topic],
      };
    });
    setPendingRecord(null);
  };

  const handleAstrologyPlaceInput = (rawPlace: string) => {
    lastPickedPlaceRef.current = '';
    setManualCoordsPinned(false);
    const localHits = searchLocalBirthPlaces(
      rawPlace,
      astrologyForm.dateOfBirth,
      astrologyForm.timeOfBirth,
      8
    );
    const exactLocal = localHits.find(
      (p) =>
        p.name.toLowerCase() === rawPlace.trim().toLowerCase() ||
        p.shortTitle.toLowerCase() === rawPlace.trim().toLowerCase()
    );
    const topLocal = exactLocal || (rawPlace.trim().length >= 3 ? localHits[0] : undefined);
    setAstrologyForm((prev) => ({
      ...prev,
      placeOfBirth: rawPlace,
      ...(topLocal
        ? {
            latitude: topLocal.lat,
            longitude: topLocal.lon,
            birthTimezone: topLocal.timeZone,
            utcOffsetHours: topLocal.utcOffsetHours,
          }
        : {}),
    }));
    if (topLocal) {
      setResolvedPlaceLabel(topLocal.name);
    } else if (!rawPlace.trim()) {
      setResolvedPlaceLabel('');
    }
    setBirthPlaceSuggestions(localHits);
    setBirthPlaceDropdownOpen(true);
    setPendingRecord(null);
  };

  const handleSelectBirthPlace = (place: BirthPlaceResult) => {
    lastPickedPlaceRef.current = place.name;
    setManualCoordsPinned(false);
    setResolvedPlaceLabel(place.name);
    setAstrologyForm((prev) => ({
      ...prev,
      placeOfBirth: place.name,
      latitude: place.lat,
      longitude: place.lon,
      birthTimezone: place.timeZone,
      utcOffsetHours: place.utcOffsetHours,
    }));
    setBirthPlaceDropdownOpen(false);
    setPendingRecord(null);
  };

  useEffect(() => {
    if (mode === 'course-registration') {
      const parsed = parseCoursePreselect(preselectId, liveCourses);
      setSelectedCourseId(parsed.course.id);
      setSelectedTierId(parsed.tier.id);
      setPromoCode(TTC_DISCOUNT_CODE);
    } else if (mode === 'session-booking') {
      setSelectedOtherId(
        preselectId && liveSessions.some((s) => s.id === preselectId)
          ? preselectId
          : liveSessions[0].id
      );
      setPromoCode(SESSION_DISCOUNT_CODE);
    } else {
      setSelectedOtherId(
        preselectId && selectablePrograms.some((p) => p.id === preselectId)
          ? preselectId
          : selectablePrograms[0]?.id || 'sunday-seva'
      );
      setPromoCode('');
    }
    const nextKind: 'course' | 'session' | 'program' =
      mode === 'course-registration'
        ? 'course'
        : mode === 'session-booking'
        ? 'session'
        : 'program';
    const nextIsDonation =
      nextKind === 'program' &&
      (preselectId === 'sunday-seva' ||
        (!preselectId && (selectablePrograms[0]?.id || 'sunday-seva') === 'sunday-seva'));
    setSelectedGateway((prev) =>
      normalizeGatewaySelection(prev, {
        currency,
        kind: nextKind,
        isDonation: nextIsDonation,
        amountUsd: 500,
        rate,
        rates,
      })
    );
    setConfirmed(null);
    setPendingRecord(null);
    setGatewayPickerOpen(false);
    setError('');
  }, [mode, preselectId]);

  useEffect(() => {
    if (mode === 'program-registration') {
      setPromoCode('');
    } else if (mode === 'session-booking') {
      setPromoCode(SESSION_DISCOUNT_CODE);
    } else if (autoApplyBlessing || mode === 'course-registration') {
      setPromoCode(TTC_DISCOUNT_CODE);
    }
  }, [autoApplyBlessing, mode]);

  useEffect(() => {
    if (mode !== 'course-registration') return;
    let active = true;
    fetch('/api/sadhak-form')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.schema) return;
        const loadedSchema = data.schema as SadhakFormSchema;
        setSadhakSchema(loadedSchema);
        setIsSadhakSynced(Boolean(data.isCustomSynced));
        setSadhakAnswers((prev) => ({
          ...createInitialSadhakAnswers(loadedSchema),
          ...prev,
        }));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [mode]);

  const currentCourse =
    liveCourses.find((c) => c.id === selectedCourseId) || liveCourses[0];
  const currentTier =
    currentCourse.tiers.find((t) => t.id === selectedTierId) ||
    currentCourse.tiers[0];
  const currentSession =
    liveSessions.find((s) => s.id === selectedOtherId) ||
    liveSessions[0];
  const currentProgram =
    selectablePrograms.find((p) => p.id === selectedOtherId) ||
    selectablePrograms[0] ||
    programs[0];

  const isEnergyExchangeProgram =
    mode === 'program-registration' && currentProgram?.id === 'sunday-seva';

  const checkoutKind: 'course' | 'session' | 'program' =
    mode === 'course-registration'
      ? 'course'
      : mode === 'session-booking'
      ? 'session'
      : 'program';
  const emiAllowed = isEmiAllowedForCheckout({
    kind: checkoutKind,
    isDonation: isEnergyExchangeProgram,
  });

  const isOngoing51DayProgram =
    mode === 'program-registration' &&
    currentProgram?.id === '51-day-sadhana-program';

  const isAstrologySession =
    mode === 'session-booking' && currentSession.id === 'personal-astrology';

  const isHealingSession =
    mode === 'session-booking' && currentSession.id !== 'personal-astrology';

  useEffect(() => {
    if (mode === 'session-booking' && currentSession.id !== 'personal-astrology') {
      setHealingForm((prev) => ({
        ...prev,
        healingType: resolveDefaultHealingTypeForSession(currentSession.id),
      }));
    }
  }, [mode, currentSession.id]);

  useEffect(() => {
    if (!isAstrologySession) return;
    const q = astrologyForm.placeOfBirth.trim();
    const localHits = searchLocalBirthPlaces(
      q,
      astrologyForm.dateOfBirth,
      astrologyForm.timeOfBirth,
      10
    );
    setBirthPlaceSuggestions(localHits);

    if (q.length < 2) {
      setBirthPlaceSearching(false);
      return;
    }

    if (q === lastPickedPlaceRef.current) {
      setBirthPlaceSearching(false);
      return;
    }

    const controller = new AbortController();
    setBirthPlaceSearching(true);
    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          q,
          dob: astrologyForm.dateOfBirth,
          tob: astrologyForm.timeOfBirth,
        });
        const resp = await fetch(`/api/geocode/birthplace?${params.toString()}`, {
          signal: controller.signal,
        });
        if (resp.ok) {
          const data = (await resp.json()) as { results?: BirthPlaceResult[] };
          if (Array.isArray(data.results) && data.results.length > 0) {
            setBirthPlaceSuggestions(data.results);
            const best = data.results[0];
            if (!manualCoordsPinned) {
              setResolvedPlaceLabel(best.name);
              setAstrologyForm((prev) => ({
                ...prev,
                latitude: best.lat,
                longitude: best.lon,
                birthTimezone: best.timeZone,
                utcOffsetHours: best.utcOffsetHours,
              }));
            }
          }
        }
      } catch {
        // Ignore aborts / transient network errors and retain local matches
      } finally {
        if (!controller.signal.aborted) {
          setBirthPlaceSearching(false);
        }
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [
    isAstrologySession,
    manualCoordsPinned,
    astrologyForm.placeOfBirth,
    astrologyForm.dateOfBirth,
    astrologyForm.timeOfBirth,
  ]);

  const liveBirthChart = useMemo(() => {
    if (!isAstrologySession) return null;
    return generateBirthChart({
      dateOfBirth: astrologyForm.dateOfBirth,
      timeOfBirth: astrologyForm.timeOfBirth,
      placeOfBirth: astrologyForm.placeOfBirth || 'Kolkata, India',
      latitude: astrologyForm.latitude,
      longitude: astrologyForm.longitude,
      utcOffsetHours: astrologyForm.utcOffsetHours,
    });
  }, [
    isAstrologySession,
    astrologyForm.dateOfBirth,
    astrologyForm.timeOfBirth,
    astrologyForm.placeOfBirth,
    astrologyForm.latitude,
    astrologyForm.longitude,
    astrologyForm.utcOffsetHours,
  ]);

  const activeCurrency = normalizeCurrencyCode(currency);

  useEffect(() => {
    if (mode !== 'program-registration') return;
    if (currentProgram?.id === 'sunday-seva') {
      setDonationAmount(
        activeCurrency === 'INR'
          ? currentProgram.priceInr || 501
          : convertUsdToCurrency(currentProgram.priceUsd || 6, activeCurrency, rates, rate)
      );
    }
  }, [mode, currentProgram?.id]);

  const courseIntake = getCourseIntakeProfile(currentCourse.id);

  useEffect(() => {
    setExperienceLevel(courseIntake.experienceOptions[0]);
  }, [currentCourse.id]);

  const donationNormalized = normalizeMultiCurrencyAmount(
    Math.max(0, Number(donationAmount) || 0),
    activeCurrency,
    rates,
    rate
  );

  const baseInr =
    mode === 'course-registration'
      ? currentTier.priceInr
      : mode === 'session-booking'
      ? currentSession.priceInr
      : isEnergyExchangeProgram
      ? Math.max(0, Math.round(donationNormalized.amountInr))
      : currentProgram?.priceInr || 0;

  const baseUsd =
    mode === 'course-registration'
      ? currentTier.priceUsd
      : mode === 'session-booking'
      ? currentSession.priceUsd
      : isEnergyExchangeProgram
      ? Math.max(0, donationNormalized.amountUsd)
      : currentProgram?.priceUsd || 0;

  const billingPeriod =
    mode === 'course-registration' ? currentTier.billingPeriod : undefined;

  const itemTitle =
    mode === 'course-registration'
      ? `${currentCourse.title} — ${currentTier.label}`
      : mode === 'session-booking'
      ? currentSession.title
      : currentProgram?.title || 'Sunday Donation-Based Community Meditation';

  const discountEligible =
    (mode === 'session-booking' || (mode === 'course-registration' && currentCourse.kicker !== 'Level 1–4')) && baseInr > 0;
  const activeDiscountRate =
    mode === 'session-booking' ? SESSION_DISCOUNT_RATE : BLESSING_DISCOUNT_RATE;

  const pricing = calculateDiscountedPricing({
    baseInr,
    baseUsd,
    currency: activeCurrency,
    promoCode,
    eligible: discountEligible,
    discountRate: activeDiscountRate,
    rates,
  });

  const displayBaseLocal = isEnergyExchangeProgram
    ? donationNormalized.amountLocal
    : activeCurrency === 'INR'
    ? baseInr
    : activeCurrency === 'USD'
    ? baseUsd
    : convertUsdToCurrency(baseUsd, activeCurrency, rates, rate);

  const displayFinalLocal = isEnergyExchangeProgram
    ? donationNormalized.amountLocal
    : pricing.finalLocal;

  const handleCurrencyChange = (nextCurrency: CurrencyMode) => {
    const code = normalizeCurrencyCode(nextCurrency);
    setCurrency(code);
    setSelectedCurrency(code);
    if (isEnergyExchangeProgram) {
      const nextLocal =
        code === 'INR'
          ? Math.max(101, Math.round(donationNormalized.amountInr))
          : convertUsdToCurrency(Math.max(2, donationNormalized.amountUsd), code, rates, rate);
      setDonationAmount(nextLocal);
    }
    setPendingRecord(null);
  };

  const allowedGateways = getAllowedGateways({
    currency: activeCurrency,
    kind: checkoutKind,
    isDonation: isEnergyExchangeProgram,
    amountUsd: pricing.finalUsd,
    amountInr: pricing.finalInr,
    rate,
    rates,
  });

  const wiseUnlocked = isWiseAllowedForPayment({
    currency: activeCurrency,
    amountUsd: pricing.finalUsd,
    amountInr: pricing.finalInr,
    rate,
    rates,
  });

  const paypalSpec = resolvePayPalChargeDetails(
    Math.max(1, pricing.finalUsd),
    activeCurrency,
    rates
  );
  const wiseSpec = resolveWiseTransferDetails(
    Math.max(1, pricing.finalUsd),
    activeCurrency,
    rates
  );

  const effectiveGateway: PaymentGateway = normalizeGatewaySelection(
    selectedGateway,
    {
      currency: activeCurrency,
      kind: checkoutKind,
      isDonation: isEnergyExchangeProgram,
      amountUsd: pricing.finalUsd,
      amountInr: pricing.finalInr,
      rate,
      rates,
    }
  );

  const pageHeading =
    mode === 'course-registration'
      ? `${currentCourse.title} — Individual Registration Form`
      : isAstrologySession
      ? 'Lal-Kitab & Vedic Astrology — Birth Chart & Consultation Form'
      : isHealingSession
      ? `Atmasaadhaan: One - One Healing Program (${currentSession.shortTitle})`
      : isEnergyExchangeProgram
      ? SUNDAY_SESSION_META.title
      : currentProgram?.title || 'Group Program Registration';

  const sendingDocumentsRef = useRef(false);
  const deliveredDocumentsRef = useRef(new Set<string>());
  const documentReferenceRef = useRef(`ATMA-${Math.floor(100000 + Math.random() * 900000)}`);
  const buildAndSaveRegistration = async (
    overrideAstrologyForm?: AstrologyConsultationIntakeInput,
    overrideChart?: ReturnType<typeof generateBirthChart>
  ): Promise<SeekerRegistration | null> => {
    setError('');
    if (!fullName.trim()) {
      setError('Please enter your full name before continuing.');
      return null;
    }
    const cleanEmail = normalizeEmailInput(email);
    if (!cleanEmail || !STANDARD_EMAIL_REGEX.test(cleanEmail)) {
      setEmailSubmitAttempted(true);
      setError(
        'Invalid email format — please recheck your email address (use a standard format such as name@gmail.com) before submitting.'
      );
      return null;
    }
    const emailCheck = validateEmailAddressStrict(email, confirmEmail);
    if (!emailCheck.valid) {
      setEmailSubmitAttempted(true);
      setError(
        emailCheck.error ||
          'Please recheck your email address — the email entered looks invalid.'
      );
      return null;
    }
    if (phone.trim().length < 7) {
      setError(
        'Please enter a valid contact/WhatsApp number with country code before continuing.'
      );
      return null;
    }

    if (isEnergyExchangeProgram) {
      const sundayValidationError = validateSundaySadhanaForm(sundayForm);
      if (sundayValidationError) {
        setError(sundayValidationError);
        return null;
      }
    }

    if (isHealingSession) {
      const healingValidationError = validateHealingSessionForm(healingForm);
      if (healingValidationError) {
        setError(healingValidationError);
        return null;
      }
    }

    const activeAstrologyForm = overrideAstrologyForm || astrologyForm;
    const activeBirthChart = overrideChart !== undefined ? overrideChart : liveBirthChart;

    if (isAstrologySession) {
      const astrologyValidationError = validateAstrologyForm(activeAstrologyForm);
      if (astrologyValidationError) {
        setError(astrologyValidationError);
        return null;
      }
    }

    if (mode === 'course-registration') {
      const sadhakValidationError = validateSadhakFormSubmission(
        sadhakSchema,
        sadhakAnswers,
        sadhakUploadedFiles
      );
      if (sadhakValidationError) {
        setError(sadhakValidationError);
        return null;
      }
    }

    if (isEnergyExchangeProgram && (baseInr < 101 || baseUsd < 2)) {
      setError(
        `${currentProgram?.title || 'This program'} cannot be attended free as reciprocal energy exchange is needed (minimum ₹101 INR / $2 USD).`
      );
      return null;
    }

    if (
      !overrideAstrologyForm &&
      pendingRecord &&
      pendingRecord.itemTitle === itemTitle &&
      pendingRecord.amountPaid === displayFinalLocal &&
      pendingRecord.currency === activeCurrency &&
      (pendingRecord.uploadedDocuments?.length || 0) ===
        (mode === 'course-registration' ? sadhakUploadedFiles.length : 0)
    ) {
      return pendingRecord;
    }

    const slotValue =
      mode === 'session-booking'
        ? preferredSlot.trim() || 'By mutual appointment (no open slots listed)'
        : undefined;

    const resolvedCountryCity = isEnergyExchangeProgram
      ? sundayForm.cityCountry.trim()
      : isAstrologySession
      ? activeAstrologyForm.cityCountryTimeZone.trim()
      : isHealingSession
      ? healingForm.timeZone.trim()
      : mode === 'course-registration'
      ? String(sadhakAnswers['sadhak-nationality'] || countryCity || '').trim() ||
        undefined
      : countryCity.trim() || undefined;
    const resolvedExperienceLevel =
      mode === 'course-registration'
        ? String(
            sadhakAnswers['sadhak-prior-practice'] || experienceLevel || ''
          ).trim() || undefined
        : isEnergyExchangeProgram
        ? sundayForm.priorPractices.join(', ')
        : isHealingSession
        ? healingForm.priorExperiences.join(', ')
        : isAstrologySession
        ? activeAstrologyForm.birthTimeAccuracy
        : undefined;
    const resolvedNotes = isEnergyExchangeProgram
      ? formatSundaySadhanaNotes(sundayForm)
      : isHealingSession
      ? formatHealingSessionNotes(healingForm, currentSession.title)
      : isAstrologySession
      ? formatAstrologyIntakeNotes(
          activeAstrologyForm,
          activeBirthChart
            ? formatBirthChartForEmail(activeBirthChart)
            : 'Birth chart details submitted for manual verification.'
        )
      : mode === 'course-registration'
      ? formatSadhakRegistrationNotes({
          courseTitle: currentCourse.title,
          tierLabel: currentTier.label,
          schema: sadhakSchema,
          answers: sadhakAnswers,
          uploadedFiles: sadhakUploadedFiles,
        })
      : intentionNotes.trim() || undefined;

    const newRecord: SeekerRegistration = {
      id: `${Date.now()}`,
      kind:
        mode === 'course-registration'
          ? 'course'
          : mode === 'session-booking'
          ? 'session'
          : 'program',
      itemTitle,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      preferredMode,
      preferredSlot: slotValue,
      countryCity: resolvedCountryCity,
      experienceLevel: resolvedExperienceLevel,
      intentionNotes: resolvedNotes,
      uploadedDocuments:
        mode === 'course-registration' && sadhakUploadedFiles.length > 0
          ? [...sadhakUploadedFiles]
          : undefined,
      gatewaySelected: effectiveGateway,
      discountApplied: pricing.applied,
      discountCode: pricing.discountCode || undefined,
      currency: activeCurrency,
      amountPaid: displayFinalLocal,
      amountLocal: displayFinalLocal,
      amountInr: pricing.finalInr,
      amountUsd: pricing.finalUsd,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      referenceCode: mode === 'course-registration' ? documentReferenceRef.current : `ATMA-${Math.floor(100000 + Math.random() * 900000)}`,
    };

    if (sendingDocumentsRef.current) return null;
    sendingDocumentsRef.current = true;
    try {
      for (const document of newRecord.uploadedDocuments || []) {
        if (deliveredDocumentsRef.current.has(document.id)) continue;
        const dataBase64 = registrationDocumentContents.get(document.id);
        if (!dataBase64) throw new Error('Please reselect the registration document.');
        const resp = await fetch('/api/registration-document-email',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({document,dataBase64,referenceCode:newRecord.referenceCode,fullName:newRecord.fullName,email:newRecord.email,itemTitle:newRecord.itemTitle})});
        if (!resp.ok) throw new Error('Could not email '+document.originalName+'. Please retry before proceeding.');
        deliveredDocumentsRef.current.add(document.id);
        registrationDocumentContents.delete(document.id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Document delivery failed. Please retry.');
      return null;
    } finally { sendingDocumentsRef.current = false; }
    onSaveRegistration(newRecord);
    setPendingRecord(newRecord);
    return newRecord;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botcheck) {
      setError('Submission blocked by automated spam protection.');
      return;
    }
    let overrideForm: AstrologyConsultationIntakeInput | undefined;
    let overrideChart: ReturnType<typeof generateBirthChart> | undefined;

    if (
      isAstrologySession &&
      !manualCoordsPinned &&
      astrologyForm.placeOfBirth.trim().length >= 2 &&
      resolvedPlaceLabel.toLowerCase() !== astrologyForm.placeOfBirth.trim().toLowerCase()
    ) {
      try {
        const params = new URLSearchParams({
          q: astrologyForm.placeOfBirth.trim(),
          dob: astrologyForm.dateOfBirth,
          tob: astrologyForm.timeOfBirth,
        });
        const resp = await fetch(`/api/geocode/birthplace?${params.toString()}`, {
          signal: AbortSignal.timeout(3000),
        });
        if (resp.ok) {
          const data = (await resp.json()) as { results?: BirthPlaceResult[] };
          const best = data.results?.[0];
          if (best) {
            overrideForm = {
              ...astrologyForm,
              latitude: best.lat,
              longitude: best.lon,
              birthTimezone: best.timeZone,
              utcOffsetHours: best.utcOffsetHours,
            };
            overrideChart = generateBirthChart({
              dateOfBirth: overrideForm.dateOfBirth,
              timeOfBirth: overrideForm.timeOfBirth,
              placeOfBirth: overrideForm.placeOfBirth || best.name,
              latitude: overrideForm.latitude,
              longitude: overrideForm.longitude,
              utcOffsetHours: overrideForm.utcOffsetHours,
            });
            setAstrologyForm(overrideForm);
            setResolvedPlaceLabel(best.name);
          }
        }
      } catch {
        // Proceed with current local/resolved coordinates
      }
    }

    const cleanEmail = normalizeEmailInput(email);
    if (!cleanEmail || !STANDARD_EMAIL_REGEX.test(cleanEmail)) {
      setEmailSubmitAttempted(true);
      setError(
        'Invalid email format — please recheck your email address (use a standard format such as name@gmail.com) before submitting.'
      );
      return;
    }

    const syncEmailCheck = validateEmailAddressStrict(email, confirmEmail);
    if (!syncEmailCheck.valid) {
      setEmailSubmitAttempted(true);
      setError(
        syncEmailCheck.error ||
          'Please recheck your email address — the email entered looks invalid.'
      );
      return;
    }

    const serverEmailCheck = await validateUserEmailWithServer(email, confirmEmail);
    if (!serverEmailCheck.valid) {
      setEmailSubmitAttempted(true);
      setError(
        serverEmailCheck.error ||
          'Please recheck your email address — we could not verify its mail server.'
      );
      return;
    }

    const record = await buildAndSaveRegistration(overrideForm, overrideChart);
    if (!record) return;

    if (displayFinalLocal === 0 || mode === 'session-booking') {
      setConfirmed(record);
    } else {
      setGatewayPickerOpen(true);
    }
  };

  const handlePayNowClick = async () => {
    const cleanEmail = normalizeEmailInput(email);
    if (!cleanEmail || !STANDARD_EMAIL_REGEX.test(cleanEmail)) {
      setEmailSubmitAttempted(true);
      setError(
        'Invalid email format — please recheck your email address (use a standard format such as name@gmail.com) before submitting.'
      );
      return;
    }

    const syncEmailCheck = validateEmailAddressStrict(email, confirmEmail);
    if (!syncEmailCheck.valid) {
      setEmailSubmitAttempted(true);
      setError(
        syncEmailCheck.error ||
          'Please recheck your email address — the email entered looks invalid.'
      );
      return;
    }

    const serverEmailCheck = await validateUserEmailWithServer(email, confirmEmail);
    if (!serverEmailCheck.valid) {
      setEmailSubmitAttempted(true);
      setError(
        serverEmailCheck.error ||
          'Please recheck your email address — we could not verify its mail server.'
      );
      return;
    }

    const record = buildAndSaveRegistration();
    if (!record) return;

    if (displayFinalLocal === 0) {
      setConfirmed(record);
    } else {
      setGatewayPickerOpen(true);
    }
  };

  const handleSelectGateway = async (gateway: PaymentGateway) => {
    if (!pendingRecord) {
      const cleanEmail = normalizeEmailInput(email);
      if (!cleanEmail || !STANDARD_EMAIL_REGEX.test(cleanEmail)) {
        setEmailSubmitAttempted(true);
        setError(
          'Invalid email format — please recheck your email address (use a standard format such as name@gmail.com) before submitting.'
        );
        return;
      }

      const syncEmailCheck = validateEmailAddressStrict(email, confirmEmail);
      if (!syncEmailCheck.valid) {
        setEmailSubmitAttempted(true);
        setError(
          syncEmailCheck.error ||
            'Please recheck your email address — the email entered looks invalid.'
        );
        return;
      }
      const serverEmailCheck = await validateUserEmailWithServer(email, confirmEmail);
      if (!serverEmailCheck.valid) {
        setEmailSubmitAttempted(true);
        setError(
          serverEmailCheck.error ||
            'Please recheck your email address — we could not verify its mail server.'
        );
        return;
      }
    }

    const record = pendingRecord || await buildAndSaveRegistration();
    if (!record) return;

    const resolvedGateway = normalizeGatewaySelection(gateway, {
      currency: activeCurrency,
      kind: checkoutKind,
      isDonation: isEnergyExchangeProgram,
      amountUsd: pricing.finalUsd,
      amountInr: pricing.finalInr,
      rate,
      rates,
    });

    setGatewayPickerOpen(false);
    onProceedToPayment({
      gateway: resolvedGateway,
      kind: checkoutKind,
      itemTitle,
      subtitle:
        mode === 'course-registration'
          ? currentCourse.certification
          : mode === 'session-booking'
          ? currentSession.durationAndMode
          : isEnergyExchangeProgram
          ? `${SUNDAY_SESSION_META.sessionName} · ${SUNDAY_SESSION_META.duration}`
          : currentProgram?.scheduleLabel,
      fullName: record.fullName,
      email: record.email,
      phone: record.phone,
      preferredMode: record.preferredMode,
      preferredSlot: record.preferredSlot,
      amountInr: pricing.finalInr,
      amountUsd: pricing.finalUsd,
      baseFeeInr: baseInr,
      baseFeeUsd: baseUsd,
      amountLocal: displayFinalLocal,
      billingPeriod,
      courseDuration: mode === 'course-registration' ? currentTier.duration : undefined,
      currency: activeCurrency,
      discountApplied: pricing.applied,
      discountPercent: pricing.discountPercent,
      referenceCode: record.referenceCode,
      visualVariant:
        mode === 'course-registration'
          ? currentCourse.id
          : mode === 'session-booking'
          ? currentSession.visualVariant
          : currentProgram?.id || 'sunday-seva',
      isDonation: isEnergyExchangeProgram,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-5 lg:px-12 py-12 lg:py-20 flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() =>
            onNavigate(
              mode === 'course-registration'
                ? 'ttc-courses'
                : mode === 'session-booking'
                ? 'personal-sessions'
                : 'programs-and-sunday-seva'
            )
          }
          className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>
            {mode === 'course-registration'
              ? 'Back to All 11 TTC Courses'
              : mode === 'session-booking'
              ? 'Back to All 1-on-1 Sessions'
              : 'Back to Group Programs'}
          </span>
        </button>

        {/* Registration Type Switcher */}
        <div className="flex items-center gap-1 p-1 bg-surface-container rounded-xl border border-outline-variant/20">
          <button
            type="button"
            onClick={() => onNavigate('course-registration', selectedCourseId)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'course-registration'
                ? 'bg-primary-container text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            TTC Course Form
          </button>
          <button
            type="button"
            onClick={() => onNavigate('session-booking')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'session-booking'
                ? 'bg-primary-container text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            1-on-1 Session
          </button>
          <button
            type="button"
            onClick={() => onNavigate('program-registration')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              mode === 'program-registration'
                ? 'bg-primary-container text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Group &amp; Sunday
          </button>
          <button
            type="button"
            onClick={() => onNavigate('corporate-programs')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap text-on-surface-variant hover:text-on-surface"
          >
            Corporate (3–21d)
          </button>
        </div>
      </div>

      {/* Individual Course Switcher Tabs when in TTC Course Registration */}
      {mode === 'course-registration' && (
        <div className="bg-surface-container-low rounded-2xl p-3 border border-outline-variant/20 flex flex-col gap-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-secondary px-1">
            Individual Course Registration Forms (Select Your Discipline)
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {liveCourses.map((course) => {
              const active = course.id === currentCourse.id;
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => {
                    setSelectedCourseId(course.id);
                    setSelectedTierId(course.tiers[0].id);
                    setPendingRecord(null);
                    setConfirmed(null);
                    onNavigate('course-registration', `${course.id}:${course.tiers[0].id}`);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {course.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Course / Session / Program Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            {mode === 'course-registration'
              ? `AtmaSaadhaan Direct Course Registration · Auto ₹${rate}/$1 USD · 20% TTC Discount Active`
              : mode === 'session-booking'
              ? `AtmaSaadhaan 1-on-1 Session Booking · Auto ₹${rate}/$1 USD · 10% Session Discount Only`
              : `Sunday Community Meditation · Every Sunday 6:30 PM IST · Energy Exchange Required (No Discount)`}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-on-surface mt-1 leading-tight">
            {pageHeading}
          </h1>
          {mode === 'course-registration' && (
            <p className="text-sm text-on-surface-variant mt-2 max-w-3xl">
              {currentCourse.description} Next Cohort: <strong className="text-tertiary">{currentCourse.nextCohort}</strong> · Credential: <strong className="text-on-surface">{currentCourse.certification}</strong>.
            </p>
          )}
          {mode === 'session-booking' && (
            <p className="text-sm text-on-surface-variant mt-2 max-w-3xl">
              {currentSession.description} Available in Kolkata (in-person) or live online worldwide by private appointment.
            </p>
          )}
          {mode === 'program-registration' && isEnergyExchangeProgram && (
            <div className="mt-2 flex flex-wrap gap-2 text-xs text-on-surface-variant">
              <span className="px-3 py-1 rounded-lg bg-surface-container border border-tertiary/25 text-tertiary font-semibold">
                {SUNDAY_SESSION_META.sessionName}
              </span>
              <span className="px-3 py-1 rounded-lg bg-surface-container border border-outline-variant/20">
                {SUNDAY_SESSION_META.frequency}
              </span>
              <span className="px-3 py-1 rounded-lg bg-surface-container border border-outline-variant/20">
                Format: {SUNDAY_SESSION_META.format}
              </span>
              <span className="px-3 py-1 rounded-lg bg-surface-container border border-outline-variant/20">
                Duration: {SUNDAY_SESSION_META.duration}
              </span>
              <span className="px-3 py-1 rounded-lg bg-surface-container border border-primary/25 text-primary font-semibold">
                {SUNDAY_SESSION_META.contribution}
              </span>
            </div>
          )}
          {mode === 'program-registration' && !isEnergyExchangeProgram && (
            <p className="text-sm text-on-surface-variant mt-2 max-w-3xl">
              {currentProgram?.description}
            </p>
          )}
        </div>
      </div>

      {confirmed ? (
        <div
          data-testid="registration-confirmation-card"
          className="bg-surface-container rounded-3xl p-8 lg:p-10 border border-tertiary/35 shadow-xl flex flex-col gap-6"
        >
          <div className="flex items-center gap-3 text-tertiary">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <div>
              <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-on-surface">
                {isEnergyExchangeProgram
                  ? SUNDAY_CONFIRMATION_BLESSING.heading
                  : isAstrologySession
                  ? 'Astrology Birth Chart & Consultation Submitted!'
                  : isHealingSession
                  ? HEALING_SESSION_CONFIRMATION_MESSAGE
                  : 'Registration Saved'}
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Saved to your Seeker Sanctuary &amp; Emailed to atmasaadhaan@gmail.com · Reference{' '}
                <span className="font-mono text-secondary font-bold">
                  {confirmed.referenceCode}
                </span>
              </p>
            </div>
          </div>

          {isEnergyExchangeProgram && (
            <div className="bg-surface-container-low rounded-2xl p-5 border border-tertiary/20 flex flex-col gap-2.5 text-sm text-on-surface-variant leading-relaxed">
              {SUNDAY_CONFIRMATION_BLESSING.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="font-serif text-base text-primary font-semibold pt-1">
                {SUNDAY_CONFIRMATION_BLESSING.closing}
              </p>
            </div>
          )}

          {isAstrologySession && liveBirthChart && (
            <BirthChartPreview
              chart={liveBirthChart}
              seekerName={confirmed.fullName}
              seekerGender={astrologyForm.gender}
            />
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-low rounded-2xl p-5 border border-outline-variant/20 text-sm">
            <div>
              <span className="text-xs text-on-surface-variant block">Offering</span>
              <span className="font-semibold text-on-surface">{confirmed.itemTitle}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block">Seeker Name</span>
              <span className="font-semibold text-on-surface">{confirmed.fullName}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block">Format</span>
              <span className="font-semibold text-on-surface">
                {confirmed.preferredMode}
                {confirmed.preferredSlot ? ` · ${confirmed.preferredSlot}` : ''}
              </span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block">Fee Offering</span>
              <span className="font-serif text-xl font-semibold text-primary tabular-nums">
                {confirmed.amountPaid === 0
                  ? 'Free / Voluntary Donation'
                  : formatCurrencyAmount(confirmed.amountPaid, confirmed.currency, billingPeriod)}
              </span>
            </div>
          </div>

          {confirmed.uploadedDocuments && confirmed.uploadedDocuments.length > 0 && (
            <div className="bg-surface-container-low rounded-2xl p-4 border border-tertiary/25 flex flex-col gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-tertiary">
                Attached Sadhak Documents &amp; Images ({confirmed.uploadedDocuments.length})
              </span>
              <div className="flex flex-wrap gap-2.5">
                {confirmed.uploadedDocuments.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/25 text-xs text-on-surface hover:border-primary/45 transition-colors"
                  >
                    {doc.mimeType.startsWith('image/') && (
                      <img
                        src={doc.url}
                        alt={`Uploaded registration document preview: ${doc.originalName}`}
                        className="w-7 h-7 rounded object-cover shrink-0"
                      />
                    )}
                    <span className="font-medium truncate max-w-[180px]">
                      {doc.originalName}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {confirmed.amountPaid > 0 && (
              <button
                type="button"
                onClick={() => handleSelectGateway(effectiveGateway)}
                className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1.5"
              >
                <CreditCard className="w-3.5 h-3.5" />
                <span>
                  {activeCurrency === 'INR'
                    ? isEnergyExchangeProgram
                      ? 'Proceed to Payment (UPI)'
                      : 'Proceed to Payment (UPI / EMI)'
                    : `Proceed to Payment (PayPal / Card${wiseUnlocked ? ' / Wise' : ''}${emiAllowed ? ' / EMI' : ''})`}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('donation-seva')}
              className="px-5 py-2.5 rounded-full bg-tertiary text-on-tertiary text-xs font-semibold hover:bg-tertiary-fixed transition-colors inline-flex items-center gap-1.5"
            >
              <span>Voluntary Donation (No EMI)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmed(null)}
              className="px-5 py-2.5 rounded-full bg-surface-container-high text-on-surface text-xs font-semibold hover:bg-surface-variant transition-colors"
            >
              Register Another Pathway
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleFormSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            className="hidden"
            aria-hidden="true"
          />
          {/* Left Individual Course / Offering Form Fields */}
          <div className="lg:col-span-7 bg-surface-container rounded-3xl p-6 lg:p-8 border border-outline-variant/20 flex flex-col gap-5">
            {mode === 'course-registration' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="reg-course-select"
                      className="text-xs font-bold uppercase tracking-wider text-secondary"
                    >
                      Course Form Selected
                    </label>
                    <div className="relative">
                      <select
                        id="reg-course-select"
                        value={selectedCourseId}
                        onChange={(e) => {
                          const nextCourse =
                            liveCourses.find((c) => c.id === e.target.value) ||
                            liveCourses[0];
                          setSelectedCourseId(nextCourse.id);
                          setSelectedTierId(nextCourse.tiers[0].id);
                          setPendingRecord(null);
                        }}
                        className="w-full appearance-none pl-4 pr-9 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                      >
                        {liveCourses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title} ({c.kicker})
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-primary pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="reg-tier-select"
                      className="text-xs font-bold uppercase tracking-wider text-secondary"
                    >
                      Hours / Certification Tier
                    </label>
                    <div className="relative">
                      <select
                        id="reg-tier-select"
                        value={currentTier.id}
                        onChange={(e) => {
                          setSelectedTierId(e.target.value);
                          setPendingRecord(null);
                        }}
                        className="w-full appearance-none pl-4 pr-9 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                      >
                        {currentCourse.tiers.map((tier) => {
                          const tf = getDiscountedTierFees(tier);
                          return (
                            <option key={tier.id} value={tier.id}>
                              {tier.label} · {tier.duration} — {formatUsd(tf.finalUsd, tier.billingPeriod)} ({formatInr(tf.finalInr, tier.billingPeriod)})
                            </option>
                          );
                        })}
                      </select>
                      <ChevronDown className="w-4 h-4 text-primary pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                </div>
              </>
            )}

            {mode === 'session-booking' && (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="reg-session-select"
                  className="text-xs font-bold uppercase tracking-wider text-secondary"
                >
                  Select 1-on-1 Personal Session
                </label>
                <select
                  id="reg-session-select"
                  value={selectedOtherId}
                  onChange={(e) => {
                    setSelectedOtherId(e.target.value);
                    setPendingRecord(null);
                  }}
                  className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                >
                  {liveSessions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} ({s.priceDisplay} / {s.usdDisplay})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {mode === 'program-registration' && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="reg-program-select"
                    className="text-xs font-bold uppercase tracking-wider text-secondary"
                  >
                    Select Open Community Session / Program
                  </label>
                  <select
                    id="reg-program-select"
                    value={selectedOtherId}
                    onChange={(e) => {
                      setSelectedOtherId(e.target.value);
                      setPendingRecord(null);
                    }}
                    className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                  >
                    {selectablePrograms.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({p.scheduleLabel})
                      </option>
                    ))}
                  </select>
                </div>

                {isOngoing51DayProgram && currentProgram && (
                  <div className="rounded-2xl bg-surface-container-low border border-secondary/30 p-4 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                        51-Day Sadhana Ongoing Program Fee (No Discount · No EMI)
                      </span>
                      <span className="text-[11px] font-semibold text-on-surface-variant">
                        {currentProgram.scheduleLabel}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Fixed program fee:{' '}
                      <strong className="text-secondary tabular-nums">
                        {formatUsd(currentProgram.priceUsd)}
                      </strong>{' '}
                      (auto-converted to{' '}
                      <strong className="text-primary tabular-nums">
                        {formatInr(currentProgram.priceInr)}
                      </strong>{' '}
                      at live rate ₹{rate.toFixed(2)}/$1 USD). Complete enrollment via UPI QR, PayPal, Wise, or Card Payment.
                    </p>
                  </div>
                )}

                {currentProgram?.id.startsWith('7-days-') && (
                  <div className="rounded-2xl bg-surface-container-low border border-primary/35 p-4 flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary">
                        {currentProgram.badgeText} · Worldwide Live
                      </span>
                      <span className="text-[11px] font-semibold text-secondary tabular-nums">
                        {currentProgram.dailyDuration || '60 Minutes Daily'}
                      </span>
                    </div>
                    {currentProgram.subtitleTag && (
                      <p className="text-xs font-semibold text-on-surface">
                        “{currentProgram.subtitleTag}”
                      </p>
                    )}
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Global Fee:{' '}
                      <strong className="text-primary tabular-nums">
                        {formatUsd(currentProgram.priceUsd)}
                      </strong>{' '}
                      ({formatInr(currentProgram.priceInr)} at live ₹{rate.toFixed(2)}/$1 USD). Schedule: {currentProgram.scheduleLabel}.
                    </p>
                    {currentProgram.benefits && currentProgram.benefits.length > 0 && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-on-surface-variant pt-1">
                        {currentProgram.benefits.map((b) => (
                          <li key={b} className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-tertiary shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {isEnergyExchangeProgram && (
                  <div className="rounded-2xl bg-surface-container-low border border-tertiary/30 p-4 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-tertiary">
                        Voluntary Exchange &amp; Contribution (Cannot Be Free · No Discount)
                      </span>
                      <span className="text-[11px] font-semibold text-on-surface-variant">
                        {SUNDAY_SESSION_META.frequency} · {SUNDAY_SESSION_META.duration}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      The Sunday session is donation based (energy exchange is needed to participate, minimum ₹101 INR / $2 USD). <strong>No EMI on donations.</strong> Select <strong>INR</strong> for UPI only, or any <strong>international currency</strong> for PayPal &amp; Direct Card (Wise unlocks strictly above ${WISE_MIN_USD} USD).
                    </p>
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="sunday-donation-confirmation"
                        className="text-xs font-semibold text-on-surface"
                      >
                        Would you like to make a donation for this session? *
                      </label>
                      <select
                        id="sunday-donation-confirmation"
                        value={sundayForm.donationConfirmation}
                        onChange={(e) =>
                          setSundayForm((prev) => ({
                            ...prev,
                            donationConfirmation: e.target.value,
                          }))
                        }
                        className="px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-tertiary"
                      >
                        <option value="Yes — Making Voluntary Energy Exchange Contribution">
                          Yes — Making Voluntary Energy Exchange Contribution
                        </option>
                        <option value="Yes — Contributing via UPI / PayPal / Wise Now">
                          Yes — Contributing via UPI / PayPal / Card / Wise Now
                        </option>
                      </select>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeCurrency === 'INR'
                        ? SUNDAY_INR_PRESETS.map((amt) => (
                            <button
                              key={amt}
                              type="button"
                              onClick={() => {
                                setDonationAmount(amt);
                                setPendingRecord(null);
                              }}
                              className={`px-3.5 py-2 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                                Math.round(donationAmount) === amt
                                  ? 'bg-tertiary text-on-tertiary'
                                  : 'bg-surface-container text-on-surface-variant border border-outline-variant/25 hover:text-on-surface'
                              }`}
                            >
                              ₹{amt.toLocaleString('en-IN')}
                            </button>
                          ))
                        : SUNDAY_USD_PRESETS.map((usdAmt) => {
                            const localPreset = convertUsdToCurrency(
                              usdAmt,
                              activeCurrency,
                              rates,
                              rate
                            );
                            const isSelected =
                              Math.abs(donationAmount - localPreset) < 0.01;
                            return (
                              <button
                                key={usdAmt}
                                type="button"
                                onClick={() => {
                                  setDonationAmount(localPreset);
                                  setPendingRecord(null);
                                }}
                                className={`px-3.5 py-2 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                                  isSelected
                                    ? 'bg-tertiary text-on-tertiary'
                                    : 'bg-surface-container text-on-surface-variant border border-outline-variant/25 hover:text-on-surface'
                                }`}
                              >
                                {formatCurrencyAmount(localPreset, activeCurrency)}
                              </button>
                            );
                          })}
                    </div>
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="reg-donation-custom"
                        className="text-xs font-semibold text-on-surface"
                      >
                        Custom Energy Exchange Amount ({activeCurrency} · min{' '}
                        {activeCurrency === 'INR'
                          ? '₹101 INR'
                          : `${formatCurrencyAmount(
                              convertUsdToCurrency(2, activeCurrency, rates, rate),
                              activeCurrency
                            )} / $2 USD`}
                        )
                      </label>
                      <input
                        id="reg-donation-custom"
                        type="number"
                        min={
                          activeCurrency === 'INR'
                            ? 101
                            : ZERO_DECIMAL_CURRENCIES.has(activeCurrency)
                            ? convertUsdToCurrency(2, activeCurrency, rates, rate)
                            : 1
                        }
                        step={ZERO_DECIMAL_CURRENCIES.has(activeCurrency) ? 1 : '0.01'}
                        value={donationAmount || ''}
                        onChange={(e) => {
                          const raw = Number(e.target.value);
                          const val = Number.isFinite(raw) ? Math.max(0, raw) : 0;
                          setDonationAmount(val);
                          setPendingRecord(null);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface tabular-nums focus:outline-none focus:border-tertiary"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {mode === 'session-booking' && (
              <div className="flex flex-col gap-4">
                <div className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-4 flex flex-col gap-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    Program Details · {currentSession.shortTitle}
                  </span>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {currentSession.fullOverview}
                  </p>
                  {currentSession.id === 'personal-astrology' && (
                    <div className="rounded-xl bg-secondary/10 border border-secondary/30 px-3 py-2 text-xs text-secondary font-semibold">
                      Includes Lal-Kitab Astrology (Karmic Upay Remedies) &amp; Classical Vedic Astrology (Jyotish Kundali) Consultations.
                    </div>
                  )}
                  <div className="flex flex-col gap-1 pt-1">
                    {currentSession.outcomes.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-xs text-on-surface-variant"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-tertiary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="reg-preferred-window"
                    className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>No Open Slots Listed · Share Preferred Appointment Window</span>
                  </label>
                  <input
                    id="reg-preferred-window"
                    type="text"
                    value={preferredSlot}
                    onChange={(e) => setPreferredSlot(e.target.value)}
                    placeholder="No preset slots open — share preferred days/hours & time zone for coordination"
                    className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="reg-fullname"
                  className="text-xs font-semibold text-on-surface"
                >
                  Full Name *
                </label>
                <input
                  id="reg-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <ValidatedEmailFields
                email={email}
                onEmailChange={(next) => {
                  setEmail(next);
                  setPendingRecord(null);
                  if (error) setError('');
                }}
                confirmEmail={confirmEmail}
                onConfirmEmailChange={(next) => {
                  setConfirmEmail(next);
                  setPendingRecord(null);
                  if (error) setError('');
                }}
                forceShowErrors={emailSubmitAttempted}
                emailId="reg-email"
                confirmEmailId="reg-confirm-email"
                placeholder="yourname@gmail.com"
              />
              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                Please double-check that your email is in a standard format (e.g.,{' '}
                <span className="font-mono text-on-surface">name@gmail.com</span>) so you receive your registration details, documents, and payment confirmation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="reg-phone"
                  className="text-xs font-semibold text-on-surface"
                >
                  {isEnergyExchangeProgram
                    ? 'Contact Number with Country Code *'
                    : isAstrologySession
                    ? 'Contact Number *'
                    : isHealingSession
                    ? 'Phone Number *'
                    : 'WhatsApp / Phone *'}
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 99032 96390"
                  className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="reg-mode"
                  className="text-xs font-semibold text-on-surface"
                >
                  Attendance Format
                </label>
                <select
                  id="reg-mode"
                  value={preferredMode}
                  onChange={(e) => setPreferredMode(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                >
                  <option>Live Online (Zoom)</option>
                  <option>Kolkata Sanctuary (In-Person)</option>
                </select>
              </div>
            </div>

            {isEnergyExchangeProgram ? (
              <div
                data-testid="sunday-shakti-form-sections"
                className="flex flex-col gap-5 pt-2 border-t border-outline-variant/20"
              >
                {/* Gender, Date of Birth, City & Country */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="sunday-gender"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Gender *
                    </label>
                    <select
                      id="sunday-gender"
                      required
                      value={sundayForm.gender}
                      onChange={(e) => {
                        setSundayForm((prev) => ({
                          ...prev,
                          gender: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      className="px-3.5 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    >
                      <option value="">Select Gender</option>
                      {SUNDAY_GENDER_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="sunday-dob"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Date of Birth *
                    </label>
                    <input
                      id="sunday-dob"
                      type="date"
                      required
                      value={sundayForm.dateOfBirth}
                      onChange={(e) => {
                        setSundayForm((prev) => ({
                          ...prev,
                          dateOfBirth: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      className="px-3.5 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="sunday-city-country"
                      className="text-xs font-semibold text-on-surface"
                    >
                      City &amp; Country *
                    </label>
                    <input
                      id="sunday-city-country"
                      type="text"
                      required
                      value={sundayForm.cityCountry}
                      onChange={(e) => {
                        setSundayForm((prev) => ({
                          ...prev,
                          cityCountry: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      placeholder="e.g., Kolkata, India"
                      className="px-3.5 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                {/* How did you hear about the Sunday session? */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-on-surface">
                    How did you hear about the Sunday session? *
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SUNDAY_HEARD_ABOUT_OPTIONS.map((opt) => {
                      const active = sundayForm.heardAbout.includes(opt);
                      return (
                        <label
                          key={opt}
                          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer border transition-colors ${
                            active
                              ? 'bg-primary/15 border-primary text-primary font-semibold'
                              : 'bg-surface-container-low border-outline-variant/25 text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() =>
                              toggleSundayMultiOption('heardAbout', opt)
                            }
                            className="accent-primary"
                          />
                          <span>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Section: Spiritual / Practice Background */}
                <div className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-4 flex flex-col gap-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                      Spiritual / Practice Background
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-on-surface">
                      Have you practiced any of the following before? *
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SUNDAY_PRIOR_PRACTICES_OPTIONS.map((opt) => {
                        const active = sundayForm.priorPractices.includes(opt);
                        return (
                          <label
                            key={opt}
                            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer border transition-colors ${
                              active
                                ? 'bg-secondary/15 border-secondary text-secondary font-semibold'
                                : 'bg-surface-container border-outline-variant/25 text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() =>
                                toggleSundayMultiOption('priorPractices', opt)
                              }
                              className="accent-secondary"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-on-surface">
                      What is your primary intention for attending this session? *
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SUNDAY_INTENTION_OPTIONS.map((opt) => {
                        const active =
                          sundayForm.primaryIntentions.includes(opt);
                        return (
                          <label
                            key={opt}
                            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer border transition-colors ${
                              active
                                ? 'bg-tertiary/15 border-tertiary text-tertiary font-semibold'
                                : 'bg-surface-container border-outline-variant/25 text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() =>
                                toggleSundayMultiOption(
                                  'primaryIntentions',
                                  opt
                                )
                              }
                              className="accent-tertiary"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="sunday-specific-focus"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Anything specific you would like to work on or experience? (Optional)
                    </label>
                    <textarea
                      id="sunday-specific-focus"
                      rows={2}
                      value={sundayForm.specificFocus}
                      onChange={(e) =>
                        setSundayForm((prev) => ({
                          ...prev,
                          specificFocus: e.target.value,
                        }))
                      }
                      placeholder="Share anything specific you wish to explore or experience..."
                      className="px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                    />
                  </div>
                </div>

                {/* Section: Health & Safety */}
                <div className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-4 flex flex-col gap-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                    Health &amp; Safety
                  </span>

                  {(
                    [
                      {
                        key: 'healthConditionStatus',
                        id: 'sunday-health-condition',
                        label:
                          'Before participating, please tell us if you have any current health condition, injury, physical limitation, or other circumstance that may be relevant to your participation. *',
                      },
                      {
                        key: 'medicalCareStatus',
                        id: 'sunday-medical-care',
                        label:
                          'Are you currently under medical or psychological care for a condition that may be affected by intense emotional, physical, breathing, meditation or spiritual practices? *',
                      },
                      {
                        key: 'avoidMovementsStatus',
                        id: 'sunday-avoid-movements',
                        label:
                          'Are there any practices or physical movements you have been advised to avoid? *',
                      },
                    ] as const
                  ).map((q) => (
                    <div key={q.key} className="flex flex-col gap-2">
                      <span className="text-xs font-semibold text-on-surface leading-relaxed">
                        {q.label}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SUNDAY_HEALTH_ANSWER_OPTIONS.map((ans) => {
                          const selected = sundayForm[q.key] === ans;
                          return (
                            <button
                              key={ans}
                              type="button"
                              onClick={() =>
                                setSundayForm((prev) => ({
                                  ...prev,
                                  [q.key]: ans,
                                }))
                              }
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                                selected
                                  ? 'bg-primary-container text-on-primary border-primary'
                                  : 'bg-surface-container text-on-surface-variant border-outline-variant/25 hover:text-on-surface'
                              }`}
                            >
                              {ans}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {(sundayForm.healthConditionStatus !== 'No' ||
                    sundayForm.medicalCareStatus !== 'No' ||
                    sundayForm.avoidMovementsStatus !== 'No') && (
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="sunday-health-note"
                        className="text-xs font-semibold text-on-surface"
                      >
                        Health Context Note (Optional — or discuss privately before session)
                      </label>
                      <textarea
                        id="sunday-health-note"
                        rows={2}
                        value={sundayForm.healthDetailsNote}
                        onChange={(e) =>
                          setSundayForm((prev) => ({
                            ...prev,
                            healthDetailsNote: e.target.value,
                          }))
                        }
                        placeholder="Share relevant details or write 'Will discuss privately via WhatsApp/Zoom'..."
                        className="px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                      />
                    </div>
                  )}
                </div>

                {/* Section: Participant Declaration */}
                <div className="rounded-2xl bg-surface-container-low border border-tertiary/25 p-4 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
                      Participant Declaration * (All 7 Required)
                    </span>
                    <button
                      type="button"
                      data-testid="sunday-accept-all-declarations"
                      onClick={() => {
                        const allChecked = sundayForm.declarationsAccepted.every(
                          Boolean
                        );
                        setSundayForm((prev) => ({
                          ...prev,
                          declarationsAccepted: SUNDAY_DECLARATION_STATEMENTS.map(
                            () => !allChecked
                          ),
                        }));
                        setPendingRecord(null);
                      }}
                      className="text-[11px] font-semibold text-primary hover:underline"
                    >
                      {sundayForm.declarationsAccepted.every(Boolean)
                        ? 'Uncheck All'
                        : 'Accept All 7 Statements'}
                    </button>
                  </div>

                  <div className="flex flex-col gap-2">
                    {SUNDAY_DECLARATION_STATEMENTS.map((stmt, idx) => {
                      const checked = Boolean(
                        sundayForm.declarationsAccepted[idx]
                      );
                      return (
                        <label
                          key={stmt}
                          className="flex items-start gap-2.5 text-xs text-on-surface-variant cursor-pointer leading-relaxed"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              const nextVal = e.target.checked;
                              setSundayForm((prev) => ({
                                ...prev,
                                declarationsAccepted:
                                  prev.declarationsAccepted.map((v, i) =>
                                    i === idx ? nextVal : v
                                  ),
                              }));
                              setPendingRecord(null);
                            }}
                            className="mt-0.5 accent-tertiary shrink-0"
                          />
                          <span className={checked ? 'text-on-surface' : ''}>
                            {stmt}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : isHealingSession ? (
              <div
                data-testid="healing-session-form-sections"
                className="flex flex-col gap-5 pt-2 border-t border-outline-variant/20"
              >
                {/* Personal Details: DOB, Gender, Time Zone, Address */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="healing-dob"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Date of Birth *
                    </label>
                    <input
                      id="healing-dob"
                      data-testid="healing-dob-input"
                      type="date"
                      value={healingForm.dateOfBirth}
                      onChange={(e) => {
                        setHealingForm((prev) => ({
                          ...prev,
                          dateOfBirth: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      className="px-3.5 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="healing-gender"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Gender *
                    </label>
                    <select
                      id="healing-gender"
                      data-testid="healing-gender-select"
                      value={healingForm.gender}
                      onChange={(e) => {
                        setHealingForm((prev) => ({
                          ...prev,
                          gender: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      className="px-3.5 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    >
                      <option value="">Select Gender</option>
                      {HEALING_GENDER_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="healing-timezone"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Time Zone *
                    </label>
                    <input
                      id="healing-timezone"
                      data-testid="healing-timezone-input"
                      type="text"
                      value={healingForm.timeZone}
                      onChange={(e) => {
                        setHealingForm((prev) => ({
                          ...prev,
                          timeZone: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      placeholder="e.g., IST (UTC+05:30) / EST / GMT"
                      className="px-3.5 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="healing-address"
                    className="text-xs font-semibold text-on-surface"
                  >
                    Address *
                  </label>
                  <textarea
                    id="healing-address"
                    data-testid="healing-address-input"
                    rows={2}
                    value={healingForm.address}
                    onChange={(e) => {
                      setHealingForm((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }));
                      setPendingRecord(null);
                    }}
                    placeholder="Street address, city, state/province, and country..."
                    className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                  />
                </div>

                {/* Healing Focus & Prior Experience */}
                <div className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-4 flex flex-col gap-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                    Healing Focus &amp; Spiritual Background
                  </span>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="healing-interest-select"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Which type of healing are you interested in? *
                    </label>
                    <select
                      id="healing-interest-select"
                      data-testid="healing-interest-select"
                      value={healingForm.healingType}
                      onChange={(e) => {
                        setHealingForm((prev) => ({
                          ...prev,
                          healingType: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      className="px-4 py-3 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    >
                      {HEALING_INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-on-surface">
                      Have you experienced any of these before? *
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {HEALING_PRIOR_EXPERIENCE_OPTIONS.map((opt) => {
                        const active = healingForm.priorExperiences.includes(opt);
                        return (
                          <label
                            key={opt}
                            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer border transition-colors ${
                              active
                                ? 'bg-primary/15 border-primary text-primary font-semibold'
                                : 'bg-surface-container border-outline-variant/25 text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() =>
                                toggleHealingMultiOption('priorExperiences', opt)
                              }
                              className="accent-primary"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="healing-primary-reason"
                      className="text-xs font-semibold text-on-surface"
                    >
                      What is the primary reason you are seeking this session? *
                    </label>
                    <textarea
                      id="healing-primary-reason"
                      data-testid="healing-reason-input"
                      rows={2}
                      value={healingForm.primaryReason}
                      onChange={(e) => {
                        setHealingForm((prev) => ({
                          ...prev,
                          primaryReason: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      placeholder="Describe what prompted you to seek this 1-on-1 healing session..."
                      className="px-4 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                    />
                  </div>
                </div>

                {/* Emotional State & Current Challenges */}
                <div className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-4 flex flex-col gap-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                    Emotional &amp; Energetic Assessment
                  </span>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-on-surface">
                      How would you describe your current emotional state? *
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {HEALING_EMOTIONAL_STATE_OPTIONS.map((state) => {
                        const selected = healingForm.emotionalState === state;
                        return (
                          <button
                            key={state}
                            type="button"
                            onClick={() => {
                              setHealingForm((prev) => ({
                                ...prev,
                                emotionalState: state,
                              }));
                              setPendingRecord(null);
                            }}
                            className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors text-left ${
                              selected
                                ? 'bg-primary-container text-on-primary border-primary'
                                : 'bg-surface-container text-on-surface-variant border-outline-variant/25 hover:text-on-surface'
                            }`}
                          >
                            {state}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-on-surface">
                      Are you currently experiencing any of the following? *
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {HEALING_CHALLENGES_OPTIONS.map((ch) => {
                        const active = healingForm.currentChallenges.includes(ch);
                        return (
                          <label
                            key={ch}
                            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer border transition-colors ${
                              active
                                ? 'bg-secondary/15 border-secondary text-secondary font-semibold'
                                : 'bg-surface-container border-outline-variant/25 text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() =>
                                toggleHealingMultiOption('currentChallenges', ch)
                              }
                              className="accent-secondary"
                            />
                            <span>{ch}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Health & Safety */}
                <div className="rounded-2xl bg-surface-container-low border border-outline-variant/20 p-4 flex flex-col gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
                    Health, Medications &amp; Physical Safety
                  </span>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="healing-medical"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Do you currently have any medical conditions? *
                    </label>
                    <textarea
                      id="healing-medical"
                      data-testid="healing-medical-input"
                      rows={2}
                      value={healingForm.medicalConditions}
                      onChange={(e) => {
                        setHealingForm((prev) => ({
                          ...prev,
                          medicalConditions: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      placeholder="Specify any medical conditions or write 'None'..."
                      className="px-3.5 py-2 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="healing-medications"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Are you currently taking any medications? (If yes, please specify.) *
                    </label>
                    <textarea
                      id="healing-medications"
                      data-testid="healing-medications-input"
                      rows={2}
                      value={healingForm.medications}
                      onChange={(e) => {
                        setHealingForm((prev) => ({
                          ...prev,
                          medications: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      placeholder="List current medications or write 'None'..."
                      className="px-3.5 py-2 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="healing-limitations"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Do you have any serious physical limitations that I should know about? *
                    </label>
                    <textarea
                      id="healing-limitations"
                      data-testid="healing-limitations-input"
                      rows={2}
                      value={healingForm.physicalLimitations}
                      onChange={(e) => {
                        setHealingForm((prev) => ({
                          ...prev,
                          physicalLimitations: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      placeholder="Share physical limitations or injuries, or write 'None'..."
                      className="px-3.5 py-2 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  data-testid="session-submit-form-btn"
                  className="w-full py-3.5 px-6 rounded-full bg-secondary text-on-secondary text-xs font-bold uppercase tracking-wider hover:bg-primary-container hover:text-on-primary transition-colors inline-flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Submit 1-on-1 Healing Intake Form</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : isAstrologySession ? (
              <div
                data-testid="astrology-session-form-sections"
                className="flex flex-col gap-5 pt-2 border-t border-outline-variant/20"
              >
                {/* City / Country & Time Zone + Gender */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="astro-city-tz"
                      className="text-xs font-semibold text-on-surface"
                    >
                      City / Country &amp; Time Zone *
                    </label>
                    <input
                      id="astro-city-tz"
                      data-testid="astro-city-tz-input"
                      type="text"
                      value={astrologyForm.cityCountryTimeZone}
                      onChange={(e) => {
                        setAstrologyForm((prev) => ({
                          ...prev,
                          cityCountryTimeZone: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      placeholder="e.g., Kolkata, India (IST · UTC+05:30)"
                      className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="astro-gender"
                      className="text-xs font-semibold text-on-surface"
                    >
                      Gender *
                    </label>
                    <select
                      id="astro-gender"
                      data-testid="astro-gender-select"
                      value={astrologyForm.gender}
                      onChange={(e) => {
                        setAstrologyForm((prev) => ({
                          ...prev,
                          gender: e.target.value,
                        }));
                        setPendingRecord(null);
                      }}
                      className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    >
                      <option value="">Select Gender</option>
                      {ASTROLOGY_GENDER_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Natal Birth Data: DOB, Exact Time of Birth, Place of Birth */}
                <div className="rounded-2xl bg-surface-container-low border border-primary/25 p-4 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-primary inline-flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5" />
                      Exact Birth Details (Auto-Generates Live Birth Chart Below)
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowManualCoords((s) => !s)}
                      className="text-[11px] font-semibold text-secondary hover:underline"
                    >
                      {showManualCoords
                        ? 'Hide Coordinates'
                        : 'Fine-tune Lat / Lon / UTC'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="astro-dob"
                        className="text-xs font-semibold text-on-surface"
                      >
                        Date of Birth *
                      </label>
                      <input
                        id="astro-dob"
                        data-testid="astro-dob-input"
                        type="date"
                        value={astrologyForm.dateOfBirth}
                        onChange={(e) => {
                          const nextDob = e.target.value;
                          setAstrologyForm((prev) => ({
                            ...prev,
                            dateOfBirth: nextDob,
                            utcOffsetHours: prev.birthTimezone
                              ? resolveUtcOffsetFromIana(
                                  prev.birthTimezone,
                                  nextDob,
                                  prev.timeOfBirth
                                )
                              : prev.utcOffsetHours,
                          }));
                          setPendingRecord(null);
                        }}
                        className="px-3.5 py-3 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="astro-tob"
                        className="text-xs font-semibold text-on-surface"
                      >
                        Exact Time of Birth *
                      </label>
                      <input
                        id="astro-tob"
                        data-testid="astro-tob-input"
                        type="time"
                        value={astrologyForm.timeOfBirth}
                        onChange={(e) => {
                          const nextTob = e.target.value;
                          setAstrologyForm((prev) => ({
                            ...prev,
                            timeOfBirth: nextTob,
                            utcOffsetHours: prev.birthTimezone
                              ? resolveUtcOffsetFromIana(
                                  prev.birthTimezone,
                                  prev.dateOfBirth,
                                  nextTob
                                )
                              : prev.utcOffsetHours,
                          }));
                          setPendingRecord(null);
                        }}
                        className="px-3.5 py-3 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 relative">
                      <label
                        htmlFor="astro-pob"
                        className="text-xs font-semibold text-on-surface"
                      >
                        Place of Birth (Any Area, City, District, State or Country) *
                      </label>
                      <div className="relative">
                        <input
                          id="astro-pob"
                          data-testid="astro-pob-input"
                          type="text"
                          role="combobox"
                          aria-expanded={birthPlaceDropdownOpen}
                          aria-autocomplete="list"
                          aria-controls="astro-pob-listbox"
                          autoComplete="off"
                          value={astrologyForm.placeOfBirth}
                          onFocus={() => setBirthPlaceDropdownOpen(true)}
                          onBlur={() => {
                            setTimeout(() => setBirthPlaceDropdownOpen(false), 180);
                          }}
                          onChange={(e) => handleAstrologyPlaceInput(e.target.value)}
                          placeholder="Search neighborhood, town, district, state, country..."
                          className="w-full pl-3.5 pr-8 py-3 rounded-xl bg-surface-container border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                        />
                        {birthPlaceSearching && (
                          <Loader2 className="w-4 h-4 text-primary animate-spin absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        )}
                      </div>

                      {birthPlaceDropdownOpen && (
                        <div
                          id="astro-pob-listbox"
                          role="listbox"
                          data-testid="astro-pob-dropdown"
                          className="absolute left-0 right-0 sm:min-w-[320px] top-full mt-1.5 z-30 rounded-xl bg-surface-container-high border border-primary/35 shadow-2xl max-h-64 overflow-y-auto divide-y divide-outline-variant/15"
                        >
                          {birthPlaceSuggestions.length > 0 ? (
                            birthPlaceSuggestions.map((place, idx) => (
                              <button
                                key={place.id}
                                type="button"
                                role="option"
                                aria-selected={astrologyForm.placeOfBirth === place.name}
                                data-testid={`astro-pob-option-${idx}`}
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  handleSelectBirthPlace(place);
                                }}
                                className="w-full px-3.5 py-2.5 text-left hover:bg-primary/10 transition-colors flex flex-col gap-0.5"
                              >
                                <span className="text-xs font-semibold text-on-surface flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5">
                                    <MapPin className="w-3 h-3 text-primary shrink-0" />
                                    <span>{place.shortTitle}</span>
                                  </span>
                                  <span className="text-[10px] font-mono text-secondary shrink-0">
                                    {formatUtcOffsetLabel(place.utcOffsetHours)}
                                  </span>
                                </span>
                                <span className="text-[10px] text-on-surface-variant flex items-center justify-between gap-2 pl-4">
                                  <span className="truncate">{place.hierarchy}</span>
                                  <span className="font-mono shrink-0">
                                    {place.lat.toFixed(2)}°, {place.lon.toFixed(2)}°
                                  </span>
                                </span>
                              </button>
                            ))
                          ) : (
                            <div className="px-3.5 py-3 text-xs text-on-surface-variant">
                              {birthPlaceSearching
                                ? 'Searching global districts, towns & neighborhoods...'
                                : 'No exact match found. You can enter custom Lat / Lon coordinates below.'}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    data-testid="astro-resolved-coords"
                    className="rounded-xl bg-surface-container/80 border border-outline-variant/20 px-3.5 py-2 text-[11px] text-on-surface-variant flex flex-wrap items-center justify-between gap-2"
                  >
                    <span className="inline-flex items-center gap-1.5 flex-wrap">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>
                        {resolvedPlaceLabel ? (
                          <>
                            Matched <strong className="text-on-surface">{resolvedPlaceLabel}</strong>:{' '}
                          </>
                        ) : (
                          'Chart Coordinates: '
                        )}
                        <strong className="text-on-surface font-mono tabular-nums">
                          {Math.abs(astrologyForm.latitude).toFixed(4)}°
                          {astrologyForm.latitude >= 0 ? 'N' : 'S'},{' '}
                          {Math.abs(astrologyForm.longitude).toFixed(4)}°
                          {astrologyForm.longitude >= 0 ? 'E' : 'W'}
                        </strong>
                      </span>
                    </span>
                    <span className="font-mono text-secondary font-semibold">
                      {astrologyForm.birthTimezone || 'Custom Zone'} (
                      {formatUtcOffsetLabel(astrologyForm.utcOffsetHours)})
                    </span>
                  </div>

                  {showManualCoords && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="astro-tz-offset"
                          className="text-[11px] font-semibold text-on-surface-variant"
                        >
                          Birth Time Zone (UTC Offset)
                        </label>
                        <select
                          id="astro-tz-offset"
                          value={astrologyForm.utcOffsetHours}
                          onChange={(e) => {
                            setManualCoordsPinned(true);
                            setAstrologyForm((prev) => ({
                              ...prev,
                              birthTimezone: 'Manual UTC Override',
                              utcOffsetHours: Number(e.target.value),
                            }));
                          }}
                          className="px-3 py-2 rounded-lg bg-surface-container border border-outline-variant/25 text-xs text-on-surface"
                        >
                          {UTC_OFFSET_OPTIONS.map((opt) => (
                            <option key={opt.label} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="astro-lat"
                          className="text-[11px] font-semibold text-on-surface-variant"
                        >
                          Latitude (°N positive / °S negative)
                        </label>
                        <input
                          id="astro-lat"
                          type="number"
                          step="0.0001"
                          value={astrologyForm.latitude}
                          onChange={(e) => {
                            setManualCoordsPinned(true);
                            const nextLat = Number(e.target.value) || 0;
                            const tz = lookupTimezoneByCoords(
                              nextLat,
                              astrologyForm.longitude,
                              astrologyForm.dateOfBirth,
                              astrologyForm.timeOfBirth
                            );
                            setResolvedPlaceLabel('Custom Coordinates');
                            setAstrologyForm((prev) => ({
                              ...prev,
                              latitude: nextLat,
                              birthTimezone: tz.timeZone,
                              utcOffsetHours: tz.utcOffsetHours,
                            }));
                          }}
                          className="px-3 py-2 rounded-lg bg-surface-container border border-outline-variant/25 text-xs text-on-surface tabular-nums"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="astro-lon"
                          className="text-[11px] font-semibold text-on-surface-variant"
                        >
                          Longitude (°E positive / °W negative)
                        </label>
                        <input
                          id="astro-lon"
                          type="number"
                          step="0.0001"
                          value={astrologyForm.longitude}
                          onChange={(e) => {
                            setManualCoordsPinned(true);
                            const nextLon = Number(e.target.value) || 0;
                            const tz = lookupTimezoneByCoords(
                              astrologyForm.latitude,
                              nextLon,
                              astrologyForm.dateOfBirth,
                              astrologyForm.timeOfBirth
                            );
                            setResolvedPlaceLabel('Custom Coordinates');
                            setAstrologyForm((prev) => ({
                              ...prev,
                              longitude: nextLon,
                              birthTimezone: tz.timeZone,
                              utcOffsetHours: tz.utcOffsetHours,
                            }));
                          }}
                          className="px-3 py-2 rounded-lg bg-surface-container border border-outline-variant/25 text-xs text-on-surface tabular-nums"
                        />
                      </div>
                    </div>
                  )}

                  {/* Additional Essential Astrology Context */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="astro-time-accuracy"
                        className="text-xs font-semibold text-on-surface"
                      >
                        Birth Time Accuracy *
                      </label>
                      <select
                        id="astro-time-accuracy"
                        value={astrologyForm.birthTimeAccuracy}
                        onChange={(e) =>
                          setAstrologyForm((prev) => ({
                            ...prev,
                            birthTimeAccuracy: e.target.value,
                          }))
                        }
                        className="px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
                      >
                        {ASTROLOGY_TIME_ACCURACY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="astro-marital"
                        className="text-xs font-semibold text-on-surface"
                      >
                        Life Stage / Marital Status
                      </label>
                      <select
                        id="astro-marital"
                        value={astrologyForm.maritalStatus}
                        onChange={(e) =>
                          setAstrologyForm((prev) => ({
                            ...prev,
                            maritalStatus: e.target.value,
                          }))
                        }
                        className="px-3.5 py-2.5 rounded-xl bg-surface-container border border-outline-variant/25 text-xs text-on-surface focus:outline-none focus:border-primary"
                      >
                        {ASTROLOGY_MARITAL_STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Consultation Focus Areas & Specific Questions */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-on-surface">
                    Consultation Focus Areas * (Select one or more)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {ASTROLOGY_FOCUS_TOPICS.map((topic) => {
                      const active = astrologyForm.focusTopics.includes(topic);
                      return (
                        <label
                          key={topic}
                          className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer border transition-colors ${
                            active
                              ? 'bg-secondary/15 border-secondary text-secondary font-semibold'
                              : 'bg-surface-container-low border-outline-variant/25 text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleAstrologyFocus(topic)}
                            className="accent-secondary"
                          />
                          <span>{topic}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="astro-questions"
                    className="text-xs font-semibold text-on-surface"
                  >
                    Specific Questions or Key Life Events (e.g., Career transitions, marriage timing, Lal-Kitab remedies) *
                  </label>
                  <textarea
                    id="astro-questions"
                    data-testid="astro-questions-input"
                    rows={3}
                    value={astrologyForm.specificQuestions}
                    onChange={(e) => {
                      setAstrologyForm((prev) => ({
                        ...prev,
                        specificQuestions: e.target.value,
                      }));
                      setPendingRecord(null);
                    }}
                    placeholder="Share your main questions, recent major events (helps birth-time verification), and any remedies you already follow..."
                    className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                  />
                </div>

                {/* Live Birth Chart Rendered Directly Below Intake Fields */}
                <BirthChartPreview
                  chart={liveBirthChart}
                  seekerName={fullName}
                  seekerGender={astrologyForm.gender}
                />

                <button
                  type="submit"
                  data-testid="session-submit-form-btn"
                  className="w-full py-3.5 px-6 rounded-full bg-secondary text-on-secondary text-xs font-bold uppercase tracking-wider hover:bg-primary-container hover:text-on-primary transition-colors inline-flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Submit Astrology Details &amp; Send Birth Chart to AtmaSaadhaan</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : mode === 'course-registration' ? (
              <SadhakRegistrationSection
                courseTitle={currentCourse.title}
                tierLabel={currentTier.label}
                schema={sadhakSchema}
                isCustomSynced={isSadhakSynced}
                answers={sadhakAnswers}
                uploadedFiles={sadhakUploadedFiles}
                onSchemaChange={(nextSchema, syncedFlag) => {
                  setSadhakSchema(nextSchema);
                  setIsSadhakSynced(syncedFlag);
                  setSadhakAnswers((prev) => ({
                    ...createInitialSadhakAnswers(nextSchema),
                    ...prev,
                  }));
                  setPendingRecord(null);
                }}
                onAnswerChange={(questionId, val) => {
                  setSadhakAnswers((prev) => ({
                    ...prev,
                    [questionId]: val,
                  }));
                  setPendingRecord(null);
                }}
                onAddUploadedFile={(file) => {
                  setSadhakUploadedFiles((prev) => [...prev, file]);
                  setPendingRecord(null);
                }}
                onRemoveUploadedFile={(fileId) => {
                  setSadhakUploadedFiles((prev) =>
                    prev.filter((f) => f.id !== fileId)
                  );
                  setPendingRecord(null);
                }}
              />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="reg-country"
                      className="text-xs font-semibold text-on-surface"
                    >
                      City / Country &amp; Time Zone
                    </label>
                    <input
                      id="reg-country"
                      type="text"
                      value={countryCity}
                      onChange={(e) => setCountryCity(e.target.value)}
                      placeholder="e.g., Kolkata, India (IST) or London (GMT)"
                      className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="reg-intention"
                    className="text-xs font-semibold text-on-surface"
                  >
                    Health Notes &amp; Spiritual Intention (Optional)
                  </label>
                  <textarea
                    id="reg-intention"
                    rows={3}
                    value={intentionNotes}
                    onChange={(e) => setIntentionNotes(e.target.value)}
                    placeholder="Share any specific questions, health context, or spiritual intention..."
                    className="px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                  />
                </div>
              </>
            )}

            {error && (
              <p
                role="alert"
                data-testid="reg-form-error"
                className="text-xs font-semibold text-error bg-error/10 border border-error/25 rounded-xl px-4 py-2.5"
              >
                {error}
              </p>
            )}
          </div>

          {/* Right Summary, Promo Code & Pay Now Card */}
          <div className="lg:col-span-5 bg-surface-container-low rounded-3xl p-6 lg:p-8 border border-outline-variant/20 flex flex-col gap-5">
            <div className="rounded-2xl overflow-hidden border border-outline-variant/20">
              {mode === 'course-registration' && (currentCourse.specialized || currentCourse.yogamarga || currentCourse.pranamarga || currentTier.id === 'ajapa-japa') ? (
                <img
                  key={currentCourse.id}
                  src={'/images/' + (currentTier.id === 'ajapa-japa' ? 'ajapa-japa' : currentCourse.id) + '.jpg'}
                  alt={currentCourse.title + ' — illustrative yoga training scene'}
                  className="w-full h-56 object-cover"
                  decoding="async"
                />
              ) : mode === 'program-registration' && currentProgram?.posterImage ? (
                <img
                  src={currentProgram.posterImage}
                  alt={`${currentProgram.title} — AtmaSaadhaan 7-Day Meditation Program`}
                  className="w-full h-56 object-cover object-top"
                  loading="lazy"
                />
              ) : (
                <MasterPracticeVisual
                  variant={
                    mode === 'course-registration'
                      ? getCourseVisualVariant(currentCourse.id)
                      : mode === 'session-booking'
                      ? getCourseVisualVariant(currentSession.visualVariant)
                      : getProgramVisualVariant(
                          currentProgram?.id || 'sunday-seva',
                          currentProgram?.title || ''
                        )
                  }
                  compact
                  className="h-40 w-full"
                />
              )}
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Sparkles className="w-4 h-4" />
                <span>Fee Summary &amp; Local Currency</span>
              </div>
              <CurrencySelector
                value={activeCurrency}
                onChange={handleCurrencyChange}
                testId="reg-currency-selector"
                compact
                isDonation={isEnergyExchangeProgram}
              />
            </div>

            <div className="flex flex-col gap-1">
              <h2 className="font-serif text-2xl font-semibold text-on-surface">
                {itemTitle}
              </h2>
              <p className="text-xs text-on-surface-variant">{preferredMode}</p>
            </div>

            {discountEligible ? (
              <div className="flex flex-col gap-2 pt-2">
                <label
                  htmlFor="reg-promo"
                  className="text-xs font-semibold text-on-surface flex items-center gap-1.5"
                >
                  <Tag className="w-3.5 h-3.5 text-secondary" />
                  <span>
                    {mode === 'session-booking'
                      ? `1-on-1 Session Promo Code: ${SESSION_DISCOUNT_CODE} (10% Off Only)`
                      : `TTC Seeker Promo Code: ${TTC_DISCOUNT_CODE} (20% Off)`}
                  </span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="reg-promo"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder={
                      mode === 'session-booking'
                        ? `Enter ${SESSION_DISCOUNT_CODE}`
                        : `Enter ${TTC_DISCOUNT_CODE}`
                    }
                    className="flex-1 px-3.5 py-2.5 rounded-lg bg-surface-container border border-outline-variant/25 font-mono text-xs uppercase text-secondary focus:outline-none focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setPromoCode(
                        mode === 'session-booking'
                          ? SESSION_DISCOUNT_CODE
                          : TTC_DISCOUNT_CODE
                      )
                    }
                    className="px-3.5 py-2.5 rounded-lg bg-surface-container-high text-xs font-semibold text-primary hover:bg-surface-variant transition-colors whitespace-nowrap"
                  >
                    Apply{' '}
                    {mode === 'session-booking'
                      ? SESSION_DISCOUNT_CODE
                      : TTC_DISCOUNT_CODE}
                  </button>
                </div>
                {pricing.applied && (
                  <p className="text-xs text-tertiary font-medium">
                    {pricing.discountCode} applied — {pricing.discountPercent}% discount active
                    {mode === 'session-booking'
                      ? ` (10% max for 1-on-1 sessions; use ${TTC_DISCOUNT_CODE} for 20% off TTC courses).`
                      : '.'}
                  </p>
                )}
              </div>
            ) : (
              <div className="rounded-xl bg-surface-container border border-outline-variant/20 px-3.5 py-2.5 text-xs text-on-surface-variant">
                Fixed-price courses and programs already show their final payable fees without additional promotional discounts.
              </div>
            )}

            <div className="border-t border-outline-variant/20 pt-4 flex flex-col gap-2 text-sm">
              <div className="flex justify-between text-on-surface-variant">
                <span>
                  {isEnergyExchangeProgram ? 'Voluntary Energy Exchange' : 'Standard Fee'}
                </span>
                <span className="tabular-nums text-right">
                  {baseInr === 0
                    ? 'Enter Amount'
                    : activeCurrency === 'USD'
                    ? formatUsd(baseUsd, billingPeriod)
                    : `${formatCurrencyAmount(displayBaseLocal, activeCurrency, billingPeriod)} (${formatUsd(baseUsd)})`}
                </span>
              </div>
              {pricing.applied && (
                <div className="flex justify-between text-tertiary">
                  <span>
                    {pricing.discountCode} Blessing ({pricing.discountPercent}%)
                  </span>
                  <span className="tabular-nums">
                    -{formatCurrencyAmount(pricing.discountLocal, activeCurrency, billingPeriod)}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-baseline pt-2 border-t border-outline-variant/20">
                <span className="font-semibold text-on-surface">Total Payable</span>
                <div className="text-right">
                  <span
                    data-testid="reg-total-local"
                    className="font-serif text-2xl font-semibold text-primary tabular-nums block"
                  >
                    {formatCurrencyAmount(displayFinalLocal, activeCurrency, billingPeriod)}
                  </span>
                  {pricing.finalUsd > 0 && activeCurrency !== 'USD' && (
                    <span className="text-xs font-semibold text-secondary tabular-nums block">
                      USD Base Anchor: {formatUsd(pricing.finalUsd, billingPeriod)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                {activeCurrency === 'INR'
                  ? isEnergyExchangeProgram
                    ? 'INR Donation Gateway (UPI Only · No EMI)'
                    : 'INR Payment Gateways (UPI & EMI Only)'
                  : isEnergyExchangeProgram
                  ? wiseUnlocked
                    ? `International Donation (${activeCurrency} · Wise >$${WISE_MIN_USD} Unlocked · No EMI)`
                    : `International Donation (${activeCurrency} · PayPal & Card · Wise >$${WISE_MIN_USD} USD)`
                  : wiseUnlocked
                  ? `International Gateways (${activeCurrency} · PayPal, Card, Wise & EMI)`
                  : `International Gateways (${activeCurrency} · PayPal, Card & EMI · Wise >$${WISE_MIN_USD} USD)`}
              </span>
              <div
                className={`grid gap-1.5 ${
                  allowedGateways.length === 1
                    ? 'grid-cols-1'
                    : allowedGateways.length === 2
                    ? 'grid-cols-2'
                    : allowedGateways.length === 3
                    ? 'grid-cols-3'
                    : 'grid-cols-2 sm:grid-cols-4'
                }`}
              >
                {allowedGateways.map((gw) => {
                  const label =
                    gw === 'upi'
                      ? 'UPI QR (₹)'
                      : gw === 'paypal'
                      ? `PayPal (${paypalSpec.chargeCurrency})`
                      : gw === 'card'
                      ? 'Card → PayPal'
                      : gw === 'wise'
                      ? `Wise (${wiseSpec.wiseCurrency})`
                      : 'EMI';
                  return (
                    <button
                      key={gw}
                      type="button"
                      data-testid={`reg-gw-${gw}`}
                      onClick={() => setSelectedGateway(gw)}
                      className={`px-2 py-2 rounded-lg text-[11px] font-bold text-center transition-colors border ${
                        effectiveGateway === gw
                          ? 'bg-primary-container text-on-primary border-primary'
                          : 'bg-surface-container text-on-surface-variant border-outline-variant/20 hover:text-on-surface'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              {activeCurrency !== 'INR' && !wiseUnlocked && (
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Wise international bank transfer unlocks when total payment exceeds ${WISE_MIN_USD} USD. PayPal &amp; Direct Card Payment into AtmaSaadhaan PayPal remain available.
                </p>
              )}
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs font-semibold text-error bg-error/10 border border-error/25 rounded-xl px-3.5 py-2"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                data-testid="reg-pay-now-btn"
                onClick={() => void handleSelectGateway(effectiveGateway)}
                className="flex-1 py-4 px-5 rounded-full bg-primary-container text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container transition-colors shadow-lg shadow-primary-container/25 inline-flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>
                  Pay Now via{' '}
                  {effectiveGateway === 'upi'
                    ? 'UPI QR'
                    : effectiveGateway === 'paypal'
                    ? `PayPal (${paypalSpec.chargeCurrency})`
                    : effectiveGateway === 'wise'
                    ? `Wise (${wiseSpec.wiseCurrency})`
                    : effectiveGateway === 'card'
                    ? 'Card → PayPal'
                    : 'EMI'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {allowedGateways.length > 1 && (
                <button
                  type="button"
                  onClick={handlePayNowClick}
                  className="py-4 px-4 rounded-full bg-surface-container text-on-surface border border-outline-variant/25 text-xs font-semibold hover:border-primary/40 transition-colors whitespace-nowrap"
                >
                  All Options
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-[11px] text-on-surface-variant justify-center text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-tertiary shrink-0" />
              <span>
                {activeCurrency === 'INR'
                  ? isEnergyExchangeProgram
                    ? 'INR Donation: Instant UPI QR (No EMI on donations)'
                    : 'INR Mode: Instant UPI QR & EMI Options Only'
                  : isEnergyExchangeProgram
                  ? wiseUnlocked
                    ? `International Donation (${activeCurrency}): PayPal, Card → PayPal & Wise (>${WISE_MIN_USD} USD) · No EMI`
                    : `International Donation (${activeCurrency}): PayPal & Card → PayPal · Wise >$${WISE_MIN_USD} USD · No EMI`
                  : wiseUnlocked
                  ? `International (${activeCurrency}): PayPal, Direct Card → PayPal, Wise & EMI`
                  : `International (${activeCurrency}): PayPal, Direct Card → PayPal & EMI · Wise >$${WISE_MIN_USD} USD`}
              </span>
            </div>
          </div>
        </form>
      )}

      {/* Payment Gateway Selector Modal shown when clicking "Pay Now" */}
      {gatewayPickerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gateway-picker-title"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-surface-container-high border border-primary/35 p-6 sm:p-8 shadow-2xl flex flex-col gap-5">
            <button
              type="button"
              onClick={() => setGatewayPickerOpen(false)}
              aria-label="Close payment gateway selector"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-secondary block">
                Select Your Payment Method ({activeCurrency})
              </span>
              <h2
                id="gateway-picker-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-on-surface mt-1"
              >
                {activeCurrency === 'INR'
                  ? emiAllowed
                    ? 'Choose UPI or EMI'
                    : 'Complete via UPI'
                  : 'Choose International Gateway'}
              </h2>
              <p className="text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                For <strong className="text-on-surface">{itemTitle}</strong> · Exact payable fee:{' '}
                <strong className="text-primary tabular-nums">
                  {formatCurrencyAmount(displayFinalLocal, activeCurrency, billingPeriod)}
                </strong>
                {activeCurrency !== 'USD' && (
                  <>
                    {' '}
                    /{' '}
                    <strong className="text-secondary tabular-nums">
                      {formatUsd(pricing.finalUsd, billingPeriod)}
                    </strong>
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {allowedGateways.includes('upi') && (
                <button
                  type="button"
                  data-testid="modal-gw-upi"
                  onClick={() => handleSelectGateway('upi')}
                  className="w-full p-4 rounded-2xl bg-surface-container border border-primary/30 hover:border-primary hover:bg-primary-container/15 text-left transition-all flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
                      <Smartphone className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="font-serif text-xl font-semibold text-on-surface block">
                        VIA UPI
                      </span>
                      <span className="text-xs text-on-surface-variant block">
                        India (GPay, PhonePe, Paytm) · ₹{pricing.finalInr.toLocaleString('en-IN')} pre-filled
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif text-lg font-bold text-primary tabular-nums block">
                      {formatInr(pricing.finalInr, billingPeriod)}
                    </span>
                    <span className="text-[11px] text-primary font-semibold inline-flex items-center gap-1">
                      <span>Open Page</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              )}

              {allowedGateways.includes('paypal') && (
                <button
                  type="button"
                  data-testid="modal-gw-paypal"
                  onClick={() => handleSelectGateway('paypal')}
                  className="w-full p-4 rounded-2xl bg-surface-container border border-secondary/30 hover:border-secondary hover:bg-secondary/10 text-left transition-all flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="font-serif text-xl font-semibold text-on-surface block">
                        VIA PAYPAL ({paypalSpec.chargeCurrency})
                      </span>
                      <span className="text-xs text-on-surface-variant block">
                        PayPal Checkout · {paypalSpec.chargeAmountString} {paypalSpec.chargeCurrency} pre-filled
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif text-lg font-bold text-secondary tabular-nums block">
                      {formatCurrencyAmount(paypalSpec.chargeAmount, paypalSpec.chargeCurrency, billingPeriod)}
                    </span>
                    <span className="text-[11px] text-secondary font-semibold inline-flex items-center gap-1">
                      <span>Open Page</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              )}

              {allowedGateways.includes('card') && (
                <button
                  type="button"
                  data-testid="modal-gw-card"
                  onClick={() => handleSelectGateway('card')}
                  className="w-full p-4 rounded-2xl bg-surface-container border border-primary/25 hover:border-primary hover:bg-primary/10 text-left transition-all flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
                      <CreditCard className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="font-serif text-xl font-semibold text-on-surface block">
                        DIRECT CARD → PAYPAL
                      </span>
                      <span className="text-xs text-on-surface-variant block">
                        Enter Debit/Credit Card on website · Settles in AtmaSaadhaan PayPal
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif text-lg font-bold text-primary tabular-nums block">
                      {formatCurrencyAmount(paypalSpec.chargeAmount, paypalSpec.chargeCurrency)}
                    </span>
                    <span className="text-[11px] text-primary font-semibold inline-flex items-center gap-1">
                      <span>Pay by Card</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              )}

              {allowedGateways.includes('wise') && (
                <button
                  type="button"
                  data-testid="modal-gw-wise"
                  onClick={() => handleSelectGateway('wise')}
                  className="w-full p-4 rounded-2xl bg-surface-container border border-tertiary/30 hover:border-tertiary hover:bg-tertiary/10 text-left transition-all flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-xl bg-tertiary/15 text-tertiary flex items-center justify-center shrink-0">
                      <Landmark className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="font-serif text-xl font-semibold text-on-surface block">
                        VIA WISE ({wiseSpec.wiseCurrency})
                      </span>
                      <span className="text-xs text-on-surface-variant block">
                        Global Bank Transfer · Low FX · {wiseSpec.wiseAmount} {wiseSpec.wiseCurrency} pre-filled
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif text-lg font-bold text-tertiary tabular-nums block">
                      {formatCurrencyAmount(wiseSpec.wiseAmount, wiseSpec.wiseCurrency)}
                    </span>
                    <span className="text-[11px] text-tertiary font-semibold inline-flex items-center gap-1">
                      <span>Open Page</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              )}

              {allowedGateways.includes('emi') && (
                <button
                  type="button"
                  data-testid="modal-gw-emi"
                  onClick={() => handleSelectGateway('emi')}
                  className="w-full p-4 rounded-2xl bg-surface-container border border-tertiary/25 hover:border-tertiary hover:bg-tertiary/10 text-left transition-all flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-xl bg-tertiary/15 text-tertiary flex items-center justify-center shrink-0">
                      <CalendarClock className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="font-serif text-xl font-semibold text-on-surface block">
                        EMI OPTIONS
                      </span>
                      <span className="text-xs text-on-surface-variant block">
                        {activeCurrency === 'INR'
                          ? 'Course-duration installments via UPI'
                          : 'Course-duration installments via PayPal / eligible Wise payments'}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-serif text-lg font-bold text-tertiary tabular-nums block">
                      {formatCurrencyAmount(
                        ZERO_DECIMAL_CURRENCIES.has(activeCurrency)
                          ? Math.round(displayFinalLocal / 3)
                          : Math.round((displayFinalLocal / 3) * 100) / 100,
                        activeCurrency
                      )}
                      /mo
                    </span>
                    <span className="text-[11px] text-tertiary font-semibold inline-flex items-center gap-1">
                      <span>View Plans</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
