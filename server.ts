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

async function startServer() {
  const app = createApiApp();

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const distIndexPath = path.join(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res) => {
      const host = (req.get('x-forwarded-host') || req.get('host') || '')
        .split(',')[0]
        .trim();
      const proto = (req.get('x-forwarded-proto') || req.protocol || 'https')
        .split(',')[0]
        .trim();
      const requestOrigin = host ? `${proto}://${host}` : undefined;
      const baseUrl = resolveSiteBaseUrl(requestOrigin, process.env.APP_URL);
      const htmlTemplate = fs.readFileSync(distIndexPath, 'utf8');
      const liveBlogs =
        typeof app.locals.getSeoStoreBlogs === 'function'
          ? app.locals.getSeoStoreBlogs()
          : undefined;
      res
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
