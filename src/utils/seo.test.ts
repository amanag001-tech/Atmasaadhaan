import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { BLOG_POSTS, COURSES, DEFAULT_PROGRAMS_AND_SEVA } from '../data/atmasaadhaanData';
import {
  ALL_INDEXABLE_PATHS,
  buildBlogArticleSeoMetadata,
  buildGlobalJsonLdGraph,
  buildLlmsTxt,
  buildRobotsTxt,
  buildRouteSeoMetadata,
  buildSitemapXml,
  fitSeoDescription,
  fitSeoTitle,
  injectRouteSeoIntoHtml,
  resolveSiteBaseUrl,
} from './seo';

test('resolveSiteBaseUrl prefers valid APP_URL and strips trailing slash', () => {
  assert.equal(
    resolveSiteBaseUrl('https://atmasaadhaan.org/', 'http://localhost:3000'),
    'https://atmasaadhaan.org'
  );
  assert.equal(
    resolveSiteBaseUrl('MY_APP_URL', 'https://ais-pre-xyz.run.app/'),
    'https://ais-pre-xyz.run.app'
  );
});

test('fitSeoTitle and fitSeoDescription adhere to SERP length constraints (30-60 title, 120-160 desc)', () => {
  const home = buildRouteSeoMetadata('home', 'https://atmasaadhaan.com');
  assert.ok(home.title.length >= 30 && home.title.length <= 60);
  assert.ok(home.description.length >= 120 && home.description.length <= 160);

  const astrology = buildRouteSeoMetadata(
    'personal-astrology',
    'https://atmasaadhaan.com'
  );
  assert.ok(astrology.title.length <= 60);
  assert.ok(astrology.description.length >= 120 && astrology.description.length <= 160);
  assert.equal(astrology.canonicalUrl, 'https://atmasaadhaan.com/personal-astrology');

  assert.ok(fitSeoTitle('A'.repeat(90)).length <= 60);
  const padded = fitSeoDescription('Short description.');
  assert.ok(padded.length >= 120 && padded.length <= 160);
});

test('buildGlobalJsonLdGraph includes Organization, Founder, FAQs, Books, Courses, and Services', () => {
  const graph = buildGlobalJsonLdGraph('https://atmasaadhaan.com') as {
    '@graph': Array<Record<string, unknown>>;
  };
  assert.ok(Array.isArray(graph['@graph']));
  const serialized = JSON.stringify(graph);
  assert.ok(serialized.includes('Chandra Prakash Kediya'));
  assert.ok(serialized.includes('atmasaadhaan@gmail.com'));
  assert.ok(serialized.includes('Kolkata'));
  assert.ok(serialized.includes('Worldwide'));
  assert.ok(serialized.includes('Pranashastra'));
  assert.ok(serialized.includes('FAQPage'));
});

test('buildSitemapXml and buildRobotsTxt include all 35+ routes cleanly', () => {
  const testimonials = buildRouteSeoMetadata(
    'testimonials',
    'https://atmasaadhaan.com'
  );
  assert.ok(testimonials.title.length >= 30 && testimonials.title.length <= 60);
  assert.ok(
    testimonials.description.length >= 120 &&
      testimonials.description.length <= 160
  );
  assert.equal(
    testimonials.canonicalUrl,
    'https://atmasaadhaan.com/testimonials'
  );

  const xml = buildSitemapXml('https://atmasaadhaan.com');
  assert.ok(xml.includes('<loc>https://atmasaadhaan.com/</loc>'));
  assert.ok(xml.includes('<loc>https://atmasaadhaan.com/yoga-ttc</loc>'));
  assert.ok(xml.includes('<loc>https://atmasaadhaan.com/personal-astrology</loc>'));
  assert.ok(xml.includes('<loc>https://atmasaadhaan.com/books</loc>'));
  assert.ok(xml.includes('<loc>https://atmasaadhaan.com/blog</loc>'));
  assert.ok(xml.includes('<loc>https://atmasaadhaan.com/testimonials</loc>'));
  assert.equal(
    (xml.match(/<url>/g) || []).length,
    ALL_INDEXABLE_PATHS.length + BLOG_POSTS.length
  );

  const robots = buildRobotsTxt('https://atmasaadhaan.com');
  assert.ok(robots.includes('Allow: /'));
  assert.ok(robots.includes('Disallow: /api/'));
  assert.ok(robots.includes('Sitemap: https://atmasaadhaan.com/sitemap.xml'));
});

test('legal policy routes meet SERP title and description constraints and appear in sitemap', () => {
  for (const route of [
    'privacy-policy',
    'refund-policy',
    'terms-and-conditions',
  ] as const) {
    const meta = buildRouteSeoMetadata(route, 'https://atmasaadhaan.com');
    assert.ok(
      meta.title.length >= 30 && meta.title.length <= 60,
      `${route} title length ${meta.title.length} out of bounds`
    );
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 160,
      `${route} description length ${meta.description.length} out of bounds`
    );
    assert.equal(meta.canonicalUrl, `https://atmasaadhaan.com/${route}`);
  }
  const xml = buildSitemapXml('https://atmasaadhaan.com');
  assert.ok(xml.includes('<loc>https://atmasaadhaan.com/privacy-policy</loc>'));
  assert.ok(xml.includes('<loc>https://atmasaadhaan.com/refund-policy</loc>'));
  assert.ok(
    xml.includes('<loc>https://atmasaadhaan.com/terms-and-conditions</loc>')
  );
  assert.ok(
    xml.includes('<loc>https://atmasaadhaan.com/corporate-programs</loc>')
  );

  const corpMeta = buildRouteSeoMetadata(
    'corporate-programs',
    'https://atmasaadhaan.com'
  );
  assert.ok(corpMeta.title.length >= 30 && corpMeta.title.length <= 60);
  assert.ok(
    corpMeta.description.length >= 120 && corpMeta.description.length <= 160
  );
});

test('/blog directory and all 3 international SEO articles include reading time, H2/H3 structure, and BlogPosting schema', () => {
  const blogIndexMeta = buildRouteSeoMetadata('blog', 'https://atmasaadhaan.com');
  assert.equal(blogIndexMeta.canonicalUrl, 'https://atmasaadhaan.com/blog');
  assert.ok(blogIndexMeta.title.length >= 30 && blogIndexMeta.title.length <= 60);
  assert.ok(
    blogIndexMeta.description.length >= 120 &&
      blogIndexMeta.description.length <= 160
  );

  const expectedTitles = [
    'How to Choose an Authentic Online Yoga Teacher Training Course from India',
    'Kundalini Awakening & Pranayama: Safe Practices for Modern Global Students',
    'Online Energy Healing from India: What to Expect in Your First Live Session',
  ];

  assert.equal(BLOG_POSTS.length, 3);
  for (const title of expectedTitles) {
    const post = BLOG_POSTS.find((p) => p.title === title);
    assert.ok(post, `Missing required article: ${title}`);
    assert.ok(post.slug && post.slug.length > 10);
    assert.ok(/\d+\s+min read/i.test(post.readTime));
    assert.ok(
      post.sections && post.sections.length >= 3,
      `${title} should have >= 3 H2 sections`
    );
    assert.ok(
      post.sections.some((s) => s.subheadings && s.subheadings.length >= 2),
      `${title} should have structured H3 subheadings`
    );

    const articleMeta = buildBlogArticleSeoMetadata(
      post,
      'https://atmasaadhaan.com'
    );
    assert.equal(
      articleMeta.canonicalUrl,
      `https://atmasaadhaan.com/blog/${post.slug}`
    );
    assert.equal(articleMeta.ogType, 'article');
    assert.equal(
      (articleMeta.jsonLd as { '@type': string })['@type'],
      'BlogPosting'
    );
  }
});

test('index.html, public/sitemap.xml, public/robots.txt, and all route descriptions pass full SEO contract', () => {
  for (const route of ALL_INDEXABLE_PATHS) {
    const meta = buildRouteSeoMetadata(route, 'https://atmasaadhaan.com');
    assert.ok(
      meta.description.length <= 160,
      `${route} description length ${meta.description.length} exceeds 160`
    );
    assert.ok(meta.title.length <= 60, `${route} title exceeds 60`);
  }

  const indexHtml = fs.readFileSync(
    path.resolve(process.cwd(), 'index.html'),
    'utf8'
  );
  const descMatch = indexHtml.match(
    /<meta\s+name="description"\s+content="([^"]+)"/i
  );
  assert.ok(descMatch, 'index.html must include meta description');
  const cleanDesc = descMatch[1].replace(/&amp;/g, '&');
  assert.ok(
    cleanDesc.length < 160,
    `index.html meta description length ${cleanDesc.length} must be under 160 chars`
  );

  assert.ok(
    indexHtml.includes('<link rel="canonical" href="https://atmasaadhaan.com/"'),
    'index.html must include canonical link'
  );
  for (const tag of [
    'property="og:type"',
    'property="og:title"',
    'property="og:description"',
    'property="og:url"',
    'property="og:image"',
    'name="twitter:card"',
    'name="twitter:title"',
    'name="twitter:description"',
    'name="twitter:image"',
  ]) {
    assert.ok(indexHtml.includes(tag), `index.html missing social tag: ${tag}`);
  }

  const ldMatch = indexHtml.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
  );
  assert.ok(ldMatch, 'index.html must embed application/ld+json script');
  const parsedLd = JSON.parse(ldMatch[1]) as {
    '@graph': Array<Record<string, unknown>>;
  };
  assert.ok(Array.isArray(parsedLd['@graph']));

  const hasOrg = parsedLd['@graph'].some(
    (node) =>
      Array.isArray(node['@type']) &&
      (node['@type'] as string[]).includes('EducationalOrganization')
  );
  assert.ok(hasOrg, 'JSON-LD @graph must include EducationalOrganization');

  const courseNodes = parsedLd['@graph'].filter(
    (node) => node['@type'] === 'Course'
  );
  assert.equal(
    courseNodes.length,
    COURSES.length + DEFAULT_PROGRAMS_AND_SEVA.length
  );
  for (const courseNode of courseNodes) {
    const offers = courseNode.offers as { priceCurrency?: string };
    assert.equal(offers?.priceCurrency, 'USD');
  }

  const hasFaq = parsedLd['@graph'].some((node) => node['@type'] === 'FAQPage');
  assert.ok(hasFaq, 'JSON-LD @graph must include FAQPage');

  const publicSitemap = fs.readFileSync(
    path.resolve(process.cwd(), 'public/sitemap.xml'),
    'utf8'
  );
  assert.ok(publicSitemap.includes('<loc>https://atmasaadhaan.com/blog</loc>'));
  for (const post of BLOG_POSTS) {
    assert.ok(
      publicSitemap.includes(
        `<loc>https://atmasaadhaan.com/blog/${post.slug}</loc>`
      )
    );
  }
  assert.equal(
    (publicSitemap.match(/<url>/g) || []).length,
    ALL_INDEXABLE_PATHS.length + BLOG_POSTS.length
  );

  const publicRobots = fs.readFileSync(
    path.resolve(process.cwd(), 'public/robots.txt'),
    'utf8'
  );
  assert.ok(publicRobots.includes('User-agent: *'));
  assert.ok(publicRobots.includes('Allow: /'));
  assert.ok(
    publicRobots.includes('Sitemap: https://atmasaadhaan.com/sitemap.xml')
  );
});

test('worldwide hreflang, AggregateRating (18 reviews), Blogger sameAs, llms.txt, Step 1 routes, 404 noindex, and SSR HTML route injection work cleanly', () => {
  const indexHtml = fs.readFileSync(
    path.resolve(process.cwd(), 'index.html'),
    'utf8'
  );
  for (const lang of ['x-default', 'en', 'hi', 'en-US', 'en-GB', 'en-AU', 'en-CA', 'en-IN']) {
    assert.ok(
      indexHtml.includes(`hreflang="${lang}"`),
      `index.html missing hreflang=${lang}`
    );
  }
  assert.ok(indexHtml.includes('AggregateRating'));
  assert.ok(indexHtml.includes('"ratingCount":"18"'));
  assert.ok(indexHtml.includes('og-atmasaadhaan.jpg'));
  assert.ok(indexHtml.includes('atmasaadhaan.blogspot.com'));

  // Deprecated meta tags must NOT exist
  assert.ok(!/<meta\s+name="keywords"/i.test(indexHtml));
  assert.ok(!/<meta\s+name="ICBM"/i.test(indexHtml));
  assert.ok(!/<meta\s+name="distribution"/i.test(indexHtml));
  assert.ok(!/<meta\s+name="coverage"/i.test(indexHtml));

  // Unconditional GTM tag must NOT be embedded before consent
  assert.ok(!indexHtml.includes('gtm.js?id=GTM-'));

  const livePost = {
    ...BLOG_POSTS[0],
    id: 'blogger-live-test',
    slug: 'science-of-auras-live',
    title: 'The Science of Auras: Can We Really See Energy Fields?',
    publishedAt: 'Dec 6, 2026',
    readTime: '6 min read',
    coverImage: 'https://blogger.googleusercontent.com/img/b/test/s1200/aura.jpg',
    content: ['Have you ever noticed a glowing light around someone?'],
  };

  const articleMeta = buildBlogArticleSeoMetadata(livePost, 'https://atmasaadhaan.com');
  assert.equal(articleMeta.imageUrl, livePost.coverImage);
  assert.equal((articleMeta.jsonLd as { datePublished?: string }).datePublished, '2026-12-06');
  assert.equal((articleMeta.jsonLd as { timeRequired?: string }).timeRequired, 'PT6M');
  assert.ok(((articleMeta.jsonLd as { wordCount?: number }).wordCount || 0) > 10);

  const dynamicSitemap = buildSitemapXml(
    'https://atmasaadhaan.com',
    ALL_INDEXABLE_PATHS,
    [livePost]
  );
  assert.ok(dynamicSitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'));
  assert.ok(dynamicSitemap.includes('hreflang="en-US"'));
  assert.ok(dynamicSitemap.includes('hreflang="hi"'));
  assert.ok(dynamicSitemap.includes('https://atmasaadhaan.com/faq'));
  assert.ok(dynamicSitemap.includes('https://atmasaadhaan.com/51-day-sadhana'));
  assert.ok(dynamicSitemap.includes('https://atmasaadhaan.com/yoga-for-beginners-and-seniors'));
  assert.ok(!dynamicSitemap.includes('/404'));
  assert.ok(dynamicSitemap.includes('https://atmasaadhaan.com/blog/science-of-auras-live'));

  const injectedCourseHtml = injectRouteSeoIntoHtml(
    indexHtml,
    '/yoga-ttc',
    'https://atmasaadhaan.com',
    [livePost]
  );
  assert.ok(injectedCourseHtml.includes('<link rel="canonical" href="https://atmasaadhaan.com/yoga-ttc" />'));
  assert.ok(injectedCourseHtml.includes('<link rel="alternate" hreflang="en-GB" href="https://atmasaadhaan.com/yoga-ttc" />'));
  assert.ok(injectedCourseHtml.includes('BreadcrumbList'));

  const injectedFaqHtml = injectRouteSeoIntoHtml(
    indexHtml,
    '/faq',
    'https://atmasaadhaan.com'
  );
  assert.ok(injectedFaqHtml.includes('FAQPage'));

  const injected404Html = injectRouteSeoIntoHtml(
    indexHtml,
    '/non-existent-spiritual-route',
    'https://atmasaadhaan.com'
  );
  assert.ok(injected404Html.includes('noindex, nofollow'));

  const injectedBlogHtml = injectRouteSeoIntoHtml(
    indexHtml,
    '/blog/science-of-auras-live',
    'https://atmasaadhaan.com',
    [livePost]
  );
  assert.ok(injectedBlogHtml.includes(livePost.coverImage));
  assert.ok(injectedBlogHtml.includes('BlogPosting'));

  const llmsTxt = buildLlmsTxt('https://atmasaadhaan.com', [livePost]);
  assert.ok(llmsTxt.includes('# AtmaSaadhaan'));
  assert.ok(llmsTxt.includes('https://atmasaadhaan.com/blog/science-of-auras-live'));
  assert.ok(fs.existsSync(path.resolve(process.cwd(), 'public/llms.txt')));
});

