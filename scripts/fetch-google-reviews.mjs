import fs from 'node:fs';

// Reads your Google Business listing through SerpApi and saves the reviews to
// public/google-reviews.json. The API key comes from the SERPAPI_KEY secret.
const PLACE_ID = 'ChIJEUKUoSKb-DkRryPlAos-GPw';
const OUTPUT_FILE = 'public/google-reviews.json';
const MAX_PAGES = 4; // each page = 1 SerpApi search (10 reviews)
const API_KEY = process.env.SERPAPI_KEY;

if (!API_KEY) {
  console.error('SERPAPI_KEY is not set. Add it under Settings > Secrets and variables > Actions.');
  process.exit(1);
}

async function fetchPage(nextPageToken) {
  const url = new URL('https://serpapi.com/search.json');
  url.searchParams.set('engine', 'google_maps_reviews');
  url.searchParams.set('place_id', PLACE_ID);
  url.searchParams.set('hl', 'en');
  url.searchParams.set('sort_by', 'newestFirst');
  url.searchParams.set('api_key', API_KEY);
  if (nextPageToken) url.searchParams.set('next_page_token', nextPageToken);
  const res = await fetch(url);
  const data = await res.json();
  if (!res.ok || data.error) {
    throw new Error(`SerpApi error: ${data.error || res.status}`);
  }
  return data;
}

function readExisting() {
  try {
    const parsed = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf8'));
    return { rating: 5, userRatingCount: 0, reviews: [], ...parsed };
  } catch {
    return { rating: 5, userRatingCount: 0, reviews: [] };
  }
}

async function run() {
  const existing = readExisting();
  const knownIds = new Set((existing.reviews || []).map((r) => r.id));
  const fresh = [];
  let placeInfo;
  let token;

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const data = await fetchPage(token);
    placeInfo = placeInfo || data.place_info;
    let hitKnown = false;
    for (const r of data.reviews || []) {
      const text = (r.snippet || r.extracted_snippet?.original || '').trim();
      const item = {
        id: r.review_id,
        author: r.user?.name || 'Google Reviewer',
        rating: Number(r.rating) || 5,
        text,
        date: r.date || 'Google Listing',
        publishTime: r.iso_date || undefined,
      };
      if (knownIds.has(item.id)) {
        hitKnown = true;
        continue;
      }
      if (item.text) fresh.push(item);
    }
    token = data.serpapi_pagination?.next_page_token;
    // Newest first: once we reach a review we already have, older ones are saved too.
    if (hitKnown || !token) break;
  }

  const merged = [...fresh, ...(existing.reviews || [])];
  const updated = {
    rating: Number(placeInfo?.rating) || existing.rating || 5,
    userRatingCount: Math.max(Number(placeInfo?.reviews) || 0, Number(existing.userRatingCount) || 0),
    reviews: merged,
    syncedAt: new Date().toISOString(),
  };

  fs.mkdirSync('public', { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(updated, null, 2) + '\n');
  console.log(`Added ${fresh.length} new review(s). Total saved: ${merged.length}. Google total: ${updated.userRatingCount}.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
