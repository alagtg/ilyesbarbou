import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Camera,
  CheckCircle2,
  CirclePlay,
  Eye,
  EyeOff,
  Film,
  FolderOpen,
  Globe,
  Handshake,
  Layers,
  LogOut,
  Newspaper,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Settings,
  Shirt,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { buildChronologicalTimeline } from '../utils/timecode';
import { AdminAuthGate } from './admin/AdminAuthGate';
import type {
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
import { signOutAdmin } from '../lib/firebase';
import {
  STATIC_PORTFOLIO_SEED,
  usePortfolioContent,
} from '../context/PortfolioContentContext';
import {
  getClientGroupTargetKey,
  getMerchTargetKey,
  getResumeTargetKey,
  mergePortfolioContent,
  normalizeCmsTargetKey as normalizeCmsKey,
  type CmsEntry,
  type CmsSection,
  type SiteSettingsContent,
} from '../utils/cmsContent';
import { AdminInput, AdminLabel } from './admin/AdminFields';
import { CaseStudyForm, SiteSettingsForm } from './admin/AdminComplexEditors';
import {
  AlbumForm,
  ClientGroupForm,
  ClientLogoForm,
  FeatureForm,
  FilmForm,
  FilmographyForm,
  MerchForm,
  PressArchiveForm,
  ReelForm,
  ResumeForm,
  type AlbumFormFrState,
  type ResumeFormFrState,
} from './admin/AdminCollectionEditors';
import { OfflineSyncIndicator } from './OfflineSyncIndicator';
import { useDebouncedValue } from '../hooks/useDebouncedValue';

interface SectionMeta {
  id: CmsSection;
  label: string;
  subtitle: string;
  singleton?: boolean;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const ADMIN_SECTION_META: SectionMeta[] = [
  {
    id: 'siteSettings',
    label: 'Hero, Contact & Globals',
    subtitle: 'Role, availability, phone/email, CV URL, social links, logo & wallpaper',
    singleton: true,
    icon: Settings,
  },
  {
    id: 'biography',
    label: 'Biography Dossier',
    subtitle: 'Full editorial biography modal & chapters',
    singleton: true,
    icon: UserCheck,
  },
  {
    id: 'films',
    label: 'Portfolio (Films & Ads)',
    subtitle: 'Main commercial, TV, sports, music & cinema portfolio cards',
    icon: CirclePlay,
  },
  {
    id: 'filmography',
    label: 'Filmography & Laurels',
    subtitle: 'Long/short cinema entries, posters, highlights & festival laurels',
    icon: Film,
  },
  {
    id: 'caseStudies',
    label: 'Projects Overviews',
    subtitle: 'Detailed project dossier case studies & KPI metrics',
    icon: FolderOpen,
  },
  {
    id: 'resume',
    label: 'Resume & Career',
    subtitle: 'Experience, education, internships, certifications, teaching & volunteering',
    icon: Briefcase,
  },
  {
    id: 'features',
    label: 'Features & Craft',
    subtitle: 'Editorial disciplines & core feature highlight cards',
    icon: Layers,
  },
  {
    id: 'albums',
    label: 'Mobile Photography',
    subtitle: 'Photo series albums, metadata & individual stills',
    icon: Camera,
  },
  {
    id: 'merch',
    label: 'Lass SE Editions',
    subtitle: 'Limited apparel & creative capsule pieces',
    icon: Shirt,
  },
  {
    id: 'clientGroups',
    label: 'Clients & Agencies',
    subtitle: 'Partner agency rosters grouped by studio',
    icon: Handshake,
  },
  {
    id: 'clientLogos',
    label: 'Client Logos',
    subtitle: 'Brand logotypes rendered in the timeline & clients marquee',
    icon: Award,
  },
  {
    id: 'reels',
    label: 'Reels Showcase',
    subtitle: 'Vertical social reel carousel overlay videos',
    icon: Globe,
  },
  {
    id: 'pressArchives',
    label: 'Secret Press Archives',
    subtitle: 'Hidden festival & media review archives linked from portfolio films',
    icon: Newspaper,
  },
];

interface AdminRow {
  targetKey: string;
  title: string;
  subtitle: string;
  badge?: string;
  isStaticDefault: boolean;
  isEdited: boolean;
  isHidden: boolean;
  isUnpublished: boolean;
  sortOrder: number;
  enItem: unknown;
  frItem: unknown;
  cmsEntry?: CmsEntry;
}

export function SecretAdminSection({ onExitAdmin }: { onExitAdmin: () => void }) {
  const {
    rawEntries,
    isLoadingCms,
    authReady,
    user,
    isAuthorizedAdmin,
    availableMediaAssets,
    refreshCmsEntries,
    saveCmsItem,
    hideOrDeleteItem,
    restoreDefaultItem,
  } = usePortfolioContent();

  const [activeSection, setActiveSection] = useState<CmsSection>('films');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebouncedValue(searchQuery, 180);

  // Selected row & draft state
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [draftTargetKey, setDraftTargetKey] = useState('');
  const [draftSortOrder, setDraftSortOrder] = useState(0);
  const [draftPublished, setDraftPublished] = useState(true);
  const [draftEn, setDraftEn] = useState<unknown>(null);
  const [draftFr, setDraftFr] = useState<unknown>(null);
  const [selectedIsStatic, setSelectedIsStatic] = useState(true);

  const [isSaving, setIsSaving] = useState(false);
  const [confirmActionKey, setConfirmActionKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const adminMergedEn = useMemo(
    () =>
      mergePortfolioContent({
        entries: rawEntries,
        language: 'en',
        seed: STATIC_PORTFOLIO_SEED,
        includeUnpublished: true,
      }),
    [rawEntries]
  );

  const adminMergedFr = useMemo(
    () =>
      mergePortfolioContent({
        entries: rawEntries,
        language: 'fr',
        seed: STATIC_PORTFOLIO_SEED,
        includeUnpublished: true,
      }),
    [rawEntries]
  );

  const entryMapForSection = useMemo(() => {
    const map = new Map<string, CmsEntry>();
    for (const entry of rawEntries) {
      if (entry.section === activeSection) {
        map.set(entry.targetKey, entry);
      }
    }
    return map;
  }, [rawEntries, activeSection]);

  const rowsForSection = useMemo((): AdminRow[] => {
    const findEntry = (key: string) => entryMapForSection.get(key);
    const makeRow = (
      targetKey: string,
      title: string,
      subtitle: string,
      badge: string | undefined,
      isStaticDefault: boolean,
      enItem: unknown,
      frItem: unknown,
      fallbackOrder: number
    ): AdminRow => {
      const entry = findEntry(targetKey);
      return {
        targetKey,
        title,
        subtitle,
        badge,
        isStaticDefault,
        isEdited: Boolean(entry && entry.operation === 'upsert'),
        isHidden: entry?.operation === 'delete',
        isUnpublished: Boolean(entry && !entry.isPublished),
        sortOrder: entry?.sortOrder ?? fallbackOrder,
        enItem,
        frItem,
        cmsEntry: entry,
      };
    };

    if (activeSection === 'siteSettings') {
      const entry = findEntry('site-settings');
      return [
        makeRow(
          'site-settings',
          'Global Site Settings',
          `${adminMergedEn.siteSettings.role} · ${adminMergedEn.siteSettings.email}`,
          'Singleton',
          true,
          adminMergedEn.siteSettings,
          adminMergedFr.siteSettings,
          entry?.sortOrder ?? 0
        ),
      ];
    }

    if (activeSection === 'biography') {
      return [
        makeRow(
          'biography-dossier',
          adminMergedEn.biography.name,
          adminMergedEn.biography.tagline,
          'Singleton',
          true,
          adminMergedEn.biography,
          adminMergedFr.biography,
          0
        ),
      ];
    }

    if (activeSection === 'films') {
      const staticKeys = new Set(STATIC_PORTFOLIO_SEED.films.map((f) => normalizeCmsKey(f.id)));
      const frMap = new Map(adminMergedFr.films.map((f) => [normalizeCmsKey(f.id), f]));
      const activeRows = adminMergedEn.films.map((item, idx) => {
        const key = normalizeCmsKey(item.id);
        return makeRow(
          key,
          item.title || item.id,
          `${item.category} · ${item.production}`,
          item.year,
          staticKeys.has(key),
          item,
          frMap.get(key) ?? {},
          idx * 10
        );
      });
      const hiddenRows = STATIC_PORTFOLIO_SEED.films
        .filter((f) => findEntry(normalizeCmsKey(f.id))?.operation === 'delete')
        .map((f, idx) => {
          const key = normalizeCmsKey(f.id);
          return makeRow(key, f.title, `${f.category} · ${f.production}`, f.year, true, f, {}, 900 + idx);
        });
      return [...activeRows, ...hiddenRows];
    }

    if (activeSection === 'filmography') {
      const staticKeys = new Set(STATIC_PORTFOLIO_SEED.filmography.map((f) => normalizeCmsKey(f.id)));
      const frMap = new Map(adminMergedFr.filmography.map((f) => [normalizeCmsKey(f.id), f]));
      const activeRows = adminMergedEn.filmography.map((item, idx) => {
        const key = normalizeCmsKey(item.id);
        return makeRow(
          key,
          item.title || item.id,
          `${item.format} · Dir. ${item.director}`,
          item.year,
          staticKeys.has(key),
          item,
          frMap.get(key) ?? {},
          idx * 10
        );
      });
      const hiddenRows = STATIC_PORTFOLIO_SEED.filmography
        .filter((f) => findEntry(normalizeCmsKey(f.id))?.operation === 'delete')
        .map((f, idx) =>
          makeRow(
            normalizeCmsKey(f.id),
            f.title,
            `${f.format} · Dir. ${f.director}`,
            f.year,
            true,
            f,
            {},
            900 + idx
          )
        );
      return [...activeRows, ...hiddenRows];
    }

    if (activeSection === 'caseStudies') {
      const staticKeys = new Set(STATIC_PORTFOLIO_SEED.caseStudies.map((c) => normalizeCmsKey(c.id)));
      const frMap = new Map(adminMergedFr.caseStudies.map((c) => [normalizeCmsKey(c.id), c]));
      const activeRows = adminMergedEn.caseStudies.map((item, idx) => {
        const key = normalizeCmsKey(item.id);
        return makeRow(
          key,
          item.name || item.id,
          item.kicker,
          `${item.sections?.length ?? 0} sections`,
          staticKeys.has(key),
          item,
          frMap.get(key) ?? item,
          idx * 10
        );
      });
      const hiddenRows = STATIC_PORTFOLIO_SEED.caseStudies
        .filter((c) => findEntry(normalizeCmsKey(c.id))?.operation === 'delete')
        .map((c, idx) =>
          makeRow(normalizeCmsKey(c.id), c.name, c.kicker, 'Hidden', true, c, c, 900 + idx)
        );
      return [...activeRows, ...hiddenRows];
    }

    if (activeSection === 'resume') {
      const staticKeys = new Set<string>();
      const resumeTracks: ResumeTrack[] = [
        'experience',
        'education',
        'internship',
        'certification',
        'teaching',
        'volunteering',
      ];
      for (const tr of resumeTracks) {
        for (const item of STATIC_PORTFOLIO_SEED.resumeByTrack[tr]) {
          staticKeys.add(getResumeTargetKey(item, tr));
        }
      }
      const flatEn = buildChronologicalTimeline(adminMergedEn.resumeByTrack);
      const flatFr = buildChronologicalTimeline(adminMergedFr.resumeByTrack);
      const frMap = new Map(
        flatFr.map((item) => [getResumeTargetKey(item, item.track), item])
      );

      const activeRows = flatEn.map((item, idx) => {
        const key = getResumeTargetKey(item, item.track);
        const frMatch = frMap.get(key);
        const frState: ResumeFormFrState = {
          period: frMatch?.period,
          role: frMatch?.role,
          org: frMatch?.org,
          description: frMatch?.description,
          linkLabel: frMatch?.link?.label,
        };
        return makeRow(
          key,
          item.role || key,
          `${item.org} · ${item.period}`,
          item.track,
          staticKeys.has(key),
          item,
          frState,
          idx * 10
        );
      });

      const hiddenRows: AdminRow[] = [];
      for (const tr of resumeTracks) {
        for (const item of STATIC_PORTFOLIO_SEED.resumeByTrack[tr]) {
          const key = getResumeTargetKey(item, tr);
          if (findEntry(key)?.operation === 'delete') {
            hiddenRows.push(
              makeRow(key, item.role, `${item.org} · ${item.period}`, tr, true, { ...item, track: tr }, {}, 950)
            );
          }
        }
      }
      return [...activeRows, ...hiddenRows];
    }

    if (activeSection === 'features') {
      const staticKeys = new Set(STATIC_PORTFOLIO_SEED.features.map((f) => normalizeCmsKey(f.id)));
      const frMap = new Map(adminMergedFr.features.map((f) => [normalizeCmsKey(f.id), f]));
      const activeRows = adminMergedEn.features.map((item, idx) => {
        const key = normalizeCmsKey(item.id);
        return makeRow(
          key,
          item.title || item.id,
          item.subtitle,
          `${item.highlights.length} pts`,
          staticKeys.has(key),
          item,
          frMap.get(key) ?? {},
          idx * 10
        );
      });
      const hiddenRows = STATIC_PORTFOLIO_SEED.features
        .filter((f) => findEntry(normalizeCmsKey(f.id))?.operation === 'delete')
        .map((f, idx) =>
          makeRow(normalizeCmsKey(f.id), f.title, f.subtitle, 'Hidden', true, f, {}, 900 + idx)
        );
      return [...activeRows, ...hiddenRows];
    }

    if (activeSection === 'albums') {
      const staticKeys = new Set(STATIC_PORTFOLIO_SEED.albums.map((a) => normalizeCmsKey(a.id)));
      const frMap = new Map(adminMergedFr.albums.map((a) => [normalizeCmsKey(a.id), a]));
      const activeRows = adminMergedEn.albums.map((item, idx) => {
        const key = normalizeCmsKey(item.id);
        const frMatch = frMap.get(key);
        const frState: AlbumFormFrState = {
          title: frMatch?.title,
          location: frMatch?.location,
          camera: frMatch?.camera,
          description: frMatch?.description,
          photos: frMatch?.photos.map((p) => ({ id: p.id, alt: p.alt, caption: p.caption })),
        };
        return makeRow(
          key,
          item.title || item.id,
          `${item.location} · ${item.date}`,
          `${item.photos.length} photos`,
          staticKeys.has(key),
          item,
          frState,
          idx * 10
        );
      });
      const hiddenRows = STATIC_PORTFOLIO_SEED.albums
        .filter((a) => findEntry(normalizeCmsKey(a.id))?.operation === 'delete')
        .map((a, idx) =>
          makeRow(normalizeCmsKey(a.id), a.title, a.location, 'Hidden', true, a, {}, 900 + idx)
        );
      return [...activeRows, ...hiddenRows];
    }

    if (activeSection === 'merch') {
      const staticKeys = new Set(STATIC_PORTFOLIO_SEED.merch.map((m) => getMerchTargetKey(m)));
      const activeRows = adminMergedEn.merch.map((item, idx) => {
        const key = getMerchTargetKey(item);
        const frMatch = adminMergedFr.merch[idx];
        return makeRow(
          key,
          item.name || key,
          item.type,
          `Hue ${item.hue}`,
          staticKeys.has(key),
          item,
          frMatch ?? {},
          idx * 10
        );
      });
      const hiddenRows = STATIC_PORTFOLIO_SEED.merch
        .filter((m) => findEntry(getMerchTargetKey(m))?.operation === 'delete')
        .map((m, idx) =>
          makeRow(getMerchTargetKey(m), m.name, m.type, 'Hidden', true, m, {}, 900 + idx)
        );
      return [...activeRows, ...hiddenRows];
    }

    if (activeSection === 'clientGroups') {
      const staticKeys = new Set(
        STATIC_PORTFOLIO_SEED.clientGroups.map((g) => getClientGroupTargetKey(g))
      );
      const frMap = new Map(
        adminMergedFr.clientGroups.map((g) => [getClientGroupTargetKey(g), g])
      );
      const activeRows = adminMergedEn.clientGroups.map((item, idx) => {
        const key = getClientGroupTargetKey(item);
        return makeRow(
          key,
          item.name || key,
          `${item.partners.length} partners`,
          `${item.logos.length} logos`,
          staticKeys.has(key),
          item,
          frMap.get(key) ?? {},
          idx * 10
        );
      });
      const hiddenRows = STATIC_PORTFOLIO_SEED.clientGroups
        .filter((g) => findEntry(getClientGroupTargetKey(g))?.operation === 'delete')
        .map((g, idx) =>
          makeRow(
            getClientGroupTargetKey(g),
            g.name,
            `${g.partners.length} partners`,
            'Hidden',
            true,
            g,
            {},
            900 + idx
          )
        );
      return [...activeRows, ...hiddenRows];
    }

    if (activeSection === 'clientLogos') {
      const staticKeys = new Set(STATIC_PORTFOLIO_SEED.clientLogos.map((l) => normalizeCmsKey(l.id)));
      const activeRows = adminMergedEn.clientLogos.map((item, idx) => {
        const key = normalizeCmsKey(item.id);
        return makeRow(
          key,
          item.name || item.id,
          `Group: ${item.group}`,
          undefined,
          staticKeys.has(key),
          item,
          {},
          idx * 10
        );
      });
      const hiddenRows = STATIC_PORTFOLIO_SEED.clientLogos
        .filter((l) => findEntry(normalizeCmsKey(l.id))?.operation === 'delete')
        .map((l, idx) =>
          makeRow(normalizeCmsKey(l.id), l.name, `Group: ${l.group}`, 'Hidden', true, l, {}, 900 + idx)
        );
      return [...activeRows, ...hiddenRows];
    }

    if (activeSection === 'reels') {
      const staticKeys = new Set(STATIC_PORTFOLIO_SEED.reels.map((r) => normalizeCmsKey(r.id)));
      const activeRows = adminMergedEn.reels.map((item, idx) => {
        const key = normalizeCmsKey(item.id);
        return makeRow(
          key,
          item.title || item.id,
          item.shareUrl,
          `#${item.vimeoId}`,
          staticKeys.has(key),
          item,
          {},
          idx * 10
        );
      });
      const hiddenRows = STATIC_PORTFOLIO_SEED.reels
        .filter((r) => findEntry(normalizeCmsKey(r.id))?.operation === 'delete')
        .map((r, idx) =>
          makeRow(normalizeCmsKey(r.id), r.title, r.shareUrl, 'Hidden', true, r, {}, 900 + idx)
        );
      return [...activeRows, ...hiddenRows];
    }

    // pressArchives
    const staticArchives = Object.values(STATIC_PORTFOLIO_SEED.pressArchives);
    const staticKeys = new Set(staticArchives.map((a) => normalizeCmsKey(a.slug)));
    const activeRows = Object.values(adminMergedEn.pressArchives).map((item, idx) => {
      const key = normalizeCmsKey(item.slug);
      return makeRow(
        key,
        item.title || item.slug,
        `${item.hash} · ${item.articles.length} articles`,
        item.slug,
        staticKeys.has(key),
        item,
        {},
        idx * 10
      );
    });
    const hiddenRows = staticArchives
      .filter((a) => findEntry(normalizeCmsKey(a.slug))?.operation === 'delete')
      .map((a, idx) =>
        makeRow(normalizeCmsKey(a.slug), a.title, a.hash, 'Hidden', true, a, {}, 900 + idx)
      );
    return [...activeRows, ...hiddenRows];
  }, [activeSection, adminMergedEn, adminMergedFr, entryMapForSection]);

  const filteredRows = useMemo(() => {
    const q = debouncedSearchQuery.trim().toLowerCase();
    if (!q) return rowsForSection;
    return rowsForSection.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.targetKey.toLowerCase().includes(q)
    );
  }, [rowsForSection, debouncedSearchQuery]);

  const currentSectionMeta =
    ADMIN_SECTION_META.find((m) => m.id === activeSection) ?? ADMIN_SECTION_META[0];

  const openRowForEditing = (row: AdminRow) => {
    setIsCreatingNew(false);
    setSelectedKey(row.targetKey);
    setDraftTargetKey(row.targetKey);
    setDraftSortOrder(row.sortOrder);
    setDraftPublished(!row.isUnpublished);
    setSelectedIsStatic(row.isStaticDefault);
    setDraftEn(structuredClone(row.enItem));
    setDraftFr(structuredClone(row.frItem));
    setConfirmActionKey(null);
    setFeedback(null);
  };

  const handleSelectSection = (section: CmsSection) => {
    setActiveSection(section);
    setSearchQuery('');
    setSelectedKey(null);
    setIsCreatingNew(false);
    setDraftEn(null);
    setDraftFr(null);
    setConfirmActionKey(null);
    setFeedback(null);
  };

  const handleStartNew = () => {
    const stamp = Date.now().toString(36);
    setIsCreatingNew(true);
    setSelectedKey(`__new_${stamp}`);
    setDraftTargetKey('');
    setDraftSortOrder(-100);
    setDraftPublished(true);
    setSelectedIsStatic(false);
    setConfirmActionKey(null);
    setFeedback(null);

    if (activeSection === 'films') {
      const blank: FilmItem = {
        id: `film-${stamp}`,
        title: '',
        category: 'Cinema',
        typeLabel: 'Short Film',
        client: '',
        clientName: '',
        production: '',
        backstory: '',
        embedUrl: '',
        url: '',
        image: availableMediaAssets[0] || '/assets/aistudio/lass_79dc3b8c.png',
        hue: 32,
        year: '2025',
      };
      setDraftEn(blank);
      setDraftFr({});
      return;
    }

    if (activeSection === 'filmography') {
      const blank: FilmographyEntry = {
        id: `filmo-${stamp}`,
        title: '',
        format: 'Short Fiction',
        typeLabel: 'Short Fiction',
        director: '',
        year: '2025',
        synopsis: '',
        poster: availableMediaAssets[0] || '/assets/aistudio/lass_79dc3b8c.png',
        laurels: [],
        highlights: [],
      };
      setDraftEn(blank);
      setDraftFr({});
      return;
    }

    if (activeSection === 'caseStudies') {
      const blank: CaseStudy = {
        id: `dossier-${stamp}`,
        name: '',
        accent: '#ba956e',
        image: availableMediaAssets[0] || '/assets/aistudio/lass_79dc3b8c.png',
        kicker: 'Project Dossier · Production Overview',
        headlineHtml: '',
        tagline: '',
        meta: [['Role', 'Video Editor']],
        intro: [''],
        sections: [],
      };
      setDraftEn(blank);
      setDraftFr(structuredClone(blank));
      return;
    }

    if (activeSection === 'resume') {
      const blank: ResumeEntry & { track: ResumeTrack } = {
        track: 'experience',
        sortDate: 202506,
        period: '2025 – Present',
        role: '',
        org: '',
        description: '',
      };
      setDraftEn(blank);
      setDraftFr({});
      return;
    }

    if (activeSection === 'features') {
      const blank: FeatureItem = {
        id: `feature-${stamp}`,
        title: '',
        subtitle: '',
        description: '',
        highlights: [''],
      };
      setDraftEn(blank);
      setDraftFr({});
      return;
    }

    if (activeSection === 'albums') {
      const blank: PhotoAlbum = {
        id: `album-${stamp}`,
        title: '',
        location: 'Tunisia',
        date: '2025',
        camera: 'Mobile Photography',
        description: '',
        coverImage: availableMediaAssets[0] || '/assets/aistudio/lass_79dc3b8c.png',
        photos: [],
      };
      setDraftEn(blank);
      setDraftFr({});
      return;
    }

    if (activeSection === 'merch') {
      const blank: MerchItem = {
        name: '',
        type: 'Sweatshirt',
        story: '',
        image: availableMediaAssets[0] || '/assets/aistudio/lass_79dc3b8c.png',
        hue: 32,
      };
      setDraftEn(blank);
      setDraftFr({});
      return;
    }

    if (activeSection === 'clientGroups') {
      const blank: ClientGroup = {
        name: '',
        partners: [''],
        logos: [],
      };
      setDraftEn(blank);
      setDraftFr({});
      return;
    }

    if (activeSection === 'clientLogos') {
      const blank: ClientLogo = {
        id: `logo-${stamp}`,
        name: '',
        src: availableMediaAssets[0] || '/assets/aistudio/lass_79dc3b8c.png',
        group: adminMergedEn.clientGroups[0]?.name || 'Other',
      };
      setDraftEn(blank);
      setDraftFr({});
      return;
    }

    if (activeSection === 'reels') {
      const blank: ReelItem = {
        id: `reel-${stamp}`,
        vimeoId: '',
        title: '',
        shareUrl: '',
        embedUrl: '',
      };
      setDraftEn(blank);
      setDraftFr({});
      return;
    }

    // pressArchives
    const blank: SecretPressArchive = {
      slug: `press-${stamp}`,
      hash: `#press-${stamp}`,
      filmId: '',
      title: '',
      subtitle: '',
      subtitleFr: '',
      intro: '',
      introFr: '',
      articles: [],
    };
    setDraftEn(blank);
    setDraftFr({});
  };

  const resolveEffectiveTargetKey = (): string => {
    if (!isCreatingNew && draftTargetKey) {
      return draftTargetKey;
    }
    if (activeSection === 'siteSettings') return 'site-settings';
    if (activeSection === 'biography') return 'biography-dossier';
    if (activeSection === 'resume' && draftEn) {
      const r = draftEn as ResumeEntry & { track: ResumeTrack };
      return getResumeTargetKey(r, r.track);
    }
    if (activeSection === 'merch' && draftEn) {
      return getMerchTargetKey(draftEn as MerchItem);
    }
    if (activeSection === 'clientGroups' && draftEn) {
      return getClientGroupTargetKey(draftEn as ClientGroup);
    }
    if (activeSection === 'pressArchives' && draftEn) {
      return normalizeCmsKey((draftEn as SecretPressArchive).slug);
    }
    const obj = (draftEn || {}) as { id?: string; name?: string; title?: string };
    return normalizeCmsKey(obj.id || obj.name || obj.title || `item-${Date.now().toString(36)}`);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftEn) return;

    setIsSaving(true);
    setFeedback(null);
    try {
      const targetKey = resolveEffectiveTargetKey();
      let payloadEn = { ...(draftEn as Record<string, unknown>) };
      let payloadFr = (draftFr && typeof draftFr === 'object' ? { ...draftFr } : {}) as Record<
        string,
        unknown
      >;

      // Strip redundant static logos array from ClientGroup writes & build normalized resume link
      if (activeSection === 'clientGroups') {
        delete payloadEn.logos;
      }
      if (activeSection === 'resume') {
        const res = draftEn as ResumeEntry & { track: ResumeTrack };
        payloadEn = {
          track: res.track,
          sortDate: res.sortDate,
          period: res.period,
          role: res.role,
          org: res.org,
          description: res.description || '',
          linkUrl: res.link?.url || '',
          linkLabel: res.link?.label || '',
        };
      }

      await saveCmsItem({
        section: activeSection,
        targetKey,
        data: payloadEn,
        dataFr: payloadFr,
        sortOrder: draftSortOrder,
        isPublished: draftPublished,
      });

      setIsCreatingNew(false);
      setSelectedKey(targetKey);
      setDraftTargetKey(targetKey);
      setFeedback({
        type: 'success',
        message: 'Changes saved and published live across the portfolio.',
      });
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : 'Unable to save entry.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleHideOrDelete = async (row: AdminRow) => {
    setIsSaving(true);
    setFeedback(null);
    try {
      await hideOrDeleteItem({
        section: activeSection,
        targetKey: row.targetKey,
        isStaticDefault: row.isStaticDefault,
      });
      setConfirmActionKey(null);
      if (selectedKey === row.targetKey) {
        setSelectedKey(null);
        setDraftEn(null);
      }
      setFeedback({
        type: 'success',
        message: row.isStaticDefault
          ? 'Default item hidden from the public portfolio.'
          : 'Custom item permanently deleted.',
      });
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : 'Action failed.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleRestoreDefault = async (row: AdminRow) => {
    setIsSaving(true);
    setFeedback(null);
    try {
      await restoreDefaultItem({
        section: activeSection,
        targetKey: row.targetKey,
      });
      setConfirmActionKey(null);
      setSelectedKey(null);
      setDraftEn(null);
      setFeedback({
        type: 'success',
        message: 'Original default content restored.',
      });
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : 'Unable to restore item.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // GATE SCREEN: Unauthenticated or Unauthorized Visitor
  if (!authReady || !isAuthorizedAdmin) {
    return (
      <AdminAuthGate
        authReady={authReady}
        user={user}
        isAuthorizedAdmin={isAuthorizedAdmin}
        onExitAdmin={onExitAdmin}
      />
    );
  }

  // AUTHORIZED CMS STUDIO SHELL
  const activeSingletonRow = currentSectionMeta.singleton ? rowsForSection[0] : null;
  const effectiveSingletonEn =
    currentSectionMeta.singleton && selectedKey === activeSingletonRow?.targetKey && draftEn
      ? draftEn
      : activeSingletonRow?.enItem;
  const effectiveSingletonFr =
    currentSectionMeta.singleton && selectedKey === activeSingletonRow?.targetKey && draftFr
      ? draftFr
      : activeSingletonRow?.frItem;

  return (
    <section
      data-testid="secret-admin-studio"
      className="min-h-[100dvh] bg-[#121417] text-[#f4f5f6]"
    >
      {/* Top Studio Header */}
      <header className="sticky top-0 z-30 border-b border-[#2f343b] bg-[#16191e]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#2f343b] bg-[#1c1f23] px-3 py-1.5 text-xs font-semibold text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#ba956e]" aria-hidden="true" />
              <span>Return to Portfolio</span>
            </button>
            <div>
              <p className="font-mono-tc text-[10px] font-semibold uppercase tracking-[0.18em] text-[#ba956e]">
                il_lass_admin · Live CMS
              </p>
              <h1 className="font-display text-sm font-bold text-white sm:text-base">
                {user?.email}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <OfflineSyncIndicator testId="admin-sync-indicator" />
            <button
              type="button"
              onClick={() => void refreshCmsEntries()}
              disabled={isLoadingCms}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#2f343b] bg-[#1c1f23] px-3 py-1.5 text-xs font-semibold text-[#c4cfde] hover:border-[#ba956e] hover:text-white disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#ba956e] ${isLoadingCms ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#2f343b] bg-[#1c1f23] px-3 py-1.5 text-xs font-semibold text-[#c4cfde] hover:border-rose-500/50 hover:text-rose-200"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Section Selector */}
        <div className="flex gap-1.5 overflow-x-auto border-t border-[#262a31] px-4 py-2 lg:hidden">
          {ADMIN_SECTION_META.map((sec) => {
            const Icon = sec.icon;
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleSelectSection(sec.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#ba956e] text-[#121417]'
                    : 'border border-[#2f343b] bg-[#181b20] text-[#c4cfde]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden={true} />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_1fr]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block">
          <nav
            aria-label="CMS Sections"
            className="sticky top-[78px] space-y-1 rounded-2xl border border-[#2a2f37] bg-[#181b20] p-2.5"
          >
            {ADMIN_SECTION_META.map((sec) => {
              const Icon = sec.icon;
              const active = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSelectSection(sec.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#ba956e] text-[#121417]'
                      : 'text-[#c4cfde] hover:bg-[#22262d] hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden={true} />
                  <span className="truncate">{sec.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Workspace Column */}
        <main className="min-w-0 space-y-5">
          {/* Section Title Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2a2f37] bg-[#181b20] px-5 py-4">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                {currentSectionMeta.label}
              </h2>
              <p className="mt-0.5 text-xs text-[#9da5b1]">{currentSectionMeta.subtitle}</p>
            </div>
            {!currentSectionMeta.singleton && (
              <button
                type="button"
                onClick={handleStartNew}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#ba956e] px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-[#121417] transition-colors hover:bg-[#cfa87e]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add New Item</span>
              </button>
            )}
          </div>

          {feedback && (
            <div
              role="status"
              className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium ${
                feedback.type === 'success'
                  ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{feedback.message}</span>
            </div>
          )}

          {/* Singleton View vs Collection Master-Detail */}
          {currentSectionMeta.singleton && activeSingletonRow ? (
            <form
              onSubmit={handleSave}
              className="space-y-5 rounded-2xl border border-[#2a2f37] bg-[#16191e] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262a31] pb-4">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#ba956e]/15 px-2.5 py-1 font-mono-tc text-[10px] font-semibold uppercase text-[#ba956e]">
                    {activeSingletonRow.isEdited ? 'Custom Override Active' : 'Default Active'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeSingletonRow.isEdited && (
                    confirmActionKey === activeSingletonRow.targetKey ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => void handleRestoreDefault(activeSingletonRow)}
                          className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white"
                        >
                          Confirm Restore Default
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmActionKey(null)}
                          className="rounded-lg border border-[#2f343b] px-2.5 py-1.5 text-xs text-[#c4cfde]"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmActionKey(activeSingletonRow.targetKey)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#2f343b] bg-[#141619] px-3 py-1.5 text-xs font-semibold text-[#c4cfde] hover:border-[#ba956e] hover:text-white"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Restore Default</span>
                      </button>
                    )
                  )}

                  <button
                    type="submit"
                    disabled={isSaving}
                    onMouseDown={() => {
                      if (selectedKey !== activeSingletonRow.targetKey || !draftEn) {
                        setSelectedKey(activeSingletonRow.targetKey);
                        setDraftTargetKey(activeSingletonRow.targetKey);
                        setDraftSortOrder(0);
                        setDraftPublished(true);
                        setSelectedIsStatic(true);
                        setDraftEn(structuredClone(activeSingletonRow.enItem));
                        setDraftFr(structuredClone(activeSingletonRow.frItem));
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#ba956e] px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-[#121417] hover:bg-[#cfa87e] disabled:opacity-60"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              </div>

              {activeSection === 'siteSettings' && effectiveSingletonEn && effectiveSingletonFr ? (
                <SiteSettingsForm
                  enData={effectiveSingletonEn as SiteSettingsContent}
                  frData={effectiveSingletonFr as SiteSettingsContent}
                  assets={availableMediaAssets}
                  onChangeEn={(nextEn) => {
                    setSelectedKey(activeSingletonRow.targetKey);
                    setDraftTargetKey(activeSingletonRow.targetKey);
                    setDraftEn(nextEn);
                    if (!draftFr) setDraftFr(structuredClone(activeSingletonRow.frItem));
                  }}
                  onChangeFr={(nextFr) => {
                    setSelectedKey(activeSingletonRow.targetKey);
                    setDraftTargetKey(activeSingletonRow.targetKey);
                    setDraftFr(nextFr);
                    if (!draftEn) setDraftEn(structuredClone(activeSingletonRow.enItem));
                  }}
                />
              ) : null}

              {activeSection === 'biography' && effectiveSingletonEn && effectiveSingletonFr ? (
                <CaseStudyForm
                  enData={effectiveSingletonEn as CaseStudy}
                  frData={effectiveSingletonFr as CaseStudy}
                  assets={availableMediaAssets}
                  isNew={false}
                  isSingletonBio
                  onChangeEn={(nextEn) => {
                    setSelectedKey(activeSingletonRow.targetKey);
                    setDraftTargetKey(activeSingletonRow.targetKey);
                    setDraftEn(nextEn);
                    if (!draftFr) setDraftFr(structuredClone(activeSingletonRow.frItem));
                  }}
                  onChangeFr={(nextFr) => {
                    setSelectedKey(activeSingletonRow.targetKey);
                    setDraftTargetKey(activeSingletonRow.targetKey);
                    setDraftFr(nextFr);
                    if (!draftEn) setDraftEn(structuredClone(activeSingletonRow.enItem));
                  }}
                />
              ) : null}
            </form>
          ) : (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[360px_1fr]">
              {/* Item List Column */}
              <div className="space-y-3 rounded-2xl border border-[#2a2f37] bg-[#16191e] p-3.5">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#ba956e]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Filter ${currentSectionMeta.label}...`}
                    className="w-full rounded-lg border border-[#2f343b] bg-[#121417] py-2 pr-3 pl-9 text-xs text-white placeholder:text-[#68707c] focus:border-[#ba956e] focus:outline-none"
                  />
                </div>

                <div className="max-h-[68dvh] space-y-1.5 overflow-y-auto pr-1">
                  {filteredRows.map((row) => {
                    const isSelected = selectedKey === row.targetKey && !isCreatingNew;
                    return (
                      <div
                        key={row.targetKey}
                        className={`rounded-xl border p-2.5 transition-colors ${
                          isSelected
                            ? 'border-[#ba956e] bg-[#ba956e]/10'
                            : row.isHidden
                              ? 'border-[#262a31] bg-[#141619]/60 opacity-65'
                              : 'border-[#262a31] bg-[#141619] hover:border-[#3c424d]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => openRowForEditing(row)}
                            className="min-w-0 flex-1 text-left"
                          >
                            <p className="truncate text-xs font-bold text-white">{row.title}</p>
                            <p className="mt-0.5 truncate text-[11px] text-[#9da5b1]">
                              {row.subtitle}
                            </p>
                          </button>
                          <div className="flex shrink-0 items-center gap-1">
                            {row.isHidden ? (
                              <button
                                type="button"
                                onClick={() => void handleRestoreDefault(row)}
                                aria-label={`Restore ${row.title}`}
                                className="rounded border border-emerald-500/40 bg-emerald-950/30 px-2 py-0.5 font-mono-tc text-[10px] font-semibold text-emerald-300"
                              >
                                Restore
                              </button>
                            ) : (
                              <span
                                className={`rounded px-1.5 py-0.5 font-mono-tc text-[10px] font-semibold ${
                                  !row.isStaticDefault
                                    ? 'bg-[#ba956e]/20 text-[#ba956e]'
                                    : row.isEdited
                                      ? 'bg-sky-500/15 text-sky-300'
                                      : 'bg-[#23272e] text-[#9da5b1]'
                                }`}
                              >
                                {!row.isStaticDefault
                                  ? 'Custom'
                                  : row.isEdited
                                    ? 'Edited'
                                    : 'Default'}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Detail Editor Column */}
              <div className="rounded-2xl border border-[#2a2f37] bg-[#16191e] p-5">
                {!draftEn ? (
                  <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                    <FolderOpen className="mb-3 h-8 w-8 text-[#ba956e]/70" aria-hidden="true" />
                    <p className="font-display text-sm font-bold text-white">
                      Select an entry to edit or add a new item
                    </p>
                    <p className="mt-1 max-w-sm text-xs text-[#9da5b1]">
                      Every change updates both the EN and FR public views immediately while
                      preserving the site layout.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSave} className="space-y-5">
                    {/* Metadata / Action Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262a31] pb-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="w-28">
                          <AdminLabel>Sort Order</AdminLabel>
                          <AdminInput
                            type="number"
                            value={draftSortOrder}
                            onChange={(val) => setDraftSortOrder(Number(val) || 0)}
                          />
                        </div>
                        <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#2f343b] bg-[#121417] px-3 py-2 text-xs text-[#c4cfde]">
                          <input
                            type="checkbox"
                            checked={draftPublished}
                            onChange={(e) => setDraftPublished(e.target.checked)}
                            className="accent-[#ba956e]"
                          />
                          {draftPublished ? (
                            <Eye className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          ) : (
                            <EyeOff className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                          )}
                          <span>{draftPublished ? 'Published Live' : 'Hidden Draft'}</span>
                        </label>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {!isCreatingNew && selectedKey && (() => {
                          const currentRow = rowsForSection.find((r) => r.targetKey === selectedKey);
                          if (!currentRow) return null;
                          return (
                            <>
                              {currentRow.isEdited && currentRow.isStaticDefault && (
                                <button
                                  type="button"
                                  onClick={() => void handleRestoreDefault(currentRow)}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#2f343b] bg-[#141619] px-3 py-2 text-xs font-semibold text-[#c4cfde] hover:border-[#ba956e] hover:text-white"
                                >
                                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Restore Default</span>
                                </button>
                              )}

                              {confirmActionKey === currentRow.targetKey ? (
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => void handleHideOrDelete(currentRow)}
                                    className="rounded-lg bg-rose-600 px-3 py-2 text-xs font-bold text-white"
                                  >
                                    {selectedIsStatic ? 'Confirm Hide' : 'Confirm Delete'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmActionKey(null)}
                                    className="rounded-lg border border-[#2f343b] px-2.5 py-2 text-xs text-[#c4cfde]"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmActionKey(currentRow.targetKey)}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#2f343b] bg-[#141619] px-3 py-2 text-xs font-semibold text-rose-400 hover:border-rose-500/60"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>{selectedIsStatic ? 'Hide' : 'Delete'}</span>
                                </button>
                              )}
                            </>
                          );
                        })()}

                        <button
                          type="submit"
                          disabled={isSaving}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#ba956e] px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-[#121417] transition-colors hover:bg-[#cfa87e] disabled:opacity-60"
                        >
                          <Save className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isSaving ? 'Saving...' : 'Save Item'}</span>
                        </button>
                      </div>
                    </div>

                    {/* Section-Specific Editor */}
                    {activeSection === 'films' && (
                      <FilmForm
                        enData={draftEn as FilmItem}
                        frData={(draftFr as Partial<FilmItem>) || {}}
                        assets={availableMediaAssets}
                        isNew={isCreatingNew}
                        onChangeEn={setDraftEn}
                        onChangeFr={setDraftFr}
                      />
                    )}
                    {activeSection === 'filmography' && (
                      <FilmographyForm
                        enData={draftEn as FilmographyEntry}
                        frData={(draftFr as Partial<FilmographyEntry>) || {}}
                        assets={availableMediaAssets}
                        isNew={isCreatingNew}
                        onChangeEn={setDraftEn}
                        onChangeFr={setDraftFr}
                      />
                    )}
                    {activeSection === 'caseStudies' && (
                      <CaseStudyForm
                        enData={draftEn as CaseStudy}
                        frData={(draftFr as CaseStudy) || (draftEn as CaseStudy)}
                        assets={availableMediaAssets}
                        isNew={isCreatingNew}
                        onChangeEn={setDraftEn}
                        onChangeFr={setDraftFr}
                      />
                    )}
                    {activeSection === 'resume' && (
                      <ResumeForm
                        enData={draftEn as ResumeEntry & { track: ResumeTrack }}
                        frData={(draftFr as ResumeFormFrState) || {}}
                        onChangeEn={setDraftEn}
                        onChangeFr={setDraftFr}
                      />
                    )}
                    {activeSection === 'features' && (
                      <FeatureForm
                        enData={draftEn as FeatureItem}
                        frData={(draftFr as Partial<FeatureItem>) || {}}
                        isNew={isCreatingNew}
                        onChangeEn={setDraftEn}
                        onChangeFr={setDraftFr}
                      />
                    )}
                    {activeSection === 'albums' && (
                      <AlbumForm
                        enData={draftEn as PhotoAlbum}
                        frData={(draftFr as AlbumFormFrState) || {}}
                        assets={availableMediaAssets}
                        isNew={isCreatingNew}
                        onChangeEn={setDraftEn}
                        onChangeFr={setDraftFr}
                      />
                    )}
                    {activeSection === 'merch' && (
                      <MerchForm
                        enData={draftEn as MerchItem}
                        frData={(draftFr as Partial<MerchItem>) || {}}
                        assets={availableMediaAssets}
                        onChangeEn={setDraftEn}
                        onChangeFr={setDraftFr}
                      />
                    )}
                    {activeSection === 'clientGroups' && (
                      <ClientGroupForm
                        enData={draftEn as ClientGroup}
                        frData={(draftFr as Partial<ClientGroup>) || {}}
                        isNew={isCreatingNew}
                        onChangeEn={setDraftEn}
                        onChangeFr={setDraftFr}
                      />
                    )}
                    {activeSection === 'clientLogos' && (
                      <ClientLogoForm
                        enData={draftEn as ClientLogo}
                        assets={availableMediaAssets}
                        groupNames={adminMergedEn.clientGroups.map((g) => g.name)}
                        isNew={isCreatingNew}
                        onChangeEn={setDraftEn}
                      />
                    )}
                    {activeSection === 'reels' && (
                      <ReelForm
                        enData={draftEn as ReelItem}
                        isNew={isCreatingNew}
                        onChangeEn={setDraftEn}
                      />
                    )}
                    {activeSection === 'pressArchives' && (
                      <PressArchiveForm
                        enData={draftEn as SecretPressArchive}
                        assets={availableMediaAssets}
                        isNew={isCreatingNew}
                        onChangeEn={setDraftEn}
                      />
                    )}
                  </form>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </section>
  );
}
