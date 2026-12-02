import test from 'node:test';
import assert from 'node:assert/strict';
import {
  convertCurrencyToUsd,
  convertUsdToCurrency,
  formatCurrencyAmount,
  getAvailableCurrencies,
  getFxRateFromUsd,
  normalizeCurrencyCode,
  resolvePayPalChargeDetails,
  resolveWiseTransferDetails,
} from './currencies';

test('normalizeCurrencyCode handles uppercase, whitespace, and invalid fallbacks', () => {
  assert.equal(normalizeCurrencyCode(' eur '), 'EUR');
  assert.equal(normalizeCurrencyCode('gbp'), 'GBP');
  assert.equal(normalizeCurrencyCode(''), 'INR');
  assert.equal(normalizeCurrencyCode('12'), 'INR');
});

test('USD-anchored FX conversions work accurately across decimal and zero-decimal currencies', () => {
  const sampleRates = {
    USD: 1,
    INR: 94,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 154,
    AED: 3.6725,
  };

  assert.equal(getFxRateFromUsd('EUR', sampleRates), 0.92);
  assert.equal(convertUsdToCurrency(100, 'EUR', sampleRates), 92);
  assert.equal(convertUsdToCurrency(100, 'JPY', sampleRates), 15400);
  assert.equal(convertUsdToCurrency(100, 'INR', sampleRates), 9400);

  assert.equal(convertCurrencyToUsd(92, 'EUR', sampleRates), 100);
  assert.equal(convertCurrencyToUsd(15400, 'JPY', sampleRates), 100);
  assert.equal(convertCurrencyToUsd(9400, 'INR', sampleRates), 100);
});

test('resolvePayPalChargeDetails settles directly in supported currencies and falls back to USD for unsupported ones', () => {
  const sampleRates = { EUR: 0.92, AED: 3.6725, JPY: 154, INR: 94 };

  const eurSpec = resolvePayPalChargeDetails(100, 'EUR', sampleRates);
  assert.equal(eurSpec.chargeCurrency, 'EUR');
  assert.equal(eurSpec.chargeAmount, 92);
  assert.equal(eurSpec.chargeAmountString, '92.00');
  assert.equal(eurSpec.isDirectLocalSettlement, true);

  const jpySpec = resolvePayPalChargeDetails(100, 'JPY', sampleRates);
  assert.equal(jpySpec.chargeCurrency, 'JPY');
  assert.equal(jpySpec.chargeAmount, 15400);
  assert.equal(jpySpec.chargeAmountString, '15400');

  // AED is not supported for direct PayPal Orders settlement -> settles in USD
  const aedSpec = resolvePayPalChargeDetails(100, 'AED', sampleRates);
  assert.equal(aedSpec.chargeCurrency, 'USD');
  assert.equal(aedSpec.chargeAmount, 100);
  assert.equal(aedSpec.isDirectLocalSettlement, false);
});

test('resolveWiseTransferDetails resolves local currency transfer URL or falls back cleanly to USD', () => {
  const sampleRates = { EUR: 0.92, AED: 3.6725, BDT: 119.5 };

  const eurWise = resolveWiseTransferDetails(100, 'EUR', sampleRates);
  assert.equal(eurWise.wiseCurrency, 'EUR');
  assert.equal(eurWise.wiseAmount, 92);
  assert.match(eurWise.wiseUrl, /amount=92&currency=EUR/);

  const aedWise = resolveWiseTransferDetails(100, 'AED', sampleRates);
  assert.equal(aedWise.wiseCurrency, 'AED');
  assert.equal(aedWise.wiseAmount, 367.25);
  assert.match(aedWise.wiseUrl, /amount=367\.25&currency=AED/);

  // BDT is not in WISE_SUPPORTED_CURRENCIES -> uses USD
  const bdtWise = resolveWiseTransferDetails(100, 'BDT', sampleRates);
  assert.equal(bdtWise.wiseCurrency, 'USD');
  assert.equal(bdtWise.wiseAmount, 100);
});

test('formatCurrencyAmount and getAvailableCurrencies render world currencies consistently', () => {
  assert.equal(formatCurrencyAmount(9400, 'INR'), '₹9,400');
  assert.equal(formatCurrencyAmount(100, 'USD'), '$100 USD');
  assert.match(formatCurrencyAmount(92, 'EUR'), /92/);
  assert.match(formatCurrencyAmount(15400, 'JPY'), /15,400/);

  const available = getAvailableCurrencies({ XYZ: 2.5 });
  assert.ok(available.some((c) => c.code === 'INR'));
  assert.ok(available.some((c) => c.code === 'EUR'));
  assert.ok(available.some((c) => c.code === 'XYZ'));
});
