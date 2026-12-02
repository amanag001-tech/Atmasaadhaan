import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isValidStandardEmailFormat,
  STANDARD_EMAIL_REGEX,
  validateEmailAddressStrict,
} from './emailValidation';

test('STANDARD_EMAIL_REGEX and isValidStandardEmailFormat enforce standard RFC-like email structure', () => {
  assert.equal(STANDARD_EMAIL_REGEX.test('meera.kulkarni@gmail.com'), true);
  assert.equal(isValidStandardEmailFormat('user+yoga@sub.domain.co.in'), true);
  assert.equal(isValidStandardEmailFormat('bad-email'), false);
  assert.equal(isValidStandardEmailFormat('user@domain'), false);
  assert.equal(isValidStandardEmailFormat('user@.com'), false);
  assert.equal(isValidStandardEmailFormat('user@-domain.com'), false);
  assert.equal(isValidStandardEmailFormat('user@domain.c'), false);
  assert.equal(isValidStandardEmailFormat('user..name@gmail.com'), false);
  assert.equal(isValidStandardEmailFormat('user name@gmail.com'), false);
});

test('validateEmailAddressStrict catches typos and suggests the corrected email', () => {
  const res = validateEmailAddressStrict('meera.sharma@gamil.com');
  assert.equal(res.valid, false);
  assert.equal(res.reason, 'typo');
  assert.equal(res.suggestion, 'meera.sharma@gmail.com');
  assert.match(String(res.error), /check your email address/i);

  const yahooTypo = validateEmailAddressStrict('arjun@yaho.com');
  assert.equal(yahooTypo.valid, false);
  assert.equal(yahooTypo.suggestion, 'arjun@yahoo.com');
});

test('validateEmailAddressStrict rejects invalid syntax, disposable domains, and fake placeholders', () => {
  assert.equal(validateEmailAddressStrict('').reason, 'empty');
  assert.equal(validateEmailAddressStrict('not-an-email').reason, 'syntax');
  assert.equal(validateEmailAddressStrict('user@domain').reason, 'syntax');
  assert.equal(validateEmailAddressStrict('user..name@gmail.com').reason, 'syntax');
  assert.match(String(validateEmailAddressStrict('not-an-email').error), /recheck your email/i);
  assert.equal(validateEmailAddressStrict('user@mailinator.com').reason, 'disposable');
  assert.equal(validateEmailAddressStrict('user@yopmail.com').reason, 'disposable');
  assert.equal(validateEmailAddressStrict('seeker@example.com').reason, 'disposable');
  assert.equal(validateEmailAddressStrict('fake@gmail.com').reason, 'fake_pattern');
  assert.equal(validateEmailAddressStrict('asdf@gmail.com').reason, 'fake_pattern');
});

test('validateEmailAddressStrict verifies confirm email match and accepts real addresses', () => {
  const mismatch = validateEmailAddressStrict(
    'meera.kulkarni@gmail.com',
    'mera.kulkarni@gmail.com'
  );
  assert.equal(mismatch.valid, false);
  assert.equal(mismatch.reason, 'mismatch');
  assert.match(String(mismatch.error), /check your email address/i);

  const valid = validateEmailAddressStrict(
    '  Meera.Kulkarni@gmail.com ',
    'meera.kulkarni@gmail.com'
  );
  assert.deepEqual(valid, { valid: true });
});
