import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { createApiApp } from './server/app.js';
import {
  injectRouteSeoIntoHtml,
  resolveSiteBaseUrl,
} from './src/utils/seo.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function injectAppMarkup(template: string, appHtml: string): string {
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

function injectSsrBlogsScript(html: string, blogs: unknown): string {
  if (!Array.isArray(blogs) || blogs.length === 0) return html;
  const serialized = JSON.stringify(blogs).replace(/<\/script/gi, '<\\/script');
  const scriptTag = `<script id="atmasaadhaan-ssr-blogs" type="application/json">${serialized}</script>`;
  if (html.includes('</head>')) {
    return html.replace('</head>', `${scriptTag}</head>`);
  }
  return `${html}${scriptTag}`;
}

function shouldHandleHtmlRequest(req: express.Request): boolean {
  if (req.method !== 'GET') return false;
  const reqPath = req.path || '/';
  if (
    reqPath.startsWith('/api/') ||
    reqPath.startsWith('/uploads/') ||
    reqPath.startsWith('/assets/') ||
    reqPath.startsWith('/images/') ||
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/@') ||
    reqPath.includes('/node_modules/')
  ) {
    return false;
  }
  const lastSegment = reqPath.split('/').pop() || '';
  if (lastSegment.includes('.')) {
    return false;
  }
  const accept = req.headers.accept || '';
  return accept.includes('text/html') || accept.includes('*/*') || accept === '';
}

async function startServer() {
  const app = createApiApp();

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (!shouldHandleHtmlRequest(req)) {
        return next();
      }
      try {
        const host = (req.get('x-forwarded-host') || req.get('host') || '')
          .split(',')[0]
          .trim();
        const proto = (req.get('x-forwarded-proto') || req.protocol || 'http')
          .split(',')[0]
          .trim();
        const requestOrigin = host ? `${proto}://${host}` : undefined;
        const baseUrl = resolveSiteBaseUrl(requestOrigin, process.env.APP_URL);

        const rawTemplate = fs.readFileSync(
          path.resolve(__dirname, 'index.html'),
          'utf8'
        );
        const transformed = await vite.transformIndexHtml(
          req.originalUrl,
          rawTemplate
        );
        const ssrMod = (await vite.ssrLoadModule('/src/entry-ssr.tsx')) as {
          renderRouteMarkup: (
            url: string,
            blogs?: unknown,
            programs?: unknown
          ) => { html: string; resolvedPath: string; statusCode: number };
        };
        const liveBlogs =
          typeof app.locals.getSeoStoreBlogs === 'function'
            ? app.locals.getSeoStoreBlogs()
            : undefined;
        const { html, statusCode } = ssrMod.renderRouteMarkup(
          req.originalUrl,
          liveBlogs
        );
        const withMarkup = injectSsrBlogsScript(
          injectAppMarkup(transformed, html),
          liveBlogs
        );
        const finalHtml = injectRouteSeoIntoHtml(
          withMarkup,
          req.path,
          baseUrl,
          liveBlogs
        );
        res.status(statusCode).type('html').send(finalHtml);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distIndexPath = path.join(distDir, 'index.html');
    const dist404Path = path.join(distDir, '404.html');
    const ssrBundlePath = path.resolve(__dirname, 'dist-ssr', 'entry-ssr.js');

    app.use(express.static(distDir, { index: false }));

    app.get('*', async (req, res) => {
      const host = (req.get('x-forwarded-host') || req.get('host') || '')
        .split(',')[0]
        .trim();
      const proto = (req.get('x-forwarded-proto') || req.protocol || 'https')
        .split(',')[0]
        .trim();
      const requestOrigin = host ? `${proto}://${host}` : undefined;
      const baseUrl = resolveSiteBaseUrl(requestOrigin, process.env.APP_URL);

      const cleanSegs = req.path.replace(/^\/+|\/+$/g, '');
      const prerenderedPath = cleanSegs
        ? path.join(distDir, cleanSegs, 'index.html')
        : distIndexPath;

      if (fs.existsSync(prerenderedPath)) {
        const htmlTemplate = fs.readFileSync(prerenderedPath, 'utf8');
        const liveBlogs =
          typeof app.locals.getSeoStoreBlogs === 'function'
            ? app.locals.getSeoStoreBlogs()
            : undefined;
        return res
          .status(200)
          .type('html')
          .send(injectRouteSeoIntoHtml(htmlTemplate, req.path, baseUrl, liveBlogs));
      }

      const htmlTemplate = fs.readFileSync(distIndexPath, 'utf8');
      const liveBlogs =
        typeof app.locals.getSeoStoreBlogs === 'function'
          ? app.locals.getSeoStoreBlogs()
          : undefined;

      if (fs.existsSync(ssrBundlePath)) {
        try {
          const { renderRouteMarkup } = await import(ssrBundlePath);
          const { html, statusCode } = renderRouteMarkup(req.originalUrl, liveBlogs);
          const withMarkup = injectSsrBlogsScript(
            injectAppMarkup(htmlTemplate, html),
            liveBlogs
          );
          return res
            .status(statusCode)
            .type('html')
            .send(injectRouteSeoIntoHtml(withMarkup, req.path, baseUrl, liveBlogs));
        } catch {
          // Fall back to static 404.html or template
        }
      }

      if (cleanSegs && fs.existsSync(dist404Path)) {
        return res
          .status(404)
          .type('html')
          .send(fs.readFileSync(dist404Path, 'utf8'));
      }

      res
        .status(cleanSegs ? 404 : 200)
        .type('html')
        .send(injectRouteSeoIntoHtml(htmlTemplate, req.path, baseUrl, liveBlogs));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`AtmaSaadhaan server running on http://0.0.0.0:${port}`);
  });
}

startServer();
