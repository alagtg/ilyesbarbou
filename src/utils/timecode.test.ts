import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatSmpteTimecode,
  scrubPositionToSeconds,
  getActiveClipAtTime,
  filmMatchesCategory,
  getFilmCategories,
  filterFilmsByCategory,
  filterFilmsByCategoryAndQuery,
  getFilmTagCounts,
  filterFilmsByCategoryAndTags,
  extractFilmSortTimestamp,
  isSportsFilm,
  sortFilmsByDateDesc,
  sortFilmographyByDateDesc,
  sortFilmographyContactSheet,
  wrapFilmstripScrollOffset,
  getFilmographyFormats,
  filterFilmographyByFormat,
  filterFilmographyByFormatAndQuery,
  getEmptySearchStateVariants,
  validateContactInput,
  resolveSectionFromHash,
  buildChronologicalTimeline,
  filterTimelineEntries,
  formatFilmFrameCode,
  stepCyclicIndex,
  formatFolderIndex,
  groupMerchByRack,
  filterCaseStudies,
  resolveMonitorPreviewSection,
  getButtonRingGeometry,
  extractVimeoId,
  extractVimeoHash,
  buildVimeoReelEmbedUrl,
  deduplicateReelUrls,
  normalizePlayableReels,
  normalizeReelVolume,
  resolveEffectiveVolume,
  resolveReelScrollUpdate,
  getNextReelIndex,
  shuffleReels,
  calculateFolderTilt,
  getNavPreviewAlignment,
  shouldInsertNavSeparator,
  estimateCaseStudyReadingTime,
  getSectionNavigationDirection,
  getPageTransitionVariants,
  PAGE_TRANSITION_ENTER_OFFSET_PX,
  PAGE_TRANSITION_EXIT_OFFSET_PX,
  LASS_CURSOR_MARK_URL,
  classifyCursorElementDescriptor,
  getCursorVisualStyle,
  getPortfolioCategoryIconKey,
  resolvePortfolioSearchCloseAction,
  getV1ClipIconKey,
  FILMSTRIP_AUTO_SCROLL_MIN_ITEMS,
  buildFilmstripSlots,
  shouldAutoScrollFilmstrip,
  PRODUCTION_PHASE_ORDER,
  getMilestoneProgressPct,
  getProjectProductionMilestones,
  getCaseStudyProductionMilestones,
  getWorkspaceModes,
  resolveWorkspaceModeForViewport,
  getNlePlaybackRate,
  PORTFOLIO_CARD_STAGGER_STEP_SEC,
  PORTFOLIO_CARD_STAGGER_MAX_DELAY_SEC,
  getPortfolioCardStaggerDelay,
  getPortfolioGridVariants,
  getPortfolioCardVariants,
  getPortfolioThumbnailHoverMotion,
  formatPortfolioCardProductionClient,
  PORTFOLIO_THUMBNAIL_HOVER_SCALE,
  PORTFOLIO_CARD_HOVER_LIFT_PX,
  calculateScrollProgress,
  LEGAL_LINKS,
  getLegalDocument,
  SECTION_LOADING_SPINNER_DELAY_MS,
  shouldShowSectionLoadingSpinner,
  getPhotoAlbumById,
  findSelectedPhotoAlbum,
  resolvePolaroidAlbumSelection,
  formatPhotoFrameLabel,
  DEFAULT_LAZY_IMAGE_ROOT_MARGIN,
  resolveLazyImageSrc,
  getLazyImageLoadState,
  resolvePhotoPlaceholderSrc,
  resolveFilmographyExternalLink,
  shouldBlockImageContextMenu,
  shouldBlockImageDrag,
  shouldPreventPhotoDownloadShortcut,
  PORTFOLIO_SECTION_ORDER,
  SECRET_ADMIN_SLUG,
  resolveSecretAdminRoute,
  findSecretPressArchiveByHash,
  HOME_TUTORIAL_STORAGE_KEY,
  HOME_TUTORIAL_STEP_IDS,
  shouldShowHomeTutorialOnMount,
  persistHomeTutorialDismissed,
  stepHomeTutorialIndex,
  getHomeTutorialTargetTestIds,
  resolveFilmographyLaurelImages,
} from './timecode';
import { PHOTO_BLUR_PLACEHOLDERS } from '../data/photoPlaceholders';
import {
  BIOGRAPHY_DOSSIER,
  CASE_STUDIES,
  CERTIFICATION_LIST,
  CLIENT_GROUPS,
  CLIENT_LOGOS,
  CREATIVE_FEATURES,
  DESKTOP_WALLPAPER_URL,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  FILMOGRAPHY_ITEMS,
  FILMS,
  INTERNSHIP_LIST,
  MERCH_ITEMS,
  PHOTO_ALBUMS,
  PORTFOLIO_FOLDER_LABEL,
  REELS_VIDEOS,
  SECRET_PRESS_ARCHIVES,
  SOCIAL_LINKS,
  TEACHING_LIST,
  TIMELINE_CLIPS,
  TIMELINE_DURATION_SEC,
  VOLUNTEERING_LIST,
} from '../data/portfolioData';

test('formatSmpteTimecode formats 25fps timecode with 01h offset', () => {
  assert.equal(formatSmpteTimecode(0), '01:00:00:00');
  assert.equal(formatSmpteTimecode(1.5), '01:00:01:12');
  assert.equal(formatSmpteTimecode(65.04), '01:01:05:01');
  assert.equal(formatSmpteTimecode(-5), '01:00:00:00');
});

test('scrubPositionToSeconds clamps within track bounds', () => {
  const secStart = scrubPositionToSeconds(40, 0, 1050, 24);
  assert.equal(secStart, 0);

  const secMid = scrubPositionToSeconds(542, 0, 1050, 24);
  assert.ok(Math.abs(secMid - 12) < 0.1);

  const secBeyond = scrubPositionToSeconds(1500, 0, 1050, 24);
  assert.ok(secBeyond < 24 && secBeyond > 23.9);
});

test('getActiveClipAtTime resolves all V1 menu clips cleanly without A2', () => {
  assert.equal(
    TIMELINE_CLIPS.some((c) => (c.track as string) === 'A2'),
    false
  );

  // 5% of 24s = 1.2s -> Portfolio
  const portfolio = getActiveClipAtTime(1.2, TIMELINE_DURATION_SEC, TIMELINE_CLIPS);
  assert.equal(portfolio?.label, 'Portfolio');

  // 30% of 24s = 7.2s -> Projects Overviews
  const overviews = getActiveClipAtTime(7.2, TIMELINE_DURATION_SEC, TIMELINE_CLIPS);
  assert.equal(overviews?.label, 'Projects Overviews');

  // 95% of 24s = 22.8s -> Contact
  const contact = getActiveClipAtTime(22.8, TIMELINE_DURATION_SEC, TIMELINE_CLIPS);
  assert.equal(contact?.label, 'Contact');
});

test('filterFilmsByCategory and filterFilmographyByFormat return expected subsets', () => {
  const cats = getFilmCategories(FILMS);
  assert.equal(cats[0], 'All');
  assert.ok(cats.includes('Cinema'));

  const cinema = filterFilmsByCategory(FILMS, 'Cinema');
  assert.equal(cinema.length, 11);
  assert.ok(cinema.every((f) => filmMatchesCategory(f, 'Cinema')));
  assert.ok(cinema.some((f) => f.id === 'el-hess'));
  assert.ok(cinema.some((f) => f.id === 'access-denied-feedbacks'));
  assert.ok(filterFilmsByCategory(FILMS, 'Culture').some((f) => f.id === 'access-denied-feedbacks'));

  const culture = filterFilmsByCategory(FILMS, 'Culture');
  const sports = filterFilmsByCategory(FILMS, 'Sports');
  for (const symId of ['ca-symphony', 'ca-symphony-vol2', 'ca-symphony-vol3']) {
    assert.ok(culture.some((f) => f.id === symId), `${symId} should appear in Culture`);
    assert.ok(sports.some((f) => f.id === symId), `${symId} should appear in Sports`);
    assert.equal(
      FILMS.filter((f) => f.id === symId).length,
      1,
      `${symId} should appear exactly once in All`
    );
  }
  assert.deepEqual(cats, [
    'All',
    'TV Series',
    'Art',
    'Culture',
    'Cinema',
    'TV Show',
    'Sports',
    'Tech',
    'Fashion',
    'Music',
  ]);

  const formats = getFilmographyFormats(FILMOGRAPHY_ITEMS);
  assert.equal(formats[0], 'All');
  assert.ok(formats.includes('Short Fiction'));
  assert.ok(formats.includes('Documentary'));
  assert.ok(formats.includes('Short Documentary'));

  const docs = filterFilmographyByFormat(FILMOGRAPHY_ITEMS, 'Documentary');
  assert.equal(docs.length, 1);
  assert.equal(docs[0].id, 'filmo-access-denied');
  assert.equal(docs[0].typeLabel, 'Documentary');

  const shortDocs = filterFilmographyByFormat(FILMOGRAPHY_ITEMS, 'Short Documentary');
  assert.equal(shortDocs.length, 2);
  assert.deepEqual(
    shortDocs.map((d) => d.id),
    ['filmo-between-planes', 'filmo-merdum']
  );
});

test('validateContactInput validates name, email, and message', () => {
  const bad = validateContactInput({ name: '', email: 'invalid', message: 'hi' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.message);

  const good = validateContactInput({
    name: 'Samir',
    email: 'samir@studio.tn',
    message: 'Looking for a documentary editor for a feature project.',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('resolveSectionFromHash resolves all new and legacy hashes accurately', () => {
  assert.equal(resolveSectionFromHash(''), 'home');
  assert.equal(resolveSectionFromHash('#portfolio'), 'portfolio');
  assert.equal(resolveSectionFromHash('#work'), 'portfolio');
  assert.equal(resolveSectionFromHash('#filmography'), 'filmography');
  assert.equal(resolveSectionFromHash('#overviews'), 'overviews');
  assert.equal(resolveSectionFromHash('#cases'), 'overviews');
  assert.equal(resolveSectionFromHash('#resume'), 'resume');
  assert.equal(resolveSectionFromHash('#mobile-photography'), 'mobile-photography');
  assert.equal(resolveSectionFromHash('#photography'), 'mobile-photography');
  assert.equal(resolveSectionFromHash('#albums'), 'mobile-photography');
  assert.equal(resolveSectionFromHash('#lass-se'), 'lass-se');
  assert.equal(resolveSectionFromHash('#merch'), 'lass-se');
  assert.equal(resolveSectionFromHash('#features'), 'features');
  assert.equal(resolveSectionFromHash('#skills'), 'features');
  assert.equal(resolveSectionFromHash('#clients'), 'clients');
  assert.equal(resolveSectionFromHash('#contact'), 'contact');
  assert.equal(resolveSectionFromHash('#unknown'), 'home');
});

test('buildChronologicalTimeline merges tracks newest-first and verifies logos & features', () => {
  const all = buildChronologicalTimeline({
    experience: EXPERIENCE_LIST,
    education: EDUCATION_LIST,
    internship: INTERNSHIP_LIST,
    teaching: TEACHING_LIST,
    volunteering: VOLUNTEERING_LIST,
    certification: CERTIFICATION_LIST,
  });
  assert.equal(all.length, 32);
  assert.equal(all[0].role, 'Video Editor & Creative Director');
  assert.equal(all[0].period, 'December 2026 - now');
  assert.equal(all[all.length - 1].period, '2013 - 2017');

  const expOnly = filterTimelineEntries(all, 'experience');
  assert.equal(expOnly.length, 7);

  const internOnly = filterTimelineEntries(all, 'internship');
  assert.equal(internOnly.length, 8);
  assert.ok(internOnly.some((i) => i.org === 'Tunisian Poetry House' && i.period === 'March 2020'));

  const eduOnly = filterTimelineEntries(all, 'education');
  assert.equal(eduOnly.length, 4);
  assert.ok(eduOnly.every((e) => e.track === 'education'));
  assert.ok(eduOnly.every((e) => typeof e.description === 'string' && e.description.length > 0));
  assert.ok(eduOnly.some((e) => e.role.includes('HIGH SCHOOL DIPLOMA')));
  assert.ok(eduOnly.some((e) => e.link?.label === 'Show Certification'));

  const certOnly = filterTimelineEntries(all, 'certification');
  assert.equal(certOnly.length, 7);
  assert.equal(certOnly.filter((c) => Boolean(c.link)).length, 3);
  assert.equal(certOnly[0].period, 'June 2026');
  assert.equal(certOnly[0].org, 'Représentation de l’OIF pour l’Afrique du Nord');
  assert.equal(certOnly[0].link?.label, 'Show Source');
  assert.equal(certOnly[0].link?.url, 'https://lnkd.in/p/dcvQrauh');

  const teachOnly = filterTimelineEntries(all, 'teaching');
  assert.equal(teachOnly.length, 2);
  assert.equal(teachOnly[0].period, 'April 2026');
  assert.equal(teachOnly[0].role, 'Cinematic Storytelling and Narrative Architecture');
  assert.ok(teachOnly[0].org.includes('Climate Voice Program'));
  assert.equal(teachOnly[1].period, 'November 2024');
  assert.equal(teachOnly[1].org, 'Centre Elife Djerba');
  assert.ok(teachOnly[1].role.includes("Les bases du montage vidéo"));

  const volOnly = filterTimelineEntries(all, 'volunteering');
  assert.equal(volOnly.length, 4);
  assert.equal(volOnly.filter((v) => Boolean(v.link)).length, 3);

  assert.equal(CLIENT_LOGOS.length, 44);
  const lionsmane = CLIENT_LOGOS.find((l) => l.id === 'other-6');
  assert.ok(lionsmane);
  assert.equal(lionsmane.name, 'Lionsmane Capital');
  assert.equal(lionsmane.group, 'Other');
  assert.equal(lionsmane.src, '/assets/aistudio/logo__other__6-lionsmane.png');
  const ichIfi = CLIENT_LOGOS.find((l) => l.id === 'other-7');
  assert.ok(ichIfi);
  assert.equal(ichIfi.name, 'ICH-IFI Tunisia');
  assert.equal(ichIfi.group, 'Other');
  assert.equal(ichIfi.src, '/assets/aistudio/logo__other__7-ich-ifi.png');
  const ibnArafa = CLIENT_LOGOS.find((l) => l.id === 'other-8');
  assert.ok(ibnArafa);
  assert.equal(ibnArafa.name, 'Lycée Ibn Arafa');
  assert.equal(ibnArafa.group, 'Other');
  assert.equal(ibnArafa.src, '/assets/aistudio/logo__other__8-lycee-ibn-arafa.png');
  const otherGroup = CLIENT_GROUPS.find((g) => g.name === 'Other');
  assert.ok(otherGroup?.partners.includes('Lionsmane Capital'));
  assert.ok(otherGroup?.logos.some((l) => l.id === 'other-6'));
  assert.ok(otherGroup?.partners.includes('ICH-IFI Tunisia'));
  assert.ok(otherGroup?.logos.some((l) => l.id === 'other-7'));
  assert.ok(otherGroup?.partners.includes('Lycée Ibn Arafa'));
  assert.ok(otherGroup?.logos.some((l) => l.id === 'other-8'));
  const tunisna = CLIENT_LOGOS.find((l) => l.id === 'tunisna');
  assert.ok(tunisna);
  assert.equal(tunisna.name, 'Tunisna TV');
  assert.equal(tunisna.group, 'Pulse Prod');
  assert.equal(tunisna.src, '/assets/aistudio/logo__pulse__tunisna.png');
  const pulseGroup = CLIENT_GROUPS.find((g) => g.name === 'Pulse Prod');
  assert.ok(pulseGroup?.partners.includes('Tunisna TV'));
  assert.ok(pulseGroup?.logos.some((l) => l.id === 'tunisna'));
  const caGroup = CLIENT_GROUPS.find((g) => g.name === 'Club Africain');
  assert.ok(caGroup);
  assert.equal(caGroup.logos.length, 11);
  for (const [id, name, src] of [
    ['ca-all4one', 'All4One', '/assets/aistudio/logo__ca__all4one.png'],
    ['ca-jamia', 'Jamia', '/assets/aistudio/logo__ca__jamia.png'],
    ['ca-jii', 'JII', '/assets/aistudio/logo__ca__jii.png'],
  ]) {
    const entry = CLIENT_LOGOS.find((l) => l.id === id);
    assert.ok(entry);
    assert.equal(entry.name, name);
    assert.equal(entry.group, 'Club Africain');
    assert.equal(entry.src, src);
    assert.ok(caGroup.logos.some((l) => l.id === id));
  }
  const brikaGroup = CLIENT_GROUPS.find((g) => g.name === 'Brika Agency');
  const oceanGroup = CLIENT_GROUPS.find((g) => g.name === 'Ocean Studio');
  assert.ok(brikaGroup?.partners.includes('BYD'));
  assert.ok(brikaGroup?.logos.some((l) => l.name === 'BYD' && l.group === 'Brika Agency'));
  assert.ok(!oceanGroup?.partners.includes('BYD'));
  assert.ok(!oceanGroup?.logos.some((l) => l.name === 'BYD'));
  const artGroup = CLIENT_GROUPS.find((g) => g.name === 'Art’Coolique Studios');
  assert.ok(artGroup);
  assert.equal(artGroup.logos.length, 3);
  assert.ok(artGroup.logos.some((l) => l.id === 'artcoolique-torino' && l.src === '/assets/aistudio/logo__artcoolique__grillades-torino.png'));
  assert.ok(artGroup.logos.some((l) => l.id === 'artcoolique-sesame' && l.src === '/assets/aistudio/logo__artcoolique__sesame.png'));
  assert.deepEqual(
    CREATIVE_FEATURES.map((f) => f.title),
    ['Video Editing', 'Graphic Design', 'Creative Direction', 'Community Management']
  );
});

test('every portfolio film has embedded player URL and fiche metadata', () => {
  assert.equal(FILMS.length, 41);
  assert.ok(
    FILMS.some(
      (f) =>
        f.id === 'el-hess' &&
        f.title === "It's All About" &&
        f.category === 'Cinema' &&
        f.typeLabel === 'Cinema · Trailer' &&
        f.year === '2022' &&
        f.production === 'Iris Production' &&
        f.clientName === 'Artify' &&
        f.image === '/assets/aistudio/el_hess_00489837.webp' &&
        f.embedUrl.includes('807263296923603') &&
        f.url === 'https://artify.tn/fr/media/629e10286d295f69a8ca3f32/el-hess' &&
        f.watchUrl === 'https://artify.tn/fr/media/629e10286d295f69a8ca3f32/el-hess' &&
        f.sourceLabel === 'Watch on Artify'
    )
  );
  assert.ok(
    FILMS.some(
      (f) =>
        f.id === 'joujma-denya-lia' &&
        f.title === 'Joujma & Denya - LIA' &&
        f.category === 'Music' &&
        f.typeLabel === 'Music · Graphic Design' &&
        f.year === '2020' &&
        f.production === 'Lycée Ibn Arafa Djerba' &&
        f.clientName === 'Lycée Ibn Arafa BAC21' &&
        f.image === '/assets/aistudio/lia_6df71bc5.webp' &&
        f.embedUrl.includes('bS4WL7-TYUI') &&
        f.url === 'https://www.youtube.com/watch?v=bS4WL7-TYUI'
    )
  );
  assert.ok(
    FILMS.some(
      (f) =>
        f.id === 'chikha-fi-ryousna-ltd' &&
        f.title === 'Chikha Fi Ryousna - LTD' &&
        f.category === 'Music' &&
        f.typeLabel === 'Music · Graphic Design' &&
        f.year === '2020' &&
        f.production === 'Lycée Technique Djerba' &&
        f.clientName === 'Lycée Technique Djerba BAC21' &&
        f.image === '/assets/aistudio/ltd_eb9a0c50.webp' &&
        f.embedUrl.includes('EJZHMliyEh0') &&
        f.url === 'https://www.youtube.com/watch?v=EJZHMliyEh0'
    )
  );
  assert.ok(FILMS.some((f) => f.id === 'terba7-trawa7' && f.category === 'TV Show'));
  assert.ok(FILMS.some((f) => f.id === 'lefri9i-podcast-ep6' && f.category === 'Sports'));
  assert.ok(FILMS.some((f) => f.id === 'ca-passeports-ad' && f.category === 'Sports'));
  assert.ok(
    FILMS.some(
      (f) =>
        f.id === 'reportage-boutique-lefri9i' &&
        f.category === 'Sports' &&
        f.embedUrl.includes('1252231131?h=83c614d2a8')
    )
  );
  for (const [id, needle] of [
    ['boutique-lefri9i', '1252225147?h=4927efa929'],
    ['ca-5th-basketball-aftermovie', '1240523578?h=a758433874'],
    ['nader-ghandri-message', '1251856695?h=c3523f40cc'],
    ['recru-seidu', '1252231495?h=8b22686008'],
    ['ca-vs-aqs-aftermovie', '1240585140'],
    ['win-nutrition-ca', '1246854433'],
    ['ca-home-jersey-djerba-2026', '1251851494'],
  ]) {
    assert.ok(
      FILMS.some((f) => f.id === id && f.category === 'Sports' && f.embedUrl.includes(needle)),
      `missing Sports entry ${id}`
    );
  }
  assert.ok(FILMS.some((f) => f.id === 'ca-symphony-vol2' && f.category === 'Culture'));
  assert.ok(FILMS.some((f) => f.id === 'ca-symphony-vol3' && f.category === 'Culture'));
  assert.ok(
    FILMS.some(
      (f) =>
        f.id === 'gourbi-nidhal-yahyaoui' &&
        filmMatchesCategory(f, 'Culture') &&
        filmMatchesCategory(f, 'Music') &&
        f.typeLabel === 'Culture · Music · Concert' &&
        f.embedUrl.includes('1252267825?h=7eeaa6587c')
    )
  );
  assert.ok(
    FILMS.some(
      (f) =>
        f.id === 'access-denied-feedbacks' &&
        filmMatchesCategory(f, 'Culture') &&
        filmMatchesCategory(f, 'Cinema') &&
        f.embedUrl.includes('1252260708?h=3903540b13')
    )
  );
  assert.equal(
    FILMS.filter((f) => f.id === 'access-denied-feedbacks').length,
    1
  );
  assert.ok(
    FILMS.some(
      (f) => f.id === 'les-buveurs-teaser' && f.category === 'Cinema' && f.typeLabel === 'Cinema · Trailer'
    )
  );
  assert.ok(
    FILMS.some(
      (f) => f.id === 'amel-teaser' && f.category === 'Cinema' && f.typeLabel === 'Cinema · Trailer'
    )
  );
  assert.ok(
    FILMS.some(
      (f) =>
        f.id === 'as-long-as-we-still-dream-trailer' &&
        f.category === 'Cinema' &&
        f.typeLabel === 'Cinema · Trailer' &&
        f.embedUrl.includes('1252261090')
    )
  );
  for (const film of FILMS) {
    assert.ok(film.embedUrl.startsWith('https://'), `missing embedUrl on ${film.id}`);
    assert.ok(film.typeLabel.length > 0, `missing typeLabel on ${film.id}`);
    assert.ok(film.title.length > 0, `missing title on ${film.id}`);
    assert.ok(film.backstory.length > 0, `missing backstory on ${film.id}`);
    assert.ok(film.production.length > 0, `missing production on ${film.id}`);
    assert.ok(film.clientName.length > 0, `missing clientName on ${film.id}`);
  }
});

test('formatFilmFrameCode and stepCyclicIndex handle wrapping cleanly', () => {
  assert.equal(formatFilmFrameCode(0), '01A');
  assert.equal(formatFilmFrameCode(11), '12A');
  assert.equal(formatFilmFrameCode(-1), '01A');

  assert.equal(stepCyclicIndex(0, -1, 12), 11);
  assert.equal(stepCyclicIndex(11, 1, 12), 0);
  assert.equal(stepCyclicIndex(3, 1, 12), 4);
  assert.equal(stepCyclicIndex(0, 1, 0), 0);
});

test('CASE_STUDIES contains the 6 project overviews adapted to the site palette', () => {
  assert.deepEqual(
    CASE_STUDIES.map((cs) => cs.id),
    ['ca-symphony', 'all4one', 'digital-explosion', 'saber-yahki', 'cout-invisible-du-chaos', 'tv-vs-cinema']
  );
  for (const cs of CASE_STUDIES) {
    assert.equal(cs.accent, '#ba956e');
    assert.ok(Boolean(cs.image?.startsWith('/assets/')), `invalid cover path on ${cs.id}`);
    assert.ok(cs.tiles && cs.tiles.length >= 4, `missing summary tiles on ${cs.id}`);
  }
});

test('formatFolderIndex and groupMerchByRack structure folders and garment rails', () => {
  assert.equal(formatFolderIndex(0), 'Folder 01');
  assert.equal(formatFolderIndex(3), 'Folder 04');

  const allRacks = groupMerchByRack(MERCH_ITEMS, 'All');
  assert.equal(allRacks.length, 2);
  assert.equal(allRacks[0].items.length, 3);
  assert.equal(allRacks[1].items.length, 3);

  const sweatOnly = groupMerchByRack(MERCH_ITEMS, 'Sweatshirt');
  assert.equal(sweatOnly.length, 1);
  assert.ok(sweatOnly[0].items.every((i) => i.type === 'Sweatshirt'));
});

test('filterCaseStudies filters dossiers in real-time by title or client name', () => {
  assert.equal(filterCaseStudies(CASE_STUDIES, '').length, 6);
  assert.equal(filterCaseStudies(CASE_STUDIES, '   ').length, 6);

  const byTitle = filterCaseStudies(CASE_STUDIES, 'all4one');
  assert.deepEqual(
    byTitle.map((s) => s.id),
    ['all4one']
  );

  const bySaber = filterCaseStudies(CASE_STUDIES, 'Saber');
  assert.deepEqual(
    bySaber.map((s) => s.id),
    ['saber-yahki']
  );

  const byEsac = filterCaseStudies(CASE_STUDIES, 'ESAC');
  assert.deepEqual(
    byEsac.map((s) => s.id),
    ['saber-yahki']
  );

  const byAttessia = filterCaseStudies(CASE_STUDIES, 'Attessia');
  assert.deepEqual(
    byAttessia.map((s) => s.id),
    ['tv-vs-cinema']
  );

  const byIris = filterCaseStudies(CASE_STUDIES, 'Iris Production');
  assert.deepEqual(
    byIris.map((s) => s.id),
    ['tv-vs-cinema']
  );

  const byClientSocios = filterCaseStudies(CASE_STUDIES, 'Socios');
  assert.deepEqual(
    byClientSocios.map((s) => s.id),
    ['ca-symphony']
  );

  const byClientCA = filterCaseStudies(CASE_STUDIES, 'Club Africain');
  assert.equal(byClientCA.length, 4);

  const none = filterCaseStudies(CASE_STUDIES, 'nonexistent-client-xyz');
  assert.equal(none.length, 0);
});

test('resolveMonitorPreviewSection maps every V1 timeline clip to its matching page preview', () => {
  const expected: Record<string, string> = {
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

  for (const clip of TIMELINE_CLIPS.filter((c) => c.track === 'V1')) {
    assert.equal(
      resolveMonitorPreviewSection(clip.id, TIMELINE_CLIPS),
      expected[clip.id],
      `mismatch for ${clip.id}`
    );
  }
  assert.equal(resolveMonitorPreviewSection('unknown-id', TIMELINE_CLIPS), 'portfolio');
});

test('getButtonRingGeometry computes safe SVG perimeter coordinates for back button', () => {
  const rect = getButtonRingGeometry(200, 36, 2);
  assert.equal(rect.viewBoxWidth, 200);
  assert.equal(rect.viewBoxHeight, 36);
  assert.equal(rect.x, 1);
  assert.equal(rect.y, 1);
  assert.equal(rect.rectWidth, 198);
  assert.equal(rect.rectHeight, 34);
  assert.equal(rect.rx, 7);

  const fallback = getButtonRingGeometry(0, -10, 2);
  assert.equal(fallback.viewBoxWidth, 196);
  assert.equal(fallback.viewBoxHeight, 36);
});

test('Vimeo Reels helpers extract IDs, hashes, build chromeless embeds, filter broken links, prevent scroll bounce, and shuffle cleanly', () => {
  assert.equal(extractVimeoId('https://vimeo.com/1246854433?share=copy'), '1246854433');
  assert.equal(extractVimeoId('https://vimeo.com/1252260710/e132ee02e1?share=copy'), '1252260710');
  assert.equal(extractVimeoHash('https://vimeo.com/1246854433?share=copy'), null);
  assert.equal(extractVimeoHash('https://vimeo.com/1252260710/e132ee02e1?share=copy'), 'e132ee02e1');
  assert.equal(
    buildVimeoReelEmbedUrl('https://vimeo.com/1246854433?share=copy'),
    'https://player.vimeo.com/video/1246854433?controls=0&loop=0&title=0&byline=0&portrait=0&badge=0&autopause=0&playsinline=1&player_id=0&app_id=58479&dnt=1'
  );
  assert.equal(
    buildVimeoReelEmbedUrl('https://vimeo.com/1252260710/e132ee02e1?share=copy'),
    'https://player.vimeo.com/video/1252260710?h=e132ee02e1&controls=0&loop=0&title=0&byline=0&portrait=0&badge=0&autopause=0&playsinline=1&player_id=0&app_id=58479&dnt=1'
  );

  assert.equal(normalizeReelVolume(-0.4), 0);
  assert.equal(normalizeReelVolume(1.7), 1);
  assert.equal(normalizeReelVolume(0.654), 0.65);
  assert.equal(resolveEffectiveVolume(0.8, true), 0);
  assert.equal(resolveEffectiveVolume(0.8, false), 0.8);

  assert.equal(getNextReelIndex(0, 20), 1);
  assert.equal(getNextReelIndex(19, 20), 0);

  const deduped = deduplicateReelUrls([
    'https://vimeo.com/1246854433?share=copy',
    'https://vimeo.com/1246880622?share=copy',
    'https://vimeo.com/1246854433?share=copy',
  ]);
  assert.equal(deduped.length, 2);

  // Shuffle preserves all items non-destructively and produces deterministic permutation with seeded RNG
  let seed = 42;
  const seededRng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const shuffled = shuffleReels(REELS_VIDEOS, seededRng);
  assert.equal(shuffled.length, REELS_VIDEOS.length);
  assert.deepEqual(
    [...shuffled.map((r) => r.vimeoId)].sort(),
    [...REELS_VIDEOS.map((r) => r.vimeoId)].sort()
  );
  assert.notDeepEqual(
    shuffled.map((r) => r.vimeoId),
    REELS_VIDEOS.map((r) => r.vimeoId)
  );

  assert.equal(REELS_VIDEOS.length, 20);
  assert.equal(new Set(REELS_VIDEOS.map((r) => r.vimeoId)).size, 20);
  const expectedIds = [
    // 10 public embeddable reels
    '1246854433',
    '1246880622',
    '1245813676',
    '1240400685',
    '1240543202',
    '1240523660',
    '1240614065',
    '1240610750',
    '1240585140',
    '1240380082',
    // 10 recent reels (unlisted hashes preserved + 2026 jersey reveal)
    '1252260710',
    '1252260709',
    '1252184283',
    '1252163798',
    '1252163984',
    '1251901012',
    '1251901790',
    '1251901943',
    '1252232105',
    '1251851494',
  ];
  for (const id of expectedIds) {
    assert.ok(REELS_VIDEOS.some((r) => r.vimeoId === id), `missing reel ${id}`);
  }
  const unlistedReel = REELS_VIDEOS.find((r) => r.vimeoId === '1252260710');
  assert.ok(unlistedReel?.embedUrl.includes('h=e132ee02e1&'));
  for (const reel of REELS_VIDEOS) {
    assert.ok(reel.embedUrl.startsWith('https://player.vimeo.com/video/'));
    assert.ok(reel.embedUrl.includes('controls=0'));
    assert.ok(reel.embedUrl.includes('loop=0'));
    assert.ok(reel.embedUrl.includes('autopause=0'));
    assert.ok(reel.embedUrl.includes('app_id=58479'));
    assert.ok(reel.shareUrl.startsWith('https://vimeo.com/'));
  }

  // normalizePlayableReels drops unembeddable IDs from stale CMS entries and upgrades embed params
  const normalized = normalizePlayableReels([
    ...REELS_VIDEOS,
    {
      id: 'reel-1240590358',
      vimeoId: '1240590358',
      title: 'Broken 10',
      shareUrl: 'https://vimeo.com/1240590358?share=copy',
      embedUrl: 'https://player.vimeo.com/video/1240590358',
    },
    {
      id: 'reel-custom',
      vimeoId: '980019231',
      title: 'CMS Custom Reel',
      shareUrl: 'https://vimeo.com/980019231?share=copy',
      embedUrl: 'https://player.vimeo.com/video/980019231',
    },
  ]);
  assert.equal(normalized.some((r) => r.vimeoId === '1240590358'), false);
  const custom = normalized.find((r) => r.vimeoId === '980019231');
  assert.ok(custom?.embedUrl.includes('autopause=0'));
  assert.ok(custom?.embedUrl.includes('controls=0'));

  // resolveReelScrollUpdate ignores intermediate scroll positions during smooth programmatic scroll
  const midScroll = resolveReelScrollUpdate(
    120,
    600,
    20,
    5,
    { targetIndex: 5, targetTop: 3000, expiresAt: 2000 },
    1000
  );
  assert.deepEqual(midScroll, { nextIndex: 5, reachedTarget: false });

  const settledScroll = resolveReelScrollUpdate(
    2996,
    600,
    20,
    5,
    { targetIndex: 5, targetTop: 3000, expiresAt: 2000 },
    1000
  );
  assert.deepEqual(settledScroll, { nextIndex: 5, reachedTarget: true });

  const manualScroll = resolveReelScrollUpdate(1210, 600, 20, 1, null, 1000);
  assert.deepEqual(manualScroll, { nextIndex: 2, reachedTarget: true });
});

test('calculateFolderTilt returns accurate 3D tilt angles and clamps edge inputs', () => {
  const rect = { left: 100, top: 200, width: 400, height: 300 };

  // Center pointer yields zero tilt and centered glare
  assert.deepEqual(calculateFolderTilt(300, 350, rect, 7), {
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
  });

  // Top-left corner tilts smoothly toward top-left
  assert.deepEqual(calculateFolderTilt(100, 200, rect, 7), {
    rotateX: 7,
    rotateY: -7,
    glareX: 0,
    glareY: 0,
  });

  // Out-of-bounds bottom-right clamps cleanly
  assert.deepEqual(calculateFolderTilt(999, 999, rect, 7), {
    rotateX: -7,
    rotateY: 7,
    glareX: 100,
    glareY: 100,
  });

  // Zero-sized rect falls back safely without NaN
  assert.deepEqual(calculateFolderTilt(100, 200, { left: 0, top: 0, width: 0, height: 0 }), {
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
  });
});

test('getNavPreviewAlignment keeps edge nav hover tooltips within viewport bounds', () => {
  assert.equal(getNavPreviewAlignment(0, 8), 'left');
  assert.equal(getNavPreviewAlignment(1, 8), 'left');
  assert.equal(getNavPreviewAlignment(2, 8), 'center');
  assert.equal(getNavPreviewAlignment(4, 8), 'center');
  assert.equal(getNavPreviewAlignment(6, 8), 'right');
  assert.equal(getNavPreviewAlignment(7, 8), 'right');
  assert.equal(getNavPreviewAlignment(0, 1), 'center');
});

test('SOCIAL_LINKS includes LinkedIn, Vimeo, YouTube, IMDb, Instagram, and Facebook', () => {
  assert.deepEqual(
    SOCIAL_LINKS.map((s) => s.id),
    ['linkedin', 'vimeo', 'youtube', 'imdb', 'instagram', 'facebook']
  );
  assert.equal(
    SOCIAL_LINKS.find((s) => s.id === 'imdb')?.url,
    'https://www.imdb.com/name/nm16476945/'
  );
  assert.equal(
    SOCIAL_LINKS.find((s) => s.id === 'instagram')?.url,
    'https://www.instagram.com/lass_display/'
  );
  assert.equal(
    SOCIAL_LINKS.find((s) => s.id === 'facebook')?.url,
    'https://www.facebook.com/ilyesbarboudotcom/'
  );
});

test('BIOGRAPHY_DOSSIER is kept isolated from public CASE_STUDIES and matches site palette', () => {
  assert.equal(CASE_STUDIES.some((cs) => cs.id === BIOGRAPHY_DOSSIER.id), false);
  assert.equal(BIOGRAPHY_DOSSIER.id, 'bio-ilyes-barbou');
  assert.equal(BIOGRAPHY_DOSSIER.accent, '#ba956e');
  assert.equal(BIOGRAPHY_DOSSIER.tagline, 'Film Editor & Creative Producer');
  assert.ok(BIOGRAPHY_DOSSIER.intro.some((p) => p.includes('Djerba')));
  assert.ok(BIOGRAPHY_DOSSIER.sections && BIOGRAPHY_DOSSIER.sections.length === 7);
  assert.equal(BIOGRAPHY_DOSSIER.sections[3].bullets?.length, 5);
  assert.ok(estimateCaseStudyReadingTime(BIOGRAPHY_DOSSIER).minutes >= 4);
});

test('Closed desktop wallpaper asset and folder label match portfolio shortcut', () => {
  assert.equal(DESKTOP_WALLPAPER_URL, '/assets/aistudio/image_5834a72a.png');
  assert.equal(PORTFOLIO_FOLDER_LABEL, 'Home Page');
});

test('shouldInsertNavSeparator places dividers cleanly at group boundaries', () => {
  const groups = ['work', 'work', 'work', 'profile', 'profile', 'profile', 'profile', 'contact'] as const;
  assert.equal(shouldInsertNavSeparator(groups, 0), false);
  assert.equal(shouldInsertNavSeparator(groups, 1), false);
  assert.equal(shouldInsertNavSeparator(groups, 2), false);
  assert.equal(shouldInsertNavSeparator(groups, 3), true);
  assert.equal(shouldInsertNavSeparator(groups, 4), false);
  assert.equal(shouldInsertNavSeparator(groups, 7), true);
  assert.equal(shouldInsertNavSeparator(groups, 8), false);
});

test('estimateCaseStudyReadingTime computes accurate reading durations for all dossiers', () => {
  for (const cs of CASE_STUDIES) {
    const res = estimateCaseStudyReadingTime(cs);
    assert.ok(res.wordCount > 100, `expected >100 words for ${cs.id}`);
    assert.ok(res.minutes >= 2, `expected >=2 min read for ${cs.id}`);
    assert.equal(res.label, `${res.minutes} min read`);
  }

  const tinyStudy = estimateCaseStudyReadingTime({
    id: 'tiny',
    name: 'Brief',
    accent: '#ba956e',
    kicker: 'Overview',
    headlineHtml: 'Short <em>note</em>',
    tagline: 'Quick summary',
    meta: [['Client', 'Studio']],
    intro: ['Just a single sentence.'],
  });
  assert.equal(tinyStudy.minutes, 1);
  assert.equal(tinyStudy.label, '1 min read');
});

test('getFilmTagCounts and filterFilmsByCategoryAndTags filter Portfolio credits by tags', () => {
  const tagCounts = getFilmTagCounts(FILMS);
  const tagNames = tagCounts.map((t) => t.tag);
  assert.ok(tagNames.includes('Commercial'));
  assert.ok(tagNames.includes('Documentary'));
  assert.ok(tagNames.includes('Motion Design'));

  const commercials = filterFilmsByCategoryAndTags(FILMS, 'All', ['Commercial']);
  assert.equal(commercials.length, 11);
  assert.ok(commercials.some((f) => f.id === 'handball-jersey'));
  assert.ok(commercials.some((f) => f.id === 'bag-of-bones'));
  assert.ok(commercials.some((f) => f.id === 'ca-passeports-ad'));
  assert.ok(commercials.some((f) => f.id === 'ca-home-jersey-djerba-2026'));

  const docs = filterFilmsByCategoryAndTags(FILMS, 'All', ['Documentary']);
  assert.equal(docs.length, 9);
  assert.ok(docs.some((f) => f.id === 'access-denied'));
  assert.ok(docs.some((f) => f.id === 'access-denied-feedbacks'));
  assert.ok(docs.some((f) => f.id === 'reportage-boutique-lefri9i'));
  assert.ok(docs.some((f) => f.id === 'nader-ghandri-message'));
  assert.ok(docs.some((f) => f.id === 'ca-symphony'));
  assert.ok(docs.some((f) => f.id === 'ca-symphony-vol2'));
  assert.ok(docs.some((f) => f.id === 'ca-symphony-vol3'));

  const motionSports = filterFilmsByCategoryAndTags(FILMS, 'Sports', ['Motion Design']);
  assert.deepEqual(
    motionSports.map((f) => f.id),
    ['live-streaming-intro']
  );

  assert.ok(tagNames.includes('Graphic Design'));

  const unionDocsAndMotion = filterFilmsByCategoryAndTags(FILMS, 'All', [
    'Documentary',
    'Motion Design',
  ]);
  assert.equal(unionDocsAndMotion.length, 11);

  const emptyCombo = filterFilmsByCategoryAndTags(FILMS, 'Tech', ['Documentary']);
  assert.equal(emptyCombo.length, 0);
});

test('getSectionNavigationDirection and getPageTransitionVariants handle directional fade-and-slide', () => {
  assert.equal(getSectionNavigationDirection('home', 'portfolio'), 1);
  assert.equal(getSectionNavigationDirection('portfolio', 'filmography'), 1);
  assert.equal(getSectionNavigationDirection('resume', 'contact'), 1);
  assert.equal(getSectionNavigationDirection('contact', 'portfolio'), -1);
  assert.equal(getSectionNavigationDirection('overviews', 'home'), -1);

  const motionVariants = getPageTransitionVariants(false);
  assert.deepEqual(motionVariants.initial(1), {
    opacity: 0,
    x: PAGE_TRANSITION_ENTER_OFFSET_PX,
    y: 0,
  });
  assert.deepEqual(motionVariants.initial(-1), {
    opacity: 0,
    x: -PAGE_TRANSITION_ENTER_OFFSET_PX,
    y: 0,
  });
  assert.equal(motionVariants.animate.opacity, 1);
  assert.equal(motionVariants.animate.x, 0);
  assert.equal(motionVariants.animate.y, 0);
  assert.equal(motionVariants.exit(1).opacity, 0);
  assert.equal(motionVariants.exit(1).x, -PAGE_TRANSITION_EXIT_OFFSET_PX);
  assert.equal(motionVariants.exit(-1).x, PAGE_TRANSITION_EXIT_OFFSET_PX);
  assert.equal(motionVariants.exit(1).y, 0);

  const reducedVariants = getPageTransitionVariants(true);
  assert.deepEqual(reducedVariants.initial(), { opacity: 1, x: 0, y: 0 });
  assert.equal(reducedVariants.animate.transition.duration, 0);
  assert.equal(reducedVariants.exit().transition.duration, 0);
});

test('classifyCursorElementDescriptor and getCursorVisualStyle adapt shape and color per element', () => {
  assert.equal(LASS_CURSOR_MARK_URL, '/assets/aistudio/lass_79dc3b8c.png');

  assert.equal(classifyCursorElementDescriptor({ tagName: 'BUTTON' }), 'interactive');
  assert.equal(
    classifyCursorElementDescriptor({ tagName: 'A', hasHref: true }),
    'interactive'
  );
  assert.equal(
    classifyCursorElementDescriptor({ tagName: 'DIV', role: 'tab' }),
    'interactive'
  );
  assert.equal(
    classifyCursorElementDescriptor({ tagName: 'DIV', dataCursor: 'media' }),
    'media'
  );
  assert.equal(
    classifyCursorElementDescriptor({ tagName: 'INPUT', inputType: 'search' }),
    'text'
  );
  assert.equal(
    classifyCursorElementDescriptor({ tagName: 'INPUT', inputType: 'submit' }),
    'interactive'
  );
  assert.equal(classifyCursorElementDescriptor({ tagName: 'SECTION' }), 'default');

  const idleStyle = getCursorVisualStyle('default', false);
  const hoverStyle = getCursorVisualStyle('interactive', false);
  const mediaStyle = getCursorVisualStyle('media', false);
  const textStyle = getCursorVisualStyle('text', false);
  const pressedHover = getCursorVisualStyle('interactive', true);

  assert.equal(idleStyle.ringRadius, 9999);
  assert.equal(hoverStyle.borderColor, '#ba956e');
  assert.equal(hoverStyle.dotColor, '#ba956e');
  assert.equal(hoverStyle.ringRotateDeg, 45);
  assert.ok(hoverStyle.ringWidth > idleStyle.ringWidth);

  assert.equal(mediaStyle.borderColor, '#ba956e');
  assert.equal(mediaStyle.showLassMark, true);
  assert.equal(mediaStyle.lassMarkOpacity, 1);

  assert.equal(textStyle.showLassMark, false);
  assert.ok(textStyle.dotWidth < textStyle.dotHeight);

  assert.ok(pressedHover.pressScale < 1);
});

test('getPortfolioCategoryIconKey maps every Portfolio category tab to a distinct icon', () => {
  const categories = getFilmCategories(FILMS);
  assert.deepEqual(categories, [
    'All',
    'TV Series',
    'Art',
    'Culture',
    'Cinema',
    'TV Show',
    'Sports',
    'Tech',
    'Fashion',
    'Music',
  ]);
  const iconKeys = categories.map((c) => getPortfolioCategoryIconKey(c));
  assert.equal(iconKeys.includes('default'), false);
  assert.equal(new Set(iconKeys).size, categories.length);
});

test('filterFilmsByCategoryAndQuery finds projects by title or description keyword', () => {
  assert.equal(filterFilmsByCategoryAndQuery(FILMS, 'All', '').length, 41);
  assert.equal(filterFilmsByCategoryAndQuery(FILMS, 'All', '   ').length, 41);

  const byTitle = filterFilmsByCategoryAndQuery(FILMS, 'All', 'izanami');
  assert.deepEqual(
    byTitle.map((f) => f.id),
    ['izanami']
  );

  // Keywords from backstory descriptions ("Kickstarter" in bag-of-bones, "Municipal Theatre" in ca-symphony)
  const byKickstarter = filterFilmsByCategoryAndQuery(FILMS, 'All', 'Kickstarter');
  assert.deepEqual(
    byKickstarter.map((f) => f.id),
    ['bag-of-bones']
  );

  const byDescriptionKeyword = filterFilmsByCategoryAndQuery(FILMS, 'All', 'Municipal Theatre');
  assert.ok(byDescriptionKeyword.some((f) => f.id === 'ca-symphony'));

  // Combined category + search query
  const cinemaChoice = filterFilmsByCategoryAndQuery(FILMS, 'Cinema', 'Choice');
  assert.deepEqual(
    cinemaChoice.map((f) => f.id),
    ['the-choice']
  );

  // Non-matching query
  const none = filterFilmsByCategoryAndQuery(FILMS, 'All', 'nonexistent-keyword-xyz');
  assert.equal(none.length, 0);
});

test('resolvePortfolioSearchCloseAction clears non-empty query first and collapses when empty', () => {
  assert.deepEqual(resolvePortfolioSearchCloseAction('Kickstarter', 'close-button'), {
    nextQuery: '',
    nextIsOpen: true,
  });
  assert.deepEqual(resolvePortfolioSearchCloseAction('', 'close-button'), {
    nextQuery: '',
    nextIsOpen: false,
  });
  assert.deepEqual(resolvePortfolioSearchCloseAction('   ', 'escape'), {
    nextQuery: '',
    nextIsOpen: false,
  });
  assert.equal(resolvePortfolioSearchCloseAction('Izanami', 'outside-pointer'), null);
  assert.deepEqual(resolvePortfolioSearchCloseAction('', 'outside-pointer'), {
    nextQuery: '',
    nextIsOpen: false,
  });
  assert.deepEqual(resolvePortfolioSearchCloseAction('Izanami', 'reset-all'), {
    nextQuery: '',
    nextIsOpen: false,
  });
});

test('getV1ClipIconKey maps every V1 menu clip to a distinct icon key', () => {
  const v1Clips = TIMELINE_CLIPS.filter((c) => c.track === 'V1');
  assert.equal(v1Clips.length, 9);
  const iconKeys = v1Clips.map((c) => getV1ClipIconKey(c.id));
  assert.equal(iconKeys.includes('default'), false);
  assert.equal(new Set(iconKeys).size, 9);
  assert.equal(getV1ClipIconKey('unknown-clip'), 'default');
});

test('buildFilmstripSlots returns only real films without Coming Soon and disables auto-scroll for small filtered sets', () => {
  assert.equal(FILMSTRIP_AUTO_SCROLL_MIN_ITEMS, 5);

  const tvSeries = filterFilmographyByFormat(FILMOGRAPHY_ITEMS, 'TV Series');
  assert.equal(tvSeries.length, 1);
  const tvSeriesSlots = buildFilmstripSlots(tvSeries);
  assert.equal(tvSeriesSlots.length, 1);
  assert.ok(tvSeriesSlots.every((s) => s.kind === 'film'));
  assert.equal(shouldAutoScrollFilmstrip(tvSeriesSlots.length), false);

  const docs = filterFilmographyByFormat(FILMOGRAPHY_ITEMS, 'Documentary');
  assert.equal(docs.length, 1);
  const docSlots = buildFilmstripSlots(docs);
  assert.equal(docSlots.length, 1);
  assert.equal(docSlots[0].frameCode, '01A');
  assert.ok(docSlots.every((s) => s.kind === 'film'));
  assert.equal(shouldAutoScrollFilmstrip(docSlots.length), false);

  const shortDocs = filterFilmographyByFormat(FILMOGRAPHY_ITEMS, 'Short Documentary');
  assert.equal(shortDocs.length, 2);
  assert.equal(shouldAutoScrollFilmstrip(buildFilmstripSlots(shortDocs).length), false);
  assert.equal(shouldAutoScrollFilmstrip(2), false);
  assert.equal(shouldAutoScrollFilmstrip(4), false);
  assert.equal(shouldAutoScrollFilmstrip(0), false);

  const shorts = filterFilmographyByFormat(FILMOGRAPHY_ITEMS, 'Short Fiction');
  assert.equal(shorts.length, 8);
  assert.ok(shorts.some((s) => s.id === 'filmo-the-moon-tomorrow'));
  assert.equal(shouldAutoScrollFilmstrip(buildFilmstripSlots(shorts).length), true);

  const tvShows = filterFilmographyByFormat(FILMOGRAPHY_ITEMS, 'TV Show');
  assert.equal(tvShows.length, 2);
  assert.ok(tvShows.some((t) => t.id === 'filmo-terba7-trawa7'));
  assert.equal(shouldAutoScrollFilmstrip(buildFilmstripSlots(tvShows).length), false);

  const allSlots = buildFilmstripSlots(FILMOGRAPHY_ITEMS);
  assert.equal(allSlots.length, 14);
  assert.ok(allSlots.every((s) => s.kind === 'film'));
  assert.equal(shouldAutoScrollFilmstrip(allSlots.length), true);
});

test('Production Milestones build ordered pre-production to final delivery phases for every project', () => {
  assert.equal(getMilestoneProgressPct(0, 5), 0);
  assert.equal(getMilestoneProgressPct(2, 5), 50);
  assert.equal(getMilestoneProgressPct(4, 5), 100);
  assert.equal(getMilestoneProgressPct(9, 5), 100);
  assert.equal(getMilestoneProgressPct(-2, 5), 0);

  for (const film of FILMS) {
    const milestones = getProjectProductionMilestones(film);
    assert.equal(milestones.length, 5, `Film ${film.id} should have 5 phases`);
    assert.deepEqual(
      milestones.map((m) => m.id),
      [...PRODUCTION_PHASE_ORDER]
    );
    for (const step of milestones) {
      assert.ok(step.title.trim().length > 0);
      assert.ok(step.summary.trim().length > 0);
      assert.ok(step.deliverable.trim().length > 0);
      assert.ok(step.leadCraft.trim().length > 0);
    }
  }

  for (const study of CASE_STUDIES) {
    const milestones = getCaseStudyProductionMilestones(study);
    assert.equal(milestones.length, 5, `CaseStudy ${study.id} should have 5 phases`);
    assert.deepEqual(
      milestones.map((m) => m.id),
      [...PRODUCTION_PHASE_ORDER]
    );
  }
});

test('NLE home modes put Contact first, Links second, Reels third on both PC and compact viewports, and speed mobile cursor 1.5x', () => {
  assert.deepEqual(getWorkspaceModes(true), ['Contact', 'Links', 'Reels']);
  assert.deepEqual(getWorkspaceModes(false), ['Contact', 'Links', 'Reels']);

  assert.equal(resolveWorkspaceModeForViewport('Color', true), 'Contact');
  assert.equal(resolveWorkspaceModeForViewport('Links', true), 'Links');
  assert.equal(resolveWorkspaceModeForViewport('Reels', true), 'Reels');

  assert.equal(resolveWorkspaceModeForViewport('Color', false), 'Contact');
  assert.equal(resolveWorkspaceModeForViewport('Contact', false), 'Contact');
  assert.equal(resolveWorkspaceModeForViewport('Links', false), 'Links');
  assert.equal(resolveWorkspaceModeForViewport('Reels', false), 'Reels');

  assert.equal(getNlePlaybackRate(true), 1.5);
  assert.equal(getNlePlaybackRate(false), 1);
});

test('Portfolio card staggered Framer Motion variants sequence cleanly and respect reduced motion', () => {
  assert.equal(getPortfolioCardStaggerDelay(0, false), 0);
  assert.equal(getPortfolioCardStaggerDelay(1, false), PORTFOLIO_CARD_STAGGER_STEP_SEC);
  assert.equal(
    getPortfolioCardStaggerDelay(4, false),
    Math.round(4 * PORTFOLIO_CARD_STAGGER_STEP_SEC * 1000) / 1000
  );
  assert.equal(getPortfolioCardStaggerDelay(19, false), PORTFOLIO_CARD_STAGGER_MAX_DELAY_SEC);
  assert.equal(getPortfolioCardStaggerDelay(5, true), 0);
  assert.equal(getPortfolioCardStaggerDelay(-3, false), 0);

  const gridVars = getPortfolioGridVariants(false);
  assert.equal(gridVars.hidden.opacity, 0);
  assert.equal(gridVars.visible.opacity, 1);
  assert.equal(gridVars.exit.opacity, 0);

  const cardVars = getPortfolioCardVariants(false);
  assert.deepEqual(cardVars.hidden(), { opacity: 0, y: 18, scale: 0.97 });
  const thirdCard = cardVars.visible(2);
  assert.equal(thirdCard.opacity, 1);
  assert.equal(thirdCard.y, 0);
  assert.equal(thirdCard.scale, 1);
  assert.equal(thirdCard.transition.delay, getPortfolioCardStaggerDelay(2, false));

  const reducedGrid = getPortfolioGridVariants(true);
  const reducedCard = getPortfolioCardVariants(true);
  assert.equal(reducedGrid.visible.transition.duration, 0);
  assert.deepEqual(reducedCard.hidden(), { opacity: 1, y: 0, scale: 1 });
  assert.equal(reducedCard.visible(5).transition.duration, 0);
});

test('filterFilmographyByFormatAndQuery filters entries by format and search query cleanly', () => {
  assert.equal(filterFilmographyByFormatAndQuery(FILMOGRAPHY_ITEMS, 'All', '').length, FILMOGRAPHY_ITEMS.length);
  assert.equal(filterFilmographyByFormatAndQuery(FILMOGRAPHY_ITEMS, 'All', '   ').length, FILMOGRAPHY_ITEMS.length);

  const byTitle = filterFilmographyByFormatAndQuery(FILMOGRAPHY_ITEMS, 'All', 'knots');
  assert.equal(byTitle.length, 1);
  assert.equal(byTitle[0].id, 'filmo-knots');

  const byDirector = filterFilmographyByFormatAndQuery(FILMOGRAPHY_ITEMS, 'All', 'heifel');
  assert.ok(byDirector.length >= 2);

  const combined = filterFilmographyByFormatAndQuery(FILMOGRAPHY_ITEMS, 'Short Fiction', 'Zina');
  assert.equal(combined.length, 1);
  assert.ok(combined[0].title.includes('Zina'));

  const mismatchedFormat = filterFilmographyByFormatAndQuery(FILMOGRAPHY_ITEMS, 'Documentary', 'Beb El Rezk');
  assert.equal(mismatchedFormat.length, 0);

  const none = filterFilmographyByFormatAndQuery(FILMOGRAPHY_ITEMS, 'All', 'zzzz-no-match-xyz');
  assert.equal(none.length, 0);
});

test('getEmptySearchStateVariants configures a soft fade-in and honors reduced motion', () => {
  const softFade = getEmptySearchStateVariants(false);
  assert.equal(softFade.hidden.opacity, 0);
  assert.ok(softFade.hidden.y > 0);
  assert.equal(softFade.visible.opacity, 1);
  assert.equal(softFade.visible.y, 0);
  assert.equal(softFade.visible.scale, 1);
  assert.ok(softFade.visible.transition.duration >= 0.35);
  assert.equal(softFade.exit.opacity, 0);

  const reduced = getEmptySearchStateVariants(true);
  assert.equal(reduced.hidden.opacity, 1);
  assert.equal(reduced.hidden.y, 0);
  assert.equal(reduced.visible.opacity, 1);
  assert.equal(reduced.visible.transition.duration, 0);
  assert.equal(reduced.exit.transition.duration, 0);
});

test('calculateScrollProgress computes clamped reading ratio, percentage, and scrollability', () => {
  assert.deepEqual(calculateScrollProgress(0, 900, 900), {
    ratio: 0,
    percentage: 0,
    isScrollable: false,
  });

  assert.deepEqual(calculateScrollProgress(0, 906, 900), {
    ratio: 0,
    percentage: 0,
    isScrollable: false,
  });

  assert.deepEqual(calculateScrollProgress(0, 1800, 900), {
    ratio: 0,
    percentage: 0,
    isScrollable: true,
  });

  assert.deepEqual(calculateScrollProgress(450, 1800, 900), {
    ratio: 0.5,
    percentage: 50,
    isScrollable: true,
  });

  assert.deepEqual(calculateScrollProgress(1200, 1800, 900), {
    ratio: 1,
    percentage: 100,
    isScrollable: true,
  });

  assert.deepEqual(calculateScrollProgress(-40, 1800, 900), {
    ratio: 0,
    percentage: 0,
    isScrollable: true,
  });

  assert.deepEqual(calculateScrollProgress(Number.NaN, 1800, 900), {
    ratio: 0,
    percentage: 0,
    isScrollable: false,
  });
});

test('LEGAL_LINKS and getLegalDocument provide exact labels and structured French content', () => {
  assert.deepEqual(
    LEGAL_LINKS.map((item) => item.label),
    [
      'À propos Légal',
      "Conditions Générales d'Utilisation",
      'Politique de Confidentialité',
    ]
  );

  const legalNotice = getLegalDocument('legal-notice');
  assert.equal(legalNotice.heading, 'Mentions légales');
  assert.equal(legalNotice.updatedLabel, 'Édition 2026');
  assert.equal(legalNotice.sections.length, 4);
  assert.equal(legalNotice.sections[0].bullets?.length, 2);

  const terms = getLegalDocument('terms');
  assert.equal(terms.heading, "Conditions Générales d'Utilisation");
  assert.equal(terms.updatedLabel, 'Mise à jour · 2026');
  assert.equal(terms.sections.length, 5);

  const privacy = getLegalDocument('privacy');
  assert.equal(privacy.heading, 'Politique de Confidentialité');
  assert.equal(privacy.updatedLabel, 'Mise à jour · 2026');
  assert.equal(privacy.sections.length, 7);
  assert.equal(privacy.sections[1].bullets?.length, 4);
  assert.equal(privacy.sections[5].contactEmail, 'ilyesbarbou@gmail.com');

  for (const link of LEGAL_LINKS) {
    const doc = getLegalDocument(link.id);
    assert.equal(doc.id, link.id);
    for (const sec of doc.sections) {
      assert.ok(sec.title.trim().length > 0);
      assert.ok(sec.paragraphs.length >= 1);
    }
  }
});

test('shouldShowSectionLoadingSpinner enforces 150ms threshold before showing spinner', () => {
  assert.equal(SECTION_LOADING_SPINNER_DELAY_MS, 150);
  assert.equal(shouldShowSectionLoadingSpinner(false, 500), false);
  assert.equal(shouldShowSectionLoadingSpinner(true, 0), false);
  assert.equal(shouldShowSectionLoadingSpinner(true, 149), false);
  assert.equal(shouldShowSectionLoadingSpinner(true, 150), true);
  assert.equal(shouldShowSectionLoadingSpinner(true, 450), true);
  assert.equal(shouldShowSectionLoadingSpinner(true, -10), false);
  assert.equal(shouldShowSectionLoadingSpinner(true, Number.NaN), false);
});

test('PHOTO_ALBUMS includes 12 cohesive albums with all 83 unique photos and section order places mobile-photography between resume and lass-se', () => {
  const resumeIdx = PORTFOLIO_SECTION_ORDER.indexOf('resume');
  const photoIdx = PORTFOLIO_SECTION_ORDER.indexOf('mobile-photography');
  const lassIdx = PORTFOLIO_SECTION_ORDER.indexOf('lass-se');
  assert.ok(resumeIdx >= 0);
  assert.equal(photoIdx, resumeIdx + 1);
  assert.equal(lassIdx, photoIdx + 1);

  assert.equal(PHOTO_ALBUMS.length, 12);
  const allPhotos = PHOTO_ALBUMS.flatMap((album) => album.photos);
  assert.equal(allPhotos.length, 83);
  assert.equal(new Set(allPhotos.map((p) => p.src)).size, 83);

  const expectedAlbums: Array<[string, string, number]> = [
    ['tn-derby', 'TN Derby', 10],
    ['moovma', 'Moovma', 12],
    ['quietude', 'Quietude', 8],
    ['reliquary', 'Reliquary', 8],
    ['les-jours-heureux', 'Les Jours Heureux', 10],
    ['canopy', 'Canopy', 4],
    ['letters-to-nowhere', 'Letters to Nowhere', 8],
    ['liminal', 'Liminal', 6],
    ['limbo', 'Limbo', 4],
    ['courtyards', 'Sunlit Courtyards', 3],
    ['solace', 'Solace', 4],
    ['departure', 'Departure', 6],
  ];

  expectedAlbums.forEach(([id, title, expectedCount], idx) => {
    const album = getPhotoAlbumById(PHOTO_ALBUMS, id);
    assert.ok(album, `Expected album ${id}`);
    assert.equal(PHOTO_ALBUMS[idx].id, id);
    assert.equal(album.title, title);
    assert.equal(album.photos.length, expectedCount);
    assert.equal(new Set(album.photos.map((p) => p.src)).size, expectedCount);
    for (const photo of album.photos) {
      assert.ok(photo.src.startsWith('/assets/aistudio/'));
      assert.ok(photo.width > 0 && photo.height > 0);
      assert.ok(photo.alt.trim().length > 0);
    }
    assert.equal(findSelectedPhotoAlbum(PHOTO_ALBUMS, id)?.id, id);
    assert.deepEqual(resolvePolaroidAlbumSelection(PHOTO_ALBUMS, id), {
      selectedAlbumId: id,
      initialFrameIndex: 0,
    });
  });

  // Fallback to first album when unknown id is provided
  assert.equal(getPhotoAlbumById(PHOTO_ALBUMS, 'unknown-album')?.id, 'tn-derby');
  assert.equal(getPhotoAlbumById([], 'tn-derby'), null);

  // Explicit selection helper stays null until user picks an album
  assert.equal(findSelectedPhotoAlbum(PHOTO_ALBUMS, null), null);
  assert.equal(findSelectedPhotoAlbum(PHOTO_ALBUMS, undefined), null);
  assert.equal(findSelectedPhotoAlbum(PHOTO_ALBUMS, 'unknown-album'), null);
  assert.deepEqual(resolvePolaroidAlbumSelection(PHOTO_ALBUMS, 'unknown-album'), {
    selectedAlbumId: null,
    initialFrameIndex: null,
  });

  assert.equal(formatPhotoFrameLabel(0, 10), '01 / 10');
  assert.equal(formatPhotoFrameLabel(9, 10), '10 / 10');
  assert.equal(formatPhotoFrameLabel(0, 8), '01 / 08');
  assert.equal(formatPhotoFrameLabel(7, 8), '08 / 08');
  assert.equal(formatPhotoFrameLabel(0, 6), '01 / 06');
  assert.equal(formatPhotoFrameLabel(5, 6), '06 / 06');
  assert.equal(formatPhotoFrameLabel(0, 4), '01 / 04');
  assert.equal(formatPhotoFrameLabel(3, 4), '04 / 04');
  assert.equal(formatPhotoFrameLabel(0, 3), '01 / 03');
  assert.equal(formatPhotoFrameLabel(2, 3), '03 / 03');
  assert.equal(formatPhotoFrameLabel(-5, 10), '01 / 10');
  assert.equal(formatPhotoFrameLabel(99, 10), '10 / 10');

  assert.equal(DEFAULT_LAZY_IMAGE_ROOT_MARGIN, '160px 0px');
  assert.equal(resolveLazyImageSrc('/assets/aistudio/photo.jpg', false), undefined);
  assert.equal(resolveLazyImageSrc('/assets/aistudio/photo.jpg', true), '/assets/aistudio/photo.jpg');
  assert.equal(resolveLazyImageSrc('   ', true), undefined);

  assert.equal(getLazyImageLoadState(false, false, false), 'pending');
  assert.equal(getLazyImageLoadState(true, false, false), 'loading');
  assert.equal(getLazyImageLoadState(true, true, false), 'loaded');
  assert.equal(getLazyImageLoadState(true, false, true), 'error');
});

test('photo download guards strictly block context menu, drag, and save/print shortcuts', () => {
  assert.equal(shouldBlockImageContextMenu({ targetTagName: 'IMG' }), true);
  assert.equal(shouldBlockImageContextMenu({ targetTagName: 'picture' }), true);
  assert.equal(shouldBlockImageContextMenu({ targetTagName: 'canvas' }), true);
  assert.equal(
    shouldBlockImageContextMenu({ targetTagName: 'div', isProtectedContainer: true }),
    true
  );
  assert.equal(
    shouldBlockImageContextMenu({ targetTagName: 'div', hasUnderlyingImage: true }),
    true
  );
  assert.equal(shouldBlockImageContextMenu({ targetTagName: 'p' }), false);

  assert.equal(shouldBlockImageDrag({ targetTagName: 'IMG' }), true);
  assert.equal(
    shouldBlockImageDrag({ targetTagName: 'span', isProtectedContainer: true }),
    true
  );
  assert.equal(shouldBlockImageDrag({ targetTagName: 'a' }), false);

  assert.equal(
    shouldPreventPhotoDownloadShortcut({
      key: 's',
      ctrlKey: true,
      metaKey: false,
      shiftKey: false,
    }),
    true
  );
  assert.equal(
    shouldPreventPhotoDownloadShortcut({
      key: 'S',
      ctrlKey: false,
      metaKey: true,
      shiftKey: true,
    }),
    true
  );
  assert.equal(
    shouldPreventPhotoDownloadShortcut({
      key: 'p',
      ctrlKey: true,
      metaKey: false,
      shiftKey: false,
    }),
    true
  );
  assert.equal(
    shouldPreventPhotoDownloadShortcut({
      key: 'u',
      ctrlKey: true,
      metaKey: false,
      shiftKey: false,
    }),
    true
  );
  assert.equal(
    shouldPreventPhotoDownloadShortcut({
      key: 'PrintScreen',
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
    }),
    true
  );
  assert.equal(
    shouldPreventPhotoDownloadShortcut({
      key: 'c',
      ctrlKey: true,
      metaKey: false,
      shiftKey: false,
      isProtectedSelection: true,
      isEditableTarget: false,
    }),
    true
  );
  assert.equal(
    shouldPreventPhotoDownloadShortcut({
      key: 'c',
      ctrlKey: true,
      metaKey: false,
      shiftKey: false,
      isProtectedSelection: false,
      isEditableTarget: false,
    }),
    false
  );
  assert.equal(
    shouldPreventPhotoDownloadShortcut({
      key: 'c',
      ctrlKey: true,
      metaKey: false,
      shiftKey: false,
      isProtectedSelection: true,
      isEditableTarget: true,
    }),
    false
  );
  assert.equal(
    shouldPreventPhotoDownloadShortcut({
      key: 'ArrowRight',
      ctrlKey: false,
      metaKey: false,
      shiftKey: false,
    }),
    false
  );
});

test('PHOTO_BLUR_PLACEHOLDERS provides compact base64 blur placeholders for every Mobile Photography album cover and photo', () => {
  for (const album of PHOTO_ALBUMS) {
    const coverPlaceholder = resolvePhotoPlaceholderSrc(
      PHOTO_BLUR_PLACEHOLDERS,
      album.coverImage
    );
    assert.ok(
      coverPlaceholder && coverPlaceholder.startsWith('data:image/'),
      `Missing cover blur placeholder for ${album.id}`
    );
    for (const photo of album.photos) {
      const photoPlaceholder = resolvePhotoPlaceholderSrc(
        PHOTO_BLUR_PLACEHOLDERS,
        photo.src
      );
      assert.ok(
        photoPlaceholder && photoPlaceholder.startsWith('data:image/'),
        `Missing blur placeholder for ${photo.id}`
      );
    }
  }

  assert.equal(resolvePhotoPlaceholderSrc(PHOTO_BLUR_PLACEHOLDERS, ''), undefined);
  assert.equal(
    resolvePhotoPlaceholderSrc(PHOTO_BLUR_PLACEHOLDERS, '/assets/aistudio/does-not-exist.jpg'),
    undefined
  );
  assert.equal(
    resolvePhotoPlaceholderSrc({ '/a.jpg': 'https://example.com/not-data.jpg' }, '/a.jpg'),
    undefined
  );
});

test('FILMOGRAPHY_ITEMS includes The Moon Tomorrow with IMDb link and resolveFilmographyExternalLink', () => {
  const moon = FILMOGRAPHY_ITEMS.find((item) => item.id === 'filmo-the-moon-tomorrow');
  assert.ok(moon);
  assert.equal(moon.title, 'The Moon Tomorrow');
  assert.equal(moon.format, 'Short Fiction');
  assert.equal(moon.year, '2025');
  assert.equal(moon.director, 'Yamin Eaindray');
  assert.equal(moon.poster, '/assets/aistudio/Between_Planes_2233a542.webp');
  assert.equal(moon.url, 'https://www.imdb.com/fr/title/tt39004179/');
  assert.ok(moon.synopsis.includes('Andrea, a busy Taiwanese architect'));

  const filtered = filterFilmographyByFormatAndQuery(FILMOGRAPHY_ITEMS, 'Short Fiction', 'Yamin Eaindray');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 'filmo-the-moon-tomorrow');

  assert.deepEqual(resolveFilmographyExternalLink(moon.url, false), {
    href: 'https://www.imdb.com/fr/title/tt39004179/',
    kind: 'imdb',
    label: 'View on IMDb',
  });
  assert.equal(resolveFilmographyExternalLink('https://vimeo.com/12345', true), null);
  assert.deepEqual(resolveFilmographyExternalLink('https://vimeo.com/12345', false), {
    href: 'https://vimeo.com/12345',
    kind: 'external',
    label: 'View Film Page',
  });
  assert.equal(resolveFilmographyExternalLink('javascript:alert(1)', false), null);
  assert.equal(resolveFilmographyExternalLink(undefined, false), null);
});

test('getPortfolioThumbnailHoverMotion provides subtle zoom and respects reduced motion', () => {
  const normal = getPortfolioThumbnailHoverMotion(false);
  assert.equal(normal.scale, PORTFOLIO_THUMBNAIL_HOVER_SCALE);
  assert.ok(normal.scale > 1 && normal.scale <= 1.08);
  assert.equal(normal.cardLiftY, PORTFOLIO_CARD_HOVER_LIFT_PX);
  assert.equal(normal.highlightOpacity, 1);
  assert.ok(normal.durationMs > 0);

  const reduced = getPortfolioThumbnailHoverMotion(true);
  assert.equal(reduced.scale, 1);
  assert.equal(reduced.cardLiftY, 0);
  assert.equal(reduced.highlightOpacity, 1);
  assert.equal(reduced.durationMs, 0);
});

test('formatPortfolioCardProductionClient displays production and client without episode counts or types', () => {
  assert.equal(
    formatPortfolioCardProductionClient('Iris Production', 'Al Watania 1'),
    'Iris Production · Al Watania 1'
  );
  assert.equal(
    formatPortfolioCardProductionClient('Iris Production', 'Iris Production'),
    'Iris Production'
  );
  assert.equal(formatPortfolioCardProductionClient('ESAC Gammarth', ''), 'ESAC Gammarth');
  assert.equal(formatPortfolioCardProductionClient('', 'ATSR'), 'ATSR');

  for (const film of FILMS) {
    const label = formatPortfolioCardProductionClient(film.production, film.clientName);
    assert.ok(label.length > 0, `Missing prod/client card label for ${film.id}`);
    assert.ok(label.includes(film.production.trim()), `Expected production in label for ${film.id}`);
    assert.ok(label.includes(film.clientName.trim()), `Expected clientName in label for ${film.id}`);
    assert.equal(/\bepisodes?\b/i.test(label), false, `Unexpected episode count in ${film.id}: ${label}`);
  }
});

test('sortFilmsByDateDesc orders portfolio projects newest first and resolves month dates in EN and FR', () => {
  const sortedEn = sortFilmsByDateDesc(FILMS);
  assert.equal(sortedEn.length, FILMS.length);

  for (let i = 1; i < sortedEn.length; i += 1) {
    const prevYear = Number(sortedEn[i - 1].year ?? 0);
    const currYear = Number(sortedEn[i].year ?? 0);
    assert.ok(
      prevYear >= currYear,
      `Expected ${sortedEn[i - 1].id} (${prevYear}) before ${sortedEn[i].id} (${currYear})`
    );
  }

  assert.equal(sortedEn[0].year, '2026');
  assert.equal(sortedEn[sortedEn.length - 1].year, '2020');
  assert.equal(
    extractFilmSortTimestamp({ year: '2025', credits: 'Released July 2025', backstory: '' }),
    20250715
  );
  assert.equal(
    extractFilmSortTimestamp({ year: '2025', credits: 'Sortie juillet 2025', backstory: '' }),
    20250715
  );
  assert.equal(
    extractFilmSortTimestamp({
      year: '2026',
      credits: 'Vol. 3 · Roman Theatre of Carthage',
      backstory: 'Filmed on August 28, 2026 at the Roman Theatre of Carthage.',
    }),
    20260828
  );

  // Within 2025, dated Club Africain entries appear strictly in newest-to-oldest month order
  const caIdxNov = sortedEn.findIndex((f) => f.id === 'ca-vs-aqs-aftermovie');
  const caIdxSep = sortedEn.findIndex((f) => f.id === 'ca-symphony-vol2');
  const caIdxAug = sortedEn.findIndex((f) => f.id === 'recru-seidu');
  const caIdxJul = sortedEn.findIndex((f) => f.id === 'ca-passeports-ad');
  const caIdxMay = sortedEn.findIndex((f) => f.id === 'ca-5th-basketball-aftermovie');
  const caIdxMar = sortedEn.findIndex((f) => f.id === 'ca-symphony');
  assert.ok(
    caIdxNov < caIdxSep &&
      caIdxSep < caIdxAug &&
      caIdxAug < caIdxJul &&
      caIdxJul < caIdxMay &&
      caIdxMay < caIdxMar
  );

  // Within any same year, non-sport projects come before sport projects
  const nonSport2026Idx = sortedEn.findIndex((f) => f.id === 'terba7-trawa7');
  const firstSport2026Idx = sortedEn.findIndex((f) => f.year === '2026' && isSportsFilm(f));
  assert.ok(nonSport2026Idx >= 0 && firstSport2026Idx > nonSport2026Idx);
  assert.equal(sortedEn[0].id, 'as-long-as-we-still-dream-trailer');

  for (const year of ['2026', '2025', '2024', '2023', '2022']) {
    const yearSlice = sortedEn.filter((f) => f.year === year);
    let seenSport = false;
    for (const item of yearSlice) {
      if (isSportsFilm(item)) {
        seenSport = true;
      } else {
        assert.equal(
          seenSport,
          false,
          `Expected non-sport ${item.id} before sport projects in ${year}`
        );
      }
    }
  }
});

test('sortFilmographyByDateDesc orders filmography entries from newest year to oldest year', () => {
  const sorted = sortFilmographyByDateDesc(FILMOGRAPHY_ITEMS);
  assert.equal(sorted.length, FILMOGRAPHY_ITEMS.length);
  assert.equal(sorted[0].id, 'filmo-terba7-trawa7');
  assert.equal(sorted[0].year, '2026');

  for (let i = 1; i < sorted.length; i += 1) {
    assert.ok(
      Number(sorted[i - 1].year) >= Number(sorted[i].year),
      `Expected ${sorted[i - 1].id} (${sorted[i - 1].year}) before ${sorted[i].id} (${sorted[i].year})`
    );
  }
  assert.equal(sorted[sorted.length - 1].year, '2022');
});

test('sortFilmographyContactSheet places Beb El Rezk, The Moon Tomorrow, Knots first and Words, Terba7 Trawa7, Chokran last', () => {
  const ordered = sortFilmographyContactSheet(FILMOGRAPHY_ITEMS);
  assert.equal(ordered.length, FILMOGRAPHY_ITEMS.length);

  assert.deepEqual(
    ordered.slice(0, 3).map((item) => item.id),
    ['filmo-beb-el-rezk', 'filmo-the-moon-tomorrow', 'filmo-knots']
  );

  assert.deepEqual(
    ordered.slice(-3).map((item) => item.id),
    ['filmo-words', 'filmo-terba7-trawa7', 'filmo-chokran']
  );

  const terba7 = ordered.find((item) => item.id === 'filmo-terba7-trawa7');
  const chokran = ordered.find((item) => item.id === 'filmo-chokran');
  assert.equal(terba7?.title, 'Terba7 Trawa7');
  assert.equal(chokran?.title, 'Chokran');
});

test('wrapFilmstripScrollOffset wraps overflow and negative scroll positions cleanly', () => {
  assert.equal(wrapFilmstripScrollOffset(120, 1000), 120);
  assert.equal(wrapFilmstripScrollOffset(1000, 1000), 0);
  assert.equal(wrapFilmstripScrollOffset(1050, 1000), 50);
  assert.equal(wrapFilmstripScrollOffset(-40, 1000), 960);
  assert.equal(wrapFilmstripScrollOffset(50, 0), 0);
  assert.equal(wrapFilmstripScrollOffset(Number.NaN, 1000), 0);
});

test('resolveSecretAdminRoute only matches il_lass_admin path or hash cleanly', () => {
  assert.equal(SECRET_ADMIN_SLUG, 'il_lass_admin');
  assert.equal(resolveSecretAdminRoute({ pathname: '/il_lass_admin', hash: '' }), true);
  assert.equal(resolveSecretAdminRoute({ pathname: '/il_lass_admin/', hash: '' }), true);
  assert.equal(resolveSecretAdminRoute({ pathname: '/', hash: '#il_lass_admin' }), true);
  assert.equal(resolveSecretAdminRoute({ pathname: '/', hash: '#/il_lass_admin' }), true);
  assert.equal(resolveSecretAdminRoute({ pathname: '/', hash: '#!/il_lass_admin?tab=films' }), true);

  assert.equal(resolveSecretAdminRoute({ pathname: '/', hash: '#portfolio' }), false);
  assert.equal(resolveSecretAdminRoute({ pathname: '/admin', hash: '' }), false);
  assert.equal(resolveSecretAdminRoute({ pathname: '/il_lass_admin_test', hash: '' }), false);
  assert.equal(resolveSecretAdminRoute({ pathname: '/', hash: '#zina-press' }), false);
});

test('admin confirmation route no longer exposes plaintext verification helper', async () => {
  const timecodeModule = await import('./timecode');
  assert.equal('SECRET_ADMIN_CONFIRMATION_CODE' in timecodeModule, false);
  assert.equal('verifySecretAdminCode' in timecodeModule, false);
});

test('findSecretPressArchiveByHash resolves both built-in and dynamic CMS press archives', () => {
  assert.equal(
    findSecretPressArchiveByHash('#access-denied-press', SECRET_PRESS_ARCHIVES)?.slug,
    'access-denied'
  );
  const withCustom = {
    ...SECRET_PRESS_ARCHIVES,
    'medina-shadows': {
      slug: 'medina-shadows',
      hash: '#medina-shadows-press',
      filmId: 'custom-film',
      title: 'Medina Shadows — Press',
      subtitle: 'Press',
      subtitleFr: 'Presse',
      intro: 'Intro',
      introFr: 'Intro',
      articles: [],
    },
  };
  assert.equal(findSecretPressArchiveByHash('#medina-shadows-press', withCustom)?.slug, 'medina-shadows');
  assert.equal(findSecretPressArchiveByHash('#press-medina-shadows', withCustom)?.slug, 'medina-shadows');
  assert.equal(findSecretPressArchiveByHash('#portfolio', withCustom), null);
});

test('Home tutorial helpers track storage persistence, linear stepping, and responsive target mapping', () => {
  assert.equal(HOME_TUTORIAL_STORAGE_KEY, 'portfolio-home-tutorial-dismissed');
  assert.deepEqual(HOME_TUTORIAL_STEP_IDS, ['modes', 'monitor', 'timeline', 'transport', 'close']);

  // First visit defaults to showing tutorial, even if storage throws or is absent
  assert.equal(shouldShowHomeTutorialOnMount(undefined), true);
  assert.equal(shouldShowHomeTutorialOnMount({ getItem: () => null }), true);
  assert.equal(
    shouldShowHomeTutorialOnMount({
      getItem: () => {
        throw new Error('Blocked storage');
      },
    }),
    true
  );

  // Persisted dismissal suppresses auto-show on future mounts
  const store = new Map<string, string>();
  persistHomeTutorialDismissed({
    setItem: (k, v) => {
      store.set(k, v);
    },
  });
  assert.equal(store.get(HOME_TUTORIAL_STORAGE_KEY), '1');
  assert.equal(
    shouldShowHomeTutorialOnMount({ getItem: (k) => store.get(k) ?? null }),
    false
  );
  assert.doesNotThrow(() =>
    persistHomeTutorialDismissed({
      setItem: () => {
        throw new Error('QuotaExceeded');
      },
    })
  );

  // Linear stepping clamps cleanly at both bounds
  assert.equal(stepHomeTutorialIndex(0, -1), 0);
  assert.equal(stepHomeTutorialIndex(0, 1), 1);
  assert.equal(stepHomeTutorialIndex(3, 1), 4);
  assert.equal(stepHomeTutorialIndex(4, 1), 4);
  assert.equal(stepHomeTutorialIndex(Number.NaN, 1), 1);

  // Responsive target mapping switches cleanly between desktop and compact transport bars
  assert.deepEqual(getHomeTutorialTargetTestIds('modes', false), ['home-workspace-modes']);
  assert.deepEqual(getHomeTutorialTargetTestIds('monitor', false), [
    'program-monitor-screen',
    'program-monitor-pane',
  ]);
  assert.deepEqual(getHomeTutorialTargetTestIds('timeline', true), ['nle-timeline']);
  assert.deepEqual(getHomeTutorialTargetTestIds('transport', false), ['desktop-transport-bar']);
  assert.deepEqual(getHomeTutorialTargetTestIds('transport', true), ['mobile-transport-bar']);
  assert.deepEqual(getHomeTutorialTargetTestIds('close', false), ['nle-close-button']);
});

test('resolveFilmographyLaurelImages splits multi-laurel and padded assets into single-row laurels', () => {
  assert.deepEqual(resolveFilmographyLaurelImages(undefined), []);
  assert.deepEqual(resolveFilmographyLaurelImages('   '), []);
  assert.equal(resolveFilmographyLaurelImages('/assets/aistudio/BEBREZK2025_copie_54966c89.webp').length, 4);
  assert.equal(resolveFilmographyLaurelImages('/assets/aistudio/laurel__zina_01fab44f.webp').length, 7);
  assert.equal(resolveFilmographyLaurelImages('/assets/aistudio/laurel__choice_18695820.webp').length, 6);
  assert.equal(resolveFilmographyLaurelImages('/assets/aistudio/laurel__izanami_debf599a.webp').length, 6);
  assert.deepEqual(resolveFilmographyLaurelImages('/assets/aistudio/laurel__merdum_81e0fd54.webp'), [
    '/assets/aistudio/laurel__merdum_green_1.webp',
  ]);
  assert.deepEqual(resolveFilmographyLaurelImages('https://example.com/custom-laurel.png'), [
    'https://example.com/custom-laurel.png',
  ]);
});

