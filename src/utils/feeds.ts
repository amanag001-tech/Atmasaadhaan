import { BlogPost, BookItem } from '../types.js';

export interface ParsedFeedItem {
  title: string;
  link: string;
  summary: string;
  publishedAt: string;
  author: string;
  category?: string;
  coverImage?: string;
  contentParagraphs?: string[];
  postId?: string;
}

function decodeHtmlEntities(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&rsquo;|&lsquo;/gi, "'")
    .replace(/&rdquo;|&ldquo;/gi, '"')
    .replace(/&bull;|&middot;/gi, '•')
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&#(\d+);/g, (_m, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : '';
    });
}

function stripHtmlTags(raw: string): string {
  return decodeHtmlEntities(raw)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractFirstImageUrlFromHtml(html: string): string | undefined {
  if (!html || typeof html !== 'string') return undefined;
  const imgMatch = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgMatch && imgMatch[1]) {
    const src = imgMatch[1].trim();
    if (src.startsWith('http://') || src.startsWith('https://')) {
      return src;
    }
  }
  return undefined;
}

export function upgradeBloggerThumbnailUrl(rawUrl?: string): string | undefined {
  if (!rawUrl || typeof rawUrl !== 'string') return undefined;
  const clean = rawUrl.trim();
  if (!clean.startsWith('http://') && !clean.startsWith('https://')) {
    return undefined;
  }
  return clean.replace(/\/s\d+(?:-[^/]+)?\//, '/s1200/');
}

function wrapInlineToken(inner: string, marker: string): string {
  const cleaned = inner.replace(/\s+/g, ' ').trim();
  if (!cleaned) return ' ';
  const lead = /^\s/.test(inner) ? ' ' : '';
  const trail = /\s$/.test(inner) ? ' ' : '';
  return `${lead}${marker}${cleaned}${marker}${trail}`;
}

function normalizeInlineFormattingText(line: string): string {
  return line
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:?!])/g, '$1')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/\*{4,}/g, '')
    .replace(/={4,}/g, '')
    .trim();
}

export function htmlToArticleParagraphs(
  rawHtml: string,
  articleTitle?: string
): string[] {
  if (!rawHtml || typeof rawHtml !== 'string') return [];

  let text = decodeHtmlEntities(rawHtml)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    // Strip Microsoft Word empty <o:p> tags without inserting stray spaces
    .replace(/<\/?o:p[^>]*>/gi, '')
    // Remove Blogger hero image separator block (already extracted as coverImage)
    .replace(
      /<div[^>]*class=["'][^"']*separator[^"']*["'][^>]*>\s*(?:<a[^>]*>)?\s*<img[^>]*>\s*(?:<\/a>)?\s*<\/div>/i,
      ' '
    )
    // Flatten HTML source newlines inside tags/paragraphs before block conversion
    .replace(/[\r\n\t]+/g, ' ');

  // Horizontal dividers -> section marker
  text = text.replace(
    /<div[^>]*>\s*<hr\b[^>]*\/?>\s*<\/div>|<hr\b[^>]*\/?>/gi,
    '\n---\n'
  );

  // Flatten block wrappers inside <li> so bullet items remain on one clean aligned line
  const flattenListItemInner = (body: string): string =>
    body
      .replace(/<\/?(?:p|div|span[^>]*>\s*<\/span)[^>]*>/gi, ' ')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/^\s*(?:•|\u2022|&#8226;|-|\*)\s*/u, '')
      .replace(/\s+/g, ' ')
      .trim();

  // Ordered lists -> sequential 1. 2. 3.
  text = text.replace(/<ol\b[^>]*>([\s\S]*?)<\/ol>/gi, (_m, inner: string) => {
    let index = 0;
    return inner.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_li, body: string) => {
      index += 1;
      const cleaned = flattenListItemInner(body);
      return cleaned ? `\n${index}. ${cleaned}\n` : '\n';
    });
  });

  // Unordered list items & standalone headings/blockquotes
  text = text
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_li, body: string) => {
      const cleaned = flattenListItemInner(body);
      return cleaned ? `\n• ${cleaned}\n` : '\n';
    })
    .replace(/<h[12]\b[^>]*>([\s\S]*?)<\/h[12]>/gi, '\n## $1\n')
    .replace(/<h[3-6]\b[^>]*>([\s\S]*?)<\/h[3-6]>/gi, '\n### $1\n')
    .replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, '\n> $1\n');

  // Inline formatting BEFORE stripping remaining tags (preserve multi-style spans like bold + background highlight)
  text = text
    .replace(/<mark\b[^>]*>([\s\S]*?)<\/mark>/gi, (_m, inner: string) =>
      wrapInlineToken(inner, '==')
    )
    .replace(
      /<span\b[^>]*style=["']([^"']*)["'][^>]*>([\s\S]*?)<\/span>/gi,
      (_m, styleStr: string, inner: string) => {
        const hasHighlight =
          /background(?:-color)?\s*:\s*(?!(?:transparent|none|inherit|initial|white|#fff(?:fff)?|rgb\(\s*255\s*,\s*255\s*,\s*255\s*\))\b)[^;"']+/i.test(
            styleStr
          );
        const hasBold = /font-weight\s*:\s*(?:bold|bolder|[6-9]00)\b/i.test(
          styleStr
        );
        const hasItalic = /font-style\s*:\s*italic\b/i.test(styleStr);
        let formatted = inner;
        if (hasItalic) formatted = wrapInlineToken(formatted, '*');
        if (hasBold) formatted = wrapInlineToken(formatted, '**');
        if (hasHighlight) formatted = wrapInlineToken(formatted, '==');
        return formatted;
      }
    )
    .replace(
      /<(?:b|strong)\b[^>]*>([\s\S]*?)<\/(?:b|strong)>/gi,
      (_m, inner: string) => wrapInlineToken(inner, '**')
    )
    .replace(
      /<(?:i|em)\b[^>]*>([\s\S]*?)<\/(?:i|em)>/gi,
      (_m, inner: string) => wrapInlineToken(inner, '*')
    )
    .replace(
      /<a\b[^>]*href=["'](https?:\/\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
      (_m, href: string, labelHtml: string) => {
        const cleanLabel = labelHtml.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
        if (!cleanLabel) return '';
        return ` [${cleanLabel.replace(/\*\*/g, '').replace(/==/g, '').trim()}](${href}) `;
      }
    );

  // Convert explicit structural line breaks & block boundaries to sentinel newlines
  text = text
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|div|section|article|tr|ul|ol)>/gi, '\n')
    .replace(/<\/?(?:td|th)\b[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '');

  const normalizedTitle = (articleTitle || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  const rawLines = text
    .split(/\n+/)
    .map((line) => normalizeInlineFormattingText(line))
    .filter(
      (line) =>
        line.length > 0 &&
        line !== '##' &&
        line !== '###' &&
        line !== '•' &&
        line !== '**' &&
        line !== '==' &&
        line !== '*'
    );

  const promotedLines: string[] = [];
  let sawSectionDivider = false;

  for (let i = 0; i < rawLines.length; i += 1) {
    const line = rawLines[i];
    if (line === '---') {
      sawSectionDivider = true;
      if (promotedLines.length > 0 && promotedLines[promotedLines.length - 1] !== '---') {
        promotedLines.push('---');
      }
      continue;
    }

    const pureBoldMatch = line.match(/^\*\*([^*\n]+)\*\*$/);
    if (pureBoldMatch) {
      const headingInner = pureBoldMatch[1].trim();
      const normalizedInner = headingInner
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();

      // Skip repeated article title line immediately below the hero image
      if (
        normalizedTitle &&
        promotedLines.length <= 1 &&
        (normalizedInner === normalizedTitle ||
          normalizedInner.startsWith(normalizedTitle) ||
          normalizedTitle.startsWith(normalizedInner))
      ) {
        sawSectionDivider = false;
        continue;
      }

      const isNumberedHeading = /^\d+\.\s+/.test(headingInner);
      const isHeadingLike =
        headingInner.length <= 105 &&
        (sawSectionDivider ||
          isNumberedHeading ||
          !/[.!]$/.test(headingInner));

      if (isHeadingLike) {
        if (sawSectionDivider && !isNumberedHeading) {
          if (promotedLines[promotedLines.length - 1] === '---') {
            promotedLines.pop();
          }
          promotedLines.push(`## ${headingInner}`);
        } else {
          promotedLines.push(`### ${headingInner}`);
        }
        sawSectionDivider = false;
        continue;
      }
    }

    sawSectionDivider = false;
    promotedLines.push(line);
  }

  return promotedLines.slice(0, 400);
}

function formatPublishedDate(rawDate: string): string {
  if (!rawDate) return 'Recent';
  const parsed = Date.parse(rawDate);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    });
  }
  return rawDate.slice(0, 16);
}

function inferBlogCategory(title: string, explicitCategory?: string): string {
  if (explicitCategory && explicitCategory.trim()) {
    return explicitCategory.trim();
  }
  const lower = title.toLowerCase();
  if (
    lower.includes('hz') ||
    lower.includes('sound') ||
    lower.includes('reiki') ||
    lower.includes('chakra') ||
    lower.includes('healing') ||
    lower.includes('frequency')
  ) {
    return 'Energy Healing';
  }
  if (
    lower.includes('kundalini') ||
    lower.includes('pranayama') ||
    lower.includes('breath') ||
    lower.includes('swar')
  ) {
    return 'Kundalini & Pranayama';
  }
  if (lower.includes('ttc') || lower.includes('teacher training') || lower.includes('yoga')) {
    return 'Online Yoga TTC';
  }
  return 'AtmaSaadhaan Blogger';
}

function computeReadTime(paragraphs: string[]): string {
  const words = paragraphs.join(' ').split(/\s+/).filter(Boolean).length;
  const mins = Math.max(2, Math.round(words / 180));
  return `${mins} min read`;
}

function extractTagValue(block: string, tagName: string): string {
  const regex = new RegExp(
    `<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`,
    'i'
  );
  const match = block.match(regex);
  return match ? stripHtmlTags(match[1]) : '';
}

function extractRawTagValue(block: string, tagName: string): string {
  const regex = new RegExp(
    `<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`,
    'i'
  );
  const match = block.match(regex);
  return match ? match[1] : '';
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

export function normalizeBloggerFeedUrl(rawUrl: string): string {
  const clean = String(rawUrl || '').trim();
  if (!clean) return '';
  const withProto = /^https?:\/\//i.test(clean) ? clean : `https://${clean}`;
  try {
    const parsed = new URL(withProto);
    const host = parsed.hostname.toLowerCase();
    if (host.endsWith('.blogspot.com') || host.includes('.blogspot.')) {
      if (parsed.pathname.includes('/feeds/posts/')) {
        if (!parsed.searchParams.has('alt')) {
          parsed.searchParams.set('alt', 'json');
        }
        if (!parsed.searchParams.has('max-results')) {
          parsed.searchParams.set('max-results', '50');
        }
        return parsed.toString();
      }
      return `${parsed.origin}/feeds/posts/default?alt=json&max-results=50`;
    }
    return withProto;
  } catch {
    return clean;
  }
}

export function extractBlogspotUrlsFromProfileHtml(html: string): string[] {
  if (!html || typeof html !== 'string') return [];
  const matches = html.match(/https?:\/\/([a-z0-9-]+)\.blogspot\.com\b/gi) || [];
  const seen = new Set<string>();
  const urls: string[] = [];
  for (const m of matches) {
    const normalized = m.toLowerCase().replace(/^http:/, 'https:');
    const host = normalized.replace(/^https:\/\//, '');
    if (
      host === 'www.blogspot.com' ||
      host === 'draft.blogspot.com' ||
      host === 'accounts.blogspot.com'
    ) {
      continue;
    }
    if (!seen.has(normalized)) {
      seen.add(normalized);
      urls.push(normalized);
    }
  }
  return urls;
}

export function parseBloggerJsonFeed(
  rawJsonOrText: string | Record<string, unknown>,
  fallbackAuthor = 'Chandra Prakash Kediya'
): ParsedFeedItem[] {
  let obj: Record<string, unknown> | null = null;
  if (typeof rawJsonOrText === 'string') {
    const trimmed = rawJsonOrText.trim();
    if (!trimmed.startsWith('{')) return [];
    try {
      obj = JSON.parse(trimmed) as Record<string, unknown>;
    } catch {
      return [];
    }
  } else if (rawJsonOrText && typeof rawJsonOrText === 'object') {
    obj = rawJsonOrText;
  }

  const feed = obj?.feed as Record<string, unknown> | undefined;
  const entries = Array.isArray(feed?.entry)
    ? (feed.entry as Array<Record<string, unknown>>)
    : [];
  const items: ParsedFeedItem[] = [];

  for (const entry of entries) {
    const titleObj = entry.title as { $t?: string } | undefined;
    const title = decodeHtmlEntities(String(titleObj?.$t || '')).trim();
    if (!title) continue;

    const links = Array.isArray(entry.link)
      ? (entry.link as Array<{ rel?: string; href?: string }>)
      : [];
    const altLink =
      links.find((l) => l?.rel === 'alternate' && typeof l?.href === 'string')
        ?.href || '';

    const contentObj = entry.content as { $t?: string } | undefined;
    const summaryObj = entry.summary as { $t?: string } | undefined;
    const rawHtml = String(contentObj?.$t || summaryObj?.$t || '');
    const paragraphs = htmlToArticleParagraphs(rawHtml, title);
    const plainBody = paragraphs
      .filter((line) => !line.startsWith('##') && line !== '---')
      .map((line) =>
        line
          .replace(/^(?:•|-|\*|\d+\.)\s+/, '')
          .replace(/\*\*|==|\*/g, '')
          .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      )
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    const plainSummary = plainBody || stripHtmlTags(rawHtml);

    const publishedObj = entry.published as { $t?: string } | undefined;
    const updatedObj = entry.updated as { $t?: string } | undefined;
    const rawDate = String(publishedObj?.$t || updatedObj?.$t || '');

    const authorArr = Array.isArray(entry.author)
      ? (entry.author as Array<{ name?: { $t?: string } }>)
      : [];
    const rawAuthor = String(authorArr[0]?.name?.$t || '').trim();
    const author =
      !rawAuthor || rawAuthor.toLowerCase().startsWith('atmasaadhaan')
        ? fallbackAuthor
        : rawAuthor;

    const categories = Array.isArray(entry.category)
      ? (entry.category as Array<{ term?: string }>)
      : [];
    const explicitCat = categories[0]?.term;

    const mediaThumb = entry['media$thumbnail'] as { url?: string } | undefined;
    const coverImage =
      extractFirstImageUrlFromHtml(rawHtml) ||
      upgradeBloggerThumbnailUrl(mediaThumb?.url);

    const idObj = entry.id as { $t?: string } | undefined;

    items.push({
      title,
      link: altLink,
      summary:
        (plainSummary.length > 250
          ? `${plainSummary.slice(0, 247).trim()}...`
          : plainSummary) || title,
      publishedAt: formatPublishedDate(rawDate),
      author,
      category: inferBlogCategory(title, explicitCat),
      coverImage,
      contentParagraphs:
        paragraphs.length > 0 ? paragraphs : [plainSummary || title],
      postId: idObj?.$t,
    });
  }

  return items;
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
    const rawDesc =
      extractRawTagValue(block, 'content:encoded') ||
      extractRawTagValue(block, 'description');
    const desc = stripHtmlTags(rawDesc);
    const paragraphs = htmlToArticleParagraphs(rawDesc);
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
      coverImage: extractFirstImageUrlFromHtml(decodeHtmlEntities(rawDesc)),
      contentParagraphs: paragraphs.length > 0 ? paragraphs : undefined,
    });
  }

  if (items.length > 0) return items;

  const atomMatches = xml.match(/<entry\b[\s\S]*?<\/entry>/gi) || [];
  for (const block of atomMatches) {
    const title = extractTagValue(block, 'title');
    if (!title) continue;
    const link = extractAtomLink(block);
    const rawBody =
      extractRawTagValue(block, 'content') ||
      extractRawTagValue(block, 'summary');
    const summary = stripHtmlTags(rawBody);
    const paragraphs = htmlToArticleParagraphs(rawBody);
    const published =
      extractTagValue(block, 'published') || extractTagValue(block, 'updated');
    const authorName =
      extractTagValue(block, 'name') ||
      extractTagValue(block, 'author') ||
      fallbackAuthor;
    const thumbMatch = block.match(/<media:thumbnail[^>]*url=["']([^"']+)["']/i);

    items.push({
      title,
      link,
      summary: summary.slice(0, 260) || title,
      publishedAt: published ? formatPublishedDate(published) : 'Recent',
      author: authorName,
      coverImage:
        extractFirstImageUrlFromHtml(decodeHtmlEntities(rawBody)) ||
        upgradeBloggerThumbnailUrl(thumbMatch?.[1]),
      contentParagraphs: paragraphs.length > 0 ? paragraphs : undefined,
    });
  }

  return items;
}

export function feedItemsToBlogPosts(
  feedItems: ParsedFeedItem[],
  category = 'Guest Bloggers'
): BlogPost[] {
  return feedItems.map((item, idx) => {
    const paragraphs =
      item.contentParagraphs && item.contentParagraphs.length > 0
        ? item.contentParagraphs
        : [item.summary];
    const slugBase = item.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 72);
    const postIdSuffix = item.postId?.match(/post-(\d+)/)?.[1];
    const id = postIdSuffix
      ? `blogger-${postIdSuffix}`
      : `feed-${Date.now()}-${idx}-${slugBase.slice(0, 24)}`;

    return {
      id,
      slug: slugBase || id,
      title: item.title,
      category: item.category || category,
      readTime: computeReadTime(paragraphs),
      publishedAt: item.publishedAt,
      author: item.author,
      summary: item.summary,
      keyTakeaway:
        item.link && item.link.includes('blogspot.com')
          ? 'Published live from the official AtmaSaadhaan Blogger journal (atmasaadhaan.blogspot.com).'
          : 'Shared via connected AtmaSaadhaan contributor network.',
      content: paragraphs,
      sourceUrl: item.link || undefined,
      coverImage: item.coverImage || undefined,
    };
  });
}

export function parseBlogFeedPayload(
  rawPayload: string,
  fallbackAuthor = 'Chandra Prakash Kediya',
  defaultCategory = 'Guest Bloggers'
): BlogPost[] {
  const trimmed = String(rawPayload || '').trim();
  if (!trimmed) return [];
  if (trimmed.startsWith('{')) {
    const jsonItems = parseBloggerJsonFeed(trimmed, fallbackAuthor);
    if (jsonItems.length > 0) {
      return feedItemsToBlogPosts(jsonItems, defaultCategory);
    }
  }
  const xmlItems = parseRssOrAtomFeed(trimmed, fallbackAuthor);
  return feedItemsToBlogPosts(xmlItems, defaultCategory);
}

export function mergeLiveBlogPosts(
  existing: BlogPost[],
  incoming: BlogPost[]
): { blogs: BlogPost[]; addedCount: number; updatedCount: number } {
  const normalizeKey = (b: Pick<BlogPost, 'title' | 'sourceUrl'>) =>
    (b.sourceUrl || '').trim().toLowerCase() || b.title.trim().toLowerCase();

  const incomingByUrl = new Map<string, BlogPost>();
  const incomingByTitle = new Map<string, BlogPost>();
  for (const post of incoming) {
    if (post.sourceUrl) {
      incomingByUrl.set(post.sourceUrl.trim().toLowerCase(), post);
    }
    incomingByTitle.set(post.title.trim().toLowerCase(), post);
  }

  let updatedCount = 0;
  const updatedExisting = existing.map((prev) => {
    const match =
      (prev.sourceUrl
        ? incomingByUrl.get(prev.sourceUrl.trim().toLowerCase())
        : undefined) || incomingByTitle.get(prev.title.trim().toLowerCase());
    if (!match) return prev;
    if (prev.id.startsWith('blogger-') || prev.id.startsWith('feed-')) {
      const changed =
        prev.title !== match.title ||
        prev.summary !== match.summary ||
        prev.coverImage !== match.coverImage ||
        prev.readTime !== match.readTime ||
        JSON.stringify(prev.content) !== JSON.stringify(match.content);
      if (changed) {
        updatedCount += 1;
        return {
          ...prev,
          ...match,
          id: prev.id,
        };
      }
    }
    return prev;
  });

  const seenUrls = new Set(
    updatedExisting
      .map((b) => b.sourceUrl?.trim().toLowerCase())
      .filter((u): u is string => Boolean(u))
  );
  const seenTitles = new Set(
    updatedExisting.map((b) => b.title.trim().toLowerCase())
  );
  const seenBatch = new Set<string>();

  const additions = incoming.filter((post) => {
    const urlKey = post.sourceUrl?.trim().toLowerCase();
    const titleKey = post.title.trim().toLowerCase();
    const batchKey = normalizeKey(post);
    if (seenBatch.has(batchKey)) return false;
    if (urlKey && seenUrls.has(urlKey)) return false;
    if (seenTitles.has(titleKey)) return false;
    seenBatch.add(batchKey);
    return true;
  });

  return {
    blogs: [...additions, ...updatedExisting],
    addedCount: additions.length,
    updatedCount,
  };
}

export function extractAmazonAsin(urlOrText: string): string | null {
  const m = String(urlOrText || '').match(/\/dp\/([A-Z0-9]{10})\b/i);
  return m ? m[1].toUpperCase() : null;
}

function normalizeBookMatchTitle(title: string): string {
  return String(title || '')
    .toLowerCase()
    .replace(/\(([^)]+)\)/g, (_m, inner: string) =>
      /\bpart\s*\d+\b/i.test(inner) ? ` ${inner} ` : ' '
    )
    .replace(/\bpart\s+(\d+)\b/g, 'book $1')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function parseAmazonAuthorBooksHtml(
  html: string,
  authorKeyword = 'kediya'
): BookItem[] {
  if (!html || typeof html !== 'string') return [];

  const cards = html.split(/data-component-type=["']s-search-result["']/i);
  if (cards.length <= 1) return [];

  const results: BookItem[] = [];
  const seenAsins = new Set<string>();

  for (const card of cards.slice(1)) {
    const dpMatch = card.match(/href=["']([^"']*\/dp\/([A-Z0-9]{10})[^"']*)["']/i);
    const asin = dpMatch?.[2]?.toUpperCase();
    if (!asin || seenAsins.has(asin)) continue;

    const titleMatch =
      card.match(/<h2[^>]*>[\s\S]*?<span[^>]*>([^<]+)<\/span>/i) ||
      card.match(/<h2[^>]*aria-label=["']([^"']+)["']/i);
    const rawTitle = titleMatch ? decodeHtmlEntities(titleMatch[1]).trim() : '';
    if (!rawTitle || /^add to cart$/i.test(rawTitle)) continue;

    const bySegmentMatch = card.match(
      /by\s*<\/span>([\s\S]{0,600})/i
    );
    const byPlain = stripHtmlTags(bySegmentMatch?.[1] || '').toLowerCase();
    if (
      authorKeyword &&
      !byPlain.includes(authorKeyword.toLowerCase()) &&
      !byPlain.includes('chandra prakash') &&
      !byPlain.includes('chaandra prakash')
    ) {
      continue;
    }

    const imgMatch =
      card.match(/<img[^>]*class=["'][^"']*s-image[^"']*["'][^>]*src=["']([^"']+)["']/i) ||
      card.match(/src=["'](https:\/\/m\.media-amazon\.com\/images\/I\/[^"']+)["']/i);
    const coverImage = imgMatch?.[1]?.trim() || '';

    const usdPriceMatch = card.match(/\$\s*(\d+(?:\.\d{1,2})?)/);
    const parsedUsd = usdPriceMatch ? Number(usdPriceMatch[1]) : 9.99;
    const priceUsd = Number.isFinite(parsedUsd) && parsedUsd > 0 ? parsedUsd : 9.99;
    const priceInr = Math.round(priceUsd * 94);

    const dateMatch = byPlain.match(
      /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{1,2},\s+\d{4}\b/i
    );
    const publishedMonth = dateMatch ? dateMatch[0] : 'Live on Amazon';

    seenAsins.add(asin);
    results.push({
      id: `book-amz-${asin.toLowerCase()}`,
      title: rawTitle,
      subtitle: 'Authored by Chandra Prakash Kediya · Live on Amazon',
      tag: 'Live on Amazon',
      tagColor: 'primary',
      rating: 'Chandra Prakash Kediya',
      reviewsCount: 'Synced Live · Amazon Store',
      statusBadge: 'Live on Amazon',
      description: `${rawTitle} by Chandra Prakash Kediya—newly synced directly from Amazon Worldwide.`,
      priceInr,
      priceUsd,
      priceDisplay: `From ₹${priceInr.toLocaleString('en-IN')} / $${priceUsd} USD`,
      usdDisplay: `$${priceUsd.toFixed(2)} USD`,
      formatLabel: 'Kindle / Paperback / Hardcover',
      coverImage,
      amazonUrl: `https://www.amazon.com/dp/${asin}`,
      pages: 180,
      language: 'English',
      publishedMonth,
      excerpt: [
        `${rawTitle} by Chandra Prakash Kediya, available worldwide on Amazon.`,
      ],
      chapters: ['Foundational Teachings', 'Guided Daily Practice'],
    });
  }

  return results;
}

export function mergeUniqueBooks(
  existing: BookItem[],
  incoming: BookItem[]
): BookItem[] {
  const seenAsins = new Set(
    existing
      .map((b) => extractAmazonAsin(b.amazonUrl))
      .filter((a): a is string => Boolean(a))
  );
  const seenRawTitles = new Set(
    existing.map((b) => b.title.trim().toLowerCase())
  );
  const seenNormalizedTitles = new Set(
    existing.map((b) => normalizeBookMatchTitle(b.title))
  );

  const additions: BookItem[] = [];
  for (const book of incoming) {
    const asin = extractAmazonAsin(book.amazonUrl);
    const rawTitle = book.title.trim().toLowerCase();
    const normTitle = normalizeBookMatchTitle(book.title);
    if (asin && seenAsins.has(asin)) continue;
    if (seenRawTitles.has(rawTitle)) continue;
    if (normTitle && seenNormalizedTitles.has(normTitle)) continue;

    if (asin) seenAsins.add(asin);
    seenRawTitles.add(rawTitle);
    if (normTitle) seenNormalizedTitles.add(normTitle);
    additions.push(book);
  }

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

export function isAutoSyncDue(
  lastSyncedIso: string | null | undefined,
  ttlMs: number,
  nowMs = Date.now()
): boolean {
  if (!lastSyncedIso) return true;
  const parsed = Date.parse(lastSyncedIso);
  if (Number.isNaN(parsed)) return true;
  return nowMs - parsed >= Math.max(0, ttlMs);
}
