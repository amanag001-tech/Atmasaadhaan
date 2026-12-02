import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialSundayFormState,
  formatSundaySadhanaNotes,
  SUNDAY_DECLARATION_STATEMENTS,
  SUNDAY_GENDER_OPTIONS,
  SUNDAY_HEALTH_ANSWER_OPTIONS,
  SUNDAY_HEARD_ABOUT_OPTIONS,
  SUNDAY_INTENTION_OPTIONS,
  SUNDAY_PRIOR_PRACTICES_OPTIONS,
  SUNDAY_SESSION_META,
  validateSundaySadhanaForm,
} from './sundayForm';

test('Sunday Shakti Sadhana form constants match all Google Form sections and declarations', () => {
  assert.equal(SUNDAY_SESSION_META.title, 'AtmaSaadhaan — Sunday Shakti Sadhana');
  assert.equal(SUNDAY_SESSION_META.duration, '91–120 Mins');
  assert.deepEqual(SUNDAY_GENDER_OPTIONS, ['Male', 'Female', 'Prefer not to say']);
  assert.ok(SUNDAY_HEARD_ABOUT_OPTIONS.includes('Existing student'));
  assert.ok(SUNDAY_PRIOR_PRACTICES_OPTIONS.includes('Kundalini practices'));
  assert.ok(SUNDAY_INTENTION_OPTIONS.includes('Meditation & inner stillness'));
  assert.deepEqual(SUNDAY_HEALTH_ANSWER_OPTIONS, ['No', 'Yes', 'Prefer to discuss privately']);
  assert.equal(SUNDAY_DECLARATION_STATEMENTS.length, 7);
});

test('validateSundaySadhanaForm rejects incomplete required fields and requires all 7 declarations', () => {
  const initial = createInitialSundayFormState();
  assert.match(validateSundaySadhanaForm(initial) || '', /Gender/i);

  const partial = {
    ...initial,
    gender: 'Female',
    dateOfBirth: '1992-05-14',
    cityCountry: 'Kolkata, India',
    heardAbout: ['YouTube'],
    priorPractices: ['Meditation', 'Pranayama'],
    primaryIntentions: ['Meditation & inner stillness', 'Chakra awareness'],
  };
  assert.match(validateSundaySadhanaForm(partial) || '', /all 7 Participant Declaration/i);

  const partiallyDeclared = {
    ...partial,
    declarationsAccepted: SUNDAY_DECLARATION_STATEMENTS.map((_, idx) => idx < 6),
  };
  assert.match(validateSundaySadhanaForm(partiallyDeclared) || '', /all 7 Participant Declaration/i);

  const valid = {
    ...partial,
    declarationsAccepted: SUNDAY_DECLARATION_STATEMENTS.map(() => true),
  };
  assert.equal(validateSundaySadhanaForm(valid), null);
});

test('formatSundaySadhanaNotes produces clean structured details for sanctuary & email notifications', () => {
  const form = {
    ...createInitialSundayFormState(),
    gender: 'Male',
    dateOfBirth: '1988-11-20',
    cityCountry: 'London, UK',
    heardAbout: ['Instagram', 'Website'],
    priorPractices: ['Yoga', 'Meditation'],
    primaryIntentions: ['Spiritual growth', 'Self-awareness'],
    specificFocus: 'Deepening inner stillness',
    healthConditionStatus: 'No',
    medicalCareStatus: 'No',
    avoidMovementsStatus: 'Prefer to discuss privately',
    healthDetailsNote: 'Mild lower back stiffness',
    declarationsAccepted: SUNDAY_DECLARATION_STATEMENTS.map(() => true),
  };

  const formatted = formatSundaySadhanaNotes(form);
  assert.ok(formatted.includes('Gender: Male'));
  assert.ok(formatted.includes('Date of Birth: 1988-11-20'));
  assert.ok(formatted.includes('City & Country: London, UK'));
  assert.ok(formatted.includes('Heard About Session Via: Instagram, Website'));
  assert.ok(formatted.includes('Prior Practices: Yoga, Meditation'));
  assert.ok(formatted.includes('Primary Intentions: Spiritual growth, Self-awareness'));
  assert.ok(formatted.includes('Advised to Avoid Practices / Movements: Prefer to discuss privately'));
  assert.ok(formatted.includes('Health Context Note: Mild lower back stiffness'));
  assert.ok(formatted.includes('Specific Experience / Focus: Deepening inner stillness'));
  assert.ok(formatted.includes('All 7 statements accepted'));
});
