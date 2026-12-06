import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildNewStudentStory,
  computeCategoryCounts,
  DEFAULT_STUDENT_STORIES,
  deriveInitials,
  filterStudentStories,
  mapGooglePlaceReviewsToStories,
  mergeAllTestimonials,
  mergeLiveGoogleReviews,
  mergeUniqueStudentStories,
  parseGoogleReviewsFeedPayload,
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
    assert.equal(built.isUserSubmitted, true);
    assert.ok(built.quote.startsWith('“'));
  }
});

test('deriveInitials extracts clean two-letter initials', () => {
  assert.equal(deriveInitials('Chandra Prakash Kediya'), 'CK');
  assert.equal(deriveInitials('Ananya'), 'AN');
});

test('mapGooglePlaceReviewsToStories preserves Google author attribution and review URI', () => {
  const mapped = mapGooglePlaceReviewsToStories([
    {
      name: 'places/ChIJEUKUoSKb-DkRryPlAos-GPw/reviews/rev123',
      rating: 5,
      relativePublishTimeDescription: 'a day ago',
      text: {
        text: 'Calm, structured breathwork guidance from India for our New York morning schedule.',
      },
      authorAttribution: {
        displayName: 'Meera Patel',
        uri: 'https://www.google.com/maps/contrib/111',
        photoUri: 'https://lh3.googleusercontent.com/a-/avatar1',
      },
      googleMapsUri: 'https://www.google.com/maps/reviews/rev123',
      publishTime: '2026-12-05T10:00:00Z',
    },
  ]);

  assert.equal(mapped.length, 1);
  assert.equal(mapped[0].id, 'google-live-rev123');
  assert.equal(mapped[0].name, 'Meera Patel');
  assert.equal(mapped[0].authorUri, 'https://www.google.com/maps/contrib/111');
  assert.equal(
    mapped[0].authorPhotoUri,
    'https://lh3.googleusercontent.com/a-/avatar1'
  );
  assert.equal(
    mapped[0].reviewUri,
    'https://www.google.com/maps/reviews/rev123'
  );
  assert.equal(mapped[0].isVerifiedGoogle, true);
  assert.equal(mapped[0].category, 'google');
});

test('parseGoogleReviewsFeedPayload parses JSON feed reviews and metadata cleanly', () => {
  const payload = JSON.stringify({
    rating: 5.0,
    userRatingCount: 18,
    reviews: [
      {
        review_id: 'g-18',
        author_name: 'David Morales',
        review_rating: 5,
        review_text: 'Life-steadying online pranayama and Yoga Nidra teacher training.',
        review_datetime_utc: 'Dec 5, 2026',
        review_link: 'https://www.google.com/maps/reviews/g-18',
      },
    ],
  });

  const parsed = parseGoogleReviewsFeedPayload(payload);
  assert.equal(parsed.rating, 5.0);
  assert.equal(parsed.userRatingCount, 18);
  assert.equal(parsed.reviews.length, 1);
  assert.equal(parsed.reviews[0].name, 'David Morales');
  assert.equal(parsed.reviews[0].reviewUri, 'https://www.google.com/maps/reviews/g-18');
});

test('mergeLiveGoogleReviews and mergeAllTestimonials prepend new entries without duplicates', () => {
  const validSubmission = validateTestimonialSubmission({
    fullName: 'Anika Weber',
    roleAndLocation: 'Teacher · Munich, Germany',
    email: 'anika@example.com',
    programTitle: 'Yoga TTC (200-Hr Immersion)',
    category: 'ttc',
    rating: 5,
    quote: 'Authentic lineage teaching that fit effortlessly into European mornings.',
  });
  assert.equal(validSubmission.ok, true);
  const liveStory = buildNewStudentStory((validSubmission as { ok: true; data: any }).data);

  const liveGoogle = mapGooglePlaceReviewsToStories([
    {
      name: 'places/p1/reviews/r1',
      rating: 5,
      text: { text: 'Warm, structured meditation sessions.' },
      authorAttribution: { displayName: 'Karan Mehta' },
    },
  ]);

  const dedupedGoogle = mergeLiveGoogleReviews(liveGoogle, liveGoogle);
  assert.equal(dedupedGoogle.length, 1);

  const dedupedStories = mergeUniqueStudentStories([liveStory], [liveStory]);
  assert.equal(dedupedStories.length, 1);

  const combined = mergeAllTestimonials([liveStory], liveGoogle, DEFAULT_STUDENT_STORIES);
  assert.equal(combined[0].name, 'Anika Weber');
  assert.ok(combined.some((s) => s.name === 'Karan Mehta' && s.category === 'google'));
  assert.equal(combined.length, DEFAULT_STUDENT_STORIES.length + 2);
});

