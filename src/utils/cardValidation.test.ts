import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectCardBrand,
  formatCardExpiryInput,
  formatCardNumberInput,
  isValidLuhn,
  validateCardDetails,
} from './cardValidation';

test('detectCardBrand identifies Visa, Mastercard, American Express, and Discover prefixes', () => {
  assert.equal(detectCardBrand('4242 4242'), 'Visa');
  assert.equal(detectCardBrand('5555 5555'), 'Mastercard');
  assert.equal(detectCardBrand('2221 0000'), 'Mastercard');
  assert.equal(detectCardBrand('3782 8224'), 'American Express');
  assert.equal(detectCardBrand('6011 1111'), 'Discover');
});

test('formatCardNumberInput and formatCardExpiryInput apply spacing and MM/YY slash cleanly', () => {
  assert.equal(formatCardNumberInput('4242424242424242'), '4242 4242 4242 4242');
  assert.equal(formatCardNumberInput('378282246310005'), '3782 822463 10005');
  assert.equal(formatCardExpiryInput('1229'), '12/29');
  assert.equal(formatCardExpiryInput('428'), '04/28');
});

test('isValidLuhn accepts valid test PANs and rejects altered digits', () => {
  assert.equal(isValidLuhn('4242 4242 4242 4242'), true);
  assert.equal(isValidLuhn('4242 4242 4242 4243'), false);
  assert.equal(isValidLuhn('12345'), false);
});

test('validateCardDetails validates complete form and returns masked label without raw PAN', () => {
  const fixedNow = new Date('2026-12-02T00:00:00Z');

  const ok = validateCardDetails(
    {
      holderName: 'Aarav Sharma',
      cardNumber: '4242 4242 4242 4242',
      expiry: '12/29',
      cvv: '123',
      postalCode: '10001',
    },
    fixedNow
  );
  assert.equal(ok.valid, true);
  assert.equal(ok.brand, 'Visa');
  assert.equal(ok.last4, '4242');
  assert.equal(ok.maskedLabel, 'Visa •••• 4242');
  assert.deepEqual(ok.errors, {});

  const expired = validateCardDetails(
    {
      holderName: 'A',
      cardNumber: '4242 4242 4242 4243',
      expiry: '01/25',
      cvv: '1',
    },
    fixedNow
  );
  assert.equal(expired.valid, false);
  assert.ok(expired.errors.holderName);
  assert.ok(expired.errors.cardNumber);
  assert.ok(expired.errors.expiry);
  assert.ok(expired.errors.cvv);
});
