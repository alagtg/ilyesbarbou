// server.ts
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
import express from "express";

// src/utils/timecode.ts
var MONTH_INDEX_BY_TOKEN = {
  january: 1,
  janvier: 1,
  february: 2,
  fevrier: 2,
  f\u00E9vrier: 2,
  march: 3,
  mars: 3,
  april: 4,
  avril: 4,
  may: 5,
  mai: 5,
  june: 6,
  juin: 6,
  july: 7,
  juillet: 7,
  august: 8,
  aout: 8,
  ao\u00FBt: 8,
  september: 9,
  septembre: 9,
  october: 10,
  octobre: 10,
  november: 11,
  novembre: 11,
  december: 12,
  decembre: 12,
  d\u00E9cembre: 12
};
var MONTH_PATTERN = Object.keys(MONTH_INDEX_BY_TOKEN).join("|");
var DAY_MONTH_YEAR_RE = new RegExp(
  `(?:^|[^\\p{L}])(\\d{1,2})\\s+(${MONTH_PATTERN})\\s+(20\\d{2})(?:$|[^\\p{L}\\d])`,
  "iu"
);
var MONTH_DAY_YEAR_RE = new RegExp(
  `(?:^|[^\\p{L}])(${MONTH_PATTERN})(?:\\s+(\\d{1,2}))?,?\\s+(20\\d{2})(?:$|[^\\p{L}\\d])`,
  "iu"
);
var SECRET_ADMIN_SLUG = "il_lass_admin";

// src/utils/routing.ts
var SITE_ORIGIN = "https://www.ilyesbarbou.com";
var SECTION_SEO_META = {
  home: {
    title: "Ilyes Barbou - Portfolio",
    description: "Video Editor & Creative Director based in Tunisia and available worldwide. Cinema, prime-time television, documentary storytelling, and motion design.",
    path: "/",
    heading: "Ilyes Barbou \u2014 Video Editor & Creative Director"
  },
  portfolio: {
    title: "Portfolio | Ilyes Barbou",
    description: "Selected commercials, television series, music videos, and digital campaigns edited by Ilyes Barbou.",
    path: "/portfolio",
    heading: "Portfolio \u2014 Selected Films & Projects Edited"
  },
  filmography: {
    title: "Filmography | Ilyes Barbou",
    description: "Cinema and television filmography archive of Ilyes Barbou including short fiction, documentaries, and festival selections.",
    path: "/filmography",
    heading: "Filmography \u2014 Cinema & Television Archive"
  },
  overviews: {
    title: "Projects Overviews | Ilyes Barbou",
    description: "Editorial case studies, post-production breakdowns, research essays, and project metrics by Ilyes Barbou.",
    path: "/overviews",
    heading: "Projects Overviews \u2014 Editorial Breakdowns & Essays"
  },
  resume: {
    title: "Resume | Ilyes Barbou",
    description: "Experience, film education, certifications, teaching, and leadership timeline of Ilyes Barbou.",
    path: "/resume",
    heading: "Resume \u2014 Experience & Education Timeline"
  },
  "mobile-photography": {
    title: "Mobile Photography | Ilyes Barbou",
    description: "Documentary photo albums and matchday stills captured on mobile by Ilyes Barbou.",
    path: "/mobile-photography",
    heading: "Mobile Photography \u2014 Documentary Albums"
  },
  "lass-se": {
    title: "Lass SE | Ilyes Barbou",
    description: "Lass Special Edition limited wear design collection \u2014 graphic sweatshirts and t-shirts by Ilyes Barbou.",
    path: "/lass-se",
    heading: "Lass' Special Edition \u2014 Wear Design"
  },
  features: {
    title: "Features & Disciplines | Ilyes Barbou",
    description: "Video editing, graphic design, creative direction, and digital storytelling capabilities by Ilyes Barbou.",
    path: "/features",
    heading: "Features \u2014 Creative Disciplines"
  },
  clients: {
    title: "Clients & Partners | Ilyes Barbou",
    description: "Production houses, sports clubs, brands, and broadcasters that have collaborated with Ilyes Barbou.",
    path: "/clients",
    heading: "Clients & Partners"
  },
  contact: {
    title: "Contact | Ilyes Barbou",
    description: "Get in touch with Ilyes Barbou for video editing, documentary post-production, and creative direction inquiries worldwide.",
    path: "/contact",
    heading: "Contact Ilyes Barbou"
  }
};
var SECTION_PATH_MAP = {
  "/": "home",
  "/portfolio": "portfolio",
  "/work": "portfolio",
  "/filmography": "filmography",
  "/overviews": "overviews",
  "/cases": "overviews",
  "/projects-overviews": "overviews",
  "/resume": "resume",
  "/mobile-photography": "mobile-photography",
  "/photography": "mobile-photography",
  "/albums": "mobile-photography",
  "/lass-se": "lass-se",
  "/merch": "lass-se",
  "/features": "features",
  "/skills": "features",
  "/clients": "clients",
  "/contact": "contact"
};
var PRESS_ARCHIVE_PATH_MAP = {
  "/access-denied-press": "access-denied",
  "/press-access-denied": "access-denied",
  "/zina-press": "zina",
  "/press-zina": "zina",
  "/izanami-press": "izanami",
  "/press-izanami": "izanami"
};
function normalizeCleanPathname(pathname) {
  const withoutQuery = (pathname || "/").split("?")[0].split("#")[0].trim().toLowerCase();
  if (!withoutQuery || withoutQuery === "/") return "/";
  const withLeading = withoutQuery.startsWith("/") ? withoutQuery : `/${withoutQuery}`;
  return withLeading.length > 1 ? withLeading.replace(/\/+$/, "") : "/";
}
function buildSectionPath(section) {
  return section === "home" ? "/" : `/${section}`;
}
function buildCanonicalUrl(pathname) {
  const normalized = normalizeCleanPathname(pathname);
  const mappedSection = SECTION_PATH_MAP[normalized];
  if (mappedSection) {
    return `${SITE_ORIGIN}${buildSectionPath(mappedSection)}`;
  }
  if (PRESS_ARCHIVE_PATH_MAP[normalized]) {
    return `${SITE_ORIGIN}${normalized}`;
  }
  return `${SITE_ORIGIN}/`;
}
function isKnownSpaRoute(pathname) {
  const normalized = normalizeCleanPathname(pathname);
  if (normalized in SECTION_PATH_MAP) return true;
  if (normalized in PRESS_ARCHIVE_PATH_MAP) return true;
  if (normalized === `/${SECRET_ADMIN_SLUG}`) return true;
  return false;
}
function escapeHtmlAttr(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function getRouteSeoMeta(pathname) {
  const normalized = normalizeCleanPathname(pathname);
  const section = SECTION_PATH_MAP[normalized];
  if (section) {
    return SECTION_SEO_META[section];
  }
  const pressSlug = PRESS_ARCHIVE_PATH_MAP[normalized];
  if (pressSlug) {
    const label = pressSlug.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
    return {
      title: `${label} \u2014 Press Archive | Ilyes Barbou`,
      description: `Press coverage, festival mentions, and archive dossier for ${label}, edited by Ilyes Barbou.`,
      path: normalized,
      heading: `${label} \u2014 Press Archive`
    };
  }
  return SECTION_SEO_META.home;
}
function injectRouteSeoHtml(templateHtml, pathname) {
  const meta = getRouteSeoMeta(pathname);
  const canonicalUrl = buildCanonicalUrl(meta.path);
  const titleEscaped = escapeHtmlAttr(meta.title);
  const descEscaped = escapeHtmlAttr(meta.description);
  const canonicalEscaped = escapeHtmlAttr(canonicalUrl);
  const headingEscaped = escapeHtmlAttr(meta.heading);
  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleEscaped}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalEscaped}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${titleEscaped}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalEscaped}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${titleEscaped}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${descEscaped}" />`
  );
  const noscriptBlock = `<noscript><main><h1>${headingEscaped}</h1><p>${descEscaped}</p><p><a href="${canonicalEscaped}">Ilyes Barbou - Portfolio</a></p></main></noscript>`;
  if (/<noscript>[\s\S]*?<\/noscript>/i.test(html)) {
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, noscriptBlock);
  } else {
    html = html.replace('<div id="root"></div>', `<div id="root"></div>
    ${noscriptBlock}`);
  }
  return html;
}

// server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var isProd = process.env.NODE_ENV === "production";
var port = Number(process.env.PORT || 3e3);
var ASSET_EXTENSION_RE = /\.(?:js|mjs|cjs|css|map|json|png|jpe?g|webp|gif|svg|avif|ico|woff2?|ttf|otf|eot|mp4|webm|pdf|txt|xml|xsl|webmanifest)$/i;
var COMPRESSIBLE_CONTENT_TYPE_RE = /^(?:text\/|application\/(?:javascript|json|xml|xhtml\+xml|manifest\+json)|image\/svg\+xml)/i;
var HASHED_ASSET_RE = /-[A-Za-z0-9_-]{6,}\.(?:js|mjs|css)$/i;
function isStaticOrInternalRequest(pathname) {
  if (pathname.startsWith("/api/") || pathname.startsWith("/@") || pathname.startsWith("/src/") || pathname.startsWith("/node_modules/") || pathname.startsWith("/assets/")) {
    return true;
  }
  return ASSET_EXTENSION_RE.test(pathname);
}
function sendCompressedHtml(req, res, html) {
  const buffer = Buffer.from(html, "utf-8");
  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Vary", "Accept-Encoding");
  if (buffer.length > 1024 && /\bbr\b/i.test(acceptEncoding)) {
    const compressed = zlib.brotliCompressSync(buffer, {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 }
    });
    res.setHeader("Content-Encoding", "br");
    res.setHeader("Content-Length", String(compressed.length));
    res.status(200).end(compressed);
    return;
  }
  if (buffer.length > 1024 && /\bgzip\b/i.test(acceptEncoding)) {
    const compressed = zlib.gzipSync(buffer, { level: 6 });
    res.setHeader("Content-Encoding", "gzip");
    res.setHeader("Content-Length", String(compressed.length));
    res.status(200).end(compressed);
    return;
  }
  res.status(200).end(buffer);
}
function createStaticCompressionMiddleware(rootDir) {
  return (req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      next();
      return;
    }
    const cleanPath = normalizeCleanPathname(req.originalUrl || req.path || "/");
    if (cleanPath === "/" || !ASSET_EXTENSION_RE.test(cleanPath)) {
      next();
      return;
    }
    const safeRel = path.normalize(cleanPath).replace(/^(\.\.(\/|\\|$))+/, "");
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
    if (HASHED_ASSET_RE.test(cleanPath)) {
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    } else if (/\.(?:webp|png|jpe?g|gif|svg|avif|ico|woff2?|ttf|otf)$/i.test(cleanPath)) {
      res.setHeader("Cache-Control", "public, max-age=604800, stale-while-revalidate=86400");
    }
    const ext = path.extname(filePath).toLowerCase();
    const mimeMap = {
      ".js": "application/javascript; charset=utf-8",
      ".mjs": "application/javascript; charset=utf-8",
      ".css": "text/css; charset=utf-8",
      ".json": "application/json; charset=utf-8",
      ".xml": "application/xml; charset=utf-8",
      ".xsl": "application/xml; charset=utf-8",
      ".txt": "text/plain; charset=utf-8",
      ".svg": "image/svg+xml",
      ".webmanifest": "application/manifest+json; charset=utf-8"
    };
    const contentType = mimeMap[ext];
    if (!contentType || !COMPRESSIBLE_CONTENT_TYPE_RE.test(contentType) || stat.size < 1024) {
      next();
      return;
    }
    const acceptEncoding = String(req.headers["accept-encoding"] || "");
    const wantsBr = /\bbr\b/i.test(acceptEncoding);
    const wantsGzip = /\bgzip\b/i.test(acceptEncoding);
    if (!wantsBr && !wantsGzip) {
      next();
      return;
    }
    res.setHeader("Content-Type", contentType);
    res.setHeader("Vary", "Accept-Encoding");
    const stream = fs.createReadStream(filePath);
    if (wantsBr) {
      res.setHeader("Content-Encoding", "br");
      stream.pipe(zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } })).pipe(res);
    } else {
      res.setHeader("Content-Encoding", "gzip");
      stream.pipe(zlib.createGzip({ level: 6 })).pipe(res);
    }
  };
}
async function createServer() {
  const app = express();
  app.disable("x-powered-by");
  const publicDir = path.resolve(__dirname, "public");
  const distDir = path.resolve(__dirname, "dist");
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom"
    });
    app.use(createStaticCompressionMiddleware(publicDir));
    app.use(vite.middlewares);
    app.use("*", async (req, res, next) => {
      const rawUrl = req.originalUrl || "/";
      const cleanPath = normalizeCleanPathname(rawUrl);
      if (isStaticOrInternalRequest(cleanPath)) {
        next();
        return;
      }
      if (!isKnownSpaRoute(cleanPath)) {
        res.redirect(301, "/");
        return;
      }
      try {
        const indexPath = path.resolve(__dirname, "index.html");
        const template = fs.readFileSync(indexPath, "utf-8");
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
    const indexPath = path.resolve(distDir, "index.html");
    const cachedTemplate = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, "utf-8") : "";
    app.use("*", (req, res, next) => {
      const cleanPath = normalizeCleanPathname(req.originalUrl || "/");
      if (isStaticOrInternalRequest(cleanPath)) {
        next();
        return;
      }
      if (!isKnownSpaRoute(cleanPath)) {
        res.redirect(301, "/");
        return;
      }
      if (!cachedTemplate) {
        res.status(404).end("Build output missing.");
        return;
      }
      const ssrHtml = injectRouteSeoHtml(cachedTemplate, cleanPath);
      sendCompressedHtml(req, res, ssrHtml);
    });
  }
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}
void createServer();
