import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateCorporateProgramFee,
  calculateTeamBracketMultiplier,
  clampCorporateDays,
  CORPORATE_BENEFITS,
  CORPORATE_MAX_DAYS,
  CORPORATE_MIN_DAYS,
  CORPORATE_PRACTICES,
  CORPORATE_PROBLEMS_SOLVED,
  createInitialCorporateFormState,
  formatCorporateRegistrationNotes,
  resolveTeamTierFromCount,
  validateCorporateRegistrationForm,
} from './corporateProgram';

test('Corporate program supports exact 8 requested practices and 3–21 day limits', () => {
  assert.equal(CORPORATE_MIN_DAYS, 3);
  assert.equal(CORPORATE_MAX_DAYS, 21);

  const labels = CORPORATE_PRACTICES.map((p) => p.label);
  for (const required of [
    'Yoga',
    'Pranayama',
    'Meditation',
    'Sound Healing',
    'Reiki',
    'Chakra Healing',
    'Yoga Nidra',
    'Kundalini Awakening',
  ]) {
    assert.ok(labels.includes(required), `Missing modality ${required}`);
  }

  assert.equal(clampCorporateDays(1), 3);
  assert.equal(clampCorporateDays(3), 3);
  assert.equal(clampCorporateDays(14), 14);
  assert.equal(clampCorporateDays(45), 21);

  assert.ok(CORPORATE_PROBLEMS_SOLVED.length >= 6);
  assert.ok(CORPORATE_BENEFITS.length >= 4);
});

test('Corporate fee hikes exactly +50% after every 10 participating employees', () => {
  assert.equal(calculateTeamBracketMultiplier(10).teamMultiplier, 1.0);
  assert.equal(calculateTeamBracketMultiplier(11).teamMultiplier, 1.5);
  assert.equal(calculateTeamBracketMultiplier(20).teamMultiplier, 1.5);
  assert.equal(calculateTeamBracketMultiplier(21).teamMultiplier, 2.0);
  assert.equal(calculateTeamBracketMultiplier(30).teamMultiplier, 2.0);
  assert.equal(calculateTeamBracketMultiplier(31).teamMultiplier, 2.5);

  const baseFor10 = calculateCorporateProgramFee(
    {
      days: 10,
      practices: ['yoga', 'pranayama', 'meditation'],
      mode: 'Online',
      sessionDuration: '60–90 mins',
      teamTier: '1-10',
      participatingCount: 10,
    },
    94
  );

  const hikeFor20 = calculateCorporateProgramFee(
    {
      days: 10,
      practices: ['yoga', 'pranayama', 'meditation'],
      mode: 'Online',
      sessionDuration: '60–90 mins',
      teamTier: '11-20',
      participatingCount: 20,
    },
    94
  );

  const hikeFor30 = calculateCorporateProgramFee(
    {
      days: 10,
      practices: ['yoga', 'pranayama', 'meditation'],
      mode: 'Online',
      sessionDuration: '60–90 mins',
      teamTier: '21-30',
      participatingCount: 30,
    },
    94
  );

  // Realistic institute market pricing (around ₹30,000–₹50,000 for 10 employees, not ₹5L+)
  assert.ok(baseFor10.totalInr >= 20000 && baseFor10.totalInr <= 55000);
  assert.equal(hikeFor20.totalInr, Math.round(baseFor10.totalInr * 1.5));
  assert.equal(hikeFor30.totalInr, Math.round(baseFor10.totalInr * 2.0));

  assert.equal(resolveTeamTierFromCount(8), '1-10');
  assert.equal(resolveTeamTierFromCount(20), '11-20');
  assert.equal(resolveTeamTierFromCount(28), '21-30');
  assert.equal(resolveTeamTierFromCount(40), '31-40');
});

test('Offline mode has higher fee than Online normal fee and includes Travel/Luggage/F&B/Hospitality notice', () => {
  const onlineProgram = calculateCorporateProgramFee(
    {
      days: 7,
      practices: ['yoga', 'sound-healing'],
      mode: 'Online',
      sessionDuration: '60–90 mins',
      teamTier: '1-10',
      participatingCount: 10,
    },
    94
  );

  const offlineProgram = calculateCorporateProgramFee(
    {
      days: 7,
      practices: ['yoga', 'sound-healing'],
      mode: 'Offline',
      sessionDuration: '60–90 mins',
      teamTier: '1-10',
      participatingCount: 10,
    },
    94
  );

  assert.equal(onlineProgram.modeMultiplier, 1.0);
  assert.equal(onlineProgram.includesExtraLogistics, false);
  assert.ok(offlineProgram.modeMultiplier > onlineProgram.modeMultiplier);
  assert.ok(offlineProgram.totalInr > onlineProgram.totalInr);
  assert.equal(offlineProgram.includesExtraLogistics, true);
  assert.match(offlineProgram.logisticsNotice, /Travel for 1/i);
  assert.match(offlineProgram.logisticsNotice, /extra luggage/i);
  assert.match(offlineProgram.logisticsNotice, /F&B extra/i);
  assert.match(offlineProgram.logisticsNotice, /hospitality extra/i);
});

test('Corporate registration validation and summary notes include bracket hike and offline terms', () => {
  const incomplete = createInitialCorporateFormState();
  assert.ok(validateCorporateRegistrationForm(incomplete));

  const valid = createInitialCorporateFormState({
    corporateOnlyConfirmed: true,
    companyName: 'Zenith Tech Pvt Ltd',
    industryType: 'Information Technology / Software',
    companyAddress: 'Sector V, Salt Lake',
    cityCountry: 'Kolkata, India',
    contactPerson: 'Ritika Sen',
    designation: 'VP People Operations',
    email: 'ritika@zenithtech.com',
    phone: '+91 9830011223',
    totalEmployees: '180',
    participatingEmployees: '20',
    preferredMode: 'Offline',
    preferredDate: '2026-12-14',
    days: 14,
    practices: ['yoga', 'pranayama', 'sound-healing', 'yoga-nidra'],
    challenges: ['Stress & burnout', 'Sleep issues'],
    expectedOutcomes: ['Reduce stress', 'Improve productivity'],
    specificRequirements: 'Morning 8 AM IST live batch before daily standup',
  });
  assert.equal(validateCorporateRegistrationForm(valid), null);

  const pricing = calculateCorporateProgramFee(
    {
      days: valid.days,
      practices: valid.practices,
      mode: valid.preferredMode,
      sessionDuration: valid.preferredSessionDuration,
      teamTier: resolveTeamTierFromCount(Number(valid.participatingEmployees)),
      participatingCount: Number(valid.participatingEmployees),
    },
    94
  );

  const summary = formatCorporateRegistrationNotes(valid, pricing);
  assert.match(summary, /Corporate Employees Only/);
  assert.match(summary, /Zenith Tech Pvt Ltd/);
  assert.match(summary, /11–20 Employees, 1\.5x rate/);
  assert.match(summary, /Travel for 1 with extra luggage, F&B extra, and hospitality extra/i);
});
