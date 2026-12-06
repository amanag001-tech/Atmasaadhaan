import test from 'node:test';
import assert from 'node:assert/strict';
import { BOOKS } from '../data/atmasaadhaanData';
import {
  extractBlogspotUrlsFromProfileHtml,
  feedItemsToBlogPosts,
  htmlToArticleParagraphs,
  isAutoSyncDue,
  isMonthlySyncDue,
  mergeLiveBlogPosts,
  mergeUniqueBooks,
  normalizeBloggerFeedUrl,
  parseAmazonAuthorBooksHtml,
  parseBlogFeedPayload,
  parseBloggerJsonFeed,
  parseRssOrAtomFeed,
} from './feeds';

test('parseRssOrAtomFeed parses standard RSS items cleanly', () => {
  const sampleRss = `<?xml version="1.0"?>
    <rss version="2.0">
      <channel>
        <item>
          <title><![CDATA[Prana & Daily Focus]]></title>
          <link>https://example.com/prana-focus</link>
          <description>&lt;p&gt;Conscious breathing calms the nervous system.&lt;/p&gt;</description>
          <pubDate>Tue, 10 Nov 2026 08:00:00 GMT</pubDate>
          <author>Aarav Sen</author>
        </item>
      </channel>
    </rss>`;

  const parsed = parseRssOrAtomFeed(sampleRss);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].title, 'Prana & Daily Focus');
  assert.equal(parsed[0].link, 'https://example.com/prana-focus');
  assert.equal(parsed[0].summary, 'Conscious breathing calms the nervous system.');
  assert.equal(parsed[0].author, 'Aarav Sen');

  const posts = feedItemsToBlogPosts(parsed);
  assert.equal(posts[0].category, 'Guest Bloggers');
  assert.equal(posts[0].sourceUrl, 'https://example.com/prana-focus');
});

test('parseRssOrAtomFeed parses Atom entries from Blogger feeds cleanly', () => {
  const sampleAtom = `<?xml version="1.0"?>
    <feed xmlns="http://www.w3.org/2005/Atom">
      <entry>
        <title>Evening Trataka Notes</title>
        <link rel="alternate" href="https://atmasaadhaan.blogspot.com/trataka" />
        <summary>Five minutes of gentle candle gazing before sleep.</summary>
        <published>2026-11-15T10:00:00Z</published>
        <author><name>Chandra Prakash Kediya</name></author>
      </entry>
    </feed>`;

  const parsed = parseRssOrAtomFeed(sampleAtom);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].title, 'Evening Trataka Notes');
  assert.equal(parsed[0].link, 'https://atmasaadhaan.blogspot.com/trataka');
  assert.equal(parsed[0].author, 'Chandra Prakash Kediya');
});

test('normalizeBloggerFeedUrl and extractBlogspotUrlsFromProfileHtml handle blogspot and profile URLs', () => {
  assert.equal(
    normalizeBloggerFeedUrl('https://atmasaadhaan.blogspot.com'),
    'https://atmasaadhaan.blogspot.com/feeds/posts/default?alt=json&max-results=50'
  );
  assert.equal(
    normalizeBloggerFeedUrl('atmasaadhaan.blogspot.com/'),
    'https://atmasaadhaan.blogspot.com/feeds/posts/default?alt=json&max-results=50'
  );
  assert.equal(
    normalizeBloggerFeedUrl('https://atmasaadhaan.blogspot.com/feeds/posts/default'),
    'https://atmasaadhaan.blogspot.com/feeds/posts/default?alt=json&max-results=50'
  );

  const profileHtml = `
    <html>
      <body>
        <a href="http://www.blogger.com/profile/10851782748948254258">Profile</a>
        <a href="http://atmasaadhaan.blogspot.com/">AtmaSaadhaan</a>
        <a href="https://accounts.blogspot.com/login">Skip</a>
      </body>
    </html>
  `;
  const extracted = extractBlogspotUrlsFromProfileHtml(profileHtml);
  assert.deepEqual(extracted, ['https://atmasaadhaan.blogspot.com']);
});

test('parseBloggerJsonFeed and parseBlogFeedPayload extract headings, cover image, and author cleanly', () => {
  const jsonFeed = JSON.stringify({
    feed: {
      entry: [
        {
          id: { $t: 'tag:blogger.com,1999:blog-1.post-99887766' },
          published: { $t: '2026-12-05T12:00:00Z' },
          title: { $t: 'The Healing Power of 432 Hz and 528 Hz Frequencies' },
          content: {
            $t: '<h2>Why Sound Shifts Awareness</h2><p>Sound vibrates the nervous system.</p><h3>Evening Practice</h3><ul><li>Sit comfortably</li><li>Listen softly</li></ul><img src="https://blogger.googleusercontent.com/img/b/test/s320/sound.jpg" />',
          },
          link: [
            {
              rel: 'alternate',
              href: 'https://atmasaadhaan.blogspot.com/2026/12/healing-power.html',
            },
          ],
          author: [{ name: { $t: 'atmasaadhaan' } }],
          media$thumbnail: {
            url: 'https://blogger.googleusercontent.com/img/b/test/s72-c/sound.jpg',
          },
        },
      ],
    },
  });

  const parsedItems = parseBloggerJsonFeed(jsonFeed);
  assert.equal(parsedItems.length, 1);
  assert.equal(parsedItems[0].author, 'Chandra Prakash Kediya');
  assert.equal(parsedItems[0].category, 'Energy Healing');
  assert.equal(
    parsedItems[0].coverImage,
    'https://blogger.googleusercontent.com/img/b/test/s320/sound.jpg'
  );
  assert.ok(parsedItems[0].contentParagraphs?.includes('## Why Sound Shifts Awareness'));
  assert.ok(parsedItems[0].contentParagraphs?.includes('### Evening Practice'));

  const posts = parseBlogFeedPayload(jsonFeed);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].id, 'blogger-99887766');
  assert.equal(
    posts[0].slug,
    'the-healing-power-of-432-hz-and-528-hz-frequencies'
  );
  assert.equal(posts[0].publishedAt, 'Dec 5, 2026');
});

test('mergeLiveBlogPosts prepends new posts, skips duplicates, and updates edited Blogger posts in place', () => {
  const existingPost = {
    id: 'blogger-101',
    slug: 'morning-prana',
    title: 'Morning Prana',
    category: 'Kundalini & Pranayama',
    readTime: '3 min read',
    publishedAt: 'Dec 1, 2026',
    author: 'Chandra Prakash Kediya',
    summary: 'Old summary',
    keyTakeaway: 'Blogger post',
    content: ['Old paragraph'],
    sourceUrl: 'https://atmasaadhaan.blogspot.com/2026/12/morning-prana.html',
  };

  const editedIncoming = {
    ...existingPost,
    summary: 'Updated deeper summary',
    content: ['Updated paragraph one', 'Updated paragraph two'],
  };

  const brandNewIncoming = {
    ...existingPost,
    id: 'blogger-202',
    slug: 'nadis-and-silence',
    title: 'Nadis and Silence',
    sourceUrl: 'https://atmasaadhaan.blogspot.com/2026/12/nadis-and-silence.html',
  };

  const merged = mergeLiveBlogPosts([existingPost], [editedIncoming, brandNewIncoming]);
  assert.equal(merged.addedCount, 1);
  assert.equal(merged.updatedCount, 1);
  assert.equal(merged.blogs.length, 2);
  assert.equal(merged.blogs[0].title, 'Nadis and Silence');
  assert.equal(merged.blogs[1].summary, 'Updated deeper summary');
});

test('parseAmazonAuthorBooksHtml extracts Kediya books and filters unrelated authors', () => {
  const sampleHtml = `
    <div data-asin="B0NEWBOOK8" data-component-type="s-search-result">
      <h2><span>MUDrASHASTRA: Cosmic Energy at Your Fingertips (Part 8)</span></h2>
      <span>by </span><span>Chandra Prakash Kediya | Dec 6, 2026</span>
      <img class="s-image" src="https://m.media-amazon.com/images/I/81testcover.jpg" />
      <span>$9.99</span>
      <a href="/Mudrashastra-Part-8/dp/B0NEWBOOK8/ref=sr_1_1">View</a>
    </div>
    <div data-asin="B0OTHER999" data-component-type="s-search-result">
      <h2><span>Unrelated Book By Someone Else</span></h2>
      <span>by </span><span>Vikram Chandra | Jan 10, 2025</span>
      <img class="s-image" src="https://m.media-amazon.com/images/I/other.jpg" />
      <span>$14.99</span>
      <a href="/Other/dp/B0OTHER999/ref=sr_1_2">View</a>
    </div>
  `;

  const parsed = parseAmazonAuthorBooksHtml(sampleHtml);
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].title, 'MUDrASHASTRA: Cosmic Energy at Your Fingertips (Part 8)');
  assert.equal(parsed[0].amazonUrl, 'https://www.amazon.com/dp/B0NEWBOOK8');
  assert.equal(parsed[0].coverImage, 'https://m.media-amazon.com/images/I/81testcover.jpg');
  assert.equal(parsed[0].priceUsd, 9.99);
});

test('mergeUniqueBooks adds new titles and skips Part-vs-Book or ASIN duplicates', () => {
  const duplicateByTitle = {
    ...BOOKS[0],
    id: 'dup',
    title: 'pranashastra: breath | bandha | inner vision',
  };
  const duplicatePartVsBook = {
    ...BOOKS[8],
    id: 'dup-part7',
    amazonUrl: 'https://www.amazon.com/dp/B0OTHERASIN',
    title: 'Mudrashastra: The Science of Sacred Gestures (Part 7)',
  };
  const brandNew = {
    ...BOOKS[0],
    id: 'new-dec',
    amazonUrl: 'https://www.amazon.com/dp/B0NEWBOOK8',
    title: 'Mudrashastra: The Science of Sacred Gestures (Part 8)',
  };
  const merged = mergeUniqueBooks(BOOKS, [
    duplicateByTitle,
    duplicatePartVsBook,
    brandNew,
  ]);
  assert.equal(merged.length, BOOKS.length + 1);
  assert.equal(
    merged[0].title,
    'Mudrashastra: The Science of Sacred Gestures (Part 8)'
  );
});

test('isMonthlySyncDue and isAutoSyncDue evaluate elapsed windows accurately', () => {
  const now = Date.UTC(2026, 10, 27);
  const tenDaysAgo = new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString();
  const thirtyFiveDaysAgo = new Date(
    now - 35 * 24 * 60 * 60 * 1000
  ).toISOString();

  assert.equal(isMonthlySyncDue(null, now), true);
  assert.equal(isMonthlySyncDue(tenDaysAgo, now), false);
  assert.equal(isMonthlySyncDue(thirtyFiveDaysAgo, now), true);

  const thirtySecondsAgo = new Date(now - 30 * 1000).toISOString();
  const twoMinutesAgo = new Date(now - 120 * 1000).toISOString();
  assert.equal(isAutoSyncDue(null, 45_000, now), true);
  assert.equal(isAutoSyncDue(thirtySecondsAgo, 45_000, now), false);
  assert.equal(isAutoSyncDue(twoMinutesAgo, 45_000, now), true);
});

test('htmlToArticleParagraphs preserves Blogger Word HTML formatting, punctuation, lists, highlights, headings, and links', () => {
  const msWordBloggerHtml = `
    <div class="separator" style="clear: both;"><a href="https://blogger.googleusercontent.com/hero.jpg"><img src="https://blogger.googleusercontent.com/hero.jpg" /></a></div>
    <p class="MsoNormal"><b>The Science of Auras: Can We Really See Energy Fields?</b><o:p></o:p></p>
    <p class="MsoNormal">Have you ever noticed a glowing light or a colorful mist
    around someone? Auras reflect emotions, thoughts, and overall
    <b>well-being</b>.<o:p></o:p></p>
    <ul type="disc">
      <li class="MsoNormal"><b>What
      is an aura</b>, and what do colors mean?<o:p></o:p></li>
      <li class="MsoNormal"><span style="background-color: #ffe599;">Key focus</span> — practice with <a href="https://atmasaadhaan.com/courses">Pranayama Guide</a>.<o:p></o:p></li>
    </ul>
    <div align="center"><hr size="2" width="100%" /></div>
    <p class="MsoNormal"><b>What Is an Aura?</b><o:p></o:p></p>
    <p class="MsoNormal">Modern science explores biofields.<o:p></o:p></p>
    <p class="MsoNormal"><b>1. Biofield Science</b><o:p></o:p></p>
    <ol start="1" type="1">
      <li class="MsoNormal">First <i>mindful</i> breath<o:p></o:p></li>
      <li class="MsoNormal">Second <mark>inner glow</mark><o:p></o:p></li>
    </ol>
  `;

  const paragraphs = htmlToArticleParagraphs(
    msWordBloggerHtml,
    'The Science of Auras: Can We Really See Energy Fields?'
  );

  assert.equal(paragraphs[0], 'Have you ever noticed a glowing light or a colorful mist around someone? Auras reflect emotions, thoughts, and overall **well-being**.');
  assert.ok(!paragraphs[0].includes(' .'), 'Should not leave stray space before period');
  assert.equal(paragraphs[1], '• **What is an aura**, and what do colors mean?');
  assert.equal(paragraphs[2], '• ==Key focus== — practice with [Pranayama Guide](https://atmasaadhaan.com/courses).');
  assert.equal(paragraphs[3], '## What Is an Aura?');
  assert.equal(paragraphs[4], 'Modern science explores biofields.');
  assert.equal(paragraphs[5], '### 1. Biofield Science');
  assert.equal(paragraphs[6], '1. First *mindful* breath');
  assert.equal(paragraphs[7], '2. Second ==inner glow==');
});


