import type {
  CaseEpisode,
  CaseSection,
  CaseStudy,
  ClientGroup,
  ClientLogo,
  FeatureItem,
  FilmItem,
  FilmographyEntry,
  MerchItem,
  PhotoAlbum,
  ReelItem,
  ResumeEntry,
  ResumeTrack,
  SecretPressArchive,
} from '../data/portfolioData';
import type { Language } from './i18n';
import {
  CASE_STUDIES_FR,
  CLIENT_GROUPS_FR,
  CREATIVE_FEATURES_FR,
  FILMOGRAPHY_FR,
  FILMS_FR,
  MERCH_FR,
  PHOTO_ALBUMS_FR,
  RESUME_FR,
  BIOGRAPHY_DOSSIER_FR,
  getResumeTranslationKey,
} from '../data/translationsFr';

export const CMS_SECTIONS = [
  'films',
  'filmography',
  'caseStudies',
  'resume',
  'features',
  'albums',
  'merch',
  'clientGroups',
  'clientLogos',
  'reels',
  'pressArchives',
  'siteSettings',
  'biography',
] as const;

export type CmsSection = (typeof CMS_SECTIONS)[number];
export type CmsOperation = 'upsert' | 'delete';

export const CMS_ID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;
export const CMS_TARGET_KEY_PATTERN = /^[a-zA-Z0-9_\-:.]{1,128}$/;
export const CMS_MAX_MAP_KEYS = 35;

export interface CmsEntry {
  id: string;
  section: CmsSection;
  targetKey: string;
  operation: CmsOperation;
  isPublished: boolean;
  sortOrder: number;
  data: Record<string, unknown>;
  dataFr: Record<string, unknown>;
  updatedBy: string;
  updatedAt?: unknown;
  createdAt?: unknown;
}

export interface SiteSocialLink {
  id: 'linkedin' | 'vimeo' | 'youtube' | 'imdb' | 'instagram' | string;
  name: string;
  url: string;
}

export interface SiteSettingsContent {
  role: string;
  basedIn: string;
  availableWorldwide: string;
  contactHeading: string;
  contactPrompt: string;
  phone: string;
  email: string;
  cvUrl: string;
  bioButtonLabel: string;
  heroLogoUrl: string;
  wallpaperUrl: string;
  footerCopyright: string;
  socialLinks: SiteSocialLink[];
}

export interface MergedPortfolioContent {
  films: FilmItem[];
  filmography: FilmographyEntry[];
  caseStudies: CaseStudy[];
  resumeByTrack: Record<ResumeTrack, ResumeEntry[]>;
  features: FeatureItem[];
  albums: PhotoAlbum[];
  merch: MerchItem[];
  clientGroups: ClientGroup[];
  clientLogos: ClientLogo[];
  reels: ReelItem[];
  pressArchives: Record<string, SecretPressArchive>;
  biography: CaseStudy;
  siteSettings: SiteSettingsContent;
}

export interface StaticPortfolioSeed {
  films: readonly FilmItem[];
  filmography: readonly FilmographyEntry[];
  caseStudies: readonly CaseStudy[];
  resumeByTrack: Record<ResumeTrack, readonly ResumeEntry[]>;
  features: readonly FeatureItem[];
  albums: readonly PhotoAlbum[];
  merch: readonly MerchItem[];
  clientGroups: readonly ClientGroup[];
  clientLogos: readonly ClientLogo[];
  reels: readonly ReelItem[];
  pressArchives: Record<string, SecretPressArchive>;
  biography: CaseStudy;
  defaultSiteSettings: {
    en: SiteSettingsContent;
    fr: SiteSettingsContent;
  };
}

function simpleHash(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function normalizeCmsTargetKey(raw: string): string {
  const cleaned = (raw || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^a-zA-Z0-9_\-:.]/g, '_')
    .replace(/_{2,}/g, '_')
    .replace(/-{2,}/g, '-')
    .replace(/^[_-]+|[_-]+$/g, '');

  const base = cleaned || 'item';
  if (base.length <= 128 && CMS_TARGET_KEY_PATTERN.test(base)) {
    return base;
  }
  const suffix = `_${simpleHash(raw)}`;
  return `${base.slice(0, 128 - suffix.length)}${suffix}`;
}

export function buildCmsDocId(section: CmsSection, targetKey: string): string {
  const safeKey = normalizeCmsTargetKey(targetKey).replace(/[^a-zA-Z0-9_-]+/g, '_');
  const rawId = `${section}__${safeKey}`.replace(/_{3,}/g, '__');
  if (rawId.length <= 128 && CMS_ID_PATTERN.test(rawId)) {
    return rawId;
  }
  const suffix = `_${simpleHash(`${section}:${targetKey}`)}`;
  return `${rawId.slice(0, 128 - suffix.length)}${suffix}`;
}

export function getMerchTargetKey(item: Pick<MerchItem, 'name'>): string {
  return normalizeCmsTargetKey(item.name.toLowerCase());
}

export function getResumeTargetKey(
  entry: Pick<ResumeEntry, 'sortDate' | 'role' | 'track'>,
  fallbackTrack?: ResumeTrack
): string {
  return normalizeCmsTargetKey(
    getResumeTranslationKey({
      track: entry.track ?? fallbackTrack,
      sortDate: entry.sortDate,
      role: entry.role,
    })
  );
}

export function getClientGroupTargetKey(group: Pick<ClientGroup, 'name'>): string {
  return normalizeCmsTargetKey(group.name.toLowerCase());
}

export function autoConvertVideoToEmbedUrl(rawUrl: string): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';

  // Vimeo share/page URL -> embed URL
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-z0-9]+))?/i);
  if (vimeoMatch && !trimmed.includes('player.vimeo.com')) {
    const id = vimeoMatch[1];
    const queryHash = trimmed.match(/[?&]h=([a-z0-9]+)/i)?.[1];
    const hash = vimeoMatch[2] || queryHash || '';
    const hashParam = hash ? `?h=${hash}` : '';
    return `https://player.vimeo.com/video/${id}${hashParam}`;
  }

  // YouTube watch / short / live / youtu.be -> embed URL
  const ytShortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
  if (ytShortMatch) {
    return `https://www.youtube.com/embed/${ytShortMatch[1]}`;
  }
  const ytWatchMatch = trimmed.match(/youtube\.com\/(?:watch\?.*v=|shorts\/|live\/)([a-zA-Z0-9_-]{6,})/);
  if (ytWatchMatch) {
    return `https://www.youtube.com/embed/${ytWatchMatch[1]}`;
  }

  return trimmed;
}

export function sanitizeFirestoreValue(value: unknown): unknown {
  if (value === undefined) return null;
  if (value === null || typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => {
      if (Array.isArray(item)) {
        // Guard: Firestore forbids nested arrays — convert flat tuple arrays into object maps
        if (item.length === 2 && typeof item[0] === 'string' && typeof item[1] === 'string') {
          return { a: item[0], b: item[1] };
        }
        return { values: item.map(sanitizeFirestoreValue) };
      }
      return sanitizeFirestoreValue(item);
    });
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v === undefined) continue;
      out[k] = sanitizeFirestoreValue(v);
    }
    return out;
  }
  return String(value);
}

/**
 * Encodes CaseStudy/Biography nested tuples (meta, tiles, quote, chapters, sections)
 * into flat Firestore-safe object arrays without any Array<Array> structures.
 */
export function encodeCaseStudyForFirestore(
  study: Partial<CaseStudy>
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (study.id !== undefined) out.id = study.id;
  if (study.name !== undefined) out.name = study.name;
  if (study.accent !== undefined) out.accent = study.accent;
  if (study.image !== undefined) out.image = study.image;
  if (study.kicker !== undefined) out.kicker = study.kicker;
  if (study.headlineHtml !== undefined) out.headlineHtml = study.headlineHtml;
  if (study.tagline !== undefined) out.tagline = study.tagline;
  if (study.url !== undefined) out.url = study.url;
  if (study.intro !== undefined) out.intro = [...study.intro];
  if (study.meta !== undefined) {
    out.meta = study.meta.map(([label, value]) => ({ label, value }));
  }
  if (study.tiles !== undefined) {
    out.tiles = study.tiles.map(([value, label]) => ({ value, label }));
  }
  if (study.quote !== undefined) {
    out.quote = { label: study.quote[0], text: study.quote[1] };
  }
  if (study.chapters !== undefined) {
    out.chapters = {
      heading: study.chapters.heading,
      ...(study.chapters.lead ? { lead: study.chapters.lead } : {}),
      episodes: study.chapters.episodes.map((ep) => ({
        tab: ep.tab,
        gradient: ep.gradient,
        ...(ep.image ? { image: ep.image } : {}),
        ...(ep.layout ? { layout: ep.layout } : {}),
        ...(ep.titleTop ? { titleTop: ep.titleTop } : {}),
        titleMain: ep.titleMain,
        ...(ep.tag ? { tag: ep.tag } : {}),
        ...(ep.footerLabel ? { footerLabel: ep.footerLabel } : {}),
        ...(ep.stats ? { stats: ep.stats.map(([label, value]) => ({ label, value })) } : {}),
        meta: ep.meta.map(([label, value]) => ({ label, value })),
        paragraphs: [...ep.paragraphs],
        ...(ep.quote ? { quote: { label: ep.quote[0], text: ep.quote[1] } } : {}),
        ...(ep.url ? { url: ep.url } : {}),
      })),
    };
  }
  if (study.sections !== undefined) {
    out.sections = study.sections.map((sec) => ({
      heading: sec.heading,
      ...(sec.lead ? { lead: sec.lead } : {}),
      type: sec.type,
      ...(sec.highlightFirst !== undefined ? { highlightFirst: sec.highlightFirst } : {}),
      ...(sec.rowLabels ? { rowLabels: [...sec.rowLabels] } : {}),
      ...(sec.bullets ? { bullets: [...sec.bullets] } : {}),
      ...(sec.afterParagraphs ? { afterParagraphs: [...sec.afterParagraphs] } : {}),
      ...(sec.afterNote ? { afterNote: sec.afterNote } : {}),
      items: encodeCaseSectionItems(sec.type, sec.items),
    }));
  }
  return out;
}

function encodeCaseSectionItems(type: CaseSection['type'], items: unknown[]): unknown[] {
  if (type === 'prose') {
    return items.map((item) => (typeof item === 'string' ? { text: item } : item));
  }
  if (type === 'cards') {
    return items.map((item) => {
      if (Array.isArray(item)) {
        return {
          title: String(item[0] ?? ''),
          body: String(item[1] ?? ''),
          ...(item[2] !== undefined ? { kicker: String(item[2]) } : {}),
        };
      }
      return item;
    });
  }
  if (type === 'list') {
    return items.map((item) => {
      if (Array.isArray(item)) {
        return {
          title: String(item[0] ?? ''),
          body: String(item[1] ?? ''),
        };
      }
      return item;
    });
  }
  if (type === 'bars') {
    return items.map((item) => {
      if (Array.isArray(item)) {
        return {
          metricName: String(item[0] ?? ''),
          values: Array.isArray(item[1]) ? item[1].map(Number) : [],
          labels: Array.isArray(item[2]) ? item[2].map(String) : [],
        };
      }
      return item;
    });
  }
  return items;
}

function decodePairs(raw: unknown): [string, string][] | undefined {
  if (!Array.isArray(raw)) return undefined;
  return raw.map((item): [string, string] => {
    if (Array.isArray(item)) {
      return [String(item[0] ?? ''), String(item[1] ?? '')];
    }
    if (item && typeof item === 'object') {
      const obj = item as Record<string, unknown>;
      if ('value' in obj && 'label' in obj && !('title' in obj)) {
        // Determine tuple order cleanly from encoding conventions:
        // meta rows have { label, value }, tile rows had { value, label }, or fallback
        const keys = Object.keys(obj);
        if (keys[0] === 'value') {
          return [String(obj.value ?? ''), String(obj.label ?? '')];
        }
        return [String(obj.label ?? ''), String(obj.value ?? '')];
      }
      if ('a' in obj && 'b' in obj) {
        return [String(obj.a ?? ''), String(obj.b ?? '')];
      }
    }
    return ['', ''];
  });
}

function decodeMetaPairs(raw: unknown): [string, string][] | undefined {
  if (!Array.isArray(raw)) return undefined;
  return raw.map((item): [string, string] => {
    if (Array.isArray(item)) return [String(item[0] ?? ''), String(item[1] ?? '')];
    if (item && typeof item === 'object') {
      const obj = item as Record<string, unknown>;
      return [String(obj.label ?? ''), String(obj.value ?? '')];
    }
    return ['', ''];
  });
}

function decodeTilePairs(raw: unknown): [string, string][] | undefined {
  if (!Array.isArray(raw)) return undefined;
  return raw.map((item): [string, string] => {
    if (Array.isArray(item)) return [String(item[0] ?? ''), String(item[1] ?? '')];
    if (item && typeof item === 'object') {
      const obj = item as Record<string, unknown>;
      return [String(obj.value ?? ''), String(obj.label ?? '')];
    }
    return ['', ''];
  });
}

function decodeQuote(raw: unknown): [string, string] | undefined {
  if (Array.isArray(raw) && raw.length >= 2) {
    return [String(raw[0] ?? ''), String(raw[1] ?? '')];
  }
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    return [String(obj.label ?? ''), String(obj.text ?? '')];
  }
  return undefined;
}

function decodeCaseSectionItems(type: CaseSection['type'], rawItems: unknown): unknown[] {
  if (!Array.isArray(rawItems)) return [];
  if (type === 'prose') {
    return rawItems.map((item) => {
      if (typeof item === 'string') return item;
      if (item && typeof item === 'object' && 'text' in (item as Record<string, unknown>)) {
        return String((item as Record<string, unknown>).text ?? '');
      }
      return String(item ?? '');
    });
  }
  if (type === 'cards') {
    return rawItems.map((item) => {
      if (Array.isArray(item)) return item;
      if (item && typeof item === 'object') {
        const obj = item as Record<string, unknown>;
        return obj.kicker !== undefined
          ? [String(obj.title ?? ''), String(obj.body ?? ''), String(obj.kicker)]
          : [String(obj.title ?? ''), String(obj.body ?? '')];
      }
      return ['', ''];
    });
  }
  if (type === 'list') {
    return rawItems.map((item) => {
      if (Array.isArray(item)) return item;
      if (item && typeof item === 'object') {
        const obj = item as Record<string, unknown>;
        return [String(obj.title ?? ''), String(obj.body ?? '')];
      }
      return ['', ''];
    });
  }
  if (type === 'bars') {
    return rawItems.map((item) => {
      if (Array.isArray(item)) return item;
      if (item && typeof item === 'object') {
        const obj = item as Record<string, unknown>;
        return [
          String(obj.metricName ?? ''),
          Array.isArray(obj.values) ? obj.values.map(Number) : [],
          Array.isArray(obj.labels) ? obj.labels.map(String) : [],
        ];
      }
      return ['', [], []];
    });
  }
  return decodePairs(rawItems) ?? rawItems;
}

export function decodeCaseStudyOverride(raw: Record<string, unknown>): Partial<CaseStudy> {
  const result: Partial<CaseStudy> = {};
  if (typeof raw.id === 'string') result.id = raw.id;
  if (typeof raw.name === 'string') result.name = raw.name;
  if (typeof raw.accent === 'string') result.accent = raw.accent;
  if (typeof raw.image === 'string') result.image = raw.image;
  if (typeof raw.kicker === 'string') result.kicker = raw.kicker;
  if (typeof raw.headlineHtml === 'string') result.headlineHtml = raw.headlineHtml;
  if (typeof raw.tagline === 'string') result.tagline = raw.tagline;
  if (typeof raw.url === 'string') result.url = raw.url;
  if (Array.isArray(raw.intro)) result.intro = raw.intro.map(String);

  const meta = decodeMetaPairs(raw.meta);
  if (meta) result.meta = meta;
  const tiles = decodeTilePairs(raw.tiles);
  if (tiles) result.tiles = tiles;
  const quote = decodeQuote(raw.quote);
  if (quote) result.quote = quote;

  if (raw.chapters && typeof raw.chapters === 'object') {
    const ch = raw.chapters as Record<string, unknown>;
    const rawEps = Array.isArray(ch.episodes) ? ch.episodes : [];
    const episodes: CaseEpisode[] = rawEps.map((epRaw) => {
      const ep = epRaw as Record<string, unknown>;
      return {
        tab: String(ep.tab ?? ''),
        gradient: String(ep.gradient ?? 'linear-gradient(135deg,#1d222a,#101216)'),
        ...(typeof ep.image === 'string' && ep.image ? { image: ep.image } : {}),
        ...(ep.layout === 'portrait' || ep.layout === 'landscape' ? { layout: ep.layout } : {}),
        ...(typeof ep.titleTop === 'string' && ep.titleTop ? { titleTop: ep.titleTop } : {}),
        titleMain: String(ep.titleMain ?? ''),
        ...(typeof ep.tag === 'string' && ep.tag ? { tag: ep.tag } : {}),
        ...(typeof ep.footerLabel === 'string' && ep.footerLabel
          ? { footerLabel: ep.footerLabel }
          : {}),
        ...(ep.stats ? { stats: decodeMetaPairs(ep.stats) } : {}),
        meta: decodeMetaPairs(ep.meta) ?? [],
        paragraphs: Array.isArray(ep.paragraphs) ? ep.paragraphs.map(String) : [],
        ...(ep.quote ? { quote: decodeQuote(ep.quote) } : {}),
        ...(typeof ep.url === 'string' && ep.url ? { url: ep.url } : {}),
      };
    });
    result.chapters = {
      heading: String(ch.heading ?? ''),
      ...(typeof ch.lead === 'string' && ch.lead ? { lead: ch.lead } : {}),
      episodes,
    };
  }

  if (Array.isArray(raw.sections)) {
    result.sections = raw.sections.map((secRaw): CaseSection => {
      const sec = secRaw as Record<string, unknown>;
      const type = (sec.type as CaseSection['type']) || 'prose';
      return {
        heading: String(sec.heading ?? ''),
        ...(typeof sec.lead === 'string' && sec.lead ? { lead: sec.lead } : {}),
        type,
        ...(typeof sec.highlightFirst === 'boolean'
          ? { highlightFirst: sec.highlightFirst }
          : {}),
        ...(Array.isArray(sec.rowLabels) ? { rowLabels: sec.rowLabels.map(String) } : {}),
        ...(Array.isArray(sec.bullets) ? { bullets: sec.bullets.map(String) } : {}),
        ...(Array.isArray(sec.afterParagraphs)
          ? { afterParagraphs: sec.afterParagraphs.map(String) }
          : {}),
        ...(typeof sec.afterNote === 'string' && sec.afterNote
          ? { afterNote: sec.afterNote }
          : {}),
        items: decodeCaseSectionItems(type, sec.items),
      };
    });
  }

  return result;
}

export function prepareCmsWriteData(
  section: CmsSection,
  rawData: Record<string, unknown>
): Record<string, unknown> {
  const prepared =
    section === 'caseStudies' || section === 'biography'
      ? encodeCaseStudyForFirestore(rawData as Partial<CaseStudy>)
      : (sanitizeFirestoreValue(rawData) as Record<string, unknown>);

  const trimmed: Record<string, unknown> = {};
  const entries = Object.entries(prepared).slice(0, CMS_MAX_MAP_KEYS);
  for (const [k, v] of entries) {
    if (v === undefined) continue;
    trimmed[k] = sanitizeFirestoreValue(v);
  }
  return trimmed;
}

function mergeArrayWithCms<T>(
  baseItems: readonly T[],
  entries: readonly CmsEntry[],
  section: CmsSection,
  getKey: (item: T) => string,
  applyLocaleAndOverride: (
    staticItem: T | null,
    cmsEntry: CmsEntry | undefined,
    language: Language
  ) => T | null,
  language: Language
): T[] {
  const sectionEntries = entries.filter((e) => e.section === section);
  const byTarget = new Map<string, CmsEntry>();
  for (const entry of sectionEntries) {
    byTarget.set(entry.targetKey, entry);
  }

  const seenKeys = new Set<string>();
  const combined: Array<{ item: T; sortOrder: number; naturalOrder: number }> = [];

  baseItems.forEach((baseItem, idx) => {
    const key = getKey(baseItem);
    seenKeys.add(key);
    const entry = byTarget.get(key);
    if (entry?.operation === 'delete') {
      return;
    }
    const merged = applyLocaleAndOverride(baseItem, entry, language);
    if (merged) {
      combined.push({
        item: merged,
        sortOrder: typeof entry?.sortOrder === 'number' ? entry.sortOrder : idx * 10,
        naturalOrder: idx,
      });
    }
  });

  // Custom additions
  const customEntries = sectionEntries.filter(
    (e) => e.operation === 'upsert' && !seenKeys.has(e.targetKey)
  );
  customEntries.forEach((entry, customIdx) => {
    const built = applyLocaleAndOverride(null, entry, language);
    if (built) {
      combined.push({
        item: built,
        sortOrder:
          typeof entry.sortOrder === 'number'
            ? entry.sortOrder
            : -1000 + customIdx,
        naturalOrder: baseItems.length + customIdx,
      });
    }
  });

  combined.sort((a, b) => {
    if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
    return a.naturalOrder - b.naturalOrder;
  });

  return combined.map((c) => c.item);
}

function pickLocalizedString(
  lang: Language,
  enVal: unknown,
  frVal: unknown,
  fallback = ''
): string {
  if (lang === 'fr' && typeof frVal === 'string' && frVal.trim().length > 0) {
    return frVal;
  }
  if (typeof enVal === 'string') return enVal;
  return fallback;
}

function hasNonEmptyKeys(map: Record<string, unknown> | undefined): boolean {
  return Boolean(map && Object.keys(map).length > 0);
}

function mergeFilmItem(
  base: FilmItem | null,
  entry: CmsEntry | undefined,
  language: Language
): FilmItem | null {
  const frBase = base && language === 'fr' ? FILMS_FR[base.id] : undefined;
  const enBase: FilmItem = base
    ? { ...base, ...(frBase ?? {}) }
    : {
        id: String(entry?.data?.id || entry?.targetKey || ''),
        title: '',
        category: 'Cinema',
        typeLabel: 'Film',
        client: '',
        clientName: '',
        production: '',
        backstory: '',
        embedUrl: '',
        url: '',
        image: '/assets/aistudio/lass_79dc3b8c.png',
        hue: 32,
      };

  if (!entry) return enBase;

  const d = entry.data || {};
  const dFr = entry.dataFr || {};
  const pickMap = language === 'fr' && hasNonEmptyKeys(dFr) ? dFr : {};

  return {
    ...enBase,
    ...(d as Partial<FilmItem>),
    ...(pickMap as Partial<FilmItem>),
    id: String(d.id || enBase.id),
    title: pickLocalizedString(language, d.title ?? base?.title, dFr.title, enBase.title),
    typeLabel: pickLocalizedString(
      language,
      d.typeLabel ?? base?.typeLabel,
      dFr.typeLabel,
      enBase.typeLabel
    ),
    backstory: pickLocalizedString(
      language,
      d.backstory ?? base?.backstory,
      dFr.backstory,
      enBase.backstory
    ),
    credits:
      pickLocalizedString(language, d.credits ?? base?.credits, dFr.credits, enBase.credits ?? '') ||
      undefined,
    sourceLabel:
      pickLocalizedString(
        language,
        d.sourceLabel ?? base?.sourceLabel,
        dFr.sourceLabel,
        enBase.sourceLabel ?? ''
      ) || undefined,
    tags: Array.isArray(d.tags) ? d.tags.map(String) : enBase.tags,
    categories: Array.isArray(d.categories) ? d.categories.map(String) : enBase.categories,
  };
}

function mergeFilmographyEntry(
  base: FilmographyEntry | null,
  entry: CmsEntry | undefined,
  language: Language
): FilmographyEntry | null {
  const frBase = base && language === 'fr' ? FILMOGRAPHY_FR[base.id] : undefined;
  const localizedBase: FilmographyEntry = base
    ? {
        ...base,
        ...(frBase ?? {}),
        laurels: base.laurels
          ? base.laurels.map((l) => {
              const lFr = frBase?.laurels?.find((f) => f.id === l.id);
              return lFr ? { ...l, ...lFr } : l;
            })
          : undefined,
      }
    : {
        id: String(entry?.data?.id || entry?.targetKey || ''),
        title: '',
        format: 'Short Fiction',
        typeLabel: 'Short Fiction',
        director: '',
        year: '2025',
        synopsis: '',
        poster: '/assets/aistudio/lass_79dc3b8c.png',
      };

  if (!entry) return localizedBase;

  const d = entry.data || {};
  const dFr = entry.dataFr || {};
  const laurels = Array.isArray(d.laurels)
    ? (d.laurels as FilmographyEntry['laurels'])
    : localizedBase.laurels;
  const laurelsFr = Array.isArray(dFr.laurels)
    ? (dFr.laurels as NonNullable<FilmographyEntry['laurels']>)
    : [];
  const mergedLaurels = laurels?.map((l, idx) => {
    const matchFr = laurelsFr.find((f) => f.id === l.id) ?? laurelsFr[idx];
    return language === 'fr' && matchFr ? { ...l, ...matchFr } : l;
  });

  return {
    ...localizedBase,
    ...(d as Partial<FilmographyEntry>),
    id: String(d.id || localizedBase.id),
    title: pickLocalizedString(language, d.title ?? base?.title, dFr.title, localizedBase.title),
    typeLabel: pickLocalizedString(
      language,
      d.typeLabel ?? base?.typeLabel,
      dFr.typeLabel,
      localizedBase.typeLabel
    ),
    synopsis: pickLocalizedString(
      language,
      d.synopsis ?? base?.synopsis,
      dFr.synopsis,
      localizedBase.synopsis
    ),
    watchLabel:
      pickLocalizedString(
        language,
        d.watchLabel ?? base?.watchLabel,
        dFr.watchLabel,
        localizedBase.watchLabel ?? ''
      ) || undefined,
    laurel:
      pickLocalizedString(
        language,
        d.laurel ?? base?.laurel,
        dFr.laurel,
        localizedBase.laurel ?? ''
      ) || undefined,
    laurels: mergedLaurels,
  };
}

function mergeCaseStudyItem(
  base: CaseStudy | null,
  entry: CmsEntry | undefined,
  language: Language,
  staticFrOverride?: (typeof CASE_STUDIES_FR)[string]
): CaseStudy | null {
  const baseWithStaticLocale: CaseStudy = base
    ? language === 'fr' && staticFrOverride
      ? mergeCaseStudyStruct(base, staticFrOverride as Partial<CaseStudy>)
      : base
    : {
        id: String(entry?.data?.id || entry?.targetKey || ''),
        name: '',
        accent: '#ba956e',
        kicker: '',
        headlineHtml: '',
        tagline: '',
        meta: [],
        intro: [],
      };

  if (!entry) return baseWithStaticLocale;

  const enDecoded = decodeCaseStudyOverride(entry.data || {});
  const withEn = base
    ? mergeCaseStudyStruct(base, enDecoded)
    : mergeCaseStudyStruct(baseWithStaticLocale, enDecoded);

  if (language === 'fr') {
    const frBaseApplied = staticFrOverride
      ? mergeCaseStudyStruct(withEn, staticFrOverride as Partial<CaseStudy>)
      : withEn;
    const frDecoded = decodeCaseStudyOverride(entry.dataFr || {});
    return mergeCaseStudyStruct(frBaseApplied, frDecoded);
  }

  return withEn;
}

function mergeCaseStudyStruct(target: CaseStudy, patch: Partial<CaseStudy>): CaseStudy {
  const nextChapters =
    patch.chapters && target.chapters
      ? {
          ...target.chapters,
          ...patch.chapters,
          heading: patch.chapters.heading ?? target.chapters.heading,
          lead: patch.chapters.lead ?? target.chapters.lead,
          episodes: patch.chapters.episodes?.length
            ? target.chapters.episodes.map((ep, idx) => {
                const epPatch = patch.chapters?.episodes?.[idx];
                return epPatch ? { ...ep, ...epPatch } : ep;
              })
            : target.chapters.episodes,
        }
      : patch.chapters ?? target.chapters;

  const nextSections =
    patch.sections && patch.sections.length > 0
      ? target.sections && target.sections.length > 0
        ? patch.sections.map((secPatch, idx) => {
            const baseSec = target.sections?.[idx];
            return baseSec
              ? {
                  ...baseSec,
                  ...secPatch,
                  type: secPatch.type ?? baseSec.type,
                  items: secPatch.items?.length ? secPatch.items : baseSec.items,
                }
              : secPatch;
          })
        : patch.sections
      : target.sections;

  return {
    ...target,
    ...patch,
    meta: patch.meta && patch.meta.length > 0 ? patch.meta : target.meta,
    intro: patch.intro && patch.intro.length > 0 ? patch.intro : target.intro,
    tiles: patch.tiles && patch.tiles.length > 0 ? patch.tiles : target.tiles,
    quote: patch.quote ?? target.quote,
    chapters: nextChapters,
    sections: nextSections,
  };
}

function mergeResumeItem(
  base: ResumeEntry | null,
  entry: CmsEntry | undefined,
  language: Language,
  track: ResumeTrack
): ResumeEntry | null {
  const baseKey = base
    ? getResumeTranslationKey({
        track: base.track ?? track,
        sortDate: base.sortDate,
        role: base.role,
      })
    : '';
  const staticFr = baseKey && language === 'fr' ? RESUME_FR[baseKey] : undefined;

  const localizedBase: ResumeEntry = base
    ? {
        ...base,
        track: base.track ?? track,
        ...(staticFr
          ? {
              period: staticFr.period ?? base.period,
              role: staticFr.role ?? base.role,
              org: staticFr.org ?? base.org,
              description: staticFr.description ?? base.description,
              link: base.link
                ? { ...base.link, label: staticFr.linkLabel ?? base.link.label }
                : undefined,
            }
          : {}),
      }
    : {
        period: '',
        role: '',
        org: '',
        sortDate: 202501,
        track,
      };

  if (!entry) return localizedBase;

  const d = entry.data || {};
  const dFr = entry.dataFr || {};
  const nextLinkUrl = typeof d.linkUrl === 'string' ? d.linkUrl : localizedBase.link?.url;
  const nextLinkLabel = pickLocalizedString(
    language,
    d.linkLabel ?? base?.link?.label,
    dFr.linkLabel,
    localizedBase.link?.label ?? ''
  );

  return {
    ...localizedBase,
    track: (d.track as ResumeTrack) ?? localizedBase.track,
    sortDate: typeof d.sortDate === 'number' ? d.sortDate : localizedBase.sortDate,
    period: pickLocalizedString(language, d.period ?? base?.period, dFr.period, localizedBase.period),
    role: pickLocalizedString(language, d.role ?? base?.role, dFr.role, localizedBase.role),
    org: pickLocalizedString(language, d.org ?? base?.org, dFr.org, localizedBase.org),
    description:
      pickLocalizedString(
        language,
        d.description ?? base?.description,
        dFr.description,
        localizedBase.description ?? ''
      ) || undefined,
    link: nextLinkUrl ? { url: nextLinkUrl, label: nextLinkLabel || 'Link' } : undefined,
  };
}

function mergeFeatureItem(
  base: FeatureItem | null,
  entry: CmsEntry | undefined,
  language: Language
): FeatureItem | null {
  const frBase = base && language === 'fr' ? CREATIVE_FEATURES_FR[base.id] : undefined;
  const localizedBase: FeatureItem = base
    ? { ...base, ...(frBase ?? {}) }
    : {
        id: String(entry?.data?.id || entry?.targetKey || ''),
        title: '',
        subtitle: '',
        description: '',
        highlights: [],
      };

  if (!entry) return localizedBase;
  const d = entry.data || {};
  const dFr = entry.dataFr || {};
  const highlightsEn = Array.isArray(d.highlights) ? d.highlights.map(String) : localizedBase.highlights;
  const highlightsFr = Array.isArray(dFr.highlights) ? dFr.highlights.map(String) : undefined;

  return {
    ...localizedBase,
    id: String(d.id || localizedBase.id),
    title: pickLocalizedString(language, d.title ?? base?.title, dFr.title, localizedBase.title),
    subtitle: pickLocalizedString(
      language,
      d.subtitle ?? base?.subtitle,
      dFr.subtitle,
      localizedBase.subtitle
    ),
    description: pickLocalizedString(
      language,
      d.description ?? base?.description,
      dFr.description,
      localizedBase.description
    ),
    highlights: language === 'fr' && highlightsFr?.length ? highlightsFr : highlightsEn,
  };
}

function mergePhotoAlbum(
  base: PhotoAlbum | null,
  entry: CmsEntry | undefined,
  language: Language
): PhotoAlbum | null {
  const frBase = base && language === 'fr' ? PHOTO_ALBUMS_FR[base.id] : undefined;
  const localizedBase: PhotoAlbum = base
    ? {
        ...base,
        ...(frBase
          ? {
              title: frBase.title,
              location: frBase.location,
              camera: frBase.camera,
              description: frBase.description,
              photos: base.photos.map((p) => {
                const pFr = frBase.photos[p.id];
                return pFr ? { ...p, alt: pFr.alt, caption: pFr.caption } : p;
              }),
            }
          : {}),
      }
    : {
        id: String(entry?.data?.id || entry?.targetKey || ''),
        title: '',
        location: 'Tunisia',
        date: '2025',
        camera: 'Mobile Photography',
        description: '',
        coverImage: '/assets/aistudio/lass_79dc3b8c.png',
        photos: [],
      };

  if (!entry) return localizedBase;
  const d = entry.data || {};
  const dFr = entry.dataFr || {};
  const photos = Array.isArray(d.photos) ? (d.photos as PhotoAlbum['photos']) : localizedBase.photos;
  const photosFr = Array.isArray(dFr.photos)
    ? (dFr.photos as Array<{ id?: string; alt?: string; caption?: string }>)
    : [];

  return {
    ...localizedBase,
    id: String(d.id || localizedBase.id),
    title: pickLocalizedString(language, d.title ?? base?.title, dFr.title, localizedBase.title),
    location: pickLocalizedString(
      language,
      d.location ?? base?.location,
      dFr.location,
      localizedBase.location
    ),
    date: typeof d.date === 'string' ? d.date : localizedBase.date,
    camera: pickLocalizedString(language, d.camera ?? base?.camera, dFr.camera, localizedBase.camera),
    description: pickLocalizedString(
      language,
      d.description ?? base?.description,
      dFr.description,
      localizedBase.description
    ),
    coverImage: typeof d.coverImage === 'string' ? d.coverImage : localizedBase.coverImage,
    photos: photos.map((p, idx) => {
      const frOverride = photosFr.find((f) => f.id === p.id) ?? photosFr[idx];
      if (language === 'fr' && frOverride) {
        return {
          ...p,
          alt: frOverride.alt || p.alt,
          caption: frOverride.caption || p.caption,
        };
      }
      return p;
    }),
  };
}

function mergeMerchItem(
  base: MerchItem | null,
  entry: CmsEntry | undefined,
  language: Language
): MerchItem | null {
  const staticFr = base && language === 'fr' ? MERCH_FR[base.name] : undefined;
  const localizedBase: MerchItem = base
    ? {
        ...base,
        ...(staticFr ? { name: staticFr.name ?? base.name, story: staticFr.story ?? base.story } : {}),
      }
    : {
        name: '',
        type: 'Sweatshirt',
        story: '',
        image: '/assets/aistudio/lass_79dc3b8c.png',
        hue: 32,
      };

  if (!entry) return localizedBase;
  const d = entry.data || {};
  const dFr = entry.dataFr || {};

  return {
    ...localizedBase,
    name: pickLocalizedString(language, d.name ?? base?.name, dFr.name, localizedBase.name),
    type: typeof d.type === 'string' ? d.type : localizedBase.type,
    story: pickLocalizedString(language, d.story ?? base?.story, dFr.story, localizedBase.story),
    image: typeof d.image === 'string' ? d.image : localizedBase.image,
    hue: typeof d.hue === 'number' ? d.hue : localizedBase.hue,
  };
}

function mergeClientLogo(base: ClientLogo | null, entry: CmsEntry | undefined): ClientLogo | null {
  const baseObj: ClientLogo = base ?? {
    id: String(entry?.data?.id || entry?.targetKey || ''),
    name: '',
    src: '',
    group: 'Other',
  };
  if (!entry) return baseObj;
  const d = entry.data || {};
  return {
    id: String(d.id || baseObj.id),
    name: typeof d.name === 'string' ? d.name : baseObj.name,
    src: typeof d.src === 'string' ? d.src : baseObj.src,
    group: typeof d.group === 'string' ? d.group : baseObj.group,
  };
}

function mergeClientGroup(
  base: ClientGroup | null,
  entry: CmsEntry | undefined,
  language: Language,
  mergedLogos: readonly ClientLogo[]
): ClientGroup | null {
  const staticFr = base && language === 'fr' ? CLIENT_GROUPS_FR[base.name] : undefined;
  const baseObj: ClientGroup = base
    ? {
        ...base,
        partners: staticFr?.partners ?? base.partners,
      }
    : {
        name: String(entry?.data?.name || entry?.targetKey || ''),
        partners: [],
        logos: [],
      };

  const d = entry?.data || {};
  const dFr = entry?.dataFr || {};
  const canonicalName = typeof d.name === 'string' ? d.name : baseObj.name;
  const partnersEn = Array.isArray(d.partners) ? d.partners.map(String) : baseObj.partners;
  const partnersFr = Array.isArray(dFr.partners) ? dFr.partners.map(String) : undefined;
  const matchingLogos = mergedLogos.filter(
    (logo) => logo.group.toLowerCase() === canonicalName.toLowerCase()
  );

  return {
    name: canonicalName,
    url: typeof d.url === 'string' ? d.url : baseObj.url,
    partners: language === 'fr' && partnersFr?.length ? partnersFr : partnersEn,
    logos: matchingLogos.length > 0 ? matchingLogos : baseObj.logos,
  };
}

function mergeReelItem(base: ReelItem | null, entry: CmsEntry | undefined): ReelItem | null {
  const rawBase: ReelItem = base ?? {
    id: String(entry?.data?.id || entry?.targetKey || ''),
    vimeoId: String(entry?.data?.vimeoId || ''),
    title: '',
    shareUrl: '',
    embedUrl: '',
  };
  if (!entry) return rawBase;
  const d = entry.data || {};
  const shareUrl = typeof d.shareUrl === 'string' ? d.shareUrl : rawBase.shareUrl;
  const rawEmbed = typeof d.embedUrl === 'string' && d.embedUrl ? d.embedUrl : autoConvertVideoToEmbedUrl(shareUrl);
  const idMatch = (shareUrl || rawEmbed).match(/(\d{6,})/);
  return {
    id: String(d.id || rawBase.id),
    vimeoId: typeof d.vimeoId === 'string' && d.vimeoId ? d.vimeoId : idMatch?.[1] || rawBase.vimeoId,
    title: typeof d.title === 'string' ? d.title : rawBase.title,
    shareUrl,
    embedUrl: rawEmbed || rawBase.embedUrl,
  };
}

function mergePressArchive(
  base: SecretPressArchive | null,
  entry: CmsEntry | undefined
): SecretPressArchive | null {
  const baseObj: SecretPressArchive = base ?? {
    slug: String(entry?.data?.slug || entry?.targetKey || ''),
    hash: String(entry?.data?.hash || `#${entry?.targetKey}-press`),
    filmId: String(entry?.data?.filmId || ''),
    title: '',
    subtitle: '',
    subtitleFr: '',
    intro: '',
    introFr: '',
    articles: [],
  };
  if (!entry) return baseObj;
  const d = entry.data || {};
  const dFr = entry.dataFr || {};
  const articles = Array.isArray(d.articles)
    ? (d.articles as SecretPressArchive['articles'])
    : baseObj.articles;

  return {
    slug: typeof d.slug === 'string' && d.slug ? d.slug : baseObj.slug,
    hash: typeof d.hash === 'string' && d.hash ? d.hash : baseObj.hash,
    filmId: typeof d.filmId === 'string' ? d.filmId : baseObj.filmId,
    title: typeof d.title === 'string' ? d.title : baseObj.title,
    subtitle: typeof d.subtitle === 'string' ? d.subtitle : baseObj.subtitle,
    subtitleFr:
      typeof dFr.subtitle === 'string' && dFr.subtitle
        ? dFr.subtitle
        : typeof d.subtitleFr === 'string'
          ? d.subtitleFr
          : baseObj.subtitleFr,
    intro: typeof d.intro === 'string' ? d.intro : baseObj.intro,
    introFr:
      typeof dFr.intro === 'string' && dFr.intro
        ? dFr.intro
        : typeof d.introFr === 'string'
          ? d.introFr
          : baseObj.introFr,
    articles,
  };
}

function mergeSiteSettings(
  defaults: { en: SiteSettingsContent; fr: SiteSettingsContent },
  entries: readonly CmsEntry[],
  language: Language
): SiteSettingsContent {
  const entry = entries.find(
    (e) => e.section === 'siteSettings' && e.operation === 'upsert'
  );
  const base = language === 'fr' ? defaults.fr : defaults.en;
  if (!entry) return base;

  const d = entry.data || {};
  const dFr = entry.dataFr || {};

  return {
    role: pickLocalizedString(language, d.role, dFr.role, base.role),
    basedIn: pickLocalizedString(language, d.basedIn, dFr.basedIn, base.basedIn),
    availableWorldwide: pickLocalizedString(
      language,
      d.availableWorldwide,
      dFr.availableWorldwide,
      base.availableWorldwide
    ),
    contactHeading: pickLocalizedString(
      language,
      d.contactHeading,
      dFr.contactHeading,
      base.contactHeading
    ),
    contactPrompt: pickLocalizedString(
      language,
      d.contactPrompt,
      dFr.contactPrompt,
      base.contactPrompt
    ),
    phone: typeof d.phone === 'string' && d.phone ? d.phone : base.phone,
    email: typeof d.email === 'string' && d.email ? d.email : base.email,
    cvUrl: typeof d.cvUrl === 'string' && d.cvUrl ? d.cvUrl : base.cvUrl,
    bioButtonLabel: pickLocalizedString(
      language,
      d.bioButtonLabel,
      dFr.bioButtonLabel,
      base.bioButtonLabel
    ),
    heroLogoUrl: typeof d.heroLogoUrl === 'string' && d.heroLogoUrl ? d.heroLogoUrl : base.heroLogoUrl,
    wallpaperUrl:
      typeof d.wallpaperUrl === 'string' && d.wallpaperUrl ? d.wallpaperUrl : base.wallpaperUrl,
    footerCopyright: pickLocalizedString(
      language,
      d.footerCopyright,
      dFr.footerCopyright,
      base.footerCopyright
    ),
    socialLinks: Array.isArray(d.socialLinks) && d.socialLinks.length > 0
      ? (d.socialLinks as SiteSocialLink[])
      : base.socialLinks,
  };
}

export function mergePortfolioContent({
  entries,
  language,
  seed,
  includeUnpublished = false,
}: {
  entries: readonly CmsEntry[];
  language: Language;
  seed: StaticPortfolioSeed;
  includeUnpublished?: boolean;
}): MergedPortfolioContent {
  const activeEntries = includeUnpublished
    ? entries
    : entries.filter((e) => e.isPublished);

  const films = mergeArrayWithCms(
    seed.films,
    activeEntries,
    'films',
    (item) => normalizeCmsTargetKey(item.id),
    mergeFilmItem,
    language
  );

  const filmography = mergeArrayWithCms(
    seed.filmography,
    activeEntries,
    'filmography',
    (item) => normalizeCmsTargetKey(item.id),
    mergeFilmographyEntry,
    language
  );

  const caseStudies = mergeArrayWithCms(
    seed.caseStudies,
    activeEntries,
    'caseStudies',
    (item) => normalizeCmsTargetKey(item.id),
    (base, entry, lang) =>
      mergeCaseStudyItem(base, entry, lang, base ? CASE_STUDIES_FR[base.id] : undefined),
    language
  );

  const resumeTracks: ResumeTrack[] = [
    'experience',
    'education',
    'internship',
    'certification',
    'teaching',
    'volunteering',
  ];

  // Track-aware resume merge: custom entries specify `data.track` (defaulting to 'experience')
  const resumeByTrack = {} as Record<ResumeTrack, ResumeEntry[]>;
  const staticResumeKeys = new Set<string>();
  for (const track of resumeTracks) {
    for (const item of seed.resumeByTrack[track]) {
      staticResumeKeys.add(getResumeTargetKey(item, track));
    }
  }

  for (const track of resumeTracks) {
    const trackEntries = activeEntries.filter((e) => {
      if (e.section !== 'resume') return false;
      const isStaticInTrack = seed.resumeByTrack[track].some(
        (item) => getResumeTargetKey(item, track) === e.targetKey
      );
      if (isStaticInTrack) return true;
      if (!staticResumeKeys.has(e.targetKey)) {
        const customTrack = (e.data?.track as ResumeTrack) || 'experience';
        return customTrack === track;
      }
      return false;
    });

    resumeByTrack[track] = mergeArrayWithCms(
      seed.resumeByTrack[track],
      trackEntries,
      'resume',
      (item) => getResumeTargetKey(item, track),
      (base, entry, lang) => mergeResumeItem(base, entry, lang, track),
      language
    );
  }

  const features = mergeArrayWithCms(
    seed.features,
    activeEntries,
    'features',
    (item) => normalizeCmsTargetKey(item.id),
    mergeFeatureItem,
    language
  );

  const albums = mergeArrayWithCms(
    seed.albums,
    activeEntries,
    'albums',
    (item) => normalizeCmsTargetKey(item.id),
    mergePhotoAlbum,
    language
  );

  const merch = mergeArrayWithCms(
    seed.merch,
    activeEntries,
    'merch',
    (item) => getMerchTargetKey(item),
    mergeMerchItem,
    language
  );

  const clientLogos = mergeArrayWithCms(
    seed.clientLogos,
    activeEntries,
    'clientLogos',
    (item) => normalizeCmsTargetKey(item.id),
    (base, entry) => mergeClientLogo(base, entry),
    language
  );

  const clientGroups = mergeArrayWithCms(
    seed.clientGroups,
    activeEntries,
    'clientGroups',
    (item) => getClientGroupTargetKey(item),
    (base, entry, lang) => mergeClientGroup(base, entry, lang, clientLogos),
    language
  );

  const reels = mergeArrayWithCms(
    seed.reels,
    activeEntries,
    'reels',
    (item) => normalizeCmsTargetKey(item.id),
    (base, entry) => mergeReelItem(base, entry),
    language
  );

  const staticArchivesList = Object.values(seed.pressArchives);
  const mergedArchivesList = mergeArrayWithCms(
    staticArchivesList,
    activeEntries,
    'pressArchives',
    (item) => normalizeCmsTargetKey(item.slug),
    (base, entry) => mergePressArchive(base, entry),
    language
  );
  const pressArchives: Record<string, SecretPressArchive> = {};
  for (const arc of mergedArchivesList) {
    pressArchives[arc.slug] = arc;
  }

  const bioEntry = activeEntries.find(
    (e) => e.section === 'biography' && e.operation === 'upsert'
  );
  const biography =
    mergeCaseStudyItem(
      seed.biography,
      bioEntry,
      language,
      BIOGRAPHY_DOSSIER_FR as (typeof CASE_STUDIES_FR)[string]
    ) ?? seed.biography;

  const siteSettings = mergeSiteSettings(seed.defaultSiteSettings, activeEntries, language);

  return {
    films,
    filmography,
    caseStudies,
    resumeByTrack,
    features,
    albums,
    merch,
    clientGroups,
    clientLogos,
    reels,
    pressArchives,
    biography,
    siteSettings,
  };
}

export function collectPortfolioMediaAssets(seed: StaticPortfolioSeed): string[] {
  const urls = new Set<string>();
  const add = (val?: string) => {
    if (val && val.trim().startsWith('/assets/')) {
      urls.add(val.trim());
    }
  };

  add(seed.defaultSiteSettings.en.heroLogoUrl);
  add(seed.defaultSiteSettings.en.wallpaperUrl);
  for (const f of seed.films) add(f.image);
  for (const f of seed.filmography) {
    add(f.poster);
    for (const l of f.laurels ?? []) add(l.logoSrc);
  }
  for (const c of seed.caseStudies) {
    add(c.image);
    for (const ep of c.chapters?.episodes ?? []) add(ep.image);
  }
  for (const a of seed.albums) {
    add(a.coverImage);
    for (const p of a.photos) add(p.src);
  }
  for (const m of seed.merch) add(m.image);
  for (const l of seed.clientLogos) add(l.src);
  for (const p of Object.values(seed.pressArchives)) {
    for (const art of p.articles) add(art.thumbnail);
  }

  return Array.from(urls).sort();
}
