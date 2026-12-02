import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BIRTH_CHART_LANGUAGE_OPTIONS,
  buildBirthChartPdfFilename,
  getBuiltinChartTranslationBundle,
} from './birthChartTranslations';

test('BIRTH_CHART_LANGUAGE_OPTIONS covers major Indian and global languages with full planet and sign maps', () => {
  assert.ok(BIRTH_CHART_LANGUAGE_OPTIONS.length >= 21);

  for (const lang of BIRTH_CHART_LANGUAGE_OPTIONS) {
    const bundle = getBuiltinChartTranslationBundle(lang.code);
    assert.equal(bundle.langCode, lang.code);
    assert.equal(Object.keys(bundle.signs).length, 12, `12 signs required for ${lang.code}`);
    assert.equal(Object.keys(bundle.planets).length, 9, `9 planets required for ${lang.code}`);
    assert.ok(bundle.vedicHeading.length > 0);
    assert.ok(bundle.lalKitabHeading.length > 0);
    assert.ok(bundle.westernHeading.length > 0);
  }
});

test('Arabic uses RTL direction and Bengali/Hindi use distinct localized scripts', () => {
  const ar = getBuiltinChartTranslationBundle('ar');
  assert.equal(ar.dir, 'rtl');
  assert.match(ar.planets.Sun, /الشمس/);

  const bn = getBuiltinChartTranslationBundle('bn');
  assert.equal(bn.dir, 'ltr');
  assert.match(bn.vedicHeading, /বৈদিক/);

  const hi = getBuiltinChartTranslationBundle('hi');
  assert.match(hi.vedicHeading, /वैदिक/);
});

test('custom language bundle and PDF filename sanitization produce clean valid outputs', () => {
  const custom = getBuiltinChartTranslationBundle('custom', 'Italian');
  assert.equal(custom.languageLabel, 'Italian');
  assert.match(custom.reportTitle, /Italian/);

  const urduCustom = getBuiltinChartTranslationBundle('custom', 'Urdu');
  assert.equal(urduCustom.dir, 'rtl');

  const filename = buildBirthChartPdfFilename(
    'Salt Lake / Bidhannagar, Kolkata, West Bengal, India',
    'Hindi',
    'Aarav Sen'
  );
  assert.equal(filename, 'AtmaSaadhaan-Birth-Chart-Aarav-Sen-Salt-Lake-Bidhannagar-Hindi.pdf');
});
