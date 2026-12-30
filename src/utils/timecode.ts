import type {
  CaseStudy,
  FilmItem,
  FilmographyEntry,
  MerchItem,
  PhotoAlbum,
  ReelItem,
  ResumeEntry,
  ResumeTrack,
  SecretPressArchive,
  TimelineClip,
} from '../data/portfolioData';

export function formatSmpteTimecode(seconds: number, fps = 25, startHourOffset = 3600): string {
  const safeSeconds = Number.isFinite(seconds) && seconds >= 0 ? seconds : 0;
  const totalSeconds = safeSeconds + startHourOffset;
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor(totalSeconds / 60) % 60;
  const secs = Math.floor(totalSeconds) % 60;
  const frames = Math.floor((safeSeconds * fps) % fps);

  return [hrs, mins, secs, frames].map((n) => String(n).padStart(2, '0')).join(':');
}

export function scrubPositionToSeconds(
  clientX: number,
  rectLeft: number,
  rectWidth: number,
  durationSec: number,
  labelColumnPx = 44,
  trailingPadPx = 10
): number {
  const usableWidth = rectWidth - labelColumnPx - trailingPadPx;
  if (usableWidth <= 0 || durationSec <= 0) {
    return 0;
  }
  const ratio = (clientX - rectLeft - labelColumnPx) / usableWidth;
  const clamped = Math.min(0.999, Math.max(0, ratio));
  return clamped * durationSec;
}

export function getActiveClipAtTime(
  seconds: number,
  durationSec: number,
  clips: TimelineClip[]
): TimelineClip | null {
  if (durationSec <= 0 || clips.length === 0) return null;
  const pct = ((seconds % durationSec) / durationSec) * 100;

  // Prefer V1 menu clips
  const v1Clips = clips.filter((c) => c.track === 'V1');
  const exactMatch = v1Clips.find(
    (c) => pct >= c.startPct && pct <= c.startPct + c.widthPct
  );
  if (exactMatch) return exactMatch;

  // Fallback to closest preceding V1 clip across small track gaps
  let preceding: TimelineClip | null = v1Clips[0] ?? null;
  for (const clip of v1Clips) {
    if (clip.startPct <= pct) {
      preceding = clip;
    }
  }
  return preceding;
}

export function filmMatchesCategory(film: FilmItem, category: string): boolean {
  if (!category || category === 'All') {
    return true;
  }
  return film.category === category || Boolean(film.categories?.includes(category));
}

export function getFilmCategories(films: FilmItem[]): string[] {
  const seen = new Set<string>();
  for (const film of films) {
    if (film.category) seen.add(film.category);
  }
  for (const film of films) {
    for (const extra of film.categories ?? []) {
      if (extra) seen.add(extra);
    }
  }
  return ['All', ...Array.from(seen)];
}

export function filterFilmsByCategory(films: FilmItem[], category: string): FilmItem[] {
  if (!category || category === 'All') {
    return films;
  }
  return films.filter((f) => filmMatchesCategory(f, category));
}

const PRIORITY_FILM_TAGS = [
  'Commercial',
  'Documentary',
  'Motion Design',
  'Short Fiction',
  'Event Aftermovie',
  'Broadcast',
];

export interface FilmTagCount {
  tag: string;
  count: number;
}

export function getFilmTagCounts(films: FilmItem[]): FilmTagCount[] {
  const counts = new Map<string, number>();
  for (const film of films) {
    const uniqueTags = new Set(film.tags ?? []);
    for (const tag of uniqueTags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .sort((a, b) => {
      const idxA = PRIORITY_FILM_TAGS.indexOf(a[0]);
      const idxB = PRIORITY_FILM_TAGS.indexOf(b[0]);
      const rankA = idxA === -1 ? Number.MAX_SAFE_INTEGER : idxA;
      const rankB = idxB === -1 ? Number.MAX_SAFE_INTEGER : idxB;
      if (rankA !== rankB) return rankA - rankB;
      return b[1] - a[1];
    })
    .map(([tag, count]) => ({ tag, count }));
}

export function filterFilmsByCategoryAndTags(
  films: FilmItem[],
  category: string,
  selectedTags: readonly string[]
): FilmItem[] {
  const byCategory = filterFilmsByCategory(films, category);
  if (!selectedTags || selectedTags.length === 0) {
    return byCategory;
  }
  return byCategory.filter((film) =>
    selectedTags.some((tag) => film.tags?.includes(tag))
  );
}

export function filterFilmsByCategoryAndQuery(
  films: FilmItem[],
  category: string,
  query: string
): FilmItem[] {
  const byCategory = filterFilmsByCategory(films, category);
  const normalized = (query || '').trim().toLowerCase();
  if (!normalized) {
    return byCategory;
  }

  return byCategory.filter((film) => {
    const searchable = [
      film.title,
      film.backstory,
      film.client,
      film.clientName,
      film.production,
      film.typeLabel,
      film.category,
      ...(film.categories ?? []),
      film.credits ?? '',
      ...(film.tags ?? []),
    ]
      .join(' ')
      .toLowerCase();
    return searchable.includes(normalized);
  });
}

const MONTH_INDEX_BY_TOKEN: Record<string, number> = {
  january: 1,
  janvier: 1,
  february: 2,
  fevrier: 2,
  février: 2,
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
  août: 8,
  september: 9,
  septembre: 9,
  october: 10,
  octobre: 10,
  november: 11,
  novembre: 11,
  december: 12,
  decembre: 12,
  décembre: 12,
};

const MONTH_PATTERN = Object.keys(MONTH_INDEX_BY_TOKEN).join('|');
const DAY_MONTH_YEAR_RE = new RegExp(
  `(?:^|[^\\p{L}])(\\d{1,2})\\s+(${MONTH_PATTERN})\\s+(20\\d{2})(?:$|[^\\p{L}\\d])`,
  'iu'
);
const MONTH_DAY_YEAR_RE = new RegExp(
  `(?:^|[^\\p{L}])(${MONTH_PATTERN})(?:\\s+(\\d{1,2}))?,?\\s+(20\\d{2})(?:$|[^\\p{L}\\d])`,
  'iu'
);

export function extractFilmSortTimestamp(
  film: Pick<FilmItem, 'year' | 'credits' | 'backstory'>
): number {
  const yearMatch = (film.year ?? '').match(/\b(20\d{2}|19\d{2})\b/);
  const baseYear = yearMatch ? Number(yearMatch[1]) : 0;
  if (!baseYear) return 0;

  const sources = [film.credits ?? '', film.backstory ?? ''];
  for (const text of sources) {
    if (!text) continue;
    const dmy = text.match(DAY_MONTH_YEAR_RE);
    if (dmy) {
      const day = Math.min(31, Math.max(1, Number(dmy[1])));
      const month = MONTH_INDEX_BY_TOKEN[dmy[2].toLowerCase()] ?? 0;
      const year = Number(dmy[3]);
      if (month > 0 && year === baseYear) {
        return year * 10000 + month * 100 + day;
      }
    }
    const mdy = text.match(MONTH_DAY_YEAR_RE);
    if (mdy) {
      const month = MONTH_INDEX_BY_TOKEN[mdy[1].toLowerCase()] ?? 0;
      const day = mdy[2] ? Math.min(31, Math.max(1, Number(mdy[2]))) : 15;
      const year = Number(mdy[3]);
      if (month > 0 && year === baseYear) {
        return year * 10000 + month * 100 + day;
      }
    }
  }

  return baseYear * 10000;
}

export function extractFilmYear(film: Pick<FilmItem, 'year'>): number {
  const yearMatch = (film.year ?? '').match(/\b(20\d{2}|19\d{2})\b/);
  return yearMatch ? Number(yearMatch[1]) : 0;
}

export function isSportsFilm(film: Pick<FilmItem, 'category' | 'categories'>): boolean {
  return film.category === 'Sports' || Boolean(film.categories?.includes('Sports'));
}

export function sortFilmsByDateDesc<
  T extends Pick<FilmItem, 'year' | 'credits' | 'backstory' | 'category' | 'categories'>,
>(films: readonly T[]): T[] {
  return [...films].sort((a, b) => {
    const yearDiff = extractFilmYear(b) - extractFilmYear(a);
    if (yearDiff !== 0) return yearDiff;

    const sportDiff = (isSportsFilm(a) ? 1 : 0) - (isSportsFilm(b) ? 1 : 0);
    if (sportDiff !== 0) return sportDiff;

    return extractFilmSortTimestamp(b) - extractFilmSortTimestamp(a);
  });
}

export function sortFilmographyByDateDesc<T extends Pick<FilmographyEntry, 'year'>>(
  items: readonly T[]
): T[] {
  return [...items].sort((a, b) => {
    const yearMatchA = (a.year ?? '').match(/\b(20\d{2}|19\d{2})\b/);
    const yearMatchB = (b.year ?? '').match(/\b(20\d{2}|19\d{2})\b/);
    const yearA = yearMatchA ? Number(yearMatchA[1]) : 0;
    const yearB = yearMatchB ? Number(yearMatchB[1]) : 0;
    return yearB - yearA;
  });
}

const CONTACT_SHEET_LEAD_IDS = [
  'filmo-beb-el-rezk',
  'filmo-the-moon-tomorrow',
  'filmo-knots',
] as const;

const CONTACT_SHEET_TAIL_IDS = [
  'filmo-words',
  'filmo-terba7-trawa7',
  'filmo-chokran',
] as const;

export function sortFilmographyContactSheet<T extends Pick<FilmographyEntry, 'id' | 'year'>>(
  items: readonly T[]
): T[] {
  const dateSorted = sortFilmographyByDateDesc(items);
  return dateSorted.sort((a, b) => {
    const leadA = CONTACT_SHEET_LEAD_IDS.indexOf(a.id as (typeof CONTACT_SHEET_LEAD_IDS)[number]);
    const leadB = CONTACT_SHEET_LEAD_IDS.indexOf(b.id as (typeof CONTACT_SHEET_LEAD_IDS)[number]);
    const tailA = CONTACT_SHEET_TAIL_IDS.indexOf(a.id as (typeof CONTACT_SHEET_TAIL_IDS)[number]);
    const tailB = CONTACT_SHEET_TAIL_IDS.indexOf(b.id as (typeof CONTACT_SHEET_TAIL_IDS)[number]);

    const bucketA = leadA >= 0 ? 0 : tailA >= 0 ? 2 : 1;
    const bucketB = leadB >= 0 ? 0 : tailB >= 0 ? 2 : 1;
    if (bucketA !== bucketB) return bucketA - bucketB;
    if (bucketA === 0) return leadA - leadB;
    if (bucketA === 2) return tailA - tailB;
    return 0;
  });
}

export function wrapFilmstripScrollOffset(scrollLeft: number, halfWidth: number): number {
  if (!Number.isFinite(scrollLeft) || !Number.isFinite(halfWidth) || halfWidth <= 0) {
    return 0;
  }
  const wrapped = ((scrollLeft % halfWidth) + halfWidth) % halfWidth;
  return wrapped;
}

export function getFilmographyFormats(items: FilmographyEntry[]): string[] {
  return ['All', ...Array.from(new Set(items.map((item) => item.format)))];
}

export function filterFilmographyByFormat(
  items: FilmographyEntry[],
  format: string
): FilmographyEntry[] {
  if (!format || format === 'All') {
    return items;
  }
  return items.filter((item) => item.format === format);
}

export function filterFilmographyByFormatAndQuery(
  items: FilmographyEntry[],
  format: string,
  query: string
): FilmographyEntry[] {
  const byFormat = filterFilmographyByFormat(items, format);
  const normalized = (query || '').trim().toLowerCase();
  if (!normalized) {
    return byFormat;
  }

  return byFormat.filter((item) => {
    const searchable = [
      item.title,
      item.director,
      item.synopsis,
      item.format,
      item.typeLabel,
      item.year,
    ]
      .join(' ')
      .toLowerCase();
    return searchable.includes(normalized);
  });
}

export function validateContactInput(
  fields: {
    name: string;
    email: string;
    message: string;
  },
  lang: 'en' | 'fr' = 'en'
): { valid: boolean; errors: Partial<Record<'name' | 'email' | 'message', string>> } {
  const errors: Partial<Record<'name' | 'email' | 'message', string>> = {};
  if (!fields.name.trim()) {
    errors.name = lang === 'fr' ? 'Veuillez saisir votre nom.' : 'Please enter your name.';
  }
  const emailTrimmed = fields.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email =
      lang === 'fr'
        ? 'Veuillez saisir une adresse e-mail valide.'
        : 'Please enter a valid email address.';
  }
  if (fields.message.trim().length < 5) {
    errors.message =
      lang === 'fr'
        ? 'Veuillez rédiger un court message (au moins 5 caractères).'
        : 'Please write a brief message (at least 5 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export type PortfolioSection =
  | 'home'
  | 'portfolio'
  | 'filmography'
  | 'overviews'
  | 'resume'
  | 'mobile-photography'
  | 'lass-se'
  | 'features'
  | 'clients'
  | 'contact';

const SECTION_HASH_MAP: Record<string, PortfolioSection> = {
  '#portfolio': 'portfolio',
  '#work': 'portfolio',
  '#filmography': 'filmography',
  '#overviews': 'overviews',
  '#cases': 'overviews',
  '#projects-overviews': 'overviews',
  '#resume': 'resume',
  '#mobile-photography': 'mobile-photography',
  '#photography': 'mobile-photography',
  '#albums': 'mobile-photography',
  '#lass-se': 'lass-se',
  '#merch': 'lass-se',
  '#features': 'features',
  '#skills': 'features',
  '#clients': 'clients',
  '#contact': 'contact',
};

export function resolveSectionFromHash(hash: string): PortfolioSection {
  const normalized = (hash || '').trim().toLowerCase();
  return SECTION_HASH_MAP[normalized] ?? 'home';
}

const SECRET_PRESS_HASH_MAP: Record<string, string> = {
  '#access-denied-press': 'access-denied',
  '#press-access-denied': 'access-denied',
  '#zina-press': 'zina',
  '#press-zina': 'zina',
  '#izanami-press': 'izanami',
  '#press-izanami': 'izanami',
};

export function resolveSecretPressSlugFromHash(hash: string): string | null {
  const normalized = (hash || '').trim().toLowerCase();
  return SECRET_PRESS_HASH_MAP[normalized] ?? null;
}

export function findSecretPressArchiveByHash(
  hash: string,
  archives: Record<string, SecretPressArchive>
): SecretPressArchive | null {
  const normalized = (hash || '').trim().toLowerCase();
  if (!normalized || !normalized.startsWith('#')) return null;

  const knownSlug = SECRET_PRESS_HASH_MAP[normalized];
  if (knownSlug && archives[knownSlug]) {
    return archives[knownSlug];
  }

  for (const archive of Object.values(archives)) {
    const archiveHash = (archive.hash || '').trim().toLowerCase();
    const slug = (archive.slug || '').trim().toLowerCase();
    if (
      (archiveHash && normalized === archiveHash) ||
      (slug && (normalized === `#${slug}-press` || normalized === `#press-${slug}`))
    ) {
      return archive;
    }
  }

  return null;
}

export const SECRET_ADMIN_SLUG = 'il_lass_admin';

export function resolveSecretAdminRoute(locationLike?: {
  pathname?: string | null;
  hash?: string | null;
}): boolean {
  const rawPathname = (locationLike?.pathname || '').split('?')[0].trim();
  const normalizedPath = rawPathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (normalizedPath === SECRET_ADMIN_SLUG) {
    return true;
  }

  const rawHash = (locationLike?.hash || '').split('?')[0].trim();
  const normalizedHash = rawHash
    .replace(/^#!?\/?/, '')
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();

  return normalizedHash === SECRET_ADMIN_SLUG;
}

export interface TimelineResumeItem extends ResumeEntry {
  track: ResumeTrack;
}

export function buildChronologicalTimeline(groups: {
  experience: ResumeEntry[];
  education: ResumeEntry[];
  internship: ResumeEntry[];
  volunteering: ResumeEntry[];
  certification: ResumeEntry[];
  teaching?: ResumeEntry[];
}): TimelineResumeItem[] {
  const merged: TimelineResumeItem[] = [
    ...groups.experience.map((e) => ({ ...e, track: 'experience' as const })),
    ...groups.education.map((e) => ({ ...e, track: 'education' as const })),
    ...groups.internship.map((e) => ({ ...e, track: 'internship' as const })),
    ...groups.volunteering.map((e) => ({ ...e, track: 'volunteering' as const })),
    ...groups.certification.map((e) => ({ ...e, track: 'certification' as const })),
    ...(groups.teaching ?? []).map((e) => ({ ...e, track: 'teaching' as const })),
  ];
  return merged.sort((a, b) => b.sortDate - a.sortDate);
}

export function filterTimelineEntries(
  entries: TimelineResumeItem[],
  track: 'all' | ResumeTrack
): TimelineResumeItem[] {
  if (track === 'all') return entries;
  return entries.filter((item) => item.track === track);
}

export function formatFilmFrameCode(index: number): string {
  const safeIndex = Number.isFinite(index) && index >= 0 ? Math.floor(index) : 0;
  return `${String(safeIndex + 1).padStart(2, '0')}A`;
}

export function stepCyclicIndex(currentIndex: number, delta: number, total: number): number {
  if (!Number.isFinite(total) || total <= 0) return 0;
  const safeCurrent = Number.isFinite(currentIndex) ? Math.floor(currentIndex) : 0;
  const safeDelta = Number.isFinite(delta) ? Math.trunc(delta) : 0;
  return (((safeCurrent + safeDelta) % total) + total) % total;
}

export function formatFolderIndex(index: number, lang: 'en' | 'fr' = 'en'): string {
  const safeIndex = Number.isFinite(index) && index >= 0 ? Math.floor(index) : 0;
  const prefix = lang === 'fr' ? 'Dossier' : 'Folder';
  return `${prefix} ${String(safeIndex + 1).padStart(2, '0')}`;
}

export interface GarmentRack {
  id: string;
  label: string;
  items: MerchItem[];
}

export function groupMerchByRack(
  items: MerchItem[],
  filterType: 'All' | 'Sweatshirt' | 'T-Shirt' = 'All',
  lang: 'en' | 'fr' = 'en'
): GarmentRack[] {
  const filtered = filterType === 'All' ? items : items.filter((item) => item.type === filterType);
  const sweatshirts = filtered.filter((item) => item.type === 'Sweatshirt');
  const tshirts = filtered.filter((item) => item.type === 'T-Shirt');
  const other = filtered.filter((item) => item.type !== 'Sweatshirt' && item.type !== 'T-Shirt');

  const racks: GarmentRack[] = [];
  if (sweatshirts.length > 0) {
    racks.push({
      id: 'rack-sweatshirts',
      label: lang === 'fr' ? 'Portant 01 · Sweats' : 'Rail 01 · Sweatshirts',
      items: sweatshirts,
    });
  }
  if (tshirts.length > 0) {
    racks.push({
      id: 'rack-tshirts',
      label: lang === 'fr' ? 'Portant 02 · T-Shirts' : 'Rail 02 · T-Shirts',
      items: tshirts,
    });
  }
  if (other.length > 0) {
    racks.push({
      id: 'rack-editions',
      label: lang === 'fr' ? 'Portant 03 · Éditions' : 'Rail 03 · Editions',
      items: other,
    });
  }
  return racks;
}

export function getCaseStudyClientText(study: CaseStudy): string {
  const clientEntry = study.meta.find(([label]) => label.toLowerCase().includes('client'));
  if (clientEntry) return clientEntry[1];
  return study.meta.map(([, value]) => value).join(' · ');
}

export function filterCaseStudies(studies: CaseStudy[], query: string): CaseStudy[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return studies;

  return studies.filter((study) => {
    const title = study.name.toLowerCase();
    const headline = study.headlineHtml.replace(/<[^>]+>/g, ' ').toLowerCase();
    const clientText = getCaseStudyClientText(study).toLowerCase();
    return (
      title.includes(normalized) ||
      headline.includes(normalized) ||
      clientText.includes(normalized)
    );
  });
}

export function resolveMonitorPreviewSection(
  clipId: string,
  clips: TimelineClip[]
): Exclude<PortfolioSection, 'home'> {
  const matched = clips.find((c) => c.id === clipId && c.href);
  if (matched?.href) {
    const resolved = resolveSectionFromHash(matched.href);
    if (resolved !== 'home') {
      return resolved;
    }
  }
  return 'portfolio';
}

export function getButtonRingGeometry(width: number, height: number, strokeWidth = 2) {
  const safeW = Number.isFinite(width) && width > 4 ? width : 196;
  const safeH = Number.isFinite(height) && height > 4 ? height : 36;
  const inset = strokeWidth / 2;
  const rectWidth = Math.max(1, safeW - strokeWidth);
  const rectHeight = Math.max(1, safeH - strokeWidth);
  const rx = Math.max(2, Math.min(8 - inset, rectHeight / 2));
  return {
    viewBoxWidth: safeW,
    viewBoxHeight: safeH,
    x: inset,
    y: inset,
    rectWidth,
    rectHeight,
    rx,
  };
}

export function extractVimeoId(url: string): string | null {
  const match = (url || '').match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  return match ? match[1] : null;
}

export function extractVimeoHash(url: string): string | null {
  const pathMatch = (url || '').match(/vimeo\.com\/(?:video\/)?\d+\/([a-z0-9]+)/i);
  if (pathMatch?.[1]) return pathMatch[1];
  const queryMatch = (url || '').match(/[?&]h=([a-z0-9]+)/i);
  return queryMatch?.[1] ?? null;
}

export const UNEMBEDDABLE_VIMEO_IDS: ReadonlySet<string> = new Set([
  '1240590358',
  '1240553381',
]);

export function buildVimeoReelEmbedUrl(url: string): string {
  const id = extractVimeoId(url);
  if (!id) return url;
  const hash = extractVimeoHash(url);
  const hashParam = hash ? `h=${hash}&` : '';
  return `https://player.vimeo.com/video/${id}?${hashParam}controls=0&loop=0&title=0&byline=0&portrait=0&badge=0&autopause=0&playsinline=1&player_id=0&app_id=58479&dnt=1`;
}

export function isPlayableReelItem(
  reel: Pick<ReelItem, 'vimeoId' | 'embedUrl' | 'shareUrl'>
): boolean {
  const source = reel.shareUrl || reel.embedUrl || '';
  const id = reel.vimeoId || extractVimeoId(source) || '';
  if (!id) {
    return Boolean(reel.embedUrl);
  }
  return !UNEMBEDDABLE_VIMEO_IDS.has(id);
}

export function normalizePlayableReels(reels: readonly ReelItem[]): ReelItem[] {
  const seen = new Set<string>();
  const result: ReelItem[] = [];

  for (const reel of reels) {
    const sourceUrl = (reel.shareUrl || reel.embedUrl || '').trim();
    const resolvedId = (reel.vimeoId || extractVimeoId(sourceUrl) || '').trim();
    if (resolvedId && UNEMBEDDABLE_VIMEO_IDS.has(resolvedId)) {
      continue;
    }

    const dedupeKey = resolvedId || reel.id || sourceUrl;
    if (!dedupeKey || seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const normalizedShare =
      reel.shareUrl?.trim() ||
      (resolvedId
        ? (() => {
            const h = extractVimeoHash(sourceUrl);
            return h ? `https://vimeo.com/${resolvedId}/${h}?share=copy` : `https://vimeo.com/${resolvedId}?share=copy`;
          })()
        : '');

    const normalizedEmbed = resolvedId
      ? buildVimeoReelEmbedUrl(normalizedShare || reel.embedUrl)
      : reel.embedUrl;

    result.push({
      ...reel,
      vimeoId: resolvedId || reel.vimeoId,
      shareUrl: normalizedShare,
      embedUrl: normalizedEmbed,
    });
  }

  return result;
}

export interface ProgrammaticReelScrollTarget {
  targetIndex: number;
  targetTop: number;
  expiresAt: number;
}

export function resolveReelScrollUpdate(
  scrollTop: number,
  containerHeight: number,
  totalReels: number,
  currentActiveIndex: number,
  programmaticTarget: ProgrammaticReelScrollTarget | null,
  nowMs = Date.now()
): { nextIndex: number; reachedTarget: boolean } {
  if (containerHeight <= 0 || totalReels <= 0) {
    return { nextIndex: currentActiveIndex, reachedTarget: true };
  }

  const rawIndex = Math.round(scrollTop / containerHeight);
  const clamped = Math.max(0, Math.min(totalReels - 1, rawIndex));

  if (programmaticTarget && nowMs < programmaticTarget.expiresAt) {
    const nearTarget =
      Math.abs(scrollTop - programmaticTarget.targetTop) <= 8 ||
      clamped === programmaticTarget.targetIndex;
    if (!nearTarget) {
      return { nextIndex: currentActiveIndex, reachedTarget: false };
    }
    return { nextIndex: programmaticTarget.targetIndex, reachedTarget: true };
  }

  return { nextIndex: clamped, reachedTarget: true };
}

export function shuffleReels<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const raw = rng();
    const clamped = Number.isFinite(raw) ? Math.min(0.999999999999, Math.max(0, raw)) : 0;
    const j = Math.floor(clamped * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function normalizeReelVolume(volume: number): number {
  if (!Number.isFinite(volume)) return 1;
  const clamped = Math.min(1, Math.max(0, volume));
  return Math.round(clamped * 100) / 100;
}

export function resolveEffectiveVolume(volume: number, muted: boolean): number {
  if (muted) return 0;
  return normalizeReelVolume(volume);
}

export function getNextReelIndex(currentIndex: number, total: number): number {
  return stepCyclicIndex(currentIndex, 1, total);
}

export function deduplicateReelUrls(urls: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of urls) {
    const id = extractVimeoId(raw) ?? raw.trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    result.push(raw.trim());
  }
  return result;
}

export interface FolderTiltResult {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
}

export function calculateFolderTilt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxTiltDeg = 7
): FolderTiltResult {
  const { left, top, width, height } = rect;
  if (
    !Number.isFinite(clientX) ||
    !Number.isFinite(clientY) ||
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0 ||
    !Number.isFinite(maxTiltDeg)
  ) {
    return { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 };
  }

  const rawNx = (clientX - (left + width / 2)) / (width / 2);
  const rawNy = (clientY - (top + height / 2)) / (height / 2);
  const nx = Math.min(1, Math.max(-1, rawNx));
  const ny = Math.min(1, Math.max(-1, rawNy));

  const round2 = (v: number) => Math.round(v * 100) / 100 || 0;

  return {
    rotateX: round2(-ny * maxTiltDeg),
    rotateY: round2(nx * maxTiltDeg),
    glareX: round2(((nx + 1) / 2) * 100),
    glareY: round2(((ny + 1) / 2) * 100),
  };
}

export type NavPreviewAlignment = 'left' | 'center' | 'right';

export function getNavPreviewAlignment(index: number, total: number): NavPreviewAlignment {
  if (!Number.isFinite(index) || !Number.isFinite(total) || total <= 1) {
    return 'center';
  }
  if (index >= total - 2) {
    return 'right';
  }
  if (index <= 1) {
    return 'left';
  }
  return 'center';
}

export type NavTabGroup = 'work' | 'profile' | 'contact';

export function shouldInsertNavSeparator(
  groups: readonly NavTabGroup[],
  index: number
): boolean {
  if (!Number.isInteger(index) || index <= 0 || index >= groups.length) {
    return false;
  }
  return groups[index - 1] !== groups[index];
}

export interface CaseStudyReadingTime {
  wordCount: number;
  minutes: number;
  label: string;
}

function stripHtmlTags(raw: string): string {
  return raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function countWords(text: string): number {
  const cleaned = stripHtmlTags(text);
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

export function estimateCaseStudyReadingTime(
  study: CaseStudy,
  wordsPerMinute = 200,
  lang: 'en' | 'fr' = 'en'
): CaseStudyReadingTime {
  const chunks: string[] = [study.name, study.headlineHtml, study.tagline];

  for (const [label, value] of study.meta) {
    chunks.push(label, value);
  }
  for (const paragraph of study.intro) {
    chunks.push(paragraph);
  }
  if (study.quote) {
    chunks.push(study.quote[0], study.quote[1]);
  }
  if (study.chapters) {
    chunks.push(study.chapters.heading);
    if (study.chapters.lead) chunks.push(study.chapters.lead);
    for (const ep of study.chapters.episodes) {
      chunks.push(ep.tab, ep.titleMain);
      if (ep.titleTop) chunks.push(ep.titleTop);
      if (ep.tag) chunks.push(ep.tag);
      for (const [label, value] of ep.meta) {
        chunks.push(label, value);
      }
      for (const p of ep.paragraphs) {
        chunks.push(p);
      }
      if (ep.quote) chunks.push(ep.quote[0], ep.quote[1]);
    }
  }
  if (study.sections) {
    for (const sec of study.sections) {
      chunks.push(sec.heading);
      if (sec.lead) chunks.push(sec.lead);
      if (sec.afterNote) chunks.push(sec.afterNote);
      for (const item of sec.items) {
        if (typeof item === 'string') {
          chunks.push(item);
        } else if (Array.isArray(item)) {
          for (const part of item) {
            if (typeof part === 'string') {
              chunks.push(part);
            }
          }
        }
      }
      if (sec.bullets) {
        for (const bullet of sec.bullets) {
          chunks.push(bullet);
        }
      }
      if (sec.afterParagraphs) {
        for (const paragraph of sec.afterParagraphs) {
          chunks.push(paragraph);
        }
      }
    }
  }

  const wordCount = chunks.reduce((total, chunk) => total + countWords(chunk), 0);
  const safeWpm = Number.isFinite(wordsPerMinute) && wordsPerMinute > 0 ? wordsPerMinute : 200;
  const minutes = Math.max(1, Math.ceil(wordCount / safeWpm));

  return {
    wordCount,
    minutes,
    label: lang === 'fr' ? `${minutes} min de lecture` : `${minutes} min read`,
  };
}

export const PORTFOLIO_SECTION_ORDER: readonly PortfolioSection[] = [
  'home',
  'portfolio',
  'filmography',
  'overviews',
  'resume',
  'mobile-photography',
  'lass-se',
  'features',
  'clients',
  'contact',
] as const;

export type PageTransitionDirection = 1 | -1;

export function getSectionNavigationDirection(
  from: PortfolioSection,
  to: PortfolioSection
): PageTransitionDirection {
  const fromIdx = PORTFOLIO_SECTION_ORDER.indexOf(from);
  const toIdx = PORTFOLIO_SECTION_ORDER.indexOf(to);
  if (fromIdx === -1 || toIdx === -1) return 1;
  return toIdx < fromIdx ? -1 : 1;
}

export const PAGE_TRANSITION_EASE_IN = [0.16, 1, 0.3, 1] as const;
export const PAGE_TRANSITION_EASE_OUT = [0.4, 0, 1, 1] as const;
export const PAGE_TRANSITION_ENTER_OFFSET_PX = 48;
export const PAGE_TRANSITION_EXIT_OFFSET_PX = 40;

export function getPageTransitionVariants(prefersReduced: boolean) {
  if (prefersReduced) {
    return {
      initial: () => ({ opacity: 1, x: 0, y: 0 }),
      animate: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration: 0 },
      },
      exit: () => ({
        opacity: 1,
        x: 0,
        y: 0,
        transition: { duration: 0 },
      }),
    };
  }

  return {
    initial: (direction: PageTransitionDirection = 1) => ({
      opacity: 0,
      x: direction * PAGE_TRANSITION_ENTER_OFFSET_PX,
      y: 0,
    }),
    animate: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.28,
        ease: PAGE_TRANSITION_EASE_IN,
      },
    },
    exit: (direction: PageTransitionDirection = 1) => ({
      opacity: 0,
      x: direction * -PAGE_TRANSITION_EXIT_OFFSET_PX,
      y: 0,
      transition: {
        duration: 0.18,
        ease: PAGE_TRANSITION_EASE_OUT,
      },
    }),
  };
}

export type CursorVariant = 'default' | 'interactive' | 'media' | 'text';

export const LASS_CURSOR_MARK_URL = '/assets/aistudio/lass_79dc3b8c.png';

export interface CursorElementDescriptor {
  tagName: string;
  role?: string | null;
  hasHref?: boolean;
  inputType?: string | null;
  isContentEditable?: boolean;
  dataCursor?: string | null;
  hasPointerCursor?: boolean;
}

const INTERACTIVE_ROLES = new Set(['button', 'link', 'tab', 'menuitem', 'switch', 'checkbox', 'radio']);
const INTERACTIVE_TAGS = new Set(['BUTTON', 'A', 'SUMMARY', 'SELECT']);
const TEXT_INPUT_EXCLUDED_TYPES = new Set([
  'button',
  'submit',
  'reset',
  'checkbox',
  'radio',
  'range',
  'color',
  'file',
]);

export function classifyCursorElementDescriptor(
  descriptor: CursorElementDescriptor
): CursorVariant {
  const tag = (descriptor.tagName || '').toUpperCase();
  const role = (descriptor.role || '').toLowerCase();
  const dataCursor = (descriptor.dataCursor || '').toLowerCase();
  const inputType = (descriptor.inputType || 'text').toLowerCase();

  if (dataCursor === 'text') return 'text';
  if (tag === 'TEXTAREA' || descriptor.isContentEditable) return 'text';
  if (tag === 'INPUT') {
    return TEXT_INPUT_EXCLUDED_TYPES.has(inputType) ? 'interactive' : 'text';
  }

  if (dataCursor === 'media') return 'media';

  if (
    dataCursor === 'interactive' ||
    INTERACTIVE_TAGS.has(tag) ||
    INTERACTIVE_ROLES.has(role) ||
    Boolean(descriptor.hasHref) ||
    Boolean(descriptor.hasPointerCursor)
  ) {
    return 'interactive';
  }

  return 'default';
}

export function resolveCursorVariantFromTarget(target: EventTarget | null): {
  variant: CursorVariant;
  hiddenOverIframe: boolean;
} {
  if (typeof Element === 'undefined' || !(target instanceof Element)) {
    return { variant: 'default', hiddenOverIframe: false };
  }

  if (target.closest('iframe')) {
    return { variant: 'default', hiddenOverIframe: true };
  }

  const textEl = target.closest(
    'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"]), textarea, [contenteditable="true"], [data-cursor="text"]'
  );
  if (textEl) {
    return { variant: 'text', hiddenOverIframe: false };
  }

  const mediaEl = target.closest(
    '[data-cursor="media"], [data-testid^="portfolio-card-"], [data-testid^="dossier-card-"], [data-testid="nle-timeline-scrubber"]'
  );
  if (mediaEl) {
    return { variant: 'media', hiddenOverIframe: false };
  }

  const interactiveEl = target.closest(
    'button, a[href], input[type="button"], input[type="submit"], input[type="reset"], input[type="checkbox"], input[type="radio"], input[type="range"], [role="button"], [role="tab"], [role="link"], summary, label[for], [data-cursor="interactive"]'
  );
  if (interactiveEl) {
    return { variant: 'interactive', hiddenOverIframe: false };
  }

  if (typeof window !== 'undefined') {
    const computedCursor = window.getComputedStyle(target).cursor;
    if (computedCursor === 'pointer') {
      return { variant: 'interactive', hiddenOverIframe: false };
    }
  }

  return { variant: 'default', hiddenOverIframe: false };
}

export interface CursorVisualStyle {
  ringWidth: number;
  ringHeight: number;
  ringRadius: number;
  ringRotateDeg: number;
  borderColor: string;
  backgroundColor: string;
  dotWidth: number;
  dotHeight: number;
  dotRadius: number;
  dotColor: string;
  showLassMark: boolean;
  lassMarkOpacity: number;
  pressScale: number;
}

export function getCursorVisualStyle(
  variant: CursorVariant,
  isPressed = false
): CursorVisualStyle {
  const pressScale = isPressed ? 0.84 : 1;

  switch (variant) {
    case 'interactive':
      return {
        ringWidth: 42,
        ringHeight: 42,
        ringRadius: 12,
        ringRotateDeg: 45,
        borderColor: '#ba956e',
        backgroundColor: 'rgba(186, 149, 110, 0.14)',
        dotWidth: 8,
        dotHeight: 8,
        dotRadius: 9999,
        dotColor: '#ba956e',
        showLassMark: true,
        lassMarkOpacity: 0.95,
        pressScale,
      };
    case 'media':
      return {
        ringWidth: 56,
        ringHeight: 44,
        ringRadius: 10,
        ringRotateDeg: 0,
        borderColor: '#ba956e',
        backgroundColor: 'rgba(18, 20, 23, 0.72)',
        dotWidth: 5,
        dotHeight: 5,
        dotRadius: 9999,
        dotColor: '#ba956e',
        showLassMark: true,
        lassMarkOpacity: 1,
        pressScale,
      };
    case 'text':
      return {
        ringWidth: 8,
        ringHeight: 24,
        ringRadius: 4,
        ringRotateDeg: 0,
        borderColor: 'rgba(186, 149, 110, 0.45)',
        backgroundColor: 'rgba(186, 149, 110, 0.08)',
        dotWidth: 2,
        dotHeight: 18,
        dotRadius: 2,
        dotColor: '#ba956e',
        showLassMark: false,
        lassMarkOpacity: 0,
        pressScale: isPressed ? 0.92 : 1,
      };
    case 'default':
    default:
      return {
        ringWidth: 28,
        ringHeight: 28,
        ringRadius: 9999,
        ringRotateDeg: 0,
        borderColor: 'rgba(244, 245, 246, 0.36)',
        backgroundColor: 'rgba(18, 20, 23, 0.12)',
        dotWidth: 6,
        dotHeight: 6,
        dotRadius: 9999,
        dotColor: '#f4f5f6',
        showLassMark: true,
        lassMarkOpacity: 0.48,
        pressScale,
      };
  }
}

export type PortfolioCategoryIconKey =
  | 'all'
  | 'tv-series'
  | 'art'
  | 'culture'
  | 'cinema'
  | 'tv-show'
  | 'sports'
  | 'tech'
  | 'fashion'
  | 'music'
  | 'default';

const CATEGORY_ICON_MAP: Record<string, PortfolioCategoryIconKey> = {
  All: 'all',
  'TV Series': 'tv-series',
  Art: 'art',
  Culture: 'culture',
  Cinema: 'cinema',
  'TV Show': 'tv-show',
  Sports: 'sports',
  Tech: 'tech',
  Fashion: 'fashion',
  Music: 'music',
};

export function getPortfolioCategoryIconKey(category: string): PortfolioCategoryIconKey {
  return CATEGORY_ICON_MAP[category] ?? 'default';
}

export type PortfolioSearchCloseAction =
  | { nextQuery: string; nextIsOpen: boolean }
  | null;

export function resolvePortfolioSearchCloseAction(
  currentQuery: string,
  trigger: 'close-button' | 'escape' | 'outside-pointer' | 'reset-all'
): PortfolioSearchCloseAction {
  const hasText = (currentQuery || '').trim().length > 0;

  if (trigger === 'reset-all') {
    return { nextQuery: '', nextIsOpen: false };
  }

  if (trigger === 'outside-pointer') {
    return hasText ? null : { nextQuery: '', nextIsOpen: false };
  }

  // For close-button or escape: clear active query first, or collapse when already empty
  if (hasText) {
    return { nextQuery: '', nextIsOpen: true };
  }
  return { nextQuery: '', nextIsOpen: false };
}

export type V1ClipIconKey =
  | 'portfolio'
  | 'filmography'
  | 'overviews'
  | 'resume'
  | 'mobile-photography'
  | 'lass-se'
  | 'features'
  | 'clients'
  | 'contact'
  | 'default';

const V1_CLIP_ICON_MAP: Record<string, V1ClipIconKey> = {
  'v1-portfolio': 'portfolio',
  'v1-filmography': 'filmography',
  'v1-overviews': 'overviews',
  'v1-resume': 'resume',
  'v1-mobile-photography': 'mobile-photography',
  'v1-lass-se': 'lass-se',
  'v1-features': 'features',
  'v1-clients': 'clients',
  'v1-contact': 'contact',
};

export function getV1ClipIconKey(clipId: string): V1ClipIconKey {
  return V1_CLIP_ICON_MAP[clipId] ?? 'default';
}

export const FILMSTRIP_AUTO_SCROLL_MIN_ITEMS = 5;

export interface FilmstripSlot {
  kind: 'film';
  key: string;
  frameCode: string;
  item: FilmographyEntry;
}

export function buildFilmstripSlots(entries: FilmographyEntry[]): FilmstripSlot[] {
  return entries.map((item, idx) => ({
    kind: 'film',
    key: `film-${item.id}`,
    frameCode: formatFilmFrameCode(idx),
    item,
  }));
}

export function shouldAutoScrollFilmstrip(
  slotCount: number,
  minItemsForAutoScroll = FILMSTRIP_AUTO_SCROLL_MIN_ITEMS
): boolean {
  if (!Number.isFinite(slotCount) || slotCount <= 0) return false;
  const safeMin =
    Number.isFinite(minItemsForAutoScroll) && minItemsForAutoScroll > 0
      ? Math.floor(minItemsForAutoScroll)
      : FILMSTRIP_AUTO_SCROLL_MIN_ITEMS;
  return Math.floor(slotCount) >= safeMin;
}

export type ProductionMilestonePhaseId =
  | 'pre-production'
  | 'production'
  | 'assembly'
  | 'finishing'
  | 'delivery';

export const PRODUCTION_PHASE_ORDER: readonly ProductionMilestonePhaseId[] = [
  'pre-production',
  'production',
  'assembly',
  'finishing',
  'delivery',
] as const;

export interface ProductionMilestone {
  id: ProductionMilestonePhaseId;
  stepNumber: string;
  phaseLabel: string;
  shortLabel: string;
  timeframe: string;
  title: string;
  summary: string;
  deliverable: string;
  leadCraft: string;
}

export function getMilestoneProgressPct(activeIndex: number, total: number): number {
  if (!Number.isFinite(total) || total <= 1) return 0;
  const safeIndex = Number.isFinite(activeIndex)
    ? Math.min(total - 1, Math.max(0, Math.floor(activeIndex)))
    : 0;
  return Math.round((safeIndex / (total - 1)) * 100);
}

const FILM_MILESTONE_OVERRIDES: Partial<Record<string, ProductionMilestone[]>> = {
  'beb-el-rezk': [
    {
      id: 'pre-production',
      stepNumber: '01',
      phaseLabel: 'Pre-Production',
      shortLabel: 'Pre-Prod',
      timeframe: 'Phase 01 · Script & Prep',
      title: '20-Episode Narrative Breakdown',
      summary:
        'Mapped multi-character tension arcs and scene transitions alongside director Heifel Ben Youssef prior to principal shooting for Iris Production.',
      deliverable: 'Episodic Story Arc & Sync Spec',
      leadCraft: 'Script Breakdown',
    },
    {
      id: 'production',
      stepNumber: '02',
      phaseLabel: 'Production',
      shortLabel: 'Production',
      timeframe: 'Phase 02 · Principal Shoot',
      title: 'Daily Dailies & Multi-Cam Ingest',
      summary:
        'Organized and logged multi-camera rushes straight from set to establish continuity selects while shooting progressed on location.',
      deliverable: 'Synced Dailies Bins',
      leadCraft: 'Rushes Organization',
    },
    {
      id: 'assembly',
      stepNumber: '03',
      phaseLabel: 'Editorial Assembly',
      shortLabel: 'Editorial',
      timeframe: 'Phase 03 · Rough & Fine Cut',
      title: 'Dramatic Pacing Across 20 Episodes',
      summary:
        'Sculpted cliffhangers, family confrontations, and emotional beats across each broadcast episode under tight prime-time schedules.',
      deliverable: '20 Locked Picture Cuts',
      leadCraft: 'Narrative Montage',
    },
    {
      id: 'finishing',
      stepNumber: '04',
      phaseLabel: 'Color & Sound',
      shortLabel: 'Finishing',
      timeframe: 'Phase 04 · Online & Mix',
      title: 'Score Integration & Broadcast Conform',
      summary:
        'Aligned atmospheric sound stems, dialogue clarity, title cards, and color pipeline ahead of national television QC.',
      deliverable: 'Broadcast Master & Stems',
      leadCraft: 'Conform & Audio Sync',
    },
    {
      id: 'delivery',
      stepNumber: '05',
      phaseLabel: 'Final Delivery',
      shortLabel: 'Delivery',
      timeframe: 'Ramadan 2024 · Air',
      title: 'Prime-Time Broadcast on Al Watania 1',
      summary:
        'Delivered full 20-episode broadcast masters to Al Watania 1, airing nightly throughout Ramadan 2024.',
      deliverable: 'Al Watania 1 Air Masters',
      leadCraft: 'Broadcast Delivery',
    },
  ],
  'bag-of-bones': [
    {
      id: 'pre-production',
      stepNumber: '01',
      phaseLabel: 'Pre-Production',
      shortLabel: 'Pre-Prod',
      timeframe: 'Phase 01 · Brief & Beat Sheet',
      title: 'Deck Reveal Concept & Audio Tempo',
      summary:
        'Aligned with Artiphany and Brika Agency on rhythmic beat points to spotlight the hand-illustrated playing cards.',
      deliverable: 'Storyboard & Beat Map',
      leadCraft: 'Creative Direction',
    },
    {
      id: 'production',
      stepNumber: '02',
      phaseLabel: 'Production',
      shortLabel: 'Production',
      timeframe: 'Phase 02 · Studio Capture',
      title: 'Macro Card Tabletop Shoots',
      summary:
        'Reviewed tabletop macro passes capturing foil textures, illustrated court cards, and tactile shuffle motion.',
      deliverable: 'Macro Tabletop Selects',
      leadCraft: 'Visual Supervision',
    },
    {
      id: 'assembly',
      stepNumber: '03',
      phaseLabel: 'Editorial Assembly',
      shortLabel: 'Editorial',
      timeframe: 'Phase 03 · Rhythmic Cut',
      title: 'Match-Cut Transitions Around Artwork',
      summary:
        'Co-edited with Ahmed Oueslati to synchronize crisp match cuts and card-flip momentum with percussive sound hits.',
      deliverable: 'Hero Campaign Rough Cut',
      leadCraft: 'Rhythmic Editing',
    },
    {
      id: 'finishing',
      stepNumber: '04',
      phaseLabel: 'Color & Sound',
      shortLabel: 'Finishing',
      timeframe: 'Phase 04 · Grade & Typography',
      title: 'Kickstarter Callouts & Color Contrast',
      summary:
        'Added clean graphic supers, contrast grading to pop ink linework, and layered tactile foley audio.',
      deliverable: 'Graded Master & Supers',
      leadCraft: 'Motion & Finishing',
    },
    {
      id: 'delivery',
      stepNumber: '05',
      phaseLabel: 'Final Delivery',
      shortLabel: 'Delivery',
      timeframe: 'Campaign Launch',
      title: 'Kickstarter Campaign Launch Master',
      summary:
        'Delivered widescreen campaign film and social cutdowns for Artiphany’s global Kickstarter debut.',
      deliverable: 'Kickstarter 4K & Cutdowns',
      leadCraft: 'Digital Mastering',
    },
  ],
  knots: [
    {
      id: 'pre-production',
      stepNumber: '01',
      phaseLabel: 'Pre-Production',
      shortLabel: 'Pre-Prod',
      timeframe: 'Phase 01 · Script Mapping',
      title: 'Solo Reading & Sensory Cue Map',
      summary:
        'Mapped inner voice-over, phone alarms, TV hum, and inter-departmental camera axes with director Ghazi Arfaoui.',
      deliverable: 'Psychological Cue Sheet',
      leadCraft: 'Editorial Prep',
    },
    {
      id: 'production',
      stepNumber: '02',
      phaseLabel: 'Production',
      shortLabel: 'Production',
      timeframe: 'Phase 02 · ESAC Shoot',
      title: 'Confined 4:3 Rushes Logging',
      summary:
        'Sorted eight filmed sequences and close-up performance takes tailored for the claustrophobic 4:3 frame.',
      deliverable: 'Scene-Classified Rushes',
      leadCraft: 'Rushes Curation',
    },
    {
      id: 'assembly',
      stepNumber: '03',
      phaseLabel: 'Editorial Assembly',
      shortLabel: 'Editorial',
      timeframe: 'Phase 03 · 19 → 10 Min Cut',
      title: 'Non-Linear Reconstruction in Resolve',
      summary:
        'Compressed a 19-minute linear assembly across 10+ versions into a razor-sharp 10-minute psychological structure.',
      deliverable: '10-Minute Picture Lock',
      leadCraft: 'Non-Linear Montage',
    },
    {
      id: 'finishing',
      stepNumber: '04',
      phaseLabel: 'Color & Sound',
      shortLabel: 'Finishing',
      timeframe: 'Phase 04 · VFX & Title Craft',
      title: 'Animated Calligraphy & Sound Stems',
      summary:
        'Animated shoelace-knot poster & title calligraphy in After Effects alongside final color grade and sound mix.',
      deliverable: 'Graded Master & Key Art',
      leadCraft: 'Title Motion & Grade',
    },
    {
      id: 'delivery',
      stepNumber: '05',
      phaseLabel: 'Final Delivery',
      shortLabel: 'Delivery',
      timeframe: '2024 · Festival Release',
      title: 'Festival DCP & Thesis Defence',
      summary:
        'Delivered final cinema projection masters and defended accompanying Professional Master’s Thesis at ESAC Gammarth.',
      deliverable: 'Festival Master & Poster',
      leadCraft: 'Cinema Delivery',
    },
  ],
};

export function getProjectProductionMilestones(film: FilmItem): ProductionMilestone[] {
  const override = FILM_MILESTONE_OVERRIDES[film.id];
  if (override) return override;

  const yearTag = film.year ? `${film.year} · ` : '';
  const hasMotion = film.tags?.includes('Motion Design') ?? false;
  const isDoc = film.tags?.includes('Documentary') ?? false;
  const isShort = film.tags?.includes('Short Fiction') ?? false;
  const isEvent = film.tags?.includes('Event Aftermovie') ?? false;

  const preProdTitle = isDoc
    ? 'Story Spine & Research Architecture'
    : isEvent
      ? 'Live Coverage Plan & Narrative Brief'
      : 'Script Breakdown & Editorial Blueprint';

  const preProdSummary = film.credits
    ? `Defined visual grammar, key story beats, and editorial direction with ${film.production} (${film.credits}) for ${film.clientName}.`
    : `Aligned narrative priorities, visual tone, and deliverable specs with ${film.production} for ${film.clientName}.`;

  const productionTitle = isEvent
    ? 'On-Location Capture & Atmosphere Logging'
    : isDoc
      ? 'Field Interviews & Observational Rushes'
      : 'Principal Capture & Select Logging';

  const productionSummary = isEvent
    ? `Captured live event energy, crowd reactions, and behind-the-scenes details on site for ${film.title}.`
    : isDoc
      ? `Reviewed documentary testimonies, observational b-roll, and environmental soundbeds to anchor authenticity.`
      : `Ingested, synced, and logged multi-take camera selects and audio stems for ${film.title}.`;

  const assemblyTitle = isShort
    ? 'First Assembly to Locked Narrative Cut'
    : 'Story Cut & Rhythmic Structuring';

  const assemblySummary = `Shaped pacing, transitions, and emotional arc across iterative cuts to give ${film.title} a clear narrative voice.`;

  const finishingTitle = hasMotion
    ? 'Motion Design, Grade & Sound Mix'
    : 'Color Grading, Foley & Audio Mixing';

  const finishingSummary = hasMotion
    ? `Built bespoke motion-graphics sequences, visual transitions, color consistency, and broadcast-ready audio balance.`
    : `Refined color palette, room tone, score cues, and dialogue clarity to elevate every frame of ${film.title}.`;

  const deliveryTitle = isShort || isDoc
    ? 'Festival & Digital Screening Masters'
    : 'Multi-Platform Release & Archive';

  const deliverySummary = `Exported and quality-checked final masters tailored for ${film.clientName} across screening and digital channels.`;

  return [
    {
      id: 'pre-production',
      stepNumber: '01',
      phaseLabel: 'Pre-Production',
      shortLabel: 'Pre-Prod',
      timeframe: 'Phase 01 · Brief & Prep',
      title: preProdTitle,
      summary: preProdSummary,
      deliverable: 'Creative Brief & Beat Map',
      leadCraft: 'Narrative Planning',
    },
    {
      id: 'production',
      stepNumber: '02',
      phaseLabel: 'Production',
      shortLabel: 'Production',
      timeframe: 'Phase 02 · Capture',
      title: productionTitle,
      summary: productionSummary,
      deliverable: 'Logged Camera & Sound Rushes',
      leadCraft: isEvent ? 'Live Capture Prep' : 'Rushes Management',
    },
    {
      id: 'assembly',
      stepNumber: '03',
      phaseLabel: 'Editorial Assembly',
      shortLabel: 'Editorial',
      timeframe: 'Phase 03 · Edit Passes',
      title: assemblyTitle,
      summary: assemblySummary,
      deliverable: 'Picture-Locked Timeline',
      leadCraft: 'Montage & Pacing',
    },
    {
      id: 'finishing',
      stepNumber: '04',
      phaseLabel: 'Color & Sound',
      shortLabel: 'Finishing',
      timeframe: 'Phase 04 · Post Polish',
      title: finishingTitle,
      summary: finishingSummary,
      deliverable: hasMotion ? 'Motion & Graded Master' : 'Graded & Mixed Master',
      leadCraft: hasMotion ? 'Motion & Grading' : 'Color & Sound',
    },
    {
      id: 'delivery',
      stepNumber: '05',
      phaseLabel: 'Final Delivery',
      shortLabel: 'Delivery',
      timeframe: `${yearTag}Release`,
      title: deliveryTitle,
      summary: deliverySummary,
      deliverable: `${film.typeLabel} Master`,
      leadCraft: 'Final Mastering',
    },
  ];
}

const CASE_STUDY_MILESTONE_OVERRIDES: Partial<Record<string, ProductionMilestone[]>> = {
  'ca-symphony': [
    {
      id: 'pre-production',
      stepNumber: '01',
      phaseLabel: 'Pre-Production',
      shortLabel: 'Pre-Prod',
      timeframe: 'Vol. 1–3 · Heritage Brief',
      title: 'Documentary Grammar & Venue Mapping',
      summary:
        'Established a consistent narrative signature across Municipal Theatre, Oudhna, and Carthage—prioritizing testimony and atmosphere over recap conventions.',
      deliverable: 'Series Grammar & Camera Plan',
      leadCraft: 'Creative Direction',
    },
    {
      id: 'production',
      stepNumber: '02',
      phaseLabel: 'Production',
      shortLabel: 'Production',
      timeframe: 'On-Site Concert Capture',
      title: 'Backstage, Audience & Orchestra Passes',
      summary:
        'Captured rehearsals, spontaneous supporter voices, and real-time performance takes including Vol. 3’s uncut pianist sequence shot.',
      deliverable: 'Multi-Edition Rushes & Interviews',
      leadCraft: 'Documentary Capture',
    },
    {
      id: 'assembly',
      stepNumber: '03',
      phaseLabel: 'Editorial Assembly',
      shortLabel: 'Editorial',
      timeframe: '24 Min · 3 Editions',
      title: 'Testimony-Led Progressive Montage',
      summary:
        'Intercut voices from organizers, musicians, and supporters with silence and musical crescendos ending each film on a human closing shot.',
      deliverable: '3 Picture Locks (6:46–8:38)',
      leadCraft: 'Documentary Montage',
    },
    {
      id: 'finishing',
      stepNumber: '04',
      phaseLabel: 'Color & Sound',
      shortLabel: 'Finishing',
      timeframe: 'B&W → Bronze → Gold',
      title: 'Sonic Signature & Crescendo Grading',
      summary:
        'Shaped recurring background music cues and rising visual grades from Black & White (Vol. 1) to Bronze (Vol. 2) and Warm Gold (Vol. 3).',
      deliverable: '3 Graded Masters & Lockups',
      leadCraft: 'Color & Sonic Design',
    },
    {
      id: 'delivery',
      stepNumber: '05',
      phaseLabel: 'Final Delivery',
      shortLabel: 'Delivery',
      timeframe: '2025–2026 · 540K Views',
      title: 'Digital Premiere & Long-Tail Heritage',
      summary:
        'Delivered all three films for Club Africain & Socios Clubiste, reaching 540K combined views and 31.8K likes.',
      deliverable: 'Digital Series Archive',
      leadCraft: 'Series Rollout',
    },
  ],
  all4one: [
    {
      id: 'pre-production',
      stepNumber: '01',
      phaseLabel: 'Pre-Production',
      shortLabel: 'Pre-Prod',
      timeframe: 'Phase 01 · Thesis & Casting',
      title: '4-Guest Narrative Arc & Colour Coding',
      summary:
        'Paired four voices across comedy, journalism, football, and theatre with colour-coded Lefri9i Brand sweatshirts and the emotion-first reveal rule.',
      deliverable: '5-Beat Skeleton Script',
      leadCraft: 'Campaign Direction',
    },
    {
      id: 'production',
      stepNumber: '02',
      phaseLabel: 'Production',
      shortLabel: 'Production',
      timeframe: 'Dual-Camera Studio',
      title: 'Intimate 9:16 Studio Shoots',
      summary:
        'Filmed with locked Camera A and handheld Camera B around the tiled All4One backdrop, capturing unscripted improvisation and face-to-face turns.',
      deliverable: 'Dual-Cam Vertical Rushes',
      leadCraft: 'Studio Direction',
    },
    {
      id: 'assembly',
      stepNumber: '03',
      phaseLabel: 'Editorial Assembly',
      shortLabel: 'Editorial',
      timeframe: '4 Vertical Capsules',
      title: 'Emotion → Recognition → Brand Cut',
      summary:
        'Structured each capsule to hold back the All4One reveal until personal memories peaked, preserving natural rhythm across 2:44 to 6:15 runtimes.',
      deliverable: '4 Vertical Picture Locks',
      leadCraft: 'Social Documentary Edit',
    },
    {
      id: 'finishing',
      stepNumber: '04',
      phaseLabel: 'Color & Sound',
      shortLabel: 'Finishing',
      timeframe: 'Mobile-First Polish',
      title: 'Vertical Grade, Subtitles & Audio Mix',
      summary:
        'Calibrated skin tones, clean portrait captions, and dynamic vocal presence optimized for mobile vertical feeds.',
      deliverable: '9:16 Graded & Captioned Reels',
      leadCraft: 'Vertical Finishing',
    },
    {
      id: 'delivery',
      stepNumber: '05',
      phaseLabel: 'Final Delivery',
      shortLabel: 'Delivery',
      timeframe: '4.16M Views Combined',
      title: 'Cross-Platform Launch & Supporter Mobilization',
      summary:
        'Shipped across Instagram (2.38M views) and Facebook (1.78M views), driving organic community momentum for All4One.',
      deliverable: '4 Live Campaign Capsules',
      leadCraft: 'Distribution',
    },
  ],
  'digital-explosion': [
    {
      id: 'pre-production',
      stepNumber: '01',
      phaseLabel: 'Pre-Production',
      shortLabel: 'Pre-Prod',
      timeframe: 'Pre-Derby War Room',
      title: '24/7 Newsroom & 4-Pillar Matrix',
      summary:
        'Prepped rapid-response templates, music hooks, and crew positions around the four strategic pillars ahead of the championship Derby.',
      deliverable: '72-Hour Newsroom Playbook',
      leadCraft: 'Production Leadership',
    },
    {
      id: 'production',
      stepNumber: '02',
      phaseLabel: 'Production',
      shortLabel: 'Production',
      timeframe: 'Matchday & Whistle',
      title: 'Pitch-Side & Dressing-Room Capture',
      summary:
        'Secured immediate goal celebrations, player tunnel reactions, and supporter tribune energy during and immediately after the match.',
      deliverable: 'Real-Time Matchday Feeds',
      leadCraft: 'Live Capture Direction',
    },
    {
      id: 'assembly',
      stepNumber: '03',
      phaseLabel: 'Editorial Assembly',
      shortLabel: 'Editorial',
      timeframe: '26 Posts in ≈ 24 Hours',
      title: 'Rapid Turnaround Reels & Edits',
      summary:
        'Edited celebration recaps, rivalry clash cuts, and player spotlights within minutes of the whistle inside an uninterrupted production loop.',
      deliverable: 'Real-Time Edit Queue',
      leadCraft: 'Rapid Post-Production',
    },
    {
      id: 'finishing',
      stepNumber: '04',
      phaseLabel: 'Color & Sound',
      shortLabel: 'Finishing',
      timeframe: 'Continuous 72h Cycle',
      title: 'Audio Trend Sync & Tribune Copy',
      summary:
        'Synced trending regional tracks, club anthems, and authentic tribune-voice copywriting calibrated for Instagram, Facebook, and WhatsApp sharing.',
      deliverable: 'Packaged Multi-Ratio Assets',
      leadCraft: 'Social Packaging',
    },
    {
      id: 'delivery',
      stepNumber: '05',
      phaseLabel: 'Final Delivery',
      shortLabel: 'Delivery',
      timeframe: '79.2M Views · +37K Fans',
      title: 'Sustained Title Rollout Across 11 Days',
      summary:
        'Delivered 79.2M views, 4.2M interactions, and +37,201 new followers across Tunisia and the global diaspora.',
      deliverable: 'Full Campaign Archive',
      leadCraft: 'Campaign Rollout',
    },
  ],
};

export function getCaseStudyProductionMilestones(study: CaseStudy): ProductionMilestone[] {
  const override = CASE_STUDY_MILESTONE_OVERRIDES[study.id];
  if (override) return override;

  if (study.id === 'saber-yahki') {
    return FILM_MILESTONE_OVERRIDES.knots!;
  }

  return [
    {
      id: 'pre-production',
      stepNumber: '01',
      phaseLabel: 'Pre-Production',
      shortLabel: 'Pre-Prod',
      timeframe: 'Phase 01 · Concept',
      title: `${study.name} Creative Blueprint`,
      summary: study.tagline,
      deliverable: 'Creative Concept & Scope',
      leadCraft: 'Creative Direction',
    },
    {
      id: 'production',
      stepNumber: '02',
      phaseLabel: 'Production',
      shortLabel: 'Production',
      timeframe: 'Phase 02 · Capture',
      title: 'Principal Production & Rushes',
      summary: `Captured core narrative footage and interviews aligned with ${study.name}’s editorial vision.`,
      deliverable: 'Production Rushes',
      leadCraft: 'Production',
    },
    {
      id: 'assembly',
      stepNumber: '03',
      phaseLabel: 'Editorial Assembly',
      shortLabel: 'Editorial',
      timeframe: 'Phase 03 · Cut',
      title: 'Narrative Assembly & Rhythm',
      summary: 'Structured core pacing, testimony beats, and emotional flow across iterative editorial cuts.',
      deliverable: 'Locked Cut',
      leadCraft: 'Film Editing',
    },
    {
      id: 'finishing',
      stepNumber: '04',
      phaseLabel: 'Color & Sound',
      shortLabel: 'Finishing',
      timeframe: 'Phase 04 · Polish',
      title: 'Visual Identity, Grade & Mix',
      summary: 'Completed final color grading, typography lockups, and balanced audio stems.',
      deliverable: 'Graded Master',
      leadCraft: 'Finishing',
    },
    {
      id: 'delivery',
      stepNumber: '05',
      phaseLabel: 'Final Delivery',
      shortLabel: 'Delivery',
      timeframe: 'Phase 05 · Release',
      title: 'Final Screening & Release',
      summary: `Delivered final masters and supporting campaign materials for ${study.name}.`,
      deliverable: 'Release Master',
      leadCraft: 'Delivery',
    },
  ];
}

export type NleWorkspaceMode = 'Links' | 'Color' | 'Contact' | 'Reels';

export function getWorkspaceModes(_isCompactViewport = false): NleWorkspaceMode[] {
  return ['Contact', 'Links', 'Reels'];
}

export function resolveWorkspaceModeForViewport(
  current: NleWorkspaceMode,
  _isCompactViewport = false
): NleWorkspaceMode {
  return current === 'Color' ? 'Contact' : current;
}

export function getNlePlaybackRate(isCompactViewport: boolean): number {
  return isCompactViewport ? 1.5 : 1;
}

export const PORTFOLIO_CARD_STAGGER_STEP_SEC = 0.045;
export const PORTFOLIO_CARD_STAGGER_MAX_DELAY_SEC = 0.54;

export function getPortfolioCardStaggerDelay(index: number, prefersReduced = false): number {
  if (prefersReduced || !Number.isFinite(index) || index <= 0) {
    return 0;
  }
  const raw = Math.floor(index) * PORTFOLIO_CARD_STAGGER_STEP_SEC;
  return Math.min(PORTFOLIO_CARD_STAGGER_MAX_DELAY_SEC, Math.round(raw * 1000) / 1000);
}

export function getPortfolioGridVariants(prefersReduced: boolean) {
  if (prefersReduced) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1, transition: { duration: 0 } },
      exit: { opacity: 1, transition: { duration: 0 } },
    };
  }
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.14, ease: PAGE_TRANSITION_EASE_IN },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.12, ease: PAGE_TRANSITION_EASE_OUT },
    },
  };
}

export function getPortfolioCardVariants(prefersReduced: boolean) {
  if (prefersReduced) {
    return {
      hidden: () => ({ opacity: 1, y: 0, scale: 1 }),
      visible: () => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0, delay: 0 } }),
      exit: { opacity: 1, y: 0, scale: 1, transition: { duration: 0 } },
    };
  }
  return {
    hidden: () => ({ opacity: 0, y: 18, scale: 0.97 }),
    visible: (index = 0) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.34,
        delay: getPortfolioCardStaggerDelay(index, false),
        ease: PAGE_TRANSITION_EASE_IN,
      },
    }),
    exit: {
      opacity: 0,
      y: -8,
      scale: 0.96,
      transition: {
        duration: 0.14,
        ease: PAGE_TRANSITION_EASE_OUT,
      },
    },
  };
}

export function getEmptySearchStateVariants(prefersReduced: boolean) {
  if (prefersReduced) {
    return {
      hidden: { opacity: 1, y: 0, scale: 1 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0, ease: PAGE_TRANSITION_EASE_IN },
      },
      exit: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0, ease: PAGE_TRANSITION_EASE_OUT },
      },
    };
  }

  return {
    hidden: { opacity: 0, y: 12, scale: 0.985 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.42,
        ease: PAGE_TRANSITION_EASE_IN,
      },
    },
    exit: {
      opacity: 0,
      y: -6,
      scale: 0.99,
      transition: {
        duration: 0.18,
        ease: PAGE_TRANSITION_EASE_OUT,
      },
    },
  };
}

export interface ScrollProgressState {
  ratio: number;
  percentage: number;
  isScrollable: boolean;
}

export function calculateScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
  minOverflowPx = 8
): ScrollProgressState {
  if (
    !Number.isFinite(scrollTop) ||
    !Number.isFinite(scrollHeight) ||
    !Number.isFinite(clientHeight) ||
    scrollHeight <= 0 ||
    clientHeight <= 0
  ) {
    return { ratio: 0, percentage: 0, isScrollable: false };
  }

  const maxScroll = scrollHeight - clientHeight;
  const threshold = Number.isFinite(minOverflowPx) && minOverflowPx >= 0 ? minOverflowPx : 8;
  if (maxScroll <= threshold) {
    return { ratio: 0, percentage: 0, isScrollable: false };
  }

  const clampedTop = Math.max(0, Math.min(maxScroll, scrollTop));
  const rawRatio = clampedTop / maxScroll;
  const ratio = Math.round(rawRatio * 10000) / 10000;
  const percentage = Math.round(rawRatio * 100);

  return {
    ratio,
    percentage,
    isScrollable: true,
  };
}

export type LegalDocumentId = 'legal-notice' | 'terms' | 'privacy';

export interface LegalLinkItem {
  id: LegalDocumentId;
  label: string;
}

export interface LegalDocumentBullet {
  label?: string;
  text: string;
}

export interface LegalDocumentSection {
  title: string;
  paragraphs: string[];
  subHeading?: string;
  bullets?: LegalDocumentBullet[];
  afterParagraphs?: string[];
  contactEmail?: string;
}

export interface LegalDocumentContent {
  id: LegalDocumentId;
  label: string;
  heading: string;
  updatedLabel: string;
  sections: LegalDocumentSection[];
}

export const LEGAL_LINKS: readonly LegalLinkItem[] = [
  { id: 'legal-notice', label: 'À propos Légal' },
  { id: 'terms', label: "Conditions Générales d'Utilisation" },
  { id: 'privacy', label: 'Politique de Confidentialité' },
] as const;

const LEGAL_DOCUMENTS: Record<LegalDocumentId, LegalDocumentContent> = {
  'legal-notice': {
    id: 'legal-notice',
    label: 'À propos légal',
    heading: 'Mentions légales',
    updatedLabel: 'Édition 2026',
    sections: [
      {
        title: 'Éditeur du site',
        paragraphs: [
          'Ce portfolio est édité par **Ilyes Barbou**, monteur vidéo, réalisateur et directeur artistique indépendant.',
        ],
        subHeading: 'Contact',
        bullets: [
          { label: 'E-mail', text: 'ilyesbarbou@gmail.com' },
          { label: 'Téléphone', text: '+216 29 799 413' },
        ],
      },
      {
        title: 'Objet du site',
        paragraphs: [
          "Ce site a pour objectif de présenter le parcours professionnel, les réalisations audiovisuelles, les projets créatifs, les collaborations ainsi que les recherches artistiques d'Ilyes Barbou.",
        ],
      },
      {
        title: 'Propriété intellectuelle',
        paragraphs: [
          "Sauf mention contraire, l'ensemble des contenus publiés sur ce site, notamment les films, extraits vidéo, photographies, affiches, études de cas, textes, éléments graphiques, identités visuelles et créations de la collection **Lass' Special Edition**, est protégé par le droit d'auteur et les lois relatives à la propriété intellectuelle.",
          'Certaines œuvres ont été réalisées dans le cadre de collaborations avec des sociétés de production, agences, associations ou clients. Les droits correspondants demeurent la propriété de leurs auteurs ou ayants droit respectifs.',
          'Toute reproduction, diffusion, adaptation ou exploitation, totale ou partielle, sans autorisation écrite préalable est interdite.',
        ],
      },
      {
        title: 'Références professionnelles',
        paragraphs: [
          "Les noms, marques, logos, diffuseurs, studios, festivals et partenaires figurant sur ce site sont présentés uniquement afin d'illustrer les expériences professionnelles et les projets auxquels Ilyes Barbou a contribué. Leur présence n'implique aucune affiliation, validation ou partenariat commercial permanent.",
        ],
      },
    ],
  },
  terms: {
    id: 'terms',
    label: "Conditions Générales d'Utilisation",
    heading: "Conditions Générales d'Utilisation",
    updatedLabel: 'Mise à jour · 2026',
    sections: [
      {
        title: 'Acceptation',
        paragraphs: [
          "L'accès et la navigation sur ce site impliquent l'acceptation pleine et entière des présentes Conditions Générales d'Utilisation.",
        ],
      },
      {
        title: 'Utilisation du site',
        paragraphs: [
          'Le contenu de ce portfolio est destiné à un usage informatif, éditorial et professionnel, notamment dans le cadre de prises de contact, recrutements, collaborations ou références artistiques.',
          "L'utilisateur s'engage à ne pas utiliser le site d'une manière susceptible de porter atteinte à son fonctionnement, à sa sécurité ou aux droits de son auteur.",
        ],
      },
      {
        title: 'Utilisation des contenus',
        paragraphs: [
          'Les vidéos, images, textes, documents, études de cas et créations présentés sur ce site ne peuvent être copiés, reproduits, redistribués, modifiés ou exploités à des fins commerciales sans autorisation écrite préalable.',
          "Les bandes-annonces, extraits ou captures d'écran appartenant à des productions tierces demeurent soumis aux droits de leurs propriétaires respectifs.",
        ],
      },
      {
        title: 'Liens vers des services tiers',
        paragraphs: [
          'Le site peut contenir des liens vers des plateformes externes telles que Vimeo, YouTube, LinkedIn, Instagram ou IMDb.',
          "Ces services disposent de leurs propres conditions d'utilisation et politiques de confidentialité. Ilyes Barbou ne peut être tenu responsable de leur contenu, de leur disponibilité ou de leurs pratiques.",
        ],
      },
      {
        title: 'Limitation de responsabilité',
        paragraphs: [
          "Malgré le soin apporté à la mise à jour du portfolio, aucune garantie n'est donnée quant à l'exactitude, l'exhaustivité ou l'actualité permanente des informations publiées.",
          "L'éditeur ne saurait être tenu responsable des dommages directs ou indirects résultant de l'utilisation du site ou d'une interruption temporaire de son fonctionnement.",
        ],
      },
    ],
  },
  privacy: {
    id: 'privacy',
    label: 'Politique de Confidentialité',
    heading: 'Politique de Confidentialité',
    updatedLabel: 'Mise à jour · 2026',
    sections: [
      {
        title: 'Respect de votre vie privée',
        paragraphs: [
          "Ce portfolio est conçu pour présenter un travail créatif. Les données personnelles collectées sont limitées au strict nécessaire et ne font l'objet d'aucune commercialisation.",
        ],
      },
      {
        title: 'Données collectées',
        paragraphs: [
          'Lorsque vous utilisez le formulaire de contact, les informations suivantes peuvent être recueillies\u00A0:',
        ],
        bullets: [
          { text: 'Nom' },
          { text: 'Adresse e-mail' },
          { text: 'Objet' },
          { text: 'Message' },
        ],
        afterParagraphs: [
          "Ces informations sont exclusivement utilisées afin de répondre à votre demande ou d'échanger dans le cadre d'une collaboration professionnelle.",
        ],
      },
      {
        title: 'Lecteurs vidéo et services intégrés',
        paragraphs: [
          'Le site peut intégrer des contenus hébergés par des plateformes telles que Vimeo ou YouTube.',
          'Ces services peuvent collecter certaines données techniques nécessaires au fonctionnement de leurs lecteurs. Leur utilisation reste soumise à leurs propres politiques de confidentialité.',
          'Lorsque cela est possible, les paramètres limitant le suivi des utilisateurs sont privilégiés.',
        ],
      },
      {
        title: 'Cookies',
        paragraphs: [
          "Ce site n'utilise aucun cookie publicitaire ni aucun outil de profilage marketing.",
          'Seuls des cookies strictement nécessaires au fonctionnement du site ou des services intégrés peuvent être utilisés.',
        ],
      },
      {
        title: 'Conservation des données',
        paragraphs: [
          'Les informations transmises via le formulaire de contact sont conservées uniquement pendant la durée nécessaire au traitement des échanges professionnels.',
        ],
      },
      {
        title: 'Vos droits',
        paragraphs: [
          'Vous pouvez demander à tout moment l’accès, la rectification ou la suppression des informations que vous nous avez communiquées.',
          'Toute demande peut être adressée à\u00A0:',
        ],
        contactEmail: 'ilyesbarbou@gmail.com',
      },
      {
        title: 'Évolution de cette politique',
        paragraphs: [
          'Cette politique pourra être mise à jour afin de refléter les évolutions techniques, juridiques ou fonctionnelles du site.',
        ],
      },
    ],
  },
};

const LEGAL_DOCUMENTS_EN: Record<LegalDocumentId, LegalDocumentContent> = {
  'legal-notice': {
    id: 'legal-notice',
    label: 'Legal Notice',
    heading: 'Legal Notice',
    updatedLabel: '2026 Edition',
    sections: [
      {
        title: 'Site Publisher',
        paragraphs: [
          'This portfolio is published by **Ilyes Barbou**, independent film editor, director, and creative director.',
        ],
        subHeading: 'Contact',
        bullets: [
          { label: 'Email', text: 'ilyesbarbou@gmail.com' },
          { label: 'Phone', text: '+216 29 799 413' },
        ],
      },
      {
        title: 'Purpose of the Site',
        paragraphs: [
          'This website showcases the professional background, audiovisual works, creative projects, collaborations, and artistic research of Ilyes Barbou.',
        ],
      },
      {
        title: 'Intellectual Property',
        paragraphs: [
          "Unless otherwise stated, all content published on this site—including films, video excerpts, photographs, posters, case studies, texts, graphic elements, visual identities, and creations from **Lass' Special Edition**—is protected by copyright and intellectual property laws.",
          'Certain works were produced in collaboration with production houses, agencies, associations, or clients. All corresponding rights remain the property of their respective authors or rightsholders.',
          'Any reproduction, distribution, adaptation, or exploitation, in whole or in part, without prior written authorization is prohibited.',
        ],
      },
      {
        title: 'Professional Credits & References',
        paragraphs: [
          'Names, brands, logos, broadcasters, studios, festivals, and partners appearing on this site are presented solely to illustrate professional credits and projects to which Ilyes Barbou contributed. Their presence implies no ongoing commercial affiliation or endorsement.',
        ],
      },
    ],
  },
  terms: {
    id: 'terms',
    label: 'Terms of Use',
    heading: 'Terms of Use',
    updatedLabel: 'Updated · 2026',
    sections: [
      {
        title: 'Acceptance',
        paragraphs: [
          'Accessing and browsing this website constitutes full acceptance of these Terms of Use.',
        ],
      },
      {
        title: 'Use of the Website',
        paragraphs: [
          'The content of this portfolio is intended for informational, editorial, and professional purposes, particularly for inquiries, recruitment, collaborations, or artistic references.',
          'Users agree not to use the site in any way that could impair its operation, security, or the rights of its author.',
        ],
      },
      {
        title: 'Use of Content',
        paragraphs: [
          'Videos, images, texts, documents, case studies, and creations presented on this site may not be copied, reproduced, redistributed, modified, or exploited for commercial purposes without prior written consent.',
          'Trailers, excerpts, or screenshots belonging to third-party productions remain subject to the rights of their respective owners.',
        ],
      },
      {
        title: 'Links to Third-Party Services',
        paragraphs: [
          'This site may contain links to external platforms such as Vimeo, YouTube, LinkedIn, Instagram, or IMDb.',
          'These services are governed by their own terms of use and privacy policies. Ilyes Barbou cannot be held responsible for their content, availability, or practices.',
        ],
      },
      {
        title: 'Limitation of Liability',
        paragraphs: [
          'Despite every effort made to keep the portfolio up to date, no warranty is given regarding the accuracy, completeness, or continuous currency of published information.',
          'The publisher shall not be liable for direct or indirect damages resulting from use of the site or temporary service interruption.',
        ],
      },
    ],
  },
  privacy: {
    id: 'privacy',
    label: 'Privacy Policy',
    heading: 'Privacy Policy',
    updatedLabel: 'Updated · 2026',
    sections: [
      {
        title: 'Respect for Your Privacy',
        paragraphs: [
          'This portfolio is designed to present creative work. Any personal data collected is strictly limited to what is necessary and is never sold or traded.',
        ],
      },
      {
        title: 'Data Collected',
        paragraphs: [
          'When you use the contact form, the following information may be collected:',
        ],
        bullets: [
          { text: 'Name' },
          { text: 'Email address' },
          { text: 'Subject' },
          { text: 'Message' },
        ],
        afterParagraphs: [
          'This information is used solely to reply to your inquiry or discuss a professional collaboration.',
        ],
      },
      {
        title: 'Embedded Video Players & Services',
        paragraphs: [
          'This site embeds content hosted by platforms such as Vimeo or YouTube.',
          'These services may collect certain technical data necessary for player operation under their own privacy policies.',
          'Whenever possible, privacy-enhancing parameters limiting user tracking are enabled.',
        ],
      },
      {
        title: 'Cookies',
        paragraphs: [
          'This site does not use advertising cookies or marketing profiling tools.',
          'Only preferences strictly necessary for site functionality (such as your chosen display language) or embedded services may be stored.',
        ],
      },
      {
        title: 'Data Retention',
        paragraphs: [
          'Information submitted via the contact form is kept only as long as needed to follow up on professional exchanges.',
        ],
      },
      {
        title: 'Your Rights',
        paragraphs: [
          'You may request access to, correction of, or deletion of your personal information at any time.',
          'All requests may be sent to:',
        ],
        contactEmail: 'ilyesbarbou@gmail.com',
      },
      {
        title: 'Policy Updates',
        paragraphs: [
          'This policy may be updated to reflect technical, legal, or functional changes to the website.',
        ],
      },
    ],
  },
};

export function getLegalLinks(lang: 'en' | 'fr' = 'fr'): readonly LegalLinkItem[] {
  if (lang === 'en') {
    return [
      { id: 'legal-notice', label: 'Legal Notice' },
      { id: 'terms', label: 'Terms of Use' },
      { id: 'privacy', label: 'Privacy Policy' },
    ];
  }
  return LEGAL_LINKS;
}

export function getLegalDocument(
  id: LegalDocumentId,
  lang: 'en' | 'fr' = 'fr'
): LegalDocumentContent {
  return lang === 'en' ? LEGAL_DOCUMENTS_EN[id] : LEGAL_DOCUMENTS[id];
}

export const SECTION_LOADING_SPINNER_DELAY_MS = 150;

export function shouldShowSectionLoadingSpinner(
  isPending: boolean,
  elapsedMs: number,
  delayMs: number = SECTION_LOADING_SPINNER_DELAY_MS
): boolean {
  if (!isPending || !Number.isFinite(elapsedMs) || elapsedMs < 0) {
    return false;
  }
  const threshold =
    Number.isFinite(delayMs) && delayMs >= 0
      ? delayMs
      : SECTION_LOADING_SPINNER_DELAY_MS;
  return elapsedMs >= threshold;
}

export function getPhotoAlbumById(
  albums: readonly PhotoAlbum[],
  albumId: string
): PhotoAlbum | null {
  if (!albums || albums.length === 0) return null;
  return albums.find((album) => album.id === albumId) ?? albums[0] ?? null;
}

export function findSelectedPhotoAlbum(
  albums: readonly PhotoAlbum[],
  selectedAlbumId: string | null | undefined
): PhotoAlbum | null {
  if (!albums || albums.length === 0 || !selectedAlbumId) return null;
  return albums.find((album) => album.id === selectedAlbumId) ?? null;
}

export function resolvePolaroidAlbumSelection(
  albums: readonly PhotoAlbum[],
  albumId: string
): { selectedAlbumId: string | null; initialFrameIndex: number | null } {
  const matched = findSelectedPhotoAlbum(albums, albumId);
  if (!matched) {
    return { selectedAlbumId: null, initialFrameIndex: null };
  }
  return {
    selectedAlbumId: matched.id,
    initialFrameIndex: matched.photos.length > 0 ? 0 : null,
  };
}

export function formatPhotoFrameLabel(index: number, total: number): string {
  const safeTotal = Number.isFinite(total) && total > 0 ? Math.floor(total) : 1;
  const safeIndex = Number.isFinite(index)
    ? Math.min(safeTotal - 1, Math.max(0, Math.floor(index)))
    : 0;
  return `${String(safeIndex + 1).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}

export const DEFAULT_LAZY_IMAGE_ROOT_MARGIN = '160px 0px';

export type LazyImageLoadState = 'pending' | 'loading' | 'loaded' | 'error';

export function resolveLazyImageSrc(
  src: string,
  hasIntersected: boolean
): string | undefined {
  const normalized = (src || '').trim();
  if (!normalized || !hasIntersected) {
    return undefined;
  }
  return normalized;
}

export function getLazyImageLoadState(
  hasIntersected: boolean,
  isLoaded: boolean,
  hasError: boolean
): LazyImageLoadState {
  if (hasError) return 'error';
  if (!hasIntersected) return 'pending';
  return isLoaded ? 'loaded' : 'loading';
}

export function resolvePhotoPlaceholderSrc(
  placeholders: Record<string, string>,
  src: string
): string | undefined {
  const normalized = (src || '').trim();
  if (!normalized) return undefined;
  const candidate = placeholders[normalized];
  if (typeof candidate !== 'string') return undefined;
  const trimmed = candidate.trim();
  return trimmed.startsWith('data:image/') ? trimmed : undefined;
}

const PROTECTED_IMAGE_TAGS = new Set(['img', 'picture', 'canvas']);

export interface MediaGuardTargetInput {
  targetTagName?: string | null;
  isProtectedContainer?: boolean;
  hasUnderlyingImage?: boolean;
}

export function shouldBlockImageContextMenu({
  targetTagName,
  isProtectedContainer = false,
  hasUnderlyingImage = false,
}: MediaGuardTargetInput): boolean {
  if (isProtectedContainer || hasUnderlyingImage) {
    return true;
  }
  const normalizedTag = (targetTagName || '').trim().toLowerCase();
  return PROTECTED_IMAGE_TAGS.has(normalizedTag);
}

export function shouldBlockImageDrag(input: MediaGuardTargetInput): boolean {
  return shouldBlockImageContextMenu(input);
}

export interface DownloadShortcutInput {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
  altKey?: boolean;
  isEditableTarget?: boolean;
  isProtectedSelection?: boolean;
}

export function shouldPreventPhotoDownloadShortcut({
  key,
  ctrlKey,
  metaKey,
  shiftKey,
  altKey = false,
  isEditableTarget = false,
  isProtectedSelection = false,
}: DownloadShortcutInput): boolean {
  const normalizedKey = (key || '').trim().toLowerCase();
  if (!normalizedKey) return false;

  if (normalizedKey === 'printscreen') {
    return true;
  }

  const hasPrimaryModifier = ctrlKey || metaKey;
  if (!hasPrimaryModifier) {
    return false;
  }

  if (normalizedKey === 's' || normalizedKey === 'p') {
    return true;
  }

  if (normalizedKey === 'u' && !shiftKey && !altKey) {
    return true;
  }

  if (normalizedKey === 'c' && isProtectedSelection && !isEditableTarget) {
    return true;
  }

  return false;
}

export interface FilmographyExternalLink {
  href: string;
  kind: 'imdb' | 'external';
  label: string;
}

export function resolveFilmographyExternalLink(
  url?: string,
  hasEmbed = false,
  lang: 'en' | 'fr' = 'en'
): FilmographyExternalLink | null {
  const trimmed = (url || '').trim();
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    const hostname = parsed.hostname.toLowerCase();
    const isImdb = hostname === 'imdb.com' || hostname.endsWith('.imdb.com');
    if (isImdb) {
      return {
        href: parsed.toString(),
        kind: 'imdb',
        label: lang === 'fr' ? 'Voir sur IMDb' : 'View on IMDb',
      };
    }
    if (!hasEmbed) {
      return {
        href: parsed.toString(),
        kind: 'external',
        label: lang === 'fr' ? 'Voir la fiche' : 'View Film Page',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export const PORTFOLIO_THUMBNAIL_HOVER_SCALE = 1.06;
export const PORTFOLIO_THUMBNAIL_HOVER_DURATION_MS = 300;
export const PORTFOLIO_CARD_HOVER_LIFT_PX = -4;

export interface PortfolioThumbnailHoverMotion {
  scale: number;
  cardLiftY: number;
  highlightOpacity: number;
  durationMs: number;
}

export function getPortfolioThumbnailHoverMotion(
  prefersReduced: boolean
): PortfolioThumbnailHoverMotion {
  if (prefersReduced) {
    return {
      scale: 1,
      cardLiftY: 0,
      highlightOpacity: 1,
      durationMs: 0,
    };
  }

  return {
    scale: PORTFOLIO_THUMBNAIL_HOVER_SCALE,
    cardLiftY: PORTFOLIO_CARD_HOVER_LIFT_PX,
    highlightOpacity: 1,
    durationMs: PORTFOLIO_THUMBNAIL_HOVER_DURATION_MS,
  };
}

export function formatPortfolioCardProductionClient(
  production?: string,
  clientName?: string
): string {
  const prod = (production || '').trim();
  const client = (clientName || '').trim();
  if (prod && client) {
    return prod.toLowerCase() === client.toLowerCase() ? prod : `${prod} · ${client}`;
  }
  return prod || client;
}

export const HOME_TUTORIAL_STORAGE_KEY = 'portfolio-home-tutorial-dismissed';

export type HomeTutorialStepId = 'modes' | 'monitor' | 'timeline' | 'transport' | 'close';

export const HOME_TUTORIAL_STEP_IDS: readonly HomeTutorialStepId[] = [
  'modes',
  'monitor',
  'timeline',
  'transport',
  'close',
] as const;

export function shouldShowHomeTutorialOnMount(
  storage?: Pick<Storage, 'getItem'> | null
): boolean {
  try {
    const raw = storage?.getItem(HOME_TUTORIAL_STORAGE_KEY);
    if (raw === '1' || raw === 'true' || raw === 'dismissed') {
      return false;
    }
  } catch {
    // Ignore restricted storage access
  }
  return true;
}

export function persistHomeTutorialDismissed(
  storage?: Pick<Storage, 'setItem'> | null
): void {
  try {
    storage?.setItem(HOME_TUTORIAL_STORAGE_KEY, '1');
  } catch {
    // Ignore storage write errors (e.g. private mode / sandbox)
  }
}

export function stepHomeTutorialIndex(
  currentIndex: number,
  delta: number,
  total: number = HOME_TUTORIAL_STEP_IDS.length
): number {
  if (!Number.isFinite(total) || total <= 0) return 0;
  const maxIndex = Math.floor(total) - 1;
  const safeCurrent = Number.isFinite(currentIndex)
    ? Math.min(maxIndex, Math.max(0, Math.floor(currentIndex)))
    : 0;
  const safeDelta = Number.isFinite(delta) ? Math.trunc(delta) : 0;
  return Math.min(maxIndex, Math.max(0, safeCurrent + safeDelta));
}

export function getHomeTutorialTargetTestIds(
  stepId: HomeTutorialStepId,
  isCompactViewport: boolean
): readonly string[] {
  switch (stepId) {
    case 'modes':
      return ['home-workspace-modes'];
    case 'monitor':
      return ['program-monitor-screen', 'program-monitor-pane'];
    case 'timeline':
      return ['nle-timeline'];
    case 'transport':
      return isCompactViewport ? ['mobile-transport-bar'] : ['desktop-transport-bar'];
    case 'close':
      return ['nle-close-button'];
  }
}

const COMPOSITE_LAUREL_IMAGE_MAP: Record<string, readonly string[]> = {
  '/assets/aistudio/BEBREZK2025_copie_54966c89.webp': [
    '/assets/aistudio/laurel__beb_1.webp',
    '/assets/aistudio/laurel__beb_2.webp',
    '/assets/aistudio/laurel__beb_3.webp',
    '/assets/aistudio/laurel__beb_4.webp',
  ],
  '/assets/aistudio/laurel__knots_0117aa2e.webp': [
    '/assets/aistudio/laurel__knots_1.webp',
    '/assets/aistudio/laurel__knots_2.webp',
  ],
  '/assets/aistudio/laurel__access_e0be6b2c.webp': [
    '/assets/aistudio/laurel__access_1.webp',
    '/assets/aistudio/laurel__access_2.webp',
  ],
  '/assets/aistudio/laurel__between_0efc1504.webp': [
    '/assets/aistudio/laurel__between_1.webp',
  ],
  '/assets/aistudio/laurel__eclat_ae0a353d.webp': [
    '/assets/aistudio/laurel__eclat_1.webp',
  ],
  '/assets/aistudio/laurel__liens_c9d2065a.webp': [
    '/assets/aistudio/laurel__liens_1.webp',
    '/assets/aistudio/laurel__liens_2.webp',
  ],
  '/assets/aistudio/laurel__merdum_81e0fd54.webp': [
    '/assets/aistudio/laurel__merdum_green_1.webp',
  ],
  '/assets/aistudio/laurel__zina_01fab44f.webp': [
    '/assets/aistudio/laurel__zina_1.webp',
    '/assets/aistudio/laurel__zina_2.webp',
    '/assets/aistudio/laurel__zina_3.webp',
    '/assets/aistudio/laurel__zina_4.webp',
    '/assets/aistudio/laurel__zina_5.webp',
    '/assets/aistudio/laurel__zina_6.webp',
    '/assets/aistudio/laurel__zina_7.webp',
  ],
  '/assets/aistudio/laurel__choice_18695820.webp': [
    '/assets/aistudio/laurel__choice_1.webp',
    '/assets/aistudio/laurel__choice_2.webp',
    '/assets/aistudio/laurel__choice_3.webp',
    '/assets/aistudio/laurel__choice_4.webp',
    '/assets/aistudio/laurel__choice_5.webp',
    '/assets/aistudio/laurel__choice_6.webp',
  ],
  '/assets/aistudio/laurel__izanami_debf599a.webp': [
    '/assets/aistudio/laurel__izanami_1.webp',
    '/assets/aistudio/laurel__izanami_2.webp',
    '/assets/aistudio/laurel__izanami_3.webp',
    '/assets/aistudio/laurel__izanami_4.webp',
    '/assets/aistudio/laurel__izanami_5.webp',
    '/assets/aistudio/laurel__izanami_6.webp',
  ],
};

export function resolveFilmographyLaurelImages(laurelUrl?: string): readonly string[] {
  const trimmed = (laurelUrl ?? '').trim();
  if (!trimmed) return [];
  return COMPOSITE_LAUREL_IMAGE_MAP[trimmed] ?? [trimmed];
}

