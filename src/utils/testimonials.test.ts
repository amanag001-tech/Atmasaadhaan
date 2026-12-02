import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildNewStudentStory,
  computeCategoryCounts,
  DEFAULT_STUDENT_STORIES,
  deriveInitials,
  filterStudentStories,
  validateTestimonialSubmission,
} from './testimonials';

test('DEFAULT_STUDENT_STORIES covers TTC, 51-Day Sadhana, 1-on-1 Sessions, and Google Reviews', () => {
  const counts = computeCategoryCounts(DEFAULT_STUDENT_STORIES);
  assert.ok(counts.all >= 10);
  assert.ok(counts.ttc >= 4);
  assert.equal(counts['sadhana-51'], 3);
  assert.ok(counts.sessions >= 3);
  assert.equal(counts.google, 3);
  assert.equal(
    counts.ttc + counts['sadhana-51'] + counts.sessions + counts.google,
    counts.all
  );
});

test('filterStudentStories filters accurately by category and case-insensitive search query', () => {
  const onlyTtc = filterStudentStories(DEFAULT_STUDENT_STORIES, 'ttc', '');
  assert.ok(onlyTtc.length > 0);
  assert.ok(onlyTtc.every((s) => s.category === 'ttc'));

  const astrologyHits = filterStudentStories(
    DEFAULT_STUDENT_STORIES,
    'all',
    'Lal-Kitab'
  );
  assert.equal(astrologyHits.length, 1);
  assert.equal(astrologyHits[0].programRoute, 'personal-astrology');

  const noHits = filterStudentStories(
    DEFAULT_STUDENT_STORIES,
    'google',
    'NonExistentModalityXYZ'
  );
  assert.equal(noHits.length, 0);
});

test('validateTestimonialSubmission rejects incomplete fields and accepts valid submissions', () => {
  const invalidName = validateTestimonialSubmission({
    fullName: 'A',
    roleAndLocation: 'Kolkata',
    email: 'seeker@example.com',
    programTitle: 'Yoga TTC',
    category: 'ttc',
    rating: 5,
    quote: 'This was a grounded and peaceful 200-hour experience.',
  });
  assert.equal(invalidName.ok, false);

  const invalidEmail = validateTestimonialSubmission({
    fullName: 'Riya Sen',
    roleAndLocation: 'Kolkata',
    email: 'not-an-email',
    programTitle: 'Yoga TTC',
    category: 'ttc',
    rating: 5,
    quote: 'This was a grounded and peaceful 200-hour experience.',
  });
  assert.equal(invalidEmail.ok, false);

  const shortQuote = validateTestimonialSubmission({
    fullName: 'Riya Sen',
    roleAndLocation: 'Kolkata',
    email: 'riya@example.com',
    programTitle: 'Yoga TTC',
    category: 'ttc',
    rating: 5,
    quote: 'Great class!',
  });
  assert.equal(shortQuote.ok, false);

  const valid = validateTestimonialSubmission({
    fullName: 'Riya Sen',
    roleAndLocation: 'Kolkata, India',
    email: 'riya@example.com',
    programTitle: '51-Day Sadhana Program',
    category: 'sadhana-51',
    rating: 5,
    beforeState: 'Felt inconsistent with daily morning meditation.',
    quote:
      'Fifty-one steady mornings of gentle Pranayama and Yoga Nidra helped me stay calmer throughout workdays.',
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    const built = buildNewStudentStory(valid.data);
    assert.equal(built.initials, 'RS');
    assert.equal(built.category, 'sadhana-51');
    assert.equal(built.rating, 5);
    assert.ok(built.quote.startsWith('“'));
  }
});

test('deriveInitials extracts clean two-letter initials', () => {
  assert.equal(deriveInitials('Chandra Prakash Kediya'), 'CK');
  assert.equal(deriveInitials('Ananya'), 'AN');
});
