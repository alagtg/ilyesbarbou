import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import express, { type Request, type Response } from 'express';
import {
  injectRouteSeoHtml,
  isKnownSpaRoute,
  normalizeCleanPathname,
} from './src/utils/routing';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Hosting platforms often run `npm start` without setting NODE_ENV. A completed
// production build is an unambiguous signal that the bundled server should
// serve dist/ instead of starting Vite's development middleware.
const isProd = process.env.NODE_ENV === 'production' || fs.existsSync(path.resolve(__dirname, 'dist'));
const port = Number(process.env.PORT || 3000);

const ASSET_EXTENSION_RE =
  /\.(?:js|mjs|cjs|css|map|json|png|jpe?g|webp|gif|svg|avif|ico|woff2?|ttf|otf|eot|mp4|webm|pdf|txt|xml|xsl|webmanifest)$/i;

const COMPRESSIBLE_CONTENT_TYPE_RE =
  /^(?:text\/|application\/(?:javascript|json|xml|xhtml\+xml|manifest\+json)|image\/svg\+xml)/i;

const HASHED_ASSET_RE = /-[A-Za-z0-9_-]{6,}\.(?:js|mjs|css)$/i;

function isStaticOrInternalRequest(pathname: string): boolean {
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/@') ||
    pathname.startsWith('/src/') ||
    pathname.startsWith('/node_modules/') ||
    pathname.startsWith('/assets/')
  ) {
    return true;
  }
  return ASSET_EXTENSION_RE.test(pathname);
}

function sendCompressedHtml(req: Request, res: Response, html: string): void {
  const buffer = Buffer.from(html, 'utf-8');
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Vary', 'Accept-Encoding');

  if (buffer.length > 1024 && /\bbr\b/i.test(acceptEncoding)) {
    const compressed = zlib.brotliCompressSync(buffer, {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
    });
    res.setHeader('Content-Encoding', 'br');
    res.setHeader('Content-Length', String(compressed.length));
    res.status(200).end(compressed);
    return;
  }

  if (buffer.length > 1024 && /\bgzip\b/i.test(acceptEncoding)) {
    const compressed = zlib.gzipSync(buffer, { level: 6 });
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Content-Length', String(compressed.length));
    res.status(200).end(compressed);
    return;
  }

  res.status(200).end(buffer);
}

function createStaticCompressionMiddleware(rootDir: string) {
  return (req: Request, res: Response, next: express.NextFunction) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const cleanPath = normalizeCleanPathname(req.originalUrl || req.path || '/');
    if (cleanPath === '/' || !ASSET_EXTENSION_RE.test(cleanPath)) {
      next();
      return;
    }

    const safeRel = path.normalize(cleanPath).replace(/^(\.\.(\/|\\|$))+/, '');
    const filePath = path.join(rootDir, safeRel);
    if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath)) {
      next();
      return;
    }

    const stat = fs.statSync(filePath);
    if (!stat.isFile()) {
      next();
      return;
    }

    // Apply strong immutable cache headers for hashed JS/CSS bundles and long caching for media
    if (HASHED_ASSET_RE.test(cleanPath)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (/\.(?:webp|png|jpe?g|gif|svg|avif|ico|woff2?|ttf|otf)$/i.test(cleanPath)) {
      res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
    }

    const ext = path.extname(filePath).toLowerCase();
    const mimeMap: Record<string, string> = {
      '.js': 'application/javascript; charset=utf-8',
      '.mjs': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
      '.xml': 'application/xml; charset=utf-8',
      '.xsl': 'application/xml; charset=utf-8',
      '.txt': 'text/plain; charset=utf-8',
      '.svg': 'image/svg+xml',
      '.webmanifest': 'application/manifest+json; charset=utf-8',
    };
    const contentType = mimeMap[ext];
    if (!contentType || !COMPRESSIBLE_CONTENT_TYPE_RE.test(contentType) || stat.size < 1024) {
      next();
      return;
    }

    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    const wantsBr = /\bbr\b/i.test(acceptEncoding);
    const wantsGzip = /\bgzip\b/i.test(acceptEncoding);
    if (!wantsBr && !wantsGzip) {
      next();
      return;
    }

    res.setHeader('Content-Type', contentType);
    res.setHeader('Vary', 'Accept-Encoding');

    const stream = fs.createReadStream(filePath);
    if (wantsBr) {
      res.setHeader('Content-Encoding', 'br');
      stream
        .pipe(zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }))
        .pipe(res);
    } else {
      res.setHeader('Content-Encoding', 'gzip');
      stream.pipe(zlib.createGzip({ level: 6 })).pipe(res);
    }
  };
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');

  const publicDir = path.resolve(__dirname, 'public');
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(createStaticCompressionMiddleware(publicDir));
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      const rawUrl = req.originalUrl || '/';
      const cleanPath = normalizeCleanPathname(rawUrl);

      if (isStaticOrInternalRequest(cleanPath)) {
        next();
        return;
      }

      if (!isKnownSpaRoute(cleanPath)) {
        res.redirect(301, '/');
        return;
      }

      try {
        const indexPath = path.resolve(__dirname, 'index.html');
        const template = fs.readFileSync(indexPath, 'utf-8');
        const transformed = await vite.transformIndexHtml(rawUrl, template);
        const ssrHtml = injectRouteSeoHtml(transformed, cleanPath);
        sendCompressedHtml(req, res, ssrHtml);
      } catch (err) {
        if (err instanceof Error) {
          vite.ssrFixStacktrace(err);
        }
        next(err);
      }
    });
  } else {
    app.use(createStaticCompressionMiddleware(distDir));
    app.use(express.static(distDir, { index: false }));
    if (fs.existsSync(publicDir)) {
      app.use(createStaticCompressionMiddleware(publicDir));
      app.use(express.static(publicDir, { index: false }));
    }

    const indexPath = path.resolve(distDir, 'index.html');
    const cachedTemplate = fs.existsSync(indexPath)
      ? fs.readFileSync(indexPath, 'utf-8')
      : '';

    app.use('*', (req, res, next) => {
      const cleanPath = normalizeCleanPathname(req.originalUrl || '/');

      if (isStaticOrInternalRequest(cleanPath)) {
        next();
        return;
      }

      if (!isKnownSpaRoute(cleanPath)) {
        res.redirect(301, '/');
        return;
      }

      if (!cachedTemplate) {
        res.status(404).end('Build output missing.');
        return;
      }

      const ssrHtml = injectRouteSeoHtml(cachedTemplate, cleanPath);
      sendCompressedHtml(req, res, ssrHtml);
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

void createServer();
