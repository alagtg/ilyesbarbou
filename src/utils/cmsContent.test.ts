import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BIOGRAPHY_DOSSIER,
  CASE_STUDIES,
  CERTIFICATION_LIST,
  CLIENT_GROUPS,
  CLIENT_LOGOS,
  CREATIVE_FEATURES,
  CV_URL,
  DESKTOP_WALLPAPER_URL,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  FILMOGRAPHY_ITEMS,
  FILMS,
  INTERNSHIP_LIST,
  LASS_LOGO_SRC,
  MERCH_ITEMS,
  PHOTO_ALBUMS,
  REELS_VIDEOS,
  SECRET_PRESS_ARCHIVES,
  SOCIAL_LINKS,
  TEACHING_LIST,
  VOLUNTEERING_LIST,
} from '../data/portfolioData';
import { UI_COPY } from './i18n';
import { estimateCaseStudyReadingTime } from './timecode';
import {
  CMS_ID_PATTERN,
  CMS_MAX_MAP_KEYS,
  CMS_TARGET_KEY_PATTERN,
  autoConvertVideoToEmbedUrl,
  buildCmsDocId,
  collectPortfolioMediaAssets,
  getMerchTargetKey,
  getResumeTargetKey,
  mergePortfolioContent,
  normalizeCmsTargetKey,
  prepareCmsWriteData,
  type CmsEntry,
  type StaticPortfolioSeed,
} from './cmsContent';

function createSeed(): StaticPortfolioSeed {
  return {
    films: FILMS,
    filmography: FILMOGRAPHY_ITEMS,
    caseStudies: CASE_STUDIES,
    resumeByTrack: {
      experience: EXPERIENCE_LIST,
      education: EDUCATION_LIST,
      internship: INTERNSHIP_LIST,
      certification: CERTIFICATION_LIST,
      teaching: TEACHING_LIST,
      volunteering: VOLUNTEERING_LIST,
    },
    features: CREATIVE_FEATURES,
    albums: PHOTO_ALBUMS,
    merch: MERCH_ITEMS,
    clientGroups: CLIENT_GROUPS,
    clientLogos: CLIENT_LOGOS,
    reels: REELS_VIDEOS,
    pressArchives: SECRET_PRESS_ARCHIVES,
    biography: BIOGRAPHY_DOSSIER,
    defaultSiteSettings: {
      en: {
        role: UI_COPY.en.nle.role,
        basedIn: UI_COPY.en.nle.basedIn,
        availableWorldwide: UI_COPY.en.nle.availableWorldwide,
        contactHeading: UI_COPY.en.contact.heading,
        contactPrompt: UI_COPY.en.nle.contactPrompt,
        phone: '+21629799413',
        email: 'ilyesbarbou@gmail.com',
        cvUrl: CV_URL,
        bioButtonLabel: UI_COPY.en.nle.bioButton,
        heroLogoUrl: LASS_LOGO_SRC,
        wallpaperUrl: DESKTOP_WALLPAPER_URL,
        footerCopyright: UI_COPY.en.footer.copyright,
        socialLinks: [...SOCIAL_LINKS],
      },
      fr: {
        role: UI_COPY.fr.nle.role,
        basedIn: UI_COPY.fr.nle.basedIn,
        availableWorldwide: UI_COPY.fr.nle.availableWorldwide,
        contactHeading: UI_COPY.fr.contact.heading,
        contactPrompt: UI_COPY.fr.nle.contactPrompt,
        phone: '+21629799413',
        email: 'ilyesbarbou@gmail.com',
        cvUrl: CV_URL,
        bioButtonLabel: UI_COPY.fr.nle.bioButton,
        heroLogoUrl: LASS_LOGO_SRC,
        wallpaperUrl: DESKTOP_WALLPAPER_URL,
        footerCopyright: UI_COPY.fr.footer.copyright,
        socialLinks: [...SOCIAL_LINKS],
      },
    },
  };
}

function containsNestedArray(val: unknown): boolean {
  if (!Array.isArray(val)) {
    if (val && typeof val === 'object') {
      return Object.values(val as Record<string, unknown>).some(containsNestedArray);
    }
    return false;
  }
  return val.some((item) => Array.isArray(item) || containsNestedArray(item));
}

test('normalizeCmsTargetKey and buildCmsDocId strictly satisfy Firestore rule patterns and max lengths', () => {
  const keys = [
    'access-denied',
    'experience::202502::HEAD OF PRODUCTION (VIDEO)',
    "Lass' Special Edition — Sweatshirt 2023/2024",
    'a'.repeat(200),
  ];

  for (const raw of keys) {
    const safeKey = normalizeCmsTargetKey(raw);
    assert.match(safeKey, CMS_TARGET_KEY_PATTERN);
    const docId = buildCmsDocId('resume', safeKey);
    assert.match(docId, CMS_ID_PATTERN);
    assert.ok(docId.length <= 128);
  }
});

test('autoConvertVideoToEmbedUrl converts Vimeo and YouTube links to embeddable URLs', () => {
  assert.equal(
    autoConvertVideoToEmbedUrl('https://vimeo.com/936321532?share=copy'),
    'https://player.vimeo.com/video/936321532'
  );
  assert.equal(
    autoConvertVideoToEmbedUrl('https://vimeo.com/1251901790/380597b339?share=copy'),
    'https://player.vimeo.com/video/1251901790?h=380597b339'
  );
  assert.equal(
    autoConvertVideoToEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    'https://www.youtube.com/embed/dQw4w9WgXcQ'
  );
  assert.equal(
    autoConvertVideoToEmbedUrl('https://youtu.be/dQw4w9WgXcQ?t=12'),
    'https://www.youtube.com/embed/dQw4w9WgXcQ'
  );
  assert.equal(
    autoConvertVideoToEmbedUrl('https://player.vimeo.com/video/936321532'),
    'https://player.vimeo.com/video/936321532'
  );
});

test('prepareCmsWriteData strips undefined values, respects map size limit, and avoids Firestore nested arrays', () => {
  const sampleStudy = CASE_STUDIES[0];
  const prepared = prepareCmsWriteData('caseStudies', sampleStudy as unknown as Record<string, unknown>);
  assert.ok(Object.keys(prepared).length <= CMS_MAX_MAP_KEYS);
  assert.equal(containsNestedArray(prepared), false);

  const bioPrepared = prepareCmsWriteData(
    'biography',
    BIOGRAPHY_DOSSIER as unknown as Record<string, unknown>
  );
  assert.ok(Object.keys(bioPrepared).length <= CMS_MAX_MAP_KEYS);
  assert.equal(containsNestedArray(bioPrepared), false);
});

test('mergePortfolioContent applies EN/FR edits, custom additions, deletions, and links new client logos to groups', () => {
  const seed = createSeed();
  const sampleResume = EXPERIENCE_LIST[0];
  const resumeKey = getResumeTargetKey(sampleResume, 'experience');
  const merchKey = getMerchTargetKey(MERCH_ITEMS[0]);

  const entries: CmsEntry[] = [
    {
      id: buildCmsDocId('films', 'access-denied'),
      section: 'films',
      targetKey: 'access-denied',
      operation: 'upsert',
      isPublished: true,
      sortOrder: 0,
      data: {
        title: 'Access Denied (Director Cut)',
        backstory: 'Updated English backstory.',
      },
      dataFr: {
        title: 'Access Denied (Version Longue)',
        backstory: 'Synopsis français mis à jour.',
      },
      updatedBy: 'uid-admin',
    },
    {
      id: buildCmsDocId('films', 'custom-film-2026'),
      section: 'films',
      targetKey: 'custom-film-2026',
      operation: 'upsert',
      isPublished: true,
      sortOrder: -50,
      data: {
        id: 'custom-film-2026',
        title: 'Medina Shadows',
        category: 'Cinema',
        typeLabel: 'Short Film',
        client: 'Independent',
        clientName: 'Medina Pictures',
        production: 'Lass Studio',
        backstory: 'A nocturnal visual poem.',
        embedUrl: 'https://player.vimeo.com/video/11223344',
        url: 'https://vimeo.com/11223344',
        image: '/assets/aistudio/lass_79dc3b8c.png',
        hue: 40,
        year: '2026',
      },
      dataFr: {
        typeLabel: 'Court-métrage',
        backstory: 'Un poème visuel nocturne.',
      },
      updatedBy: 'uid-admin',
    },
    {
      id: buildCmsDocId('films', 'izanami'),
      section: 'films',
      targetKey: 'izanami',
      operation: 'delete',
      isPublished: true,
      sortOrder: 10,
      data: {},
      dataFr: {},
      updatedBy: 'uid-admin',
    },
    {
      id: buildCmsDocId('films', 'draft-hidden-project'),
      section: 'films',
      targetKey: 'draft-hidden-project',
      operation: 'upsert',
      isPublished: false,
      sortOrder: -100,
      data: { id: 'draft-hidden-project', title: 'Draft Film' },
      dataFr: {},
      updatedBy: 'uid-admin',
    },
    {
      id: buildCmsDocId('resume', resumeKey),
      section: 'resume',
      targetKey: resumeKey,
      operation: 'upsert',
      isPublished: true,
      sortOrder: 0,
      data: { role: 'EXECUTIVE PRODUCER' },
      dataFr: { role: 'PRODUCTEUR EXÉCUTIF' },
      updatedBy: 'uid-admin',
    },
    {
      id: buildCmsDocId('merch', merchKey),
      section: 'merch',
      targetKey: merchKey,
      operation: 'upsert',
      isPublished: true,
      sortOrder: 0,
      data: { story: 'Updated jacket lore.' },
      dataFr: { story: 'Histoire veste mise à jour.' },
      updatedBy: 'uid-admin',
    },
    {
      id: buildCmsDocId('clientLogos', 'new-studio-logo'),
      section: 'clientLogos',
      targetKey: 'new-studio-logo',
      operation: 'upsert',
      isPublished: true,
      sortOrder: 5,
      data: {
        id: 'new-studio-logo',
        name: 'New Partner Logo',
        src: '/assets/aistudio/lass_79dc3b8c.png',
        group: 'Club Africain',
      },
      dataFr: {},
      updatedBy: 'uid-admin',
    },
    {
      id: buildCmsDocId('siteSettings', 'global'),
      section: 'siteSettings',
      targetKey: 'global',
      operation: 'upsert',
      isPublished: true,
      sortOrder: 0,
      data: {
        role: 'Creative Director & Editor',
        basedIn: 'Tunis & Lyon',
      },
      dataFr: {
        role: 'Directeur Artistique & Monteur',
        basedIn: 'Tunis & Lyon',
      },
      updatedBy: 'uid-admin',
    },
    {
      id: buildCmsDocId('pressArchives', 'medina-shadows'),
      section: 'pressArchives',
      targetKey: 'medina-shadows',
      operation: 'upsert',
      isPublished: true,
      sortOrder: 99,
      data: {
        slug: 'medina-shadows',
        hash: '#medina-shadows-press',
        filmId: 'custom-film-2026',
        title: 'Medina Shadows — Press',
        subtitle: 'Festival Press',
        intro: 'Selected reviews.',
        articles: [],
      },
      dataFr: {
        subtitle: 'Revue de presse',
        intro: 'Sélection d’articles.',
      },
      updatedBy: 'uid-admin',
    },
  ];

  const mergedEn = mergePortfolioContent({ entries, language: 'en', seed });
  assert.equal(mergedEn.films[0].id, 'custom-film-2026');
  assert.equal(mergedEn.films.some((f) => f.id === 'izanami'), false);
  assert.equal(mergedEn.films.some((f) => f.id === 'draft-hidden-project'), false);
  assert.equal(mergedEn.films.find((f) => f.id === 'access-denied')?.title, 'Access Denied (Director Cut)');
  assert.equal(mergedEn.resumeByTrack.experience[0].role, 'EXECUTIVE PRODUCER');
  assert.equal(mergedEn.merch[0].story, 'Updated jacket lore.');
  assert.equal(mergedEn.siteSettings.role, 'Creative Director & Editor');
  assert.ok(mergedEn.pressArchives['medina-shadows']);
  const caGroup = mergedEn.clientGroups.find((g) => g.name === 'Club Africain');
  assert.ok(caGroup?.logos.some((l) => l.id === 'new-studio-logo'));

  const mergedFr = mergePortfolioContent({ entries, language: 'fr', seed });
  assert.equal(mergedFr.films.find((f) => f.id === 'access-denied')?.title, 'Access Denied (Version Longue)');
  assert.equal(mergedFr.films[0].typeLabel, 'Court-métrage');
  assert.equal(mergedFr.resumeByTrack.experience[0].role, 'PRODUCTEUR EXÉCUTIF');
  assert.equal(mergedFr.merch[0].story, 'Histoire veste mise à jour.');
  assert.equal(mergedFr.siteSettings.role, 'Directeur Artistique & Monteur');

  // Admin preview can include unpublished entries
  const adminEn = mergePortfolioContent({
    entries,
    language: 'en',
    seed,
    includeUnpublished: true,
  });
  assert.equal(adminEn.films.some((f) => f.id === 'draft-hidden-project'), true);
});

test('collectPortfolioMediaAssets returns unique sorted local asset paths', () => {
  const assets = collectPortfolioMediaAssets(createSeed());
  assert.ok(assets.length > 30);
  assert.ok(assets.every((path) => path.startsWith('/assets/')));
  assert.equal(new Set(assets).size, assets.length);
});

test('mergePortfolioContent preserves CaseStudy section types and episode fields in French', () => {
  const seed = createSeed();
  const mergedFr = mergePortfolioContent({ entries: [], language: 'fr', seed });
  assert.equal(mergedFr.caseStudies.length, seed.caseStudies.length);
  for (const cs of mergedFr.caseStudies) {
    const rt = estimateCaseStudyReadingTime(cs, 200, 'fr');
    assert.ok(rt.minutes >= 1);
    for (const sec of cs.sections ?? []) {
      assert.ok(sec.type, `missing sec.type for ${cs.id} / ${sec.heading}`);
    }
    for (const ep of cs.chapters?.episodes ?? []) {
      assert.ok(ep.titleMain, `missing ep.titleMain for ${cs.id}`);
    }
  }
  const chaosFr = mergedFr.caseStudies.find((c) => c.id === 'cout-invisible-du-chaos');
  assert.ok(chaosFr);
  assert.equal(chaosFr.name, 'Le coût invisible du chaos');
  assert.equal(chaosFr.urlLabel, 'Lire sur LinkedIn');
  assert.deepEqual(
    chaosFr.sections?.map((s) => s.type),
    ['prose', 'cards', 'list', 'cards', 'list', 'prose']
  );
});
