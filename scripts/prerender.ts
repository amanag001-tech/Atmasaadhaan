import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import {
  BLOG_POSTS,
  COURSES,
  DEFAULT_PROGRAMS_AND_SEVA,
} from '../src/data/atmasaadhaanData.js';
import {
  ALL_INDEXABLE_PATHS,
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  DEFAULT_PUBLIC_SITE_URL,
  injectRouteSeoIntoHtml,
} from '../src/utils/seo.js';

function injectAppHtml(template: string, appHtml: string): string {
  if (template.includes('<div id="root"><!--app-html--></div>')) {
    return template.replace(
      '<div id="root"><!--app-html--></div>',
      `<div id="root">${appHtml}</div>`
    );
  }
  return template.replace(
    /<div\s+id="root">[\s\S]*?<\/div>/i,
    `<div id="root">${appHtml}</div>`
  );
}

async function runPrerender() {
  const cwd = process.cwd();
  const distDir = path.resolve(cwd, 'dist');
  const publicDir = path.resolve(cwd, 'public');
  const distIndexPath = path.join(distDir, 'index.html');
  const ssrBundlePath = path.resolve(cwd, 'dist-ssr', 'entry-ssr.js');

  if (!fs.existsSync(distIndexPath)) {
    throw new Error(`Missing built client template at ${distIndexPath}`);
  }
  if (!fs.existsSync(ssrBundlePath)) {
    throw new Error(`Missing built SSR entry at ${ssrBundlePath}`);
  }

  const template = fs.readFileSync(distIndexPath, 'utf8');
  const { renderRouteMarkup } = (await import(
    pathToFileURL(ssrBundlePath).href
  )) as {
    renderRouteMarkup: (
      url: string,
      blogs?: typeof BLOG_POSTS,
      programs?: typeof DEFAULT_PROGRAMS_AND_SEVA
    ) => { html: string; resolvedPath: string; statusCode: number };
  };

  let generatedCount = 0;

  // 1. Pre-render every clean indexable route
  for (const routePath of ALL_INDEXABLE_PATHS) {
    const reqPath = routePath === 'home' ? '/' : `/${routePath}`;
    const { html, statusCode } = renderRouteMarkup(
      reqPath,
      BLOG_POSTS,
      DEFAULT_PROGRAMS_AND_SEVA
    );
    if (statusCode !== 200) throw new Error(`Unexpected ${statusCode} for ${reqPath}`);
    const withMarkup = injectAppHtml(template, html);
    const fullHtml = injectRouteSeoIntoHtml(
      withMarkup,
      reqPath,
      DEFAULT_PUBLIC_SITE_URL,
      BLOG_POSTS
    );

    if (routePath === 'home') {
      fs.writeFileSync(distIndexPath, fullHtml, 'utf8');
    } else {
      const outDir = path.join(distDir, routePath);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), fullHtml, 'utf8');
    }
    generatedCount += 1;
  }

  // 1B. Pre-render course-registration deep links for static hosting
  for (const course of COURSES) {
    const subRoutes = [course.id, ...course.tiers.map((t) => `${course.id}/${t.id}`)];
    for (const subRoute of subRoutes) {
      const reqPath = `/course-registration/${subRoute}`;
      const { html, statusCode } = renderRouteMarkup(
        reqPath,
        BLOG_POSTS,
        DEFAULT_PROGRAMS_AND_SEVA
      );
      if (statusCode !== 200) throw new Error(`Unexpected ${statusCode} for ${reqPath}`);
      const fullHtml = injectRouteSeoIntoHtml(
        injectAppHtml(template, html),
        reqPath,
        DEFAULT_PUBLIC_SITE_URL,
        BLOG_POSTS
      );
      const outDir = path.join(distDir, 'course-registration', subRoute);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), fullHtml, 'utf8');
      generatedCount += 1;
    }
  }

  // 2. Pre-render blog articles
  for (const post of BLOG_POSTS) {
    const slug = post.slug || post.id;
    const reqPath = `/blog/${encodeURIComponent(slug)}`;
    const { html, statusCode } = renderRouteMarkup(
      reqPath,
      BLOG_POSTS,
      DEFAULT_PROGRAMS_AND_SEVA
    );
    if (statusCode !== 200) throw new Error(`Unexpected ${statusCode} for ${reqPath}`);
    const withMarkup = injectAppHtml(template, html);
    const fullHtml = injectRouteSeoIntoHtml(
      withMarkup,
      reqPath,
      DEFAULT_PUBLIC_SITE_URL,
      BLOG_POSTS
    );
    const outDir = path.join(distDir, 'blog', slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), fullHtml, 'utf8');
    generatedCount += 1;
  }

  // 3. Pre-render static 404 fallback page
  const notFoundRendered = renderRouteMarkup(
    '/404',
    BLOG_POSTS,
    DEFAULT_PROGRAMS_AND_SEVA
  );
  const notFoundHtml = injectRouteSeoIntoHtml(
    injectAppHtml(template, notFoundRendered.html),
    '/404',
    DEFAULT_PUBLIC_SITE_URL,
    BLOG_POSTS
  );
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
  generatedCount += 1;

  // 4. Write sitemap.xml, robots.txt, and llms.txt to both dist/ and public/
  const sitemapXml = buildSitemapXml(DEFAULT_PUBLIC_SITE_URL);
  const robotsTxt = buildRobotsTxt(DEFAULT_PUBLIC_SITE_URL);
  const llmsTxt = buildLlmsTxt(DEFAULT_PUBLIC_SITE_URL);

  for (const targetDir of [distDir, publicDir]) {
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'sitemap.xml'), sitemapXml, 'utf8');
    fs.writeFileSync(path.join(targetDir, 'robots.txt'), robotsTxt, 'utf8');
    fs.writeFileSync(path.join(targetDir, 'llms.txt'), llmsTxt, 'utf8');
  }

  console.log(
    `Pre-rendered ${generatedCount} static HTML pages + sitemap.xml, robots.txt, and llms.txt.`
  );
}

runPrerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
