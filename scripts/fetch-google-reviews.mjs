import fs from 'node:fs';
import { chromium } from 'playwright';

const PLACE_ID = 'ChIJEUKUoSKb-DkRryPlAos-GPw';
const mapsUrl = new URL('https://google.com');
mapsUrl.pathname = '/maps/search/';
mapsUrl.searchParams.set('api', '1');
mapsUrl.searchParams.set('query', 'Atmasaadhaan From Blockages to Bliss');
mapsUrl.searchParams.set('query_place_id', PLACE_ID);

const PLACE_URL = mapsUrl.toString();
const OUTPUT_FILE = 'public/google-reviews.json';

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    locale: 'en-US',
  });
  const page = await context.newPage();

  console.log('Opening Google Maps listing:', PLACE_URL);
  await page.goto(PLACE_URL, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(4000);

  // Accept Google consent banner if shown on cloud runners
  const acceptBtn = page.locator('button:has-text("Accept all"), button:has-text("I agree")').first();
  if (await acceptBtn.count()) {
    await acceptBtn.click().catch(() => {});
    await page.waitForTimeout(2000);
  }

  const reviewsTab = page.locator('button[role="tab"]:has-text("Reviews")').first();
  if (await reviewsTab.count()) {
    await reviewsTab.click().catch(() => {});
    await page.waitForTimeout(3000);
  }

  const scraped = await page.evaluate(() => {
    const bodyText = document.body.innerText || '';
    const countMatch = bodyText.match(/(\d+)\s+reviews/i);
    const userRatingCount = countMatch ? Number(countMatch[1]) : undefined;

    const ratingEl = document.querySelector('div.fontDisplayLarge');
    const ratingVal = ratingEl ? Number(ratingEl.textContent?.trim()) : undefined;

    const cards = document.querySelectorAll('div[data-review-id]');
    const seen = new Set();
    const reviews = [];

    cards.forEach((card, idx) => {
      const id = card.getAttribute('data-review-id') || `rev-${idx}`;
      if (seen.has(id)) return;
      seen.add(id);

      const author =
        card.querySelector('button[aria-label*="Photo of"]')?.parentElement?.innerText?.split('\n')[0]?.trim() ||
        card.querySelector('.d4r55')?.textContent?.trim() ||
        'Google Reviewer';

      const starsLabel = card.querySelector('span[role="img"]')?.getAttribute('aria-label') || '5';
      const starMatch = starsLabel.match(/(\d)/);
      const rating = starMatch ? Number(starMatch[1]) : 5;

      const text =
        card.querySelector('.wiI7pd')?.textContent?.trim() ||
        card.querySelector('.MyEned')?.textContent?.trim() ||
        '';

      const date = card.querySelector('.rsqaWe')?.textContent?.trim() || 'Google Listing';

      if (author || text) {
        reviews.push({ id, author, rating, text, date });
      }
    });

    return { rating: ratingVal, userRatingCount, reviews };
  });

  await browser.close();

  let existing = { rating: 5.0, userRatingCount: 20, reviews: [] };
  if (fs.existsSync(OUTPUT_FILE)) {
    try {
      existing = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf8'));
    } catch {
      // keep baseline
    }
  }

  const byKey = new Map(
    (existing.reviews || []).map((r) => [`${r.author}::${(r.text || '').slice(0, 40)}`, r])
  );
  for (const rev of scraped.reviews || []) {
    const key = `${rev.author}::${(rev.text || '').slice(0, 40)}`;
    if (!byKey.has(key)) {
      byKey.set(key, rev);
    }
  }

  const updated = {
    rating: scraped.rating || existing.rating || 5.0,
    userRatingCount: Math.max(
      Number(existing.userRatingCount || 0),
      Number(scraped.userRatingCount || 0),
      byKey.size
    ),
    reviews: Array.from(byKey.values()),
  };

  fs.mkdirSync('public', { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(updated, null, 2));
  console.log(`Saved ${updated.reviews.length} reviews (${updated.userRatingCount} total).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
