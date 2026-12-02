import assert from 'node:assert/strict';
import test from 'node:test';
import {
  formatBirthChartForEmail,
  generateBirthChart,
  resolveBirthPlacePreset,
} from './astrologyChart';

test('Birth place lookup resolves Kolkata and global cities with coordinates and UTC offset', () => {
  const kolkata = resolveBirthPlacePreset('Kolkata');
  assert.ok(kolkata);
  assert.equal(kolkata.utcOffsetHours, 5.5);
  assert.ok(kolkata.lat > 22 && kolkata.lon > 88);

  const london = resolveBirthPlacePreset('London');
  assert.ok(london);
  assert.equal(london.utcOffsetHours, 0);
});

test('Generates complete Vedic, Lal-Kitab, and Western birth charts accurately for sample birth details', () => {
  // Known reference date: 1990-08-15 14:35 IST in Kolkata (Sun in Western Leo / Vedic Cancer, Scorpio/Scorpio-Sagittarius afternoon)
  const chart = generateBirthChart({
    dateOfBirth: '1990-08-15',
    timeOfBirth: '14:35',
    placeOfBirth: 'Kolkata, India',
    latitude: 22.5726,
    longitude: 88.3639,
    utcOffsetHours: 5.5,
  });

  assert.ok(chart);
  assert.equal(chart.western.sunSign.western, 'Leo');
  assert.equal(chart.vedic.planets.length, 9);
  assert.equal(chart.vedic.houses.length, 12);
  assert.equal(chart.lalKitab.houses.length, 12);
  assert.equal(chart.western.planets.length, 9);

  // Verify Ayanamsa is ~23.7° around 1990
  assert.ok(chart.ayanamsaDeg > 23.5 && chart.ayanamsaDeg < 24.0);

  // Verify Sun sidereal degree is ~28° Cancer (Karka) or early Simha (~118.5°)
  const vedicSun = chart.vedic.planets.find((p) => p.planet === 'Sun');
  assert.ok(vedicSun);
  assert.equal(vedicSun.vedicSign.western, 'Cancer');

  // Verify formatted email report includes all 3 chart sections
  const emailReport = formatBirthChartForEmail(chart);
  assert.match(emailReport, /VEDIC JANMA KUNDALI/);
  assert.match(emailReport, /LAL-KITAB BHAV CHALIT CHART/);
  assert.match(emailReport, /WESTERN NATAL CHART/);
  assert.match(emailReport, /Sun: Leo/);
});
