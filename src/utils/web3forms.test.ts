import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildWeb3FormsRequestBody,
  COURSE_OF_INTEREST_OPTIONS,
  isWeb3FormsKeyConfigured,
  submitToWeb3Forms,
  validateInquiryFormInput,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
} from './web3forms.ts';

test('WEB3FORMS defaults cleanly with YOUR_ACCESS_KEY placeholder and HTTPS endpoint', () => {
  assert.equal(WEB3FORMS_ENDPOINT, 'https://api.web3forms.com/submit');
  assert.equal(WEB3FORMS_ACCESS_KEY, 'YOUR_ACCESS_KEY');
  assert.equal(isWeb3FormsKeyConfigured('YOUR_ACCESS_KEY'), false);
  assert.equal(isWeb3FormsKeyConfigured('YOUR_WEB3FORMS_ACCESS_KEY'), false);
  assert.equal(isWeb3FormsKeyConfigured('9e6f4a21-0000-4444-8888-abcdef123456'), true);
  assert.ok(COURSE_OF_INTEREST_OPTIONS.length >= 6);
});

test('validateInquiryFormInput validates Full Name, Email, Country/Time Zone, Course of Interest, and Message', () => {
  const missingTimezone = validateInquiryFormInput({
    fullName: 'Sarah Jenkins',
    email: 'sarah.jenkins@gmail.com',
    countryTimeZone: '',
    courseOfInterest: COURSE_OF_INTEREST_OPTIONS[0],
    message: 'Looking to join the 200hr Online Yoga TTC next month.',
  });
  assert.equal(missingTimezone.ok, false);

  const valid = validateInquiryFormInput({
    fullName: 'Sarah Jenkins',
    email: 'sarah.jenkins@gmail.com',
    countryTimeZone: 'USA — EST (New York)',
    courseOfInterest: COURSE_OF_INTEREST_OPTIONS[0],
    phone: '+1 512 555 0199',
    message: 'Looking to join the 200hr Online Yoga TTC in EST morning timing.',
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    const body = buildWeb3FormsRequestBody(valid.data, 'demo-real-key-123');
    assert.equal(body.access_key, 'demo-real-key-123');
    assert.equal(body.name, 'Sarah Jenkins');
    assert.equal(body.email, 'sarah.jenkins@gmail.com');
    assert.equal(body.country_timezone, 'USA — EST (New York)');
    assert.equal(body.course_of_interest, COURSE_OF_INTEREST_OPTIONS[0]);
    assert.ok(body.subject.includes('USA — EST (New York)'));
  }
});

test('submitToWeb3Forms always sends POST JSON (even with YOUR_ACCESS_KEY), returns confirmation on success, and surfaces errors properly', async () => {
  const sampleInput = {
    fullName: 'Elena Schmidt',
    email: 'elena.schmidt@outlook.com',
    countryTimeZone: 'Germany — CET (Europe)',
    courseOfInterest: 'Live Online Pranayama Classes (100–500hr)',
    message: 'Interested in the 8:00 AM CET Live Online Pranayama cohort.',
  };

  let placeholderPostedUrl = '';
  let placeholderPostedMethod = '';
  let placeholderPostedBody = '';
  const mockErrorFetch = (async (url: string | URL, init?: RequestInit) => {
    placeholderPostedUrl = String(url);
    placeholderPostedMethod = String(init?.method || '');
    placeholderPostedBody = String(init?.body || '');
    return new Response(
      JSON.stringify({ success: false, message: 'Invalid Access Key.' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }) as typeof fetch;

  const placeholderRes = await submitToWeb3Forms(sampleInput, {
    accessKey: 'YOUR_ACCESS_KEY',
    fetchImpl: mockErrorFetch,
  });
  assert.equal(placeholderPostedUrl, 'https://api.web3forms.com/submit');
  assert.equal(placeholderPostedMethod, 'POST');
  assert.deepEqual(JSON.parse(placeholderPostedBody).access_key, 'YOUR_ACCESS_KEY');
  assert.equal(placeholderRes.ok, false);
  assert.equal(placeholderRes.usedPlaceholderKey, true);
  assert.ok(placeholderRes.error?.includes('Invalid Access Key.'));
  assert.ok(placeholderRes.error?.includes('YOUR_ACCESS_KEY'));

  const mockNetworkErrorFetch = (async () => {
    throw new TypeError('Failed to fetch');
  }) as typeof fetch;
  const networkRes = await submitToWeb3Forms(sampleInput, {
    accessKey: 'real-uuid-key-999',
    fetchImpl: mockNetworkErrorFetch,
  });
  assert.equal(networkRes.ok, false);
  assert.ok(networkRes.error?.includes('Network error contacting Web3Forms'));

  let postedUrl = '';
  let postedBody = '';
  let postedHeaders: Record<string, string> = {};
  const mockSuccessFetch = (async (url: string | URL, init?: RequestInit) => {
    postedUrl = String(url);
    postedBody = String(init?.body || '');
    postedHeaders = (init?.headers as Record<string, string>) || {};
    return new Response(JSON.stringify({ success: true, message: 'Email sent!' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  const liveRes = await submitToWeb3Forms(sampleInput, {
    accessKey: 'real-uuid-key-999',
    fetchImpl: mockSuccessFetch,
  });
  assert.equal(liveRes.ok, true);
  assert.equal(liveRes.deliveredViaWeb3Forms, true);
  assert.equal(postedUrl, 'https://api.web3forms.com/submit');
  assert.equal(postedHeaders['Content-Type'], 'application/json');
  assert.ok(postedBody.includes('real-uuid-key-999'));
  assert.ok(postedBody.includes('Germany — CET (Europe)'));
});
