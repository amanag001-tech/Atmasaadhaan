import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createInitialAstrologyForm,
  createInitialHealingSessionForm,
  formatAstrologyIntakeNotes,
  formatHealingSessionNotes,
  HEALING_CHALLENGES_OPTIONS,
  HEALING_EMOTIONAL_STATE_OPTIONS,
  HEALING_INTEREST_OPTIONS,
  HEALING_PRIOR_EXPERIENCE_OPTIONS,
  resolveDefaultHealingTypeForSession,
  validateAstrologyForm,
  validateHealingSessionForm,
} from './sessionForms';

test('1-on-1 Healing form maps all Google Form options and validates required fields', () => {
  assert.ok(HEALING_INTEREST_OPTIONS.includes('Reiki Healing'));
  assert.ok(HEALING_INTEREST_OPTIONS.includes('Kundalini Activation'));
  assert.ok(HEALING_PRIOR_EXPERIENCE_OPTIONS.includes('None'));
  assert.ok(HEALING_EMOTIONAL_STATE_OPTIONS.includes('Frequently Stressed'));
  assert.ok(HEALING_CHALLENGES_OPTIONS.includes('Sleep Problems'));

  assert.equal(resolveDefaultHealingTypeForSession('personal-reiki'), 'Reiki Healing');
  assert.equal(
    resolveDefaultHealingTypeForSession('personal-kundalini-awakening'),
    'Kundalini Activation'
  );

  const empty = createInitialHealingSessionForm('personal-sound-healing');
  assert.equal(empty.healingType, 'Sound Healing');
  assert.ok(validateHealingSessionForm(empty));

  const valid = {
    ...empty,
    dateOfBirth: '1991-06-15',
    gender: 'Female',
    address: '12B Park Street, Kolkata',
    timeZone: 'IST (UTC+05:30)',
    priorExperiences: ['Meditation', 'Reiki'],
    primaryReason: 'Seeking nervous system balance and deeper sound healing rest.',
    emotionalState: 'Frequently Stressed',
    currentChallenges: ['Anxiety', 'Sleep Problems'],
    medicalConditions: 'None',
    medications: 'None',
    physicalLimitations: 'Mild lower back stiffness',
  };
  assert.equal(validateHealingSessionForm(valid), null);

  const formatted = formatHealingSessionNotes(valid, '1-on-1 Sound Healing');
  assert.match(formatted, /Sound Healing/);
  assert.match(formatted, /Frequently Stressed/);
  assert.match(formatted, /Sleep Problems/);
  assert.match(formatted, /Mild lower back stiffness/);
});

test('Astrology consultation form validates birth fields and embeds chart summary for email delivery', () => {
  const empty = createInitialAstrologyForm();
  assert.ok(validateAstrologyForm(empty));

  const valid = {
    ...empty,
    cityCountryTimeZone: 'Mumbai, India · IST (UTC+05:30)',
    dateOfBirth: '1990-08-15',
    timeOfBirth: '14:35',
    placeOfBirth: 'Kolkata, India',
    gender: 'Male',
    focusTopics: [
      'Career, Business & Finances',
      'Lal-Kitab Upay & Planetary Remedies',
    ],
    specificQuestions: 'Guidance on career transition and Rahu Mahadasha.',
  };

  assert.equal(validateAstrologyForm(valid), null);

  const emailNotes = formatAstrologyIntakeNotes(
    valid,
    '[BIRTH CHART REPORT]\nVedic Lagna: Scorpio\nLal-Kitab Sun in House 10\nWestern Sun: Leo'
  );
  assert.match(emailNotes, /1990-08-15/);
  assert.match(emailNotes, /14:35/);
  assert.match(emailNotes, /Kolkata, India/);
  assert.match(emailNotes, /Vedic Lagna: Scorpio/);
  assert.match(emailNotes, /Lal-Kitab Sun in House 10/);
  assert.match(emailNotes, /Western Sun: Leo/);
});
