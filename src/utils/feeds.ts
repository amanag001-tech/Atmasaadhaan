import { BlogPost, BookItem } from '../types.js';

export interface ParsedFeedItem {
  title: string;
  link: string;
  summary: string;
  publishedAt: string;
  author: string;
}

function stripHtmlTags(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTagValue(block: string, tagName: string): string {
  const regex = new RegExp(
    `<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`,
    'i'
  );
  const match = block.match(regex);
  return match ? stripHtmlTags(match[1]) : '';
}

function extractAtomLink(block: string): string {
  const altMatch = block.match(
    /<link[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["']/i
  );
  if (altMatch) return altMatch[1];
  const anyHref = block.match(/<link[^>]*href=["']([^"']+)["']/i);
  if (anyHref) return anyHref[1];
  return extractTagValue(block, 'link');
}

export function parseRssOrAtomFeed(
  xml: string,
  fallbackAuthor = 'Guest Blogger'
): ParsedFeedItem[] {
  const items: ParsedFeedItem[] = [];
  if (!xml || typeof xml !== 'string') return items;

  const rssMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of rssMatches) {
    const title = extractTagValue(block, 'title');
    if (!title) continue;
    const link = extractTagValue(block, 'link');
    const desc =
      extractTagValue(block, 'description') ||
      extractTagValue(block, 'content:encoded');
    const pubDate =
      extractTagValue(block, 'pubDate') || extractTagValue(block, 'dc:date');
    const author =
      extractTagValue(block, 'dc:creator') ||
      extractTagValue(block, 'author') ||
      fallbackAuthor;

    items.push({
      title,
      link,
      summary: desc.slice(0, 260) || title,
      publishedAt: pubDate ? pubDate.slice(0, 16) : 'Recent',
      author,
    });
  }

  if (items.length > 0) return items;

  const atomMatches = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  for (const block of atomMatches) {
    const title = extractTagValue(block, 'title');
    if (!title) continue;
    const link = extractAtomLink(block);
    const summary =
      extractTagValue(block, 'summary') || extractTagValue(block, 'content');
    const published =
      extractTagValue(block, 'published') || extractTagValue(block, 'updated');
    const authorName =
      extractTagValue(block, 'name') ||
      extractTagValue(block, 'author') ||
      fallbackAuthor;

    items.push({
      title,
      link,
      summary: summary.slice(0, 260) || title,
      publishedAt: published ? published.slice(0, 10) : 'Recent',
      author: authorName,
    });
  }

  return items;
}

export function feedItemsToBlogPosts(
  feedItems: ParsedFeedItem[],
  category = 'Guest Bloggers'
): BlogPost[] {
  return feedItems.map((item, idx) => ({
    id: `feed-${Date.now()}-${idx}-${item.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 24)}`,
    title: item.title,
    category,
    readTime: '4 min read',
    publishedAt: item.publishedAt,
    author: item.author,
    summary: item.summary,
    keyTakeaway:
      'Shared via connected AtmaSaadhaan contributor network.',
    content: [item.summary],
    sourceUrl: item.link || undefined,
  }));
}

export function mergeUniqueBooks(
  existing: BookItem[],
  incoming: BookItem[]
): BookItem[] {
  const seenTitles = new Set(
    existing.map((b) => b.title.trim().toLowerCase())
  );
  const additions = incoming.filter(
    (b) => !seenTitles.has(b.title.trim().toLowerCase())
  );
  return [...additions, ...existing];
}

export function isMonthlySyncDue(
  lastSyncedIso: string | null | undefined,
  nowMs = Date.now()
): boolean {
  if (!lastSyncedIso) return true;
  const parsed = Date.parse(lastSyncedIso);
  if (Number.isNaN(parsed)) return true;
  const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
  return nowMs - parsed >= thirtyDaysMs;
}
