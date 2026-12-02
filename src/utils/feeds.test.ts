import test from 'node:test';
import assert from 'node:assert/strict';
import { BOOKS } from '../data/atmasaadhaanData';
import {
  feedItemsToBlogPosts,
  isMonthlySyncDue,
  mergeUniqueBooks,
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

test('mergeUniqueBooks adds new titles and skips duplicates case-insensitively', () => {
  const duplicate = {
    ...BOOKS[0],
    id: 'dup',
    title: 'pranashastra: breath | bandha | inner vision',
  };
  const brandNew = {
    ...BOOKS[0],
    id: 'new-dec',
    title: 'Yoga Nidra Sanctuary',
  };
  const merged = mergeUniqueBooks(BOOKS, [duplicate, brandNew]);
  assert.equal(merged.length, BOOKS.length + 1);
  assert.equal(merged[0].title, 'Yoga Nidra Sanctuary');
});

test('isMonthlySyncDue detects 30-day cycle accurately', () => {
  const now = Date.UTC(2026, 10, 27);
  const tenDaysAgo = new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString();
  const thirtyFiveDaysAgo = new Date(
    now - 35 * 24 * 60 * 60 * 1000
  ).toISOString();

  assert.equal(isMonthlySyncDue(null, now), true);
  assert.equal(isMonthlySyncDue(tenDaysAgo, now), false);
  assert.equal(isMonthlySyncDue(thirtyFiveDaysAgo, now), true);
});
