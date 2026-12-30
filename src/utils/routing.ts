import {
  SECRET_ADMIN_SLUG,
  resolveSectionFromHash,
  type PortfolioSection,
} from './timecode';

export const SITE_ORIGIN = 'https://www.ilyesbarbou.com';

export interface RouteSeoMeta {
  title: string;
  description: string;
  path: string;
  heading: string;
}

export const SECTION_SEO_META: Record<PortfolioSection, RouteSeoMeta> = {
  home: {
    title: 'Ilyes Barbou - Portfolio',
    description:
      'Video Editor & Creative Director based in Tunisia and available worldwide. Cinema, prime-time television, documentary storytelling, and motion design.',
    path: '/',
    heading: 'Ilyes Barbou — Video Editor & Creative Director',
  },
  portfolio: {
    title: 'Portfolio | Ilyes Barbou',
    description:
      'Selected commercials, television series, music videos, and digital campaigns edited by Ilyes Barbou.',
    path: '/portfolio',
    heading: 'Portfolio — Selected Films & Projects Edited',
  },
  filmography: {
    title: 'Filmography | Ilyes Barbou',
    description:
      'Cinema and television filmography archive of Ilyes Barbou including short fiction, documentaries, and festival selections.',
    path: '/filmography',
    heading: 'Filmography — Cinema & Television Archive',
  },
  overviews: {
    title: 'Projects Overviews | Ilyes Barbou',
    description:
      'Editorial case studies, post-production breakdowns, research essays, and project metrics by Ilyes Barbou.',
    path: '/overviews',
    heading: 'Projects Overviews — Editorial Breakdowns & Essays',
  },
  resume: {
    title: 'Resume | Ilyes Barbou',
    description:
      'Experience, film education, certifications, teaching, and leadership timeline of Ilyes Barbou.',
    path: '/resume',
    heading: 'Resume — Experience & Education Timeline',
  },
  'mobile-photography': {
    title: 'Mobile Photography | Ilyes Barbou',
    description:
      'Documentary photo albums and matchday stills captured on mobile by Ilyes Barbou.',
    path: '/mobile-photography',
    heading: 'Mobile Photography — Documentary Albums',
  },
  'lass-se': {
    title: 'Lass SE | Ilyes Barbou',
    description:
      'Lass Special Edition limited wear design collection — graphic sweatshirts and t-shirts by Ilyes Barbou.',
    path: '/lass-se',
    heading: "Lass' Special Edition — Wear Design",
  },
  features: {
    title: 'Features & Disciplines | Ilyes Barbou',
    description:
      'Video editing, graphic design, creative direction, and digital storytelling capabilities by Ilyes Barbou.',
    path: '/features',
    heading: 'Features — Creative Disciplines',
  },
  clients: {
    title: 'Clients & Partners | Ilyes Barbou',
    description:
      'Production houses, sports clubs, brands, and broadcasters that have collaborated with Ilyes Barbou.',
    path: '/clients',
    heading: 'Clients & Partners',
  },
  contact: {
    title: 'Contact | Ilyes Barbou',
    description:
      'Get in touch with Ilyes Barbou for video editing, documentary post-production, and creative direction inquiries worldwide.',
    path: '/contact',
    heading: 'Contact Ilyes Barbou',
  },
};

const SECTION_PATH_MAP: Record<string, PortfolioSection> = {
  '/': 'home',
  '/portfolio': 'portfolio',
  '/work': 'portfolio',
  '/filmography': 'filmography',
  '/overviews': 'overviews',
  '/cases': 'overviews',
  '/projects-overviews': 'overviews',
  '/resume': 'resume',
  '/mobile-photography': 'mobile-photography',
  '/photography': 'mobile-photography',
  '/albums': 'mobile-photography',
  '/lass-se': 'lass-se',
  '/merch': 'lass-se',
  '/features': 'features',
  '/skills': 'features',
  '/clients': 'clients',
  '/contact': 'contact',
};

const PRESS_ARCHIVE_PATH_MAP: Record<string, string> = {
  '/access-denied-press': 'access-denied',
  '/press-access-denied': 'access-denied',
  '/zina-press': 'zina',
  '/press-zina': 'zina',
  '/izanami-press': 'izanami',
  '/press-izanami': 'izanami',
};

export function normalizeCleanPathname(pathname: string): string {
  const withoutQuery = (pathname || '/').split('?')[0].split('#')[0].trim().toLowerCase();
  if (!withoutQuery || withoutQuery === '/') return '/';
  const withLeading = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  return withLeading.length > 1 ? withLeading.replace(/\/+$/, '') : '/';
}

export function resolveSectionFromPath(pathname: string): PortfolioSection | null {
  const normalized = normalizeCleanPathname(pathname);
  return SECTION_PATH_MAP[normalized] ?? null;
}

export function resolveSectionFromLocation(locationLike: {
  pathname?: string | null;
  hash?: string | null;
}): PortfolioSection {
  const fromPath = resolveSectionFromPath(locationLike.pathname || '/');
  if (fromPath && fromPath !== 'home') {
    return fromPath;
  }
  const fromHash = resolveSectionFromHash(locationLike.hash || '');
  if (fromHash !== 'home') {
    return fromHash;
  }
  return fromPath ?? 'home';
}

export function resolvePressSlugFromPath(pathname: string): string | null {
  const normalized = normalizeCleanPathname(pathname);
  return PRESS_ARCHIVE_PATH_MAP[normalized] ?? null;
}

export function buildSectionPath(section: PortfolioSection): string {
  return section === 'home' ? '/' : `/${section}`;
}

export function buildCanonicalUrl(pathname: string): string {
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

export function isKnownSpaRoute(pathname: string): boolean {
  const normalized = normalizeCleanPathname(pathname);
  if (normalized in SECTION_PATH_MAP) return true;
  if (normalized in PRESS_ARCHIVE_PATH_MAP) return true;
  if (normalized === `/${SECRET_ADMIN_SLUG}`) return true;
  return false;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  const normalized = normalizeCleanPathname(pathname);
  const section = SECTION_PATH_MAP[normalized];
  if (section) {
    return SECTION_SEO_META[section];
  }
  const pressSlug = PRESS_ARCHIVE_PATH_MAP[normalized];
  if (pressSlug) {
    const label = pressSlug
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
    return {
      title: `${label} — Press Archive | Ilyes Barbou`,
      description: `Press coverage, festival mentions, and archive dossier for ${label}, edited by Ilyes Barbou.`,
      path: normalized,
      heading: `${label} — Press Archive`,
    };
  }
  return SECTION_SEO_META.home;
}

/**
 * Injects route-specific canonical URL, OpenGraph/Twitter tags, title, description,
 * and semantic <noscript> fallback directly into the served HTML for SSR/SEO crawlers.
 */
export function injectRouteSeoHtml(templateHtml: string, pathname: string): string {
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
    html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptBlock}`);
  }

  return html;
}
