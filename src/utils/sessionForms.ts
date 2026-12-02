export const HEALING_SESSION_CONFIRMATION_MESSAGE =
  'Thanks for submitting your contact info!';

export const HEALING_GENDER_OPTIONS = ['Male', 'Female', 'Others'] as const;

export const HEALING_INTEREST_OPTIONS = [
  'Kundalini Activation',
  'Chakra Healing',
  'Reiki Healing',
  'Sound Healing',
  'Meditation Guidance',
  'Energy Blockage Clearing',
  'Emotional Healing',
  'Spiritual Coaching',
  'Not Sure (Please Recommend)',
] as const;

export const HEALING_PRIOR_EXPERIENCE_OPTIONS = [
  'Kundalini Practices',
  'Reiki',
  'Meditation',
  'Energy Healing',
  'Sound Healing',
  'None',
] as const;

export const HEALING_EMOTIONAL_STATE_OPTIONS = [
  'Very Calm',
  'Mostly Stable',
  'Frequently Stressed',
  'Anxious',
  'Overwhelmed',
  'Emotionally Exhausted',
] as const;

export const HEALING_CHALLENGES_OPTIONS = [
  'Anxiety',
  'Depression',
  'Panic Attacks',
  'Chronic Stress',
  'Grief',
  'Emotional Trauma',
  'Anger Issues',
  'Sleep Problems',
  'None',
] as const;

export interface HealingSessionIntakeInput {
  dateOfBirth: string;
  gender: string;
  address: string;
  timeZone: string;
  healingType: string;
  priorExperiences: string[];
  primaryReason: string;
  emotionalState: string;
  currentChallenges: string[];
  medicalConditions: string;
  medications: string;
  physicalLimitations: string;
}

export function resolveDefaultHealingTypeForSession(sessionId: string): string {
  switch (sessionId) {
    case 'personal-kundalini-awakening':
      return 'Kundalini Activation';
    case 'personal-chakra-healing':
      return 'Chakra Healing';
    case 'personal-reiki':
      return 'Reiki Healing';
    case 'personal-sound-healing':
      return 'Sound Healing';
    case 'personal-meditation':
      return 'Meditation Guidance';
    case 'personal-pranayama':
      return 'Energy Blockage Clearing';
    case 'personal-yoga-nidra':
      return 'Emotional Healing';
    case 'personal-yoga':
      return 'Spiritual Coaching';
    default:
      return 'Not Sure (Please Recommend)';
  }
}

export function createInitialHealingSessionForm(
  sessionId = 'personal-reiki'
): HealingSessionIntakeInput {
  return {
    dateOfBirth: '',
    gender: '',
    address: '',
    timeZone: 'IST (UTC+05:30)',
    healingType: resolveDefaultHealingTypeForSession(sessionId),
    priorExperiences: [],
    primaryReason: '',
    emotionalState: '',
    currentChallenges: [],
    medicalConditions: '',
    medications: '',
    physicalLimitations: '',
  };
}

export function validateHealingSessionForm(
  form: HealingSessionIntakeInput
): string | null {
  if (!form.dateOfBirth.trim()) {
    return 'Please select your Date of Birth.';
  }
  if (!form.gender.trim()) {
    return 'Please select your Gender.';
  }
  if (!form.address.trim()) {
    return 'Please enter your Address.';
  }
  if (!form.timeZone.trim()) {
    return 'Please enter your Time Zone.';
  }
  if (!form.healingType.trim()) {
    return 'Please choose which type of healing you are interested in.';
  }
  if (form.priorExperiences.length === 0) {
    return 'Please indicate whether you have experienced any healing practices before (or select None).';
  }
  if (!form.primaryReason.trim() || form.primaryReason.trim().length < 5) {
    return 'Please share the primary reason you are seeking this session.';
  }
  if (!form.emotionalState.trim()) {
    return 'Please describe your current emotional state.';
  }
  if (form.currentChallenges.length === 0) {
    return 'Please select any current challenges you are experiencing (or select None).';
  }
  if (!form.medicalConditions.trim()) {
    return 'Please answer the medical conditions field (write "None" if none).';
  }
  if (!form.medications.trim()) {
    return 'Please answer the current medications field (write "None" if not taking any).';
  }
  if (!form.physicalLimitations.trim()) {
    return 'Please answer the physical limitations field (write "None" if none).';
  }
  return null;
}

export function formatHealingSessionNotes(
  form: HealingSessionIntakeInput,
  sessionTitle: string
): string {
  return [
    `[Atmasaadhaan: One - One Healing Program Intake — ${sessionTitle}]`,
    `Date of Birth: ${form.dateOfBirth.trim()}`,
    `Gender: ${form.gender.trim()}`,
    `Address: ${form.address.trim()}`,
    `Time Zone: ${form.timeZone.trim()}`,
    `Healing Interest: ${form.healingType.trim()}`,
    `Prior Healing Experience: ${form.priorExperiences.join(', ')}`,
    `Primary Reason for Seeking Session: ${form.primaryReason.trim()}`,
    `Current Emotional State: ${form.emotionalState.trim()}`,
    `Currently Experiencing: ${form.currentChallenges.join(', ')}`,
    `Medical Conditions: ${form.medicalConditions.trim()}`,
    `Current Medications: ${form.medications.trim()}`,
    `Physical Limitations: ${form.physicalLimitations.trim()}`,
  ].join('\n');
}

export const ASTROLOGY_GENDER_OPTIONS = ['Male', 'Female', 'Others'] as const;

export const ASTROLOGY_TIME_ACCURACY_OPTIONS = [
  'Exact (Hospital / Birth Certificate Record)',
  'Approximate (±15–30 minutes)',
  'Approximate (Hour / Morning-Evening Estimate)',
] as const;

export const ASTROLOGY_MARITAL_STATUS_OPTIONS = [
  'Single',
  'Married',
  'Committed / Partnership',
  'Separated / Divorced',
  'Widowed',
  'Prefer Not to Say',
] as const;

export const ASTROLOGY_FOCUS_TOPICS = [
  'Career, Business & Finances',
  'Marriage, Relationships & Family',
  'Health, Stress & Vitality',
  'Property, Relocation & Legal',
  'Spiritual Path, Karma & Sadhana',
  'Lal-Kitab Upay & Planetary Remedies',
  'Annual Varshaphal Forecast',
] as const;

export interface AstrologyConsultationIntakeInput {
  cityCountryTimeZone: string;
  birthTimezone: string;
  utcOffsetHours: number;
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  latitude: number;
  longitude: number;
  gender: string;
  birthTimeAccuracy: string;
  maritalStatus: string;
  focusTopics: string[];
  specificQuestions: string;
}

export function createInitialAstrologyForm(): AstrologyConsultationIntakeInput {
  return {
    cityCountryTimeZone: 'Kolkata, India (IST · UTC+05:30)',
    birthTimezone: 'Asia/Kolkata',
    utcOffsetHours: 5.5,
    dateOfBirth: '',
    timeOfBirth: '',
    placeOfBirth: '',
    latitude: 22.5726,
    longitude: 88.3639,
    gender: '',
    birthTimeAccuracy: ASTROLOGY_TIME_ACCURACY_OPTIONS[0],
    maritalStatus: ASTROLOGY_MARITAL_STATUS_OPTIONS[0],
    focusTopics: ['Lal-Kitab Upay & Planetary Remedies'],
    specificQuestions: '',
  };
}

export function validateAstrologyForm(
  form: AstrologyConsultationIntakeInput
): string | null {
  if (!form.cityCountryTimeZone.trim()) {
    return 'Please enter your City / Country & Time Zone.';
  }
  if (!form.dateOfBirth.trim()) {
    return 'Please enter your Date of Birth.';
  }
  if (!form.timeOfBirth.trim()) {
    return 'Please enter your Exact Time of Birth.';
  }
  if (!form.placeOfBirth.trim()) {
    return 'Please enter your Place of Birth.';
  }
  if (!form.gender.trim()) {
    return 'Please select your Gender.';
  }
  if (form.focusTopics.length === 0) {
    return 'Please select at least one astrology consultation focus area.';
  }
  if (!form.specificQuestions.trim()) {
    return 'Please share your key questions or life context for the astrologer.';
  }
  return null;
}

export function formatAstrologyIntakeNotes(
  form: AstrologyConsultationIntakeInput,
  chartEmailSummary: string
): string {
  const lines = [
    `[Lal-Kitab & Vedic Astrology Consultation Intake]`,
    `Current City / Country & Time Zone: ${form.cityCountryTimeZone.trim()} (UTC${
      form.utcOffsetHours >= 0 ? '+' : ''
    }${form.utcOffsetHours})`,
    `Date of Birth: ${form.dateOfBirth.trim()}`,
    `Exact Time of Birth: ${form.timeOfBirth.trim()} (${form.birthTimeAccuracy})`,
    `Place of Birth: ${form.placeOfBirth.trim()} [Lat ${form.latitude.toFixed(
      4
    )}°, Lon ${form.longitude.toFixed(4)}° · ${form.birthTimezone || 'Custom'} · UTC${
      form.utcOffsetHours >= 0 ? '+' : ''
    }${form.utcOffsetHours}]`,
    `Gender: ${form.gender.trim()} | Life Stage / Marital Status: ${form.maritalStatus}`,
    `Consultation Focus Areas: ${form.focusTopics.join(', ')}`,
    `Specific Questions / Context: ${form.specificQuestions.trim()}`,
    '',
    chartEmailSummary,
  ];
  return lines.join('\n');
}
