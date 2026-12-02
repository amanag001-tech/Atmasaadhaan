export const SUNDAY_SESSION_META = {
  title: 'AtmaSaadhaan — Sunday Shakti Sadhana',
  sessionName: 'Sunday Kundalini Activation & Chakra Sadhana',
  frequency: 'Every Sunday · 6:30 PM IST',
  format: 'Over Zoom (or In-Person Kolkata)',
  duration: '91–120 Mins',
  contribution: 'Donation based (Energy Exchange Required)',
} as const;

export const SUNDAY_GENDER_OPTIONS = [
  'Male',
  'Female',
  'Prefer not to say',
] as const;

export const SUNDAY_HEARD_ABOUT_OPTIONS = [
  'YouTube',
  'Instagram',
  'WhatsApp',
  'Friend',
  'Existing student',
  'Website',
  'Other',
] as const;

export const SUNDAY_PRIOR_PRACTICES_OPTIONS = [
  'Yoga',
  'Meditation',
  'Pranayama',
  'Kundalini practices',
  'Chakra meditation',
  'Reiki',
  'Sound healing',
  'Other',
  'None',
] as const;

export const SUNDAY_INTENTION_OPTIONS = [
  'Meditation & inner stillness',
  'Spiritual growth',
  'Self-awareness',
  'Chakra awareness',
  'Energy awareness',
  'Relaxation',
  'Personal transformation',
  'Curiosity / exploration',
  'Other',
] as const;

export const SUNDAY_HEALTH_ANSWER_OPTIONS = [
  'No',
  'Yes',
  'Prefer to discuss privately',
] as const;

export const SUNDAY_DECLARATION_STATEMENTS = [
  'I confirm that the information provided by me is accurate to the best of my knowledge.',
  'I understand that this session is a spiritual/wellness practice and is not a substitute for medical or psychological diagnosis or treatment.',
  'I understand that individual experiences during the practice may vary and that no particular physical, emotional, energetic or spiritual experience is guaranteed.',
  'I agree not to force any movement, breathing pattern or experience during the session.',
  'I understand that I may pause or discontinue my participation if I feel uncomfortable.',
  'I agree to inform the facilitator about any relevant health or safety concerns before or during the session.',
  'I have read and agree to the session guidelines.',
] as const;

export const SUNDAY_CONFIRMATION_BLESSING = {
  heading: '🙏 Your Sunday Sadhana is Registered',
  paragraphs: [
    'Thank you for registering for AtmaSaadhaan — Sunday Sadhana. Your registration has been received successfully.',
    'If you have chosen to make a voluntary contribution, please keep your payment confirmation safely with you. Session details, joining instructions, and any preparation guidelines will be shared with you through WhatsApp or email.',
    'Come with an open heart, a quiet mind and no expectations. You do not need to force an experience. You do not need to become anything. Simply be present, breathe, receive and allow the Sadhana to unfold.',
    'May this Sunday practice bring you deeper awareness, balance, inner stillness and connection with the Self.',
  ],
  closing: 'AtmaSaadhaan · The Journey Within · ॐ शान्तिः शान्तिः शान्तिः · Om Shanti Shanti Shantih 🙏',
} as const;

export interface SundaySadhanaFormInput {
  gender: string;
  dateOfBirth: string;
  cityCountry: string;
  heardAbout: string[];
  priorPractices: string[];
  primaryIntentions: string[];
  specificFocus: string;
  healthConditionStatus: string;
  medicalCareStatus: string;
  avoidMovementsStatus: string;
  healthDetailsNote: string;
  donationConfirmation: string;
  declarationsAccepted: boolean[];
}

export function createInitialSundayFormState(): SundaySadhanaFormInput {
  return {
    gender: '',
    dateOfBirth: '',
    cityCountry: '',
    heardAbout: [],
    priorPractices: [],
    primaryIntentions: [],
    specificFocus: '',
    healthConditionStatus: 'No',
    medicalCareStatus: 'No',
    avoidMovementsStatus: 'No',
    healthDetailsNote: '',
    donationConfirmation: 'Yes — Making Voluntary Energy Exchange Contribution',
    declarationsAccepted: SUNDAY_DECLARATION_STATEMENTS.map(() => false),
  };
}

export function validateSundaySadhanaForm(
  input: SundaySadhanaFormInput
): string | null {
  if (!input.gender.trim()) {
    return 'Please select your Gender.';
  }
  if (!input.dateOfBirth.trim()) {
    return 'Please enter your Date of Birth.';
  }
  if (!input.cityCountry.trim()) {
    return 'Please enter your City & Country.';
  }
  if (!input.heardAbout.length) {
    return 'Please select at least one option for how you heard about the Sunday session.';
  }
  if (!input.priorPractices.length) {
    return 'Please select at least one option under your prior Yoga / Meditation / Breathwork experience (or choose None).';
  }
  if (!input.primaryIntentions.length) {
    return 'Please select at least one primary intention for attending this Sunday session.';
  }
  if (
    !input.healthConditionStatus.trim() ||
    !input.medicalCareStatus.trim() ||
    !input.avoidMovementsStatus.trim()
  ) {
    return 'Please answer all three Health & Safety questions before continuing.';
  }
  if (!input.donationConfirmation.trim()) {
    return 'Please confirm your voluntary energy exchange intention.';
  }
  if (
    input.declarationsAccepted.length !== SUNDAY_DECLARATION_STATEMENTS.length ||
    input.declarationsAccepted.some((checked) => !checked)
  ) {
    return 'Please read and accept all 7 Participant Declaration statements to complete registration.';
  }
  return null;
}

export function formatSundaySadhanaNotes(
  input: SundaySadhanaFormInput
): string {
  const lines = [
    `Session: ${SUNDAY_SESSION_META.sessionName} (${SUNDAY_SESSION_META.duration})`,
    `Gender: ${input.gender}`,
    `Date of Birth: ${input.dateOfBirth}`,
    `City & Country: ${input.cityCountry}`,
    `Heard About Session Via: ${input.heardAbout.join(', ')}`,
    `Prior Practices: ${input.priorPractices.join(', ')}`,
    `Primary Intentions: ${input.primaryIntentions.join(', ')}`,
    `Health Condition / Limitation: ${input.healthConditionStatus}`,
    `Under Medical / Psychological Care: ${input.medicalCareStatus}`,
    `Advised to Avoid Practices / Movements: ${input.avoidMovementsStatus}`,
    `Voluntary Donation Response: ${input.donationConfirmation}`,
    `Participant Declaration: All 7 statements accepted`,
  ];

  if (input.healthDetailsNote.trim()) {
    lines.push(`Health Context Note: ${input.healthDetailsNote.trim()}`);
  }
  if (input.specificFocus.trim()) {
    lines.push(`Specific Experience / Focus: ${input.specificFocus.trim()}`);
  }

  return lines.join('\n');
}
