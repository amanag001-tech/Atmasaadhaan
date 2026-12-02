import { convertInrToUsd, getUsdToInrRate } from './pricing';
import { validateEmailAddressStrict } from './emailValidation';

export const CORPORATE_MIN_DAYS = 3;
export const CORPORATE_MAX_DAYS = 21;
export const CORPORATE_STEP_HEADCOUNT = 10;
export const CORPORATE_STEP_HIKE_RATE = 0.5; // +50% hike for every additional 10 employees

export type CorporatePracticeId =
  | 'yoga'
  | 'pranayama'
  | 'meditation'
  | 'sound-healing'
  | 'reiki'
  | 'chakra-healing'
  | 'yoga-nidra'
  | 'kundalini-awakening';

export type CorporateDeliveryMode = 'Online' | 'Offline' | 'Hybrid';

export type CorporateSessionDuration = '60–90 mins' | 'Half-day' | 'Full-day';

export type CorporateTeamTierId =
  | '1-10'
  | '11-20'
  | '21-30'
  | '31-40'
  | '41-50'
  | '51-60'
  | '61-plus';

export interface CorporatePracticeOption {
  id: CorporatePracticeId;
  label: string;
  tagline: string;
  /** Daily corporate group facilitation base rate in INR for up to 10 employees (Online, 60–90 mins) */
  dailyBaseInr: number;
  /** Reference 1-on-1 fee in USD for transparency */
  singleSessionRefUsd: number;
  solves: string;
}

export const CORPORATE_PRACTICES: CorporatePracticeOption[] = [
  {
    id: 'yoga',
    label: 'Yoga',
    tagline: 'Desk-ergonomic Hatha postures, spinal decompression & mobility',
    dailyBaseInr: 2800,
    singleSessionRefUsd: 32,
    solves: 'Relieves cervical/lumbar desk stiffness, postural fatigue & low daytime vitality.',
  },
  {
    id: 'pranayama',
    label: 'Pranayama',
    tagline: 'Nadi Shodhana, Bhramari & Swar Vigyan breath regulation',
    dailyBaseInr: 2800,
    singleSessionRefUsd: 32,
    solves: 'Down-regulates sympathetic cortisol spikes, afternoon brain fog & nervous restlessness.',
  },
  {
    id: 'meditation',
    label: 'Meditation',
    tagline: 'Dhyana, Pratyahara & witness-awareness mental clarity training',
    dailyBaseInr: 2800,
    singleSessionRefUsd: 32,
    solves: 'Dissolves overthinking, decision fatigue, meeting scatter & emotional reactivity.',
  },
  {
    id: 'sound-healing',
    label: 'Sound Healing',
    tagline: '7-metal Himalayan singing bowls & Nada acoustic reset',
    dailyBaseInr: 4000,
    singleSessionRefUsd: 55,
    solves: 'Releases deep somatic tension, insomnia & sensory burnout through vagal calming.',
  },
  {
    id: 'reiki',
    label: 'Reiki',
    tagline: 'Usui & Pranic energy balancing for team harmony & vitality',
    dailyBaseInr: 3400,
    singleSessionRefUsd: 38,
    solves: 'Clears chronic exhaustion, subtle emotional heaviness & interpersonal friction.',
  },
  {
    id: 'chakra-healing',
    label: 'Chakra Healing',
    tagline: '7-center diagnostic balancing, Bija resonance & grounding',
    dailyBaseInr: 3600,
    singleSessionRefUsd: 45,
    solves: 'Restores grounded confidence, heart-centered teamwork & clear communication.',
  },
  {
    id: 'yoga-nidra',
    label: 'Yoga Nidra',
    tagline: 'Conscious yogic sleep & Sankalpa neural restoration',
    dailyBaseInr: 3000,
    singleSessionRefUsd: 32,
    solves: 'Repairs sleep debt, post-deadline exhaustion & subconscious anxiety loops.',
  },
  {
    id: 'kundalini-awakening',
    label: 'Kundalini Awakening',
    tagline: 'Disciplined Kriya, Bandha & Sushumna resilience for leadership',
    dailyBaseInr: 4400,
    singleSessionRefUsd: 62,
    solves: 'Elevates executive composure, stagnant creative drive & high-pressure endurance.',
  },
];

export interface CorporateProblemItem {
  id: string;
  problemTitle: string;
  workplaceSymptoms: string;
  recommendedPractices: string;
  howItSolves: string;
}

export const CORPORATE_PROBLEMS_SOLVED: CorporateProblemItem[] = [
  {
    id: 'stress-burnout',
    problemTitle: 'Chronic Stress, Deadline Burnout & High Attrition',
    workplaceSymptoms:
      'Persistent cortisol elevation, emotional exhaustion after sprints, Sunday dread, and quiet quitting across high-output teams.',
    recommendedPractices: 'Pranayama · Meditation · Yoga Nidra',
    howItSolves:
      'Guided breath-ratio regulation (Anulom Vilom & Bhramari) paired with 25-minute Yoga Nidra activates parasympathetic recovery within the first 3 days, measurably lowering nervous-system overload without losing sharpness.',
  },
  {
    id: 'sleep-fatigue',
    problemTitle: 'Sleep Disruption, Insomnia & Afternoon Energy Crashes',
    workplaceSymptoms:
      'Racing thoughts late at night, dependence on caffeine to sustain mid-day output, and groggy morning stand-ups across global time zones.',
    recommendedPractices: 'Yoga Nidra · Sound Healing · Pranayama',
    howItSolves:
      'Himalayan 7-metal Sound Healing and delta-wave Yoga Nidra shift hyper-alert brainwaves into restorative deep rest, re-establishing natural sleep cycles over 7–21 day cohorts.',
  },
  {
    id: 'focus-overload',
    problemTitle: 'Lack of Focus, Cognitive Scatter & Decision Fatigue',
    workplaceSymptoms:
      'Context-switching overload across Slack/email/meetings, shallow work habits, and sluggish analytical decision-making by leadership.',
    recommendedPractices: 'Meditation · Swar Vigyan Breath · Yoga',
    howItSolves:
      'Dharana concentration protocols, Trataka gaze steadiness, and nostril-balance awareness train sustained single-pointed attention and calmer cognitive processing under tight quarters.',
  },
  {
    id: 'emotional-imbalance',
    problemTitle: 'Emotional Imbalance, Reactivity & Workplace Anxiety',
    workplaceSymptoms:
      'Sudden irritability during code or client reviews, suppressed frustration, and difficulty maintaining composure during restructures or peak cycles.',
    recommendedPractices: 'Chakra Healing · Reiki · Meditation',
    howItSolves:
      'Pranic clearing, heart-and-solar-plexus chakra balancing, and Sakshi Bhava (witness consciousness) help employees pause between trigger and response rather than reacting impulsively.',
  },
  {
    id: 'team-conflicts',
    problemTitle: 'Team Friction, Silos & Psychological Fatigue',
    workplaceSymptoms:
      'Misaligned cross-functional communication, defensive meetings, low trust in hybrid/remote setups, and declining morale.',
    recommendedPractices: 'Reiki · Sound Healing · Group Meditation',
    howItSolves:
      'Shared synchronous calm in live group sound baths and collective meditation dissolves subtle interpersonal defensiveness, building calmer listening, empathy, and cohesive teamwork.',
  },
  {
    id: 'posture-pain',
    problemTitle: 'Sedentary Posture, Neck/Back Stiffness & Eye Strain',
    workplaceSymptoms:
      'Tech-neck, lower-back compression from 8–10 hour desk days, shallow chest breathing, and recurring headaches.',
    recommendedPractices: 'Yoga · Pranayama · Yoga Nidra',
    howItSolves:
      'Targeted chair-friendly and mat-based Hatha spinal decompression sequences open shoulders, hips, and thoracic ribcage while retraining diaphragmatic posture awareness.',
  },
  {
    id: 'leadership-stagnation',
    problemTitle: 'Leadership Burnout & Creative / Strategic Stagnation',
    workplaceSymptoms:
      'Founders, VPs, and managers carrying invisible pressure, losing intuitive clarity and strategic vision under constant operational noise.',
    recommendedPractices: 'Kundalini Awakening · Chakra Healing · Meditation',
    howItSolves:
      'Supervised Kundalini Kriya, Bandha energy containment, and higher-center clarity work revitalize pranic stamina and cultivate unshakeable inner steadiness for senior leaders.',
  },
];

export const CORPORATE_BENEFITS: { title: string; detail: string }[] = [
  {
    title: 'Measurable Stress & Burnout Reduction',
    detail:
      'Practical daily breathwork and nervous-system resets employees can use right at their desk before high-stakes client or leadership reviews.',
  },
  {
    title: 'Sustained Focus & Calm Productivity',
    detail:
      'Replaces caffeine-driven spikes with clear mental stamina, deeper sleep quality, and sharper analytical decision-making across shifts.',
  },
  {
    title: 'Stronger Team Harmony & Retention',
    detail:
      'Shared 3–21 day guided experiences build emotional maturity, calmer conflict resolution, and deeper organizational belonging.',
  },
  {
    title: 'Fair, Transparent Bracket Pricing',
    detail:
      'Realistic institute pricing for up to 10 employees, scaling cleanly by +50% per added 10 employees—normal fee Online, with on-site Travel, extra luggage, F&B & hospitality extra for Offline.',
  },
];

export const CORPORATE_TEAM_TIERS: {
  id: CorporateTeamTierId;
  label: string;
  rangeHint: string;
  multiplier: number;
  representativeEmployees: number;
}[] = [
  {
    id: '1-10',
    label: '1 – 10 Employees',
    rangeHint: 'Base Fee (1.0x)',
    multiplier: 1.0,
    representativeEmployees: 10,
  },
  {
    id: '11-20',
    label: '11 – 20 Employees',
    rangeHint: '+50% Step Hike (1.5x)',
    multiplier: 1.5,
    representativeEmployees: 20,
  },
  {
    id: '21-30',
    label: '21 – 30 Employees',
    rangeHint: '+100% / +2 Steps (2.0x)',
    multiplier: 2.0,
    representativeEmployees: 30,
  },
  {
    id: '31-40',
    label: '31 – 40 Employees',
    rangeHint: '+150% / +3 Steps (2.5x)',
    multiplier: 2.5,
    representativeEmployees: 40,
  },
  {
    id: '41-50',
    label: '41 – 50 Employees',
    rangeHint: '+200% / +4 Steps (3.0x)',
    multiplier: 3.0,
    representativeEmployees: 50,
  },
  {
    id: '51-60',
    label: '51 – 60 Employees',
    rangeHint: '+250% / +5 Steps (3.5x)',
    multiplier: 3.5,
    representativeEmployees: 60,
  },
  {
    id: '61-plus',
    label: '61+ Employees (+50% per 10)',
    rangeHint: 'Scales +50% every 10 people',
    multiplier: 4.0,
    representativeEmployees: 70,
  },
];

export const OFFLINE_LOGISTICS_NOTE =
  'Travel for 1 with extra luggage, F&B extra, and hospitality extra (arranged or reimbursed at actuals by the organization).';

export const CORPORATE_MODE_OPTIONS: {
  id: CorporateDeliveryMode;
  label: string;
  subtitle: string;
  multiplier: number;
  logisticsNotice: string;
}[] = [
  {
    id: 'Online',
    label: 'Online (Live Zoom) — Normal Fee',
    subtitle: 'Standard program fee · Global remote & multi-office teams',
    multiplier: 1.0,
    logisticsNotice: 'Normal online program fee (no travel, luggage, F&B, or hospitality extras).',
  },
  {
    id: 'Hybrid',
    label: 'Hybrid (Office + Zoom) — +15% + On-Site Extras',
    subtitle: 'Higher facilitation fee · Travel for 1 (extra luggage), F&B & hospitality extra',
    multiplier: 1.15,
    logisticsNotice: OFFLINE_LOGISTICS_NOTE,
  },
  {
    id: 'Offline',
    label: 'Offline (On-Site Corporate) — +25% + Travel/F&B/Hospitality Extra',
    subtitle: 'Higher on-site fee · Travel for 1 (extra luggage), F&B & hospitality extra',
    multiplier: 1.25,
    logisticsNotice: OFFLINE_LOGISTICS_NOTE,
  },
];

export const CORPORATE_DURATION_OPTIONS: {
  id: CorporateSessionDuration;
  label: string;
  subtitle: string;
  multiplier: number;
}[] = [
  {
    id: '60–90 mins',
    label: '60–90 mins / day',
    subtitle: 'Daily energizing or evening reset',
    multiplier: 1.0,
  },
  {
    id: 'Half-day',
    label: 'Half-day (3 hrs / day)',
    subtitle: 'Deep team workshop & guided immersion',
    multiplier: 1.4,
  },
  {
    id: 'Full-day',
    label: 'Full-day (6 hrs / day)',
    subtitle: 'Complete corporate wellness retreat format',
    multiplier: 1.85,
  },
];

export const CORPORATE_INDUSTRY_OPTIONS = [
  'Information Technology / Software',
  'Banking, Finance & Consulting',
  'Healthcare & Pharmaceuticals',
  'Manufacturing & Engineering',
  'E-Commerce, Media & Design',
  'Education & EdTech',
  'Legal, Logistics & Real Estate',
  'Other Corporate Organization',
] as const;

export const CORPORATE_AGE_GROUP_OPTIONS = [
  '21 – 30 years (Early-Career Teams)',
  '25 – 40 years (Core Professionals & Managers)',
  '35 – 55 years (Senior & Executive Leadership)',
  'Mixed / All Age Groups (21 – 60 years)',
] as const;

export const CORPORATE_CHALLENGES_OPTIONS = [
  'Stress & burnout',
  'Sleep issues',
  'Lack of focus',
  'Emotional imbalance',
  'Team conflicts',
  'Neck / back stiffness & sedentary fatigue',
  'Leadership pressure & decision fatigue',
  'Other',
] as const;

export const CORPORATE_OUTCOMES_OPTIONS = [
  'Reduce stress',
  'Improve productivity',
  'Better team performance',
  'Employee well-being',
  'Leadership development',
] as const;

export const CORPORATE_CONFIRMATION_MESSAGE =
  'Thank you for your interest in AtmaSaadhaan. Our team will connect with you shortly to understand your requirements and design a customized corporate wellness program for your organization.';

export interface CorporateProgramConfig {
  days: number;
  practices: CorporatePracticeId[];
  mode: CorporateDeliveryMode;
  sessionDuration: CorporateSessionDuration;
  teamTier: CorporateTeamTierId;
  participatingCount?: number;
}

export interface CorporateProgramPricingBreakdown {
  clampedDays: number;
  practicesCount: number;
  headcount: number;
  bracketLabel: string;
  extraBrackets: number;
  stepHikePercent: number;
  dailyBaseInr: number;
  dailyBaseUsd: number;
  baseTenEmployeeInr: number;
  durationDiscountPercent: number;
  modeMultiplier: number;
  sessionDurationMultiplier: number;
  teamMultiplier: number;
  includesExtraLogistics: boolean;
  logisticsNotice: string;
  totalUsd: number;
  totalInr: number;
  perDayUsd: number;
  perDayInr: number;
  perEmployeePerDayUsd: number;
  perEmployeePerDayInr: number;
}

export function clampCorporateDays(days: number): number {
  const num = Math.round(Number(days) || CORPORATE_MIN_DAYS);
  return Math.min(CORPORATE_MAX_DAYS, Math.max(CORPORATE_MIN_DAYS, num));
}

export function resolveTeamTierFromCount(count: number): CorporateTeamTierId {
  const clean = Math.max(1, Math.round(Number(count) || 1));
  if (clean <= 10) return '1-10';
  if (clean <= 20) return '11-20';
  if (clean <= 30) return '21-30';
  if (clean <= 40) return '31-40';
  if (clean <= 50) return '41-50';
  if (clean <= 60) return '51-60';
  return '61-plus';
}

export function calculateTeamBracketMultiplier(participatingCount: number): {
  headcount: number;
  extraBrackets: number;
  stepHikePercent: number;
  teamMultiplier: number;
  bracketLabel: string;
} {
  const headcount = Math.max(1, Math.round(Number(participatingCount) || 10));
  const extraBrackets = Math.max(
    0,
    Math.ceil(headcount / CORPORATE_STEP_HEADCOUNT) - 1
  );
  const teamMultiplier = 1 + CORPORATE_STEP_HIKE_RATE * extraBrackets;
  const bracketStart = extraBrackets * CORPORATE_STEP_HEADCOUNT + 1;
  const bracketEnd = (extraBrackets + 1) * CORPORATE_STEP_HEADCOUNT;
  return {
    headcount,
    extraBrackets,
    stepHikePercent: extraBrackets * 50,
    teamMultiplier,
    bracketLabel: `${bracketStart}–${bracketEnd} Employees`,
  };
}

/**
 * Computes realistic corporate wellness fees aligned with institute benchmarks:
 * - Minimum 3 days, Maximum 21 days
 * - Base fee applies to 1–10 participating employees; every added 10 employees increases fee by +50% of base (1.0x -> 1.5x -> 2.0x -> 2.5x...)
 * - Online carries standard normal fee (1.0x); Hybrid (+15%) & Offline (+25%) carry higher facilitation rates plus Travel for 1 with extra luggage, F&B extra & hospitality extra
 */
export function calculateCorporateProgramFee(
  config: CorporateProgramConfig,
  rate: number = getUsdToInrRate()
): CorporateProgramPricingBreakdown {
  const clampedDays = clampCorporateDays(config.days);
  const selectedOptions = CORPORATE_PRACTICES.filter((p) =>
    config.practices.includes(p.id)
  );
  const effectiveOptions =
    selectedOptions.length > 0 ? selectedOptions : [CORPORATE_PRACTICES[0]];

  const sortedRates = [...effectiveOptions]
    .map((p) => p.dailyBaseInr)
    .sort((a, b) => b - a);
  const primaryDailyInr = sortedRates[0];
  const addonDailyInr = sortedRates
    .slice(1)
    .reduce((sum, val) => sum + val * 0.12, 0);
  const dailyBaseInr = Math.round(primaryDailyInr + addonDailyInr);
  const dailyBaseUsd = Math.max(1, convertInrToUsd(dailyBaseInr, rate));

  const durationDiscountPercent =
    clampedDays >= 14 ? 15 : clampedDays >= 7 ? 8 : 0;
  const durationFactor = 1 - durationDiscountPercent / 100;

  const modeMeta =
    CORPORATE_MODE_OPTIONS.find((m) => m.id === config.mode) ||
    CORPORATE_MODE_OPTIONS[0];
  const durationMeta =
    CORPORATE_DURATION_OPTIONS.find((d) => d.id === config.sessionDuration) ||
    CORPORATE_DURATION_OPTIONS[0];
  const tierMeta =
    CORPORATE_TEAM_TIERS.find((t) => t.id === config.teamTier) ||
    CORPORATE_TEAM_TIERS[0];

  const resolvedHeadcount =
    Number.isFinite(Number(config.participatingCount)) &&
    Number(config.participatingCount) > 0
      ? Number(config.participatingCount)
      : tierMeta.representativeEmployees;

  const bracket = calculateTeamBracketMultiplier(resolvedHeadcount);

  const rawBaseTenInr =
    dailyBaseInr *
    clampedDays *
    durationFactor *
    modeMeta.multiplier *
    durationMeta.multiplier;

  // Round 10-employee base to clean ₹100 so +50% step hikes stay transparent and exact
  const baseTenEmployeeInr = Math.max(
    3000,
    Math.round(rawBaseTenInr / 100) * 100
  );

  const totalInr = Math.round(baseTenEmployeeInr * bracket.teamMultiplier);
  const totalUsd = Math.max(35, convertInrToUsd(totalInr, rate));

  const perDayInr = Math.max(1, Math.round(totalInr / clampedDays));
  const perDayUsd = Math.max(1, convertInrToUsd(perDayInr, rate));

  const perEmployeePerDayInr = Math.max(
    1,
    Math.round(perDayInr / bracket.headcount)
  );
  const perEmployeePerDayUsd = Number(
    (perDayUsd / bracket.headcount).toFixed(2)
  );

  const includesExtraLogistics = config.mode !== 'Online';

  return {
    clampedDays,
    practicesCount: effectiveOptions.length,
    headcount: bracket.headcount,
    bracketLabel: bracket.bracketLabel,
    extraBrackets: bracket.extraBrackets,
    stepHikePercent: bracket.stepHikePercent,
    dailyBaseInr,
    dailyBaseUsd,
    baseTenEmployeeInr,
    durationDiscountPercent,
    modeMultiplier: modeMeta.multiplier,
    sessionDurationMultiplier: durationMeta.multiplier,
    teamMultiplier: bracket.teamMultiplier,
    includesExtraLogistics,
    logisticsNotice: modeMeta.logisticsNotice,
    totalUsd,
    totalInr,
    perDayUsd,
    perDayInr,
    perEmployeePerDayUsd,
    perEmployeePerDayInr,
  };
}

export interface CorporateRegistrationFormInput {
  corporateOnlyConfirmed: boolean;
  companyName: string;
  industryType: string;
  companyAddress: string;
  cityCountry: string;
  contactPerson: string;
  designation: string;
  email: string;
  phone: string;
  totalEmployees: string;
  participatingEmployees: string;
  employeeAgeGroup: string;
  days: number;
  practices: CorporatePracticeId[];
  needConsultation: boolean;
  preferredMode: CorporateDeliveryMode;
  preferredSessionDuration: CorporateSessionDuration;
  preferredDate: string;
  challenges: string[];
  otherChallengeNote: string;
  expectedOutcomes: string[];
  specificRequirements: string;
}

export function createInitialCorporateFormState(
  overrides?: Partial<CorporateRegistrationFormInput>
): CorporateRegistrationFormInput {
  return {
    corporateOnlyConfirmed: false,
    companyName: '',
    industryType: '',
    companyAddress: '',
    cityCountry: '',
    contactPerson: '',
    designation: '',
    email: '',
    phone: '',
    totalEmployees: '',
    participatingEmployees: '10',
    employeeAgeGroup: CORPORATE_AGE_GROUP_OPTIONS[3],
    days: 7,
    practices: ['yoga', 'pranayama', 'meditation'],
    needConsultation: false,
    preferredMode: 'Online',
    preferredSessionDuration: '60–90 mins',
    preferredDate: '',
    challenges: ['Stress & burnout'],
    otherChallengeNote: '',
    expectedOutcomes: ['Reduce stress', 'Employee well-being'],
    specificRequirements: '',
    ...overrides,
  };
}

export function validateCorporateRegistrationForm(
  form: CorporateRegistrationFormInput
): string | null {
  if (!form.corporateOnlyConfirmed) {
    return 'Please confirm that this registration is on behalf of a Corporate Company / Organization for its employees.';
  }
  if (!form.companyName.trim()) {
    return 'Please enter your Company Name.';
  }
  if (!form.industryType.trim()) {
    return 'Please specify your Industry Type.';
  }
  if (!form.companyAddress.trim()) {
    return 'Please enter your Company Address.';
  }
  if (!form.cityCountry.trim()) {
    return 'Please enter your City & Country.';
  }
  if (!form.contactPerson.trim()) {
    return 'Please enter the Contact Person full name.';
  }
  if (!form.designation.trim()) {
    return 'Please enter the Contact Person Designation.';
  }
  const emailCheck = validateEmailAddressStrict(form.email);
  if (!emailCheck.valid) {
    return (
      emailCheck.error ||
      'Please check your Corporate Email Address — the email entered looks invalid.'
    );
  }
  const totalEmp = Number(form.totalEmployees);
  const partEmp = Number(form.participatingEmployees);
  if (!Number.isFinite(totalEmp) || totalEmp < 1) {
    return 'Please enter Total Number of Employees.';
  }
  if (!Number.isFinite(partEmp) || partEmp < 1) {
    return 'Please enter Number of Employees Participating.';
  }
  if (!form.employeeAgeGroup.trim()) {
    return 'Please select or enter Employee Age Group.';
  }
  if (form.days < CORPORATE_MIN_DAYS || form.days > CORPORATE_MAX_DAYS) {
    return `Corporate program duration must be between ${CORPORATE_MIN_DAYS} and ${CORPORATE_MAX_DAYS} days.`;
  }
  if (form.practices.length === 0 && !form.needConsultation) {
    return 'Please select at least one wellness modality (or check Consultation Needed).';
  }
  if (!form.preferredDate.trim()) {
    return 'Please choose a Preferred Start Date.';
  }
  if (form.challenges.length === 0) {
    return 'Please select at least one challenge your employees are facing.';
  }
  if (form.challenges.includes('Other') && !form.otherChallengeNote.trim()) {
    return 'Please describe the "Other" employee challenge in the text field.';
  }
  if (form.expectedOutcomes.length === 0) {
    return 'Please select at least one expected outcome for your organization.';
  }
  if (!form.specificRequirements.trim()) {
    return 'Please enter any specific requirements or notes (or write "None" if no special instructions).';
  }
  return null;
}

export function formatCorporateRegistrationNotes(
  form: CorporateRegistrationFormInput,
  pricing: CorporateProgramPricingBreakdown
): string {
  const practiceLabels = CORPORATE_PRACTICES.filter((p) =>
    form.practices.includes(p.id)
  ).map((p) => p.label);

  const lines = [
    `[AtmaSaadhaan Corporate Wellness Program — Corporate Employees Only]`,
    `Company: ${form.companyName.trim()} (${form.industryType.trim()})`,
    `Address: ${form.companyAddress.trim()} | City/Country: ${form.cityCountry.trim()}`,
    `Contact: ${form.contactPerson.trim()} — ${form.designation.trim()}`,
    `Team Size: ${form.participatingEmployees.trim()} participating (${pricing.bracketLabel}, ${pricing.teamMultiplier}x rate) out of ${form.totalEmployees.trim()} total (Age Group: ${form.employeeAgeGroup.trim()})`,
    `Program Design: ${pricing.clampedDays} Days (${form.preferredSessionDuration}, ${form.preferredMode})`,
    `Delivery & Logistics Terms: ${pricing.logisticsNotice}`,
    `Selected Modalities: ${practiceLabels.join(', ')}${form.needConsultation ? ' + Need Consultation' : ''}`,
    `Preferred Start Date: ${form.preferredDate}`,
    `Challenges Faced: ${form.challenges.join(', ')}${form.otherChallengeNote.trim() ? ` (${form.otherChallengeNote.trim()})` : ''}`,
    `Expected Outcomes: ${form.expectedOutcomes.join(', ')}`,
    `Calculated Program Fee: ₹${pricing.totalInr.toLocaleString('en-IN')} / $${pricing.totalUsd.toLocaleString('en-US')} USD (Base 1–10 employee fee: ₹${pricing.baseTenEmployeeInr.toLocaleString('en-IN')}; +${pricing.stepHikePercent}% team bracket step; ${pricing.durationDiscountPercent}% multi-day continuity)`,
    `Specific Requirements: ${form.specificRequirements.trim()}`,
  ];
  return lines.join('\n');
}
