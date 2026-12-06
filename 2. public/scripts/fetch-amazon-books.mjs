import fs from 'node:fs';
import { chromium } from 'playwright';

const AUTHOR_URL = 'https://amoz.onl';
const OUTPUT_FILE = 'public/books-feed.json';

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    locale: 'en-US',
  });
  const page = await context.newPage();

  console.log(`Opening ${AUTHOR_URL}...`);
  await page.goto(AUTHOR_URL, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForTimeout(4000);

  const scrapedBooks = await page.evaluate(() => {
    const items = [];
    const seenUrls = new Set();

    // Match Amazon author page product cards or search result cards
    const cards = document.querySelectorAll(
      '[data-asin], .s-result-item, [class*="product"], [class*="book"]'
    );

    cards.forEach((card) => {
      const linkEl =
        card.querySelector('a[href*="/dp/"]') ||
        card.querySelector('a[href*="/gp/product/"]');
      if (!linkEl) return;

      const rawHref = linkEl.getAttribute('href') || '';
      const asinMatch = rawHref.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
      if (!asinMatch) return;

      const asin = asinMatch[1].toUpperCase();
      const cleanUrl = `https://amazon.com{asin}`;
      if (seenUrls.has(cleanUrl)) return;

      const titleEl =
        card.querySelector('h2') ||
        card.querySelector('[class*="title"]') ||
        linkEl;
      const title = (titleEl?.textContent || '').replace(/\s+/g, ' ').trim();
      if (!title || title.length < 4 || /customer reviews|stars/i.test(title)) {
        return;
      }

      const imgEl = card.querySelector('img');
      const coverImage = imgEl?.getAttribute('src') || '';

      seenUrls.add(cleanUrl);
      items.push({
        title,
        subtitle: 'Published by Chandra Prakash Kediya · Amazon Worldwide',
        description: `${title} by Chandra Prakash Kediya — available worldwide on Amazon in Kindle and Paperback editions.`,
        priceUsd: 9.99,
        priceInr: 939,
        formatLabel: 'Kindle eBook / Paperback / Hardcover',
        coverImage,
        amazonUrl: cleanUrl,
        publishedMonth: new Date().toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric',
        }),
      });
    });

    return items;
  });

  await browser.close();

  if (scrapedBooks.length === 0) {
    console.log('No books extracted (Amazon CAPTCHA or layout change); keeping existing feed.');
    process.exit(0);
  }

  let existing = [];
  if (fs.existsSync(OUTPUT_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf8'));
      if (Array.isArray(parsed.books)) existing = parsed.books;
    } catch {
      existing = [];
    }
  }

  const byUrl = new Map(existing.map((b) => [b.amazonUrl, b]));
  for (const book of scrapedBooks) {
    if (!byUrl.has(book.amazonUrl)) {
      byUrl.set(book.amazonUrl, book);
    }
  }

  const merged = Array.from(byUrl.values());
  fs.mkdirSync('public', { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify({ books: merged }, null, 2));
  console.log(`Saved ${merged.length} books to ${OUTPUT_FILE}.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
