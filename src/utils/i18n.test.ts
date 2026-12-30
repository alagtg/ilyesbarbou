import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BIOGRAPHY_DOSSIER,
  CASE_STUDIES,
  CERTIFICATION_LIST,
  CLIENT_GROUPS,
  CREATIVE_FEATURES,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  FILMOGRAPHY_ITEMS,
  FILMS,
  INTERNSHIP_LIST,
  MERCH_ITEMS,
  PHOTO_ALBUMS,
  SECRET_PRESS_ARCHIVES,
  TEACHING_LIST,
  TIMELINE_CLIPS,
  VOLUNTEERING_LIST,
} from '../data/portfolioData';
import {
  BIOGRAPHY_DOSSIER_FR,
  CASE_STUDIES_FR,
  CLIENT_GROUPS_FR,
  CREATIVE_FEATURES_FR,
  FILMOGRAPHY_FR,
  FILMS_FR,
  MERCH_FR,
  PHOTO_ALBUMS_FR,
  RESUME_FR,
  TIMELINE_CLIPS_FR,
  getResumeTranslationKey,
} from '../data/translationsFr';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  UI_COPY,
  localizeBiographyDossier,
  localizeCaseStudies,
  localizeClientGroups,
  localizeCreativeFeatures,
  localizeFilmographyItems,
  localizeFilms,
  localizeMerchItems,
  localizePhotoAlbums,
  localizeResumeEntries,
  localizeTimelineClips,
  normalizeLanguage,
  persistLanguage,
  resolveInitialLanguage,
  toggleLanguage,
  translateClientGroupName,
  translateFilmCategory,
  translateFilmographyFormat,
  translateMerchFilterLabel,
  translateMerchType,
  translateResumeTrackBadge,
  translateResumeTrackLabel,
  translateSectionLabel,
  translateWorkspaceMode,
} from './i18n';
import {
  estimateCaseStudyReadingTime,
  formatFolderIndex,
  getLegalDocument,
  getLegalLinks,
  groupMerchByRack,
  resolveSecretPressSlugFromHash,
  validateContactInput,
} from './timecode';

test('Language resolution, normalization, storage persistence, and toggling behave deterministically', () => {
  assert.equal(DEFAULT_LANGUAGE, 'en');
  assert.equal(LANGUAGE_STORAGE_KEY, 'portfolio-lang');

  assert.equal(normalizeLanguage('fr'), 'fr');
  assert.equal(normalizeLanguage('fr-FR'), 'fr');
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('de-DE'), 'en');
  assert.equal(normalizeLanguage(null), 'en');

  assert.equal(resolveInitialLanguage(undefined), 'en');
  assert.equal(resolveInitialLanguage({ getItem: () => 'fr' }), 'fr');
  assert.equal(resolveInitialLanguage({ getItem: () => 'fr-TN' }), 'fr');
  assert.equal(resolveInitialLanguage({ getItem: () => 'en' }), 'en');
  assert.equal(resolveInitialLanguage({ getItem: () => null }), 'en');

  const store = new Map<string, string>();
  persistLanguage('fr', {
    setItem: (k, v) => {
      store.set(k, v);
    },
  });
  assert.equal(store.get(LANGUAGE_STORAGE_KEY), 'fr');
  assert.equal(
    resolveInitialLanguage({ getItem: (k) => store.get(k) ?? null }),
    'fr'
  );

  assert.equal(toggleLanguage('en'), 'fr');
  assert.equal(toggleLanguage('fr'), 'en');
});

test('EN/FR translation dictionaries cover 100% of dynamic content collections without gaps', () => {
  assert.equal(Object.keys(TIMELINE_CLIPS_FR).length, TIMELINE_CLIPS.length);
  const localizedClips = localizeTimelineClips(TIMELINE_CLIPS, 'fr');
  assert.equal(localizedClips.length, TIMELINE_CLIPS.length);

  const localizedFilms = localizeFilms(FILMS, 'fr');
  assert.equal(localizedFilms.length, FILMS.length);
  for (const film of FILMS) {
    assert.ok(FILMS_FR[film.id], `Missing French film translation for ${film.id}`);
    assert.ok(FILMS_FR[film.id].backstory?.trim().length, `Missing backstory FR for ${film.id}`);
  }

  const bebEn = FILMS.find((f) => f.id === 'beb-el-rezk');
  const bebFr = localizedFilms.find((f) => f.id === 'beb-el-rezk');
  assert.ok(bebEn && bebFr);
  assert.equal(bebEn.typeLabel, 'TV Series · Drama');
  assert.equal(bebEn.embedUrl, 'https://www.youtube.com/embed/pNBuihm7Gtc?start=2793');
  assert.equal(bebEn.watchUrl, 'https://youtu.be/pNBuihm7Gtc?t=2793');
  assert.equal(bebEn.url, 'https://vimeo.com/929375048?share=copy');
  assert.equal(bebEn.sourceLabel, 'View edited sequences');
  assert.equal(bebEn.image, '/assets/aistudio/90a553c1-5746-47e0-9c64-c84c90383ae3_fcf6663b.webp');
  assert.equal(bebFr.image, '/assets/aistudio/90a553c1-5746-47e0-9c64-c84c90383ae3_fcf6663b.webp');
  assert.equal(
    bebEn.backstory,
    '"Beb El Rezk" represents a milestone in my journey as a film editor, collaborating with a talented team to craft 20 compelling episodes aired during Ramadan 2024 on Al Watania 1 (Tunisian National Television Channel).'
  );
  assert.equal(bebFr.typeLabel, 'Série TV · Drame');
  assert.equal(bebFr.sourceLabel, 'Voir les séquences montées');
  assert.ok(bebFr.backstory.includes('Chaîne de Télévision Nationale Tunisienne'));

  const bagEn = FILMS.find((f) => f.id === 'bag-of-bones');
  const bagFr = localizedFilms.find((f) => f.id === 'bag-of-bones');
  assert.ok(bagEn && bagFr);
  assert.equal(bagEn.backstoryHeading, 'Context');
  assert.equal(
    bagEn.backstory,
    'A cinematic launch film developed for Artiphany’s “Bag of Bones” playing cards campaign on Kickstarter. Through rhythm, transitions, and visual storytelling, the film transforms the artwork into an immersive journey, revealing the deck’s unique world of mystery and imagination.'
  );
  assert.equal(bagEn.year, '2024');
  assert.equal(bagFr.year, '2024');
  assert.equal(bagFr.backstoryHeading, 'Contexte');
  assert.ok(bagFr.backstory.includes('Kickstarter'));

  const bookEn = FILMS.find((f) => f.id === 'book-fair');
  const bookFr = localizedFilms.find((f) => f.id === 'book-fair');
  assert.ok(bookEn && bookFr);
  assert.equal(bookEn.year, '2023');
  assert.equal(bookFr.year, '2023');
  assert.equal(bookEn.typeLabel, 'Culture · Event');
  assert.equal(bookEn.backstoryHeading, 'Context');
  assert.equal(
    bookEn.embedUrl,
    'https://player.vimeo.com/video/936307177?h=f9f64a6f10&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479'
  );
  assert.equal(
    bookEn.url,
    'https://www.facebook.com/FoireNationaleDuLivreTunisien/videos/901484331100880'
  );
  assert.equal(bookFr.typeLabel, 'Culture · Événement');
  assert.equal(bookFr.backstoryHeading, 'Contexte');

  const accessEn = FILMS.find((f) => f.id === 'access-denied');
  const accessFr = localizedFilms.find((f) => f.id === 'access-denied');
  assert.ok(accessEn && accessFr);
  assert.equal(accessEn.url, 'https://africultures.com/films/?no=23859');
  assert.equal(accessEn.pressMediaSlug, 'access-denied');
  assert.equal(accessEn.pressMediaLabel, 'Press & Media');
  assert.equal(accessEn.image, '/assets/aistudio/95c83d81-7ced-402b-9043-2a109a19c68f_ac2455f3.webp');
  assert.equal(accessFr.image, '/assets/aistudio/95c83d81-7ced-402b-9043-2a109a19c68f_ac2455f3.webp');
  assert.equal(accessFr.pressMediaLabel, 'Presse & Médias');

  assert.equal(resolveSecretPressSlugFromHash('#access-denied-press'), 'access-denied');
  assert.equal(resolveSecretPressSlugFromHash('#zina-press'), 'zina');
  assert.equal(resolveSecretPressSlugFromHash('#izanami-press'), 'izanami');
  assert.equal(resolveSecretPressSlugFromHash('#portfolio'), null);
  const pressArchive = SECRET_PRESS_ARCHIVES['access-denied'];
  assert.ok(pressArchive);
  assert.equal(pressArchive.articles.length, 6);
  for (const article of pressArchive.articles) {
    assert.ok(article.title.trim().length > 0);
    assert.ok(article.thumbnail.startsWith('https://'));
    assert.ok(article.url.startsWith('https://'));
  }

  const zinaEn = FILMS.find((f) => f.id === 'zina');
  const zinaFr = localizedFilms.find((f) => f.id === 'zina');
  assert.ok(zinaEn && zinaFr);
  assert.equal(
    zinaEn.backstory,
    '"N°111 Zina" is a meaningful project in my journey as a video editor. It was my first short film and my end-of-term project, where I discovered the power of editing as a way to shape emotions and tell a story. The film received the jury’s highest rating and became the first step of my path in cinema.'
  );
  assert.equal(zinaEn.sourceLabel, 'View on Vimeo');
  assert.equal(zinaEn.url, 'https://vimeo.com/751762391?share=copy');
  assert.equal(zinaEn.pressMediaSlug, 'zina');
  assert.equal(zinaEn.pressMediaLabel, 'Press & Media');
  assert.equal(zinaEn.image, '/assets/aistudio/b89f5397-67ca-4d87-983a-43d2986c271f_bd18082b.webp');
  assert.equal(zinaFr.image, '/assets/aistudio/b89f5397-67ca-4d87-983a-43d2986c271f_bd18082b.webp');
  assert.equal(zinaFr.sourceLabel, 'Voir sur Vimeo');
  assert.equal(zinaFr.pressMediaLabel, 'Presse & Médias');

  const zinaArchive = SECRET_PRESS_ARCHIVES.zina;
  assert.ok(zinaArchive);
  assert.equal(zinaArchive.hash, '#zina-press');
  assert.equal(zinaArchive.articles.length, 4);
  for (const article of zinaArchive.articles) {
    assert.ok(article.title.trim().length > 0);
    assert.ok(article.thumbnail.startsWith('https://') || article.thumbnail.startsWith('/assets/press/'));
    assert.ok(article.url.startsWith('https://'));
  }

  const izanamiEn = FILMS.find((f) => f.id === 'izanami');
  const izanamiFr = localizedFilms.find((f) => f.id === 'izanami');
  assert.ok(izanamiEn && izanamiFr);
  assert.equal(
    izanamiEn.backstory,
    '"Izanami" was my second end-of-term project, where I continued developing my editing style and storytelling approach. Working on two short films within a demanding schedule taught me how to stay focused, adapt quickly, and maintain quality under pressure.'
  );
  assert.equal(izanamiEn.sourceLabel, 'Watch on Artify');
  assert.equal(izanamiEn.url, 'https://artify.tn/media/izanami?m=65bbde8d37194444b8565f39');
  assert.equal(izanamiEn.pressMediaSlug, 'izanami');
  assert.equal(izanamiEn.pressMediaLabel, 'Press & Media');
  assert.equal(izanamiEn.image, '/assets/aistudio/377841b4-72d4-4956-a74a-ab67c788b303_09adf8bf.webp');
  assert.equal(izanamiFr.image, '/assets/aistudio/377841b4-72d4-4956-a74a-ab67c788b303_09adf8bf.webp');
  assert.equal(izanamiFr.sourceLabel, 'Regarder sur Artify');
  assert.equal(izanamiFr.pressMediaLabel, 'Presse & Médias');

  const izanamiArchive = SECRET_PRESS_ARCHIVES.izanami;
  assert.ok(izanamiArchive);
  assert.equal(izanamiArchive.hash, '#izanami-press');
  assert.equal(izanamiArchive.articles.length, 1);
  assert.equal(
    izanamiArchive.articles[0].url,
    'https://www.facebook.com/universitecentraledetunisie/posts/après-avoir-rayonné-dans-les-festivals-nationaux-nos-étudiants-nous-ont-rendu-en/6282801405067405/'
  );

  const choiceEn = FILMS.find((f) => f.id === 'the-choice');
  const choiceFr = localizedFilms.find((f) => f.id === 'the-choice');
  assert.ok(choiceEn && choiceFr);
  assert.equal(choiceEn.sourceLabel, 'View on Vimeo');
  assert.equal(choiceEn.url, 'https://vimeo.com/751765509?share=copy');
  assert.equal(choiceEn.image, '/assets/aistudio/2680234b-f147-4233-b6c2-e2b70af199ba_00f39733.webp');
  assert.equal(choiceFr.image, '/assets/aistudio/2680234b-f147-4233-b6c2-e2b70af199ba_00f39733.webp');
  assert.equal(choiceFr.sourceLabel, 'Voir sur Vimeo');

  const wordsEn = FILMS.find((f) => f.id === 'words-we-dont-say');
  const wordsFr = localizedFilms.find((f) => f.id === 'words-we-dont-say');
  assert.ok(wordsEn && wordsFr);
  assert.equal(
    wordsEn.backstory,
    'A social drama short film produced by Iris Production for the Tunisian Association for Reproductive Health (ATSR). Through editing, I worked on building the film’s emotional flow and storytelling, balancing intimate performances with the weight of the social themes it addresses.'
  );
  assert.equal(wordsEn.url, '');
  assert.equal(wordsEn.image, '/assets/aistudio/9862b0b8-6ee9-4c47-9d1b-6f50fcea81da_409ea8a8.webp');
  assert.equal(wordsFr.image, '/assets/aistudio/9862b0b8-6ee9-4c47-9d1b-6f50fcea81da_409ea8a8.webp');
  assert.ok(wordsFr.backstory.includes('Association Tunisienne de la Santé de la Reproduction'));

  const knotsEn = FILMS.find((f) => f.id === 'knots');
  const knotsFr = localizedFilms.find((f) => f.id === 'knots');
  assert.ok(knotsEn && knotsFr);
  assert.equal(knotsEn.url, '');
  assert.equal(knotsEn.projectOverviewId, 'saber-yahki');
  assert.equal(knotsEn.projectOverviewLabel, 'Project Overview');
  assert.equal(knotsFr.projectOverviewLabel, 'Dossier Projet');
  assert.ok(knotsEn.backstory.includes('"Knots — Saber Yahki" remains one of the most significant projects'));
  assert.ok(knotsEn.backstory.includes('Working closely with director Ghazi Arfaoui'));
  assert.ok(knotsEn.backstory.includes('\n\n'));
  assert.ok(CASE_STUDIES.some((cs) => cs.id === knotsEn.projectOverviewId));

  const buveursEn = FILMS.find((f) => f.id === 'les-buveurs-teaser');
  const buveursFr = localizedFilms.find((f) => f.id === 'les-buveurs-teaser');
  assert.ok(buveursEn && buveursFr);
  assert.equal(buveursEn.title, 'Les Buveurs des Larmes');
  assert.equal(buveursEn.production, 'ESAC Gammarth');
  assert.equal(buveursEn.url, '');
  assert.equal(buveursEn.image, '/assets/aistudio/a304b1a7-b3c5-4ba0-af7a-f7cc16580618_729eae68.webp');
  assert.equal(buveursFr.title, 'Les Buveurs des Larmes');
  assert.equal(buveursFr.production, 'ESAC Gammarth');
  assert.equal(buveursFr.url, '');
  assert.equal(buveursFr.image, '/assets/aistudio/a304b1a7-b3c5-4ba0-af7a-f7cc16580618_729eae68.webp');

  const amelEn = FILMS.find((f) => f.id === 'amel-teaser');
  const amelFr = localizedFilms.find((f) => f.id === 'amel-teaser');
  assert.ok(amelEn && amelFr);
  assert.equal(amelEn.title, 'Amel');
  assert.equal(amelEn.production, 'ESAC Gammarth');
  assert.equal(
    amelEn.backstory,
    'Official trailer edited for Rahma Ben Jemaa’s short film "Amel" (آمال), distilling its dramatic performances and festival acclaim into a 94-second trailer.'
  );
  assert.equal(amelEn.url, '');
  assert.equal(amelEn.image, '/assets/aistudio/AMEL_bfad4536.webp');
  assert.equal(amelFr.title, 'Amel');
  assert.equal(amelFr.production, 'ESAC Gammarth');
  assert.ok(!amelFr.backstory.includes('primé'));
  assert.equal(amelFr.url, '');
  assert.equal(amelFr.image, '/assets/aistudio/AMEL_bfad4536.webp');

  const dreamEn = FILMS.find((f) => f.id === 'as-long-as-we-still-dream-trailer');
  const dreamFr = localizedFilms.find((f) => f.id === 'as-long-as-we-still-dream-trailer');
  assert.ok(dreamEn && dreamFr);
  assert.equal(dreamEn.title, 'As Long As We Still Dream');
  assert.equal(dreamEn.production, 'ESAC Gammarth');
  assert.equal(
    dreamEn.backstory,
    'Official trailer edited for Ghassen Jerbi’s film "As Long As We Still Dream" (مادام نحلمو), shaping its atmospheric visual rhythm and emotional tension.'
  );
  assert.equal(dreamEn.url, '');
  assert.equal(dreamEn.image, '/assets/aistudio/asawd_0b746e04.webp');
  assert.equal(dreamFr.title, 'As Long As We Still Dream');
  assert.equal(dreamFr.production, 'ESAC Gammarth');
  assert.ok(!dreamFr.backstory.includes('noir et blanc'));
  assert.equal(dreamFr.url, '');
  assert.equal(dreamFr.image, '/assets/aistudio/asawd_0b746e04.webp');

  const symExpectations = [
    {
      id: 'ca-symphony',
      url: 'https://www.facebook.com/reel/535714969570351',
      image: '/assets/aistudio/casymphony_fa0f4cf6.webp',
      enKeyword: 'Municipal Theatre of Tunis',
    },
    {
      id: 'ca-symphony-vol2',
      url: 'https://www.facebook.com/reel/768551226175302',
      image: '/assets/aistudio/symphony_2_eabee39a.webp',
      enKeyword: 'Oudhna Roman Amphitheatre',
    },
    {
      id: 'ca-symphony-vol3',
      url: 'https://www.facebook.com/reel/1076837348067950',
      image: '/assets/aistudio/symphony_3_c025e698.webp',
      enKeyword: 'Remember. Believe. Belong.',
    },
  ];
  for (const exp of symExpectations) {
    const enItem = FILMS.find((f) => f.id === exp.id);
    const frItem = localizedFilms.find((f) => f.id === exp.id);
    assert.ok(enItem && frItem, `Missing film ${exp.id}`);
    assert.equal(enItem.typeLabel, 'Culture · Sports · Event');
    assert.equal(frItem.typeLabel, 'Culture · Sport · Événement');
    assert.equal(enItem.url, exp.url);
    assert.equal(frItem.url, exp.url);
    assert.equal(enItem.image, exp.image);
    assert.equal(enItem.projectOverviewId, 'ca-symphony');
    assert.equal(enItem.projectOverviewLabel, 'Project Overview');
    assert.equal(frItem.projectOverviewLabel, 'Dossier Projet');
    assert.ok(enItem.backstory.includes(exp.enKeyword));
    assert.ok(enItem.backstory.includes('\n\n'));
    assert.ok(frItem.backstory.includes('\n\n'));
  }

  const gourbiEn = FILMS.find((f) => f.id === 'gourbi-nidhal-yahyaoui');
  const gourbiFr = localizedFilms.find((f) => f.id === 'gourbi-nidhal-yahyaoui');
  assert.ok(gourbiEn && gourbiFr);
  assert.equal(gourbiEn.title, 'GOURBI - Nidhal Yahyaoui');
  assert.equal(gourbiFr.title, 'GOURBI - Nidhal Yahyaoui');
  assert.equal(gourbiEn.credits, undefined);
  assert.equal(gourbiFr.credits, undefined);
  assert.equal(gourbiEn.productionHeading, 'Executive Production');
  assert.equal(gourbiEn.production, 'Yousri Kasmi');
  assert.equal(gourbiFr.productionHeading, 'Production exécutive');
  assert.equal(gourbiFr.production, 'Yousri Kasmi');
  assert.equal(gourbiEn.url, 'https://youtu.be/qWL2VqC-btg');
  assert.equal(gourbiEn.image, '/assets/aistudio/gourbi_a409e6fc.webp');
  assert.equal(gourbiEn.typeLabel, 'Culture · Music · Concert');
  assert.equal(gourbiFr.typeLabel, 'Culture · Musique · Concert');

  const feedbacksEn = FILMS.find((f) => f.id === 'access-denied-feedbacks');
  const feedbacksFr = localizedFilms.find((f) => f.id === 'access-denied-feedbacks');
  assert.ok(feedbacksEn && feedbacksFr);
  assert.equal(feedbacksEn.credits, 'Journalist - Sarah Ben Ali');
  assert.equal(feedbacksFr.credits, 'Journaliste - Sarah Ben Ali');
  assert.equal(feedbacksEn.clientName, 'Iris Production');
  assert.equal(feedbacksFr.clientName, 'Iris Production');
  assert.equal(feedbacksEn.url, '');
  assert.equal(feedbacksEn.year, '2022');
  assert.equal(feedbacksFr.year, '2022');
  assert.equal(
    feedbacksEn.image,
    '/assets/aistudio/Gemini_Generated_Image_8l0wc88l0wc88l0w_32a9f4a9.webp'
  );

  const chokranEn = FILMS.find((f) => f.id === 'chokran');
  const chokranFr = localizedFilms.find((f) => f.id === 'chokran');
  assert.ok(chokranEn && chokranFr);
  assert.equal(chokranEn.title, 'Chokran');
  assert.equal(chokranFr.title, 'Chokran');
  assert.equal(
    chokranEn.image,
    '/assets/aistudio/40f7d02c-a6b1-4875-9bb6-eff75ab471bd_daf1ed58.webp'
  );
  assert.equal(
    chokranFr.image,
    '/assets/aistudio/40f7d02c-a6b1-4875-9bb6-eff75ab471bd_daf1ed58.webp'
  );

  const terba7En = FILMS.find((f) => f.id === 'terba7-trawa7');
  const terba7Fr = localizedFilms.find((f) => f.id === 'terba7-trawa7');
  assert.ok(terba7En && terba7Fr);
  assert.equal(terba7En.title, 'Terba7 Trawa7');
  assert.equal(terba7Fr.title, 'Terba7 Trawa7');
  assert.equal(terba7En.embedUrl, 'https://www.youtube.com/embed/2B1sw9EXYfw?start=2828');
  assert.equal(terba7En.url, 'https://youtu.be/2B1sw9EXYfw?t=2828');
  assert.equal(terba7Fr.embedUrl, terba7En.embedUrl);
  assert.equal(terba7Fr.url, terba7En.url);

  const podcastEn = FILMS.find((f) => f.id === 'lefri9i-podcast-ep6');
  const podcastFr = localizedFilms.find((f) => f.id === 'lefri9i-podcast-ep6');
  assert.ok(podcastEn && podcastFr);
  assert.equal(podcastEn.title, 'Lefri9i Podcast');
  assert.equal(podcastFr.title, 'Lefri9i Podcast');
  assert.equal(podcastEn.image, '/assets/aistudio/podcast_a0af4e43.webp');
  assert.equal(podcastFr.image, '/assets/aistudio/podcast_a0af4e43.webp');
  assert.equal(
    podcastEn.embedUrl,
    'https://player.vimeo.com/video/1246993415?h=22aaac7c40&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479'
  );
  assert.equal(podcastEn.url, 'https://www.facebook.com/reel/1490214805383546');
  assert.ok(podcastEn.backstory.includes('first official podcast created by a Tunisian sports club'));
  assert.ok(podcastEn.backstory.includes('\n\nFor Episode 6, dedicated to Club Africain'));
  assert.equal(podcastFr.embedUrl, podcastEn.embedUrl);
  assert.equal(podcastFr.url, 'https://www.facebook.com/reel/1490214805383546');
  assert.ok(podcastFr.backstory.includes('\n\nPour l’épisode 6'));

  const passeportsEn = FILMS.find((f) => f.id === 'ca-passeports-ad');
  const passeportsFr = localizedFilms.find((f) => f.id === 'ca-passeports-ad');
  assert.ok(passeportsEn && passeportsFr);
  assert.equal(passeportsEn.title, 'CA - 25-26 Season Pass Campaign');
  assert.equal(passeportsFr.title, 'CA - 25-26 Season Pass Campaign');
  assert.equal(
    passeportsEn.url,
    'https://www.facebook.com/photo?fbid=1190861393082764&set=a.684604837041758'
  );
  assert.ok(passeportsEn.backstory.includes("Club Africain’s 2025/2026 season passes"));
  assert.equal(
    passeportsEn.image,
    '/assets/aistudio/fe3eb3ca-d953-46be-9952-40aed2389fd1_eda5eada.webp'
  );
  assert.equal(passeportsFr.url, passeportsEn.url);
  assert.equal(
    passeportsFr.image,
    '/assets/aistudio/fe3eb3ca-d953-46be-9952-40aed2389fd1_eda5eada.webp'
  );

  const handballEn = FILMS.find((f) => f.id === 'handball-jersey');
  const handballFr = localizedFilms.find((f) => f.id === 'handball-jersey');
  assert.ok(handballEn && handballFr);
  assert.equal(handballEn.year, '2024');
  assert.equal(handballEn.clientName, 'Club Africain');
  assert.equal(handballEn.url, 'https://www.instagram.com/reels/C_nWYs1om5Q/');
  assert.equal(handballFr.year, '2024');
  assert.equal(handballFr.clientName, 'Club Africain');
  assert.equal(handballFr.url, 'https://www.instagram.com/reels/C_nWYs1om5Q/');

  const derbyEn = FILMS.find((f) => f.id === 'inside-el-derby');
  const derbyFr = localizedFilms.find((f) => f.id === 'inside-el-derby');
  assert.ok(derbyEn && derbyFr);
  assert.equal(derbyEn.typeLabel, 'Sports · Football · Match Inside');
  assert.equal(derbyEn.year, '2023');
  assert.equal(
    derbyEn.image,
    '/assets/aistudio/fd534412-d253-4dd5-a731-edb6ad26044b_df5f1769.webp'
  );
  assert.equal(
    derbyEn.url,
    'https://clubafricain.com/🎥-inside-el-derby?fbclid=IwY2xjawWFAQQBHWpnL89CDEDlJMD0kq_kCbGWj1AdT7KFWZ-IrZj_iPsehSvO2nTu4tce3Q'
  );
  assert.equal(derbyFr.typeLabel, 'Sport · Football · Match Inside');
  assert.equal(derbyFr.year, '2023');
  assert.equal(
    derbyFr.image,
    '/assets/aistudio/fd534412-d253-4dd5-a731-edb6ad26044b_df5f1769.webp'
  );
  assert.equal(derbyFr.url, derbyEn.url);

  const liveIntroEn = FILMS.find((f) => f.id === 'live-streaming-intro');
  const liveIntroFr = localizedFilms.find((f) => f.id === 'live-streaming-intro');
  assert.ok(liveIntroEn && liveIntroFr);
  assert.equal(liveIntroEn.year, '2022');
  assert.equal(liveIntroEn.url, '');
  assert.equal(liveIntroEn.watchUrl, 'https://vimeo.com/786978695');
  assert.equal(liveIntroFr.year, '2022');
  assert.equal(liveIntroFr.url, '');

  const travauxEn = FILMS.find((f) => f.id === 'reportage-boutique-lefri9i');
  const travauxFr = localizedFilms.find((f) => f.id === 'reportage-boutique-lefri9i');
  assert.ok(travauxEn && travauxFr);
  assert.equal(travauxEn.title, 'Boutique Lefri9i Project Update');
  assert.equal(travauxEn.typeLabel, 'Sports · Report · Motion Design');
  assert.equal(travauxEn.year, '2026');
  assert.equal(travauxEn.url, 'https://www.facebook.com/reel/804870832669819');
  assert.ok(travauxEn.backstory.includes('ALL4ONE crowdfunding initiative'));
  assert.equal(travauxEn.image, '/assets/aistudio/travaux_8ec666ce.webp');
  assert.equal(travauxFr.title, 'Boutique Lefri9i Project Update');
  assert.equal(travauxFr.typeLabel, 'Sport · Reportage · Motion Design');
  assert.equal(travauxFr.year, '2026');
  assert.equal(travauxFr.url, 'https://www.facebook.com/reel/804870832669819');
  assert.equal(travauxFr.image, '/assets/aistudio/travaux_8ec666ce.webp');

  const boutiqueEn = FILMS.find((f) => f.id === 'boutique-lefri9i');
  const boutiqueFr = localizedFilms.find((f) => f.id === 'boutique-lefri9i');
  assert.ok(boutiqueEn && boutiqueFr);
  assert.equal(boutiqueEn.year, '2026');
  assert.equal(boutiqueEn.credits, undefined);
  assert.equal(boutiqueEn.url, 'https://clubafricain.com/play');
  assert.equal(boutiqueEn.image, '/assets/aistudio/boutique_c663c0d5.webp');
  assert.equal(boutiqueFr.year, '2026');
  assert.equal(boutiqueFr.credits, undefined);
  assert.equal(boutiqueFr.url, 'https://clubafricain.com/play');
  assert.equal(boutiqueFr.image, '/assets/aistudio/boutique_c663c0d5.webp');

  const basketballEn = FILMS.find((f) => f.id === 'ca-5th-basketball-aftermovie');
  const basketballFr = localizedFilms.find((f) => f.id === 'ca-5th-basketball-aftermovie');
  assert.ok(basketballEn && basketballFr);
  assert.equal(basketballEn.title, 'TOWARD EUDAIMONIA - The Fifth Crown');
  assert.equal(basketballEn.typeLabel, 'Sports · Basketball · Mini-Docu');
  assert.equal(basketballEn.credits, 'May 2025');
  assert.equal(basketballEn.clientName, 'Club Africain');
  assert.equal(basketballEn.url, 'https://clubafricain.com/play');
  assert.ok(basketballEn.backstory.includes('fifth Tunisian Championship title'));
  assert.equal(
    basketballEn.image,
    '/assets/aistudio/174d645d-1313-457d-89a2-982475db58c0_6f3bea61.webp'
  );
  assert.equal(basketballFr.title, 'TOWARD EUDAIMONIA - The Fifth Crown');
  assert.equal(basketballFr.typeLabel, 'Sport · Basketball · Mini-Docu');
  assert.equal(basketballFr.credits, 'Mai 2025');
  assert.equal(basketballFr.clientName, 'Club Africain');
  assert.equal(basketballFr.url, 'https://clubafricain.com/play');
  assert.equal(
    basketballFr.image,
    '/assets/aistudio/174d645d-1313-457d-89a2-982475db58c0_6f3bea61.webp'
  );

  const ghandriEn = FILMS.find((f) => f.id === 'nader-ghandri-message');
  const ghandriFr = localizedFilms.find((f) => f.id === 'nader-ghandri-message');
  assert.ok(ghandriEn && ghandriFr);
  assert.equal(ghandriEn.title, 'Nader Ghandri - The End of a Journey');
  assert.equal(ghandriEn.typeLabel, 'Sports · Personal Branding');
  assert.equal(ghandriEn.credits, undefined);
  assert.equal(ghandriEn.production, 'Draman Trabelsi');
  assert.equal(ghandriEn.clientName, 'Nader Ghandri');
  assert.equal(ghandriEn.year, '2023');
  assert.equal(ghandriEn.url, 'https://www.facebook.com/NaderGhandriOfficial');
  assert.ok(ghandriEn.backstory.includes('A farewell tribute to Nader Ghandri'));
  assert.equal(
    ghandriEn.image,
    '/assets/aistudio/e1a7853d-fa1f-4f18-9fb1-4c61f4c5f0fa_c1f68258.webp'
  );
  assert.equal(ghandriFr.title, 'Nader Ghandri - The End of a Journey');
  assert.equal(ghandriFr.url, 'https://www.facebook.com/NaderGhandriOfficial');
  assert.equal(ghandriFr.typeLabel, 'Sport · Personal Branding');
  assert.equal(ghandriFr.credits, undefined);
  assert.equal(ghandriFr.production, 'Draman Trabelsi');
  assert.equal(ghandriFr.clientName, 'Nader Ghandri');
  assert.equal(ghandriFr.year, '2023');
  assert.equal(
    ghandriFr.image,
    '/assets/aistudio/e1a7853d-fa1f-4f18-9fb1-4c61f4c5f0fa_c1f68258.webp'
  );

  const seiduEn = FILMS.find((f) => f.id === 'recru-seidu');
  const seiduFr = localizedFilms.find((f) => f.id === 'recru-seidu');
  assert.ok(seiduEn && seiduFr);
  assert.equal(seiduEn.title, 'Signing Reveal - Saidou Khan');
  assert.equal(seiduEn.credits, 'August 2025');
  assert.equal(
    seiduEn.backstory,
    'Official player signing reveal film introducing Saidou Khan to Club Africain supporters with dramatic red lighting and sculpted sound design.'
  );
  assert.equal(seiduEn.url, 'https://www.facebook.com/reel/747114271282582');
  assert.equal(
    seiduEn.image,
    '/assets/aistudio/7c7679e2-cc0f-4424-bc96-73dd9c44d36d_b85943cb.webp'
  );
  assert.equal(seiduFr.title, 'Signing Reveal - Saidou Khan');
  assert.equal(seiduFr.credits, 'Août 2025');
  assert.equal(seiduFr.url, 'https://www.facebook.com/reel/747114271282582');
  assert.equal(
    seiduFr.image,
    '/assets/aistudio/7c7679e2-cc0f-4424-bc96-73dd9c44d36d_b85943cb.webp'
  );

  const caVsAqsEn = FILMS.find((f) => f.id === 'ca-vs-aqs-aftermovie');
  const caVsAqsFr = localizedFilms.find((f) => f.id === 'ca-vs-aqs-aftermovie');
  assert.ok(caVsAqsEn && caVsAqsFr);
  assert.equal(caVsAqsEn.title, 'CA vs AQS - First Look');
  assert.equal(caVsAqsEn.videoAspectRatio, '9:16');
  assert.equal(caVsAqsEn.year, '2025');
  assert.equal(caVsAqsEn.typeLabel, 'Sports · Match Highlights');
  assert.equal(caVsAqsEn.url, 'https://www.instagram.com/clubafricain__officiel/reel/DRnwi53iA21/');
  assert.equal(caVsAqsEn.clientName, 'Club Africain & JII Sports');
  assert.equal(caVsAqsEn.credits, undefined);
  assert.ok(caVsAqsEn.backstory.includes('A quick-turnaround reel edited immediately'));
  assert.equal(caVsAqsEn.image, '/assets/aistudio/amical_2f8369b3.webp');
  assert.equal(caVsAqsFr.title, 'CA vs AQS - First Look');
  assert.equal(caVsAqsFr.videoAspectRatio, '9:16');
  assert.equal(caVsAqsFr.year, '2025');
  assert.equal(caVsAqsFr.typeLabel, 'Sport · Temps Forts');
  assert.equal(caVsAqsFr.url, 'https://www.instagram.com/clubafricain__officiel/reel/DRnwi53iA21/');
  assert.equal(caVsAqsFr.clientName, 'Club Africain & JII Sports');
  assert.equal(caVsAqsFr.credits, undefined);
  assert.equal(caVsAqsFr.image, '/assets/aistudio/amical_2f8369b3.webp');

  assert.equal(UI_COPY.en.portfolio.backstoryHeading, 'About');
  assert.equal(UI_COPY.fr.portfolio.backstoryHeading, 'À propos');

  const winNutritionEn = FILMS.find((f) => f.id === 'win-nutrition-ca');
  const winNutritionFr = localizedFilms.find((f) => f.id === 'win-nutrition-ca');
  assert.ok(winNutritionEn && winNutritionFr);
  assert.equal(winNutritionEn.title, 'WIN x CA - Partnership Announcement');
  assert.equal(winNutritionEn.credits, undefined);
  assert.equal(winNutritionEn.url, 'https://www.instagram.com/reels/DU1LgNDiB90/');
  assert.equal(winNutritionEn.videoAspectRatio, '9:16');
  assert.equal(winNutritionEn.clientName, 'Worth It Nutrition & Club Africain');
  assert.equal(winNutritionEn.year, '2026');
  assert.equal(
    winNutritionEn.image,
    '/assets/aistudio/c294975b-93b6-427b-b76f-d6b42eb427f3_b205cbe0.webp'
  );
  assert.equal(winNutritionFr.title, 'WIN x CA - Partnership Announcement');
  assert.equal(winNutritionFr.credits, undefined);
  assert.equal(winNutritionFr.url, 'https://www.instagram.com/reels/DU1LgNDiB90/');
  assert.equal(winNutritionFr.videoAspectRatio, '9:16');
  assert.equal(winNutritionFr.clientName, 'Worth It Nutrition & Club Africain');
  assert.equal(winNutritionFr.year, '2026');
  assert.equal(
    winNutritionFr.image,
    '/assets/aistudio/c294975b-93b6-427b-b76f-d6b42eb427f3_b205cbe0.webp'
  );

  const jerseyRevealEn = FILMS.find((f) => f.id === 'ca-home-jersey-djerba-2026');
  const jerseyRevealFr = localizedFilms.find((f) => f.id === 'ca-home-jersey-djerba-2026');
  assert.ok(jerseyRevealEn && jerseyRevealFr);
  assert.equal(jerseyRevealEn.title, 'CA - 26/27 Home Jersey Reveal');
  assert.equal(jerseyRevealEn.credits, 'Djerba 2026');
  assert.equal(jerseyRevealEn.year, '2026');
  assert.equal(jerseyRevealEn.backstoryHeading, 'About');
  assert.equal(jerseyRevealEn.clientName, 'Club Africain & Kelme');
  assert.equal(jerseyRevealEn.url, 'https://www.instagram.com/reel/DcRRBbco7SB/');
  assert.equal(jerseyRevealEn.videoAspectRatio, '9:16');
  assert.equal(
    jerseyRevealEn.image,
    '/assets/aistudio/67e84ab4-a653-43e1-b213-07cda567bced_a94293ee.webp'
  );
  assert.equal(jerseyRevealFr.title, 'CA - 26/27 Home Jersey Reveal');
  assert.equal(jerseyRevealFr.credits, 'Djerba 2026');
  assert.equal(jerseyRevealFr.year, '2026');
  assert.equal(jerseyRevealFr.backstoryHeading, 'À propos');
  assert.equal(jerseyRevealFr.clientName, 'Club Africain & Kelme');
  assert.equal(jerseyRevealFr.url, 'https://www.instagram.com/reel/DcRRBbco7SB/');
  assert.equal(jerseyRevealFr.videoAspectRatio, '9:16');
  assert.equal(
    jerseyRevealFr.image,
    '/assets/aistudio/67e84ab4-a653-43e1-b213-07cda567bced_a94293ee.webp'
  );

  const rawEn = FILMS.find((f) => f.id === 'raw-exhibition');
  const rawFr = localizedFilms.find((f) => f.id === 'raw-exhibition');
  assert.ok(rawEn && rawFr);
  assert.equal(rawEn.year, '2022');
  assert.equal(rawEn.backstoryHeading, 'About');
  assert.equal(rawFr.year, '2022');
  assert.equal(rawFr.backstoryHeading, 'À propos');

  const aiHackEn = FILMS.find((f) => f.id === 'ai-hack-tunisia');
  const aiHackFr = localizedFilms.find((f) => f.id === 'ai-hack-tunisia');
  assert.ok(aiHackEn && aiHackFr);
  assert.equal(aiHackEn.typeLabel, 'Tech · Event');
  assert.equal(aiHackEn.backstoryHeading, 'About');
  assert.equal(aiHackEn.year, '2022');
  assert.equal(aiHackEn.url, 'https://www.facebook.com/reel/468530158493547?t=0');
  assert.equal(aiHackFr.typeLabel, 'Tech · Événement');
  assert.equal(aiHackFr.backstoryHeading, 'À propos');
  assert.equal(aiHackFr.year, '2022');
  assert.equal(aiHackFr.url, 'https://www.facebook.com/reel/468530158493547?t=0');

  const jccEn = FILMS.find((f) => f.id === 'jcc-feedbacks');
  const jccFr = localizedFilms.find((f) => f.id === 'jcc-feedbacks');
  assert.ok(jccEn && jccFr);
  assert.equal(jccEn.title, 'JCC 2021 Feedbacks');
  assert.equal(jccEn.typeLabel, 'Culture · Event · Interviews');
  assert.equal(jccEn.production, "Académie d'Art de Carthage & Université Centrale");
  assert.equal(jccEn.image, '/assets/aistudio/thumbnail_jcc_800x600_df430ea7.webp');
  assert.equal(jccFr.title, 'JCC 2021 Feedbacks');
  assert.equal(jccFr.typeLabel, 'Culture · Événement · Interviews');
  assert.equal(jccFr.production, "Académie d'Art de Carthage & Université Centrale");
  assert.equal(jccFr.image, '/assets/aistudio/thumbnail_jcc_800x600_df430ea7.webp');

  const pointDocEn = FILMS.find((f) => f.id === 'point-doc');
  const pointDocFr = localizedFilms.find((f) => f.id === 'point-doc');
  assert.ok(pointDocEn && pointDocFr);
  assert.equal(pointDocEn.title, 'Point Doc 2022');
  assert.equal(pointDocEn.typeLabel, 'Culture · Event · Cinema');
  assert.equal(pointDocFr.title, 'Point Doc 2022');
  assert.equal(pointDocFr.typeLabel, 'Culture · Événement · Cinéma');

  const fashionEn = FILMS.find((f) => f.id === 'fashion-week');
  const fashionFr = localizedFilms.find((f) => f.id === 'fashion-week');
  assert.ok(fashionEn && fashionFr);
  assert.equal(fashionEn.typeLabel, 'Fashion · Event');
  assert.equal(fashionEn.production, "Académie d'Art de Carthage");
  assert.equal(fashionEn.clientName, 'Tunisian Fashion Week');
  assert.equal(fashionEn.url, '');
  assert.equal(fashionEn.watchUrl, 'https://www.youtube.com/watch?v=fW055fp7lgM');
  assert.equal(fashionFr.typeLabel, 'Mode · Événement');
  assert.equal(fashionFr.production, "Académie d'Art de Carthage");
  assert.equal(fashionFr.clientName, 'Tunisian Fashion Week');
  assert.equal(fashionFr.url, '');

  const hadharaEn = FILMS.find((f) => f.id === 'hadhara');
  const hadharaFr = localizedFilms.find((f) => f.id === 'hadhara');
  assert.ok(hadharaEn && hadharaFr);
  assert.equal(hadharaEn.title, 'Hadhara - LMG');
  assert.equal(hadharaEn.typeLabel, 'Music · Graphic Design');
  assert.equal(hadharaEn.backstoryHeading, 'About');
  assert.equal(
    hadharaEn.backstory,
    'Music Audio by Lefriki Musical Group performing "Hadhara" the 12rd track of "99 Hkeya w Hkeya Album". © 2021 CB Music Entertainment'
  );
  assert.equal(hadharaEn.production, 'Lefriki Musical Group');
  assert.equal(hadharaEn.year, '2021');
  assert.equal(hadharaFr.title, 'Hadhara - LMG');
  assert.equal(hadharaFr.typeLabel, 'Musique · Design Graphique');
  assert.equal(hadharaFr.backstoryHeading, 'À propos');
  assert.equal(hadharaFr.production, 'Lefriki Musical Group');
  assert.equal(hadharaFr.year, '2021');

  const liaEn = FILMS.find((f) => f.id === 'joujma-denya-lia');
  const liaFr = localizedFilms.find((f) => f.id === 'joujma-denya-lia');
  assert.ok(liaEn && liaFr);
  assert.equal(liaEn.title, 'Joujma & Denya - LIA');
  assert.equal(liaEn.typeLabel, 'Music · Graphic Design');
  assert.equal(liaEn.production, 'Lycée Ibn Arafa Djerba');
  assert.equal(liaEn.clientName, 'Lycée Ibn Arafa BAC21');
  assert.equal(liaEn.year, '2020');
  assert.equal(liaFr.title, 'Joujma & Denya - LIA');
  assert.equal(liaFr.typeLabel, 'Musique · Design Graphique');
  assert.equal(liaFr.backstoryHeading, 'À propos');
  assert.equal(liaFr.production, 'Lycée Ibn Arafa Djerba');
  assert.equal(liaFr.clientName, 'Lycée Ibn Arafa BAC21');
  assert.equal(liaFr.year, '2020');

  const ltdEn = FILMS.find((f) => f.id === 'chikha-fi-ryousna-ltd');
  const ltdFr = localizedFilms.find((f) => f.id === 'chikha-fi-ryousna-ltd');
  assert.ok(ltdEn && ltdFr);
  assert.equal(ltdEn.title, 'Chikha Fi Ryousna - LTD');
  assert.equal(ltdEn.typeLabel, 'Music · Graphic Design');
  assert.equal(ltdEn.production, 'Lycée Technique Djerba');
  assert.equal(ltdEn.clientName, 'Lycée Technique Djerba BAC21');
  assert.equal(ltdEn.year, '2020');
  assert.equal(ltdFr.title, 'Chikha Fi Ryousna - LTD');
  assert.equal(ltdFr.typeLabel, 'Musique · Design Graphique');
  assert.equal(ltdFr.backstoryHeading, 'À propos');
  assert.equal(ltdFr.production, 'Lycée Technique Djerba');
  assert.equal(ltdFr.clientName, 'Lycée Technique Djerba BAC21');
  assert.equal(ltdFr.year, '2020');

  const elHessEn = FILMS.find((f) => f.id === 'el-hess');
  const elHessFr = localizedFilms.find((f) => f.id === 'el-hess');
  assert.ok(elHessEn && elHessFr);
  assert.equal(elHessEn.title, "It's All About");
  assert.equal(elHessEn.typeLabel, 'Cinema · Trailer');
  assert.equal(elHessEn.production, 'Iris Production');
  assert.equal(elHessEn.clientName, 'Artify');
  assert.equal(elHessEn.year, '2022');
  assert.equal(elHessEn.url, 'https://artify.tn/fr/media/629e10286d295f69a8ca3f32/el-hess');
  assert.equal(elHessEn.sourceLabel, 'Watch on Artify');
  assert.equal(elHessEn.image, '/assets/aistudio/el_hess_00489837.webp');
  assert.equal(elHessFr.title, "It's All About");
  assert.equal(elHessFr.typeLabel, 'Cinéma · Trailer');
  assert.equal(elHessFr.backstoryHeading, 'Contexte');
  assert.equal(elHessFr.production, 'Iris Production');
  assert.equal(elHessFr.clientName, 'Artify');
  assert.equal(elHessFr.sourceLabel, 'Regarder sur Artify');
  assert.equal(elHessFr.year, '2022');

  const localizedFilmography = localizeFilmographyItems(FILMOGRAPHY_ITEMS, 'fr');
  assert.equal(localizedFilmography.length, FILMOGRAPHY_ITEMS.length);
  for (const entry of FILMOGRAPHY_ITEMS) {
    assert.ok(FILMOGRAPHY_FR[entry.id], `Missing French filmography translation for ${entry.id}`);
  }
  assert.equal(
    localizedFilmography.find((entry) => entry.id === 'filmo-terba7-trawa7')?.title,
    'Terba7 Trawa7'
  );
  assert.equal(
    localizedFilmography.find((entry) => entry.id === 'filmo-chokran')?.title,
    'Chokran'
  );

  const filmoBebEn = FILMOGRAPHY_ITEMS.find((entry) => entry.id === 'filmo-beb-el-rezk');
  const filmoBebFr = localizedFilmography.find((entry) => entry.id === 'filmo-beb-el-rezk');
  assert.ok(filmoBebEn && filmoBebFr);
  assert.equal(filmoBebEn.laurel, undefined);
  assert.equal(filmoBebFr.laurel, undefined);
  assert.equal(filmoBebEn.laurels?.length, 4);
  assert.equal(filmoBebEn.laurels?.[0].award, 'Best Screenplay');
  assert.equal(filmoBebFr.laurels?.[0].award, 'Meilleur Scénario');
  assert.equal(filmoBebEn.watchLabel, 'Watch Highlights');
  assert.equal(filmoBebFr.watchLabel, 'Voir les Highlights');
  assert.equal(filmoBebEn.highlights?.length, 2);
  assert.equal(filmoBebEn.highlights?.[0].url, 'https://vimeo.com/936321532');
  assert.equal(filmoBebEn.highlights?.[1].url, 'https://vimeo.com/929375048');
  assert.ok(filmoBebEn.highlights?.[0].embedUrl.includes('player.vimeo.com/video/936321532'));
  assert.ok(filmoBebEn.highlights?.[1].embedUrl.includes('player.vimeo.com/video/929375048'));
  assert.equal(filmoBebFr.highlights?.length, 2);
  assert.equal(filmoBebFr.highlights?.[1].url, 'https://vimeo.com/929375048');

  const filmoKnotsEn = FILMOGRAPHY_ITEMS.find((entry) => entry.id === 'filmo-knots');
  const filmoKnotsFr = localizedFilmography.find((entry) => entry.id === 'filmo-knots');
  assert.ok(filmoKnotsEn && filmoKnotsFr);
  assert.equal(filmoKnotsEn.laurel, undefined);
  assert.equal(filmoKnotsEn.watchLabel, 'Watch Trailer');
  assert.equal(filmoKnotsFr.watchLabel, 'Voir la bande-annonce');
  assert.equal(filmoKnotsEn.laurels?.length, 3);
  assert.equal(filmoKnotsEn.laurels?.[2].id, 'knots-a-premiere-vue-jcc-2025');
  assert.equal(filmoKnotsEn.laurels?.[2].award, 'Official Screening');
  assert.equal(filmoKnotsFr.laurels?.[2].award, 'Projection Officielle');
  assert.equal(filmoKnotsFr.laurels?.[2].festival, 'À Première Vue · JCC 2025');

  const filmoMerdumEn = FILMOGRAPHY_ITEMS.find((entry) => entry.id === 'filmo-merdum');
  const filmoMerdumFr = localizedFilmography.find((entry) => entry.id === 'filmo-merdum');
  assert.ok(filmoMerdumEn && filmoMerdumFr);
  assert.equal(filmoMerdumEn.laurel, undefined);
  assert.equal(filmoMerdumEn.laurels?.length, 7);
  assert.deepEqual(
    filmoMerdumEn.laurels?.map((l) => l.id),
    [
      'merdum-green-docs',
      'merdum-fifc',
      'merdum-african-sdgs',
      'merdum-cinema-mer',
      'merdum-nanocon',
      'merdum-neum',
      'merdum-belgrade-underwater-2026',
    ]
  );
  assert.deepEqual(
    filmoMerdumEn.laurels?.map((l) => l.logoSrc),
    [
      '/assets/aistudio/laurel_hd__merdum_green_1.webp',
      '/assets/aistudio/laurel__merdum_cineclimat.webp',
      '/assets/aistudio/laurel__merdum_sdgs.webp',
      '/assets/aistudio/laurel__merdum_ficm.webp',
      '/assets/aistudio/laurel__merdum_nanocon.webp',
      '/assets/aistudio/laurel__merdum_neum.webp',
      undefined,
    ]
  );
  assert.equal(filmoMerdumEn.laurels?.[0].hasBuiltInWreath, true);
  assert.equal(filmoMerdumEn.laurels?.[0].hideCaption, true);
  assert.equal(filmoMerdumEn.laurels?.[4].hasBuiltInWreath, true);
  assert.equal(filmoMerdumEn.laurels?.[6].award, 'Official Selection');
  assert.equal(filmoMerdumEn.laurels?.[6].location, 'Belgrade · 2026');
  assert.equal(filmoMerdumFr.laurels?.length, 7);
  assert.equal(filmoMerdumFr.laurels?.[0].logoSrc, '/assets/aistudio/laurel_hd__merdum_green_1.webp');
  assert.equal(filmoMerdumFr.laurels?.[4].logoSrc, '/assets/aistudio/laurel__merdum_nanocon.webp');
  assert.equal(filmoMerdumFr.laurels?.[4].hasBuiltInWreath, true);
  assert.equal(filmoMerdumFr.laurels?.[5].location, 'Herzégovine');
  assert.equal(filmoMerdumFr.laurels?.[6].award, 'Sélection Officielle');
  assert.equal(filmoMerdumFr.laurels?.[6].festival, '29th International Underwater Film Festival');
  assert.equal(filmoMerdumFr.laurels?.[6].location, 'Belgrade · 2026');

  for (const entry of FILMOGRAPHY_ITEMS) {
    const frEntry = localizedFilmography.find((item) => item.id === entry.id);
    assert.ok(frEntry);
    assert.equal(entry.laurel, undefined, `Legacy raster laurel should be replaced on ${entry.id}`);
    assert.deepEqual(
      frEntry.laurels?.map((l) => l.id) ?? [],
      entry.laurels?.map((l) => l.id) ?? [],
      `EN/FR laurel IDs must match on ${entry.id}`
    );
    assert.deepEqual(
      frEntry.laurels?.map((l) => l.logoSrc) ?? [],
      entry.laurels?.map((l) => l.logoSrc) ?? [],
      `EN/FR laurel logoSrc must match on ${entry.id}`
    );
  }

  const localizedCases = localizeCaseStudies(CASE_STUDIES, 'fr');
  assert.equal(localizedCases.length, CASE_STUDIES.length);
  for (const cs of CASE_STUDIES) {
    assert.ok(CASE_STUDIES_FR[cs.id], `Missing French case study translation for ${cs.id}`);
  }
  const chaosEn = CASE_STUDIES.find((cs) => cs.id === 'cout-invisible-du-chaos');
  const chaosFr = localizedCases.find((cs) => cs.id === 'cout-invisible-du-chaos');
  assert.ok(chaosEn && chaosFr);
  assert.equal(chaosEn.urlLabel, 'Read on LinkedIn');
  assert.equal(chaosFr.name, 'Le coût invisible du chaos');
  assert.equal(chaosFr.urlLabel, 'Lire sur LinkedIn');
  assert.equal(chaosFr.sections?.length, 6);
  assert.equal(chaosEn.image, '/assets/aistudio/thumbnail_invisible_cost_of_chaos_800x600_76df58b8.webp');

  const localizedBio = localizeBiographyDossier(BIOGRAPHY_DOSSIER, 'fr');
  assert.equal(localizedBio.id, BIOGRAPHY_DOSSIER.id);
  assert.ok(BIOGRAPHY_DOSSIER_FR.tagline);
  assert.ok(localizedBio.name !== BIOGRAPHY_DOSSIER.name);

  const localizedMerch = localizeMerchItems(MERCH_ITEMS, 'fr');
  assert.equal(localizedMerch.length, MERCH_ITEMS.length);
  for (const item of MERCH_ITEMS) {
    assert.ok(MERCH_FR[item.name], `Missing French merch translation for ${item.name}`);
  }
  assert.equal(localizedMerch[0].type, 'Sweatshirt');

  const localizedClients = localizeClientGroups(CLIENT_GROUPS, 'fr');
  assert.equal(localizedClients.length, CLIENT_GROUPS.length);
  for (const grp of CLIENT_GROUPS) {
    assert.ok(CLIENT_GROUPS_FR[grp.name], `Missing French client group translation for ${grp.name}`);
  }

  const localizedFeatures = localizeCreativeFeatures(CREATIVE_FEATURES, 'fr');
  assert.equal(localizedFeatures.length, CREATIVE_FEATURES.length);
  for (const feat of CREATIVE_FEATURES) {
    assert.ok(CREATIVE_FEATURES_FR[feat.id], `Missing French feature translation for ${feat.id}`);
  }

  const allResumeSources = [
    ...EXPERIENCE_LIST.map((e) => ({ ...e, track: 'experience' as const })),
    ...EDUCATION_LIST.map((e) => ({ ...e, track: 'education' as const })),
    ...INTERNSHIP_LIST.map((e) => ({ ...e, track: 'internship' as const })),
    ...CERTIFICATION_LIST.map((e) => ({ ...e, track: 'certification' as const })),
    ...TEACHING_LIST.map((e) => ({ ...e, track: 'teaching' as const })),
    ...VOLUNTEERING_LIST.map((e) => ({ ...e, track: 'volunteering' as const })),
  ];
  assert.equal(allResumeSources.length, 32);
  for (const entry of allResumeSources) {
    const key = getResumeTranslationKey(entry);
    assert.ok(RESUME_FR[key], `Missing French resume translation for ${key}`);
  }
  const localizedExp = localizeResumeEntries(EXPERIENCE_LIST, 'fr', 'experience');
  assert.equal(localizedExp.length, EXPERIENCE_LIST.length);

  const localizedAlbums = localizePhotoAlbums(PHOTO_ALBUMS, 'fr');
  assert.equal(localizedAlbums.length, 12);
  let totalPhotos = 0;
  for (const album of localizedAlbums) {
    assert.ok(PHOTO_ALBUMS_FR[album.id], `Missing French photo album translation for ${album.id}`);
    totalPhotos += album.photos.length;
    for (const photo of album.photos) {
      assert.ok(PHOTO_ALBUMS_FR[album.id].photos[photo.id], `Missing FR photo ${photo.id}`);
      assert.ok(photo.alt.trim().length > 0);
    }
  }
  assert.equal(totalPhotos, 83);
});

test('Localized helper labels, validation messages, folder names, racks, and legal documents support EN & FR', () => {
  assert.equal(UI_COPY.en.header.englishShort, 'EN');
  assert.equal(UI_COPY.fr.header.frenchShort, 'FR');

  assert.equal(translateSectionLabel('filmography', 'en'), 'Filmography');
  assert.equal(translateSectionLabel('filmography', 'fr'), 'Filmographie');
  assert.equal(translateFilmCategory('Cinema', 'fr'), 'Cinéma');
  assert.equal(translateFilmCategory('Sports', 'fr'), 'Sport');
  assert.equal(translateFilmographyFormat('Short Fiction', 'fr'), 'Court-métrage Fiction');
  assert.equal(translateWorkspaceMode('Color', 'fr'), 'Couleur');
  assert.equal(translateResumeTrackLabel('experience', 'fr'), 'Expérience');
  assert.equal(translateResumeTrackBadge('internship', 'fr'), 'Stage');
  assert.equal(translateMerchFilterLabel('Sweatshirt', 'fr'), 'Sweats');
  assert.equal(translateMerchType('Sweatshirt', 'fr'), 'Sweat');
  assert.equal(translateClientGroupName('Ministry of Culture', 'fr'), 'Ministère de la Culture');

  assert.equal(formatFolderIndex(0, 'en'), 'Folder 01');
  assert.equal(formatFolderIndex(0, 'fr'), 'Dossier 01');

  const racksFr = groupMerchByRack(MERCH_ITEMS, 'All', 'fr');
  assert.equal(racksFr[0].label, 'Portant 01 · Sweats');
  assert.equal(racksFr[1].label, 'Portant 02 · T-Shirts');

  const contactErrEn = validateContactInput({ name: '', email: 'x', message: '' }, 'en');
  const contactErrFr = validateContactInput({ name: '', email: 'x', message: '' }, 'fr');
  assert.equal(contactErrEn.errors.name, 'Please enter your name.');
  assert.equal(contactErrFr.errors.name, 'Veuillez saisir votre nom.');

  const readEn = estimateCaseStudyReadingTime(CASE_STUDIES[0], 200, 'en');
  const readFr = estimateCaseStudyReadingTime(CASE_STUDIES[0], 200, 'fr');
  assert.ok(readEn.label.endsWith('min read'));
  assert.ok(readFr.label.endsWith('min de lecture'));

  assert.equal(getLegalLinks('en')[0].label, 'Legal Notice');
  assert.equal(getLegalLinks('fr')[0].label, 'À propos Légal');
  assert.equal(getLegalDocument('privacy', 'en').heading, 'Privacy Policy');
  assert.equal(getLegalDocument('privacy', 'fr').heading, 'Politique de Confidentialité');

  assert.equal(UI_COPY.en.nleTutorial.welcomeTitle, 'Welcome to I.B Portfolio');
  assert.equal(UI_COPY.fr.nleTutorial.welcomeTitle, 'Welcome to I.B Portfolio');
  assert.equal(UI_COPY.en.nleTutorial.startBtn, 'Start Tutorial');
  assert.equal(UI_COPY.en.nleTutorial.skipBtn, 'Skip');
  assert.equal(UI_COPY.fr.nleTutorial.startBtn, 'Suivre le tutoriel');
  assert.equal(UI_COPY.fr.nleTutorial.skipBtn, 'Passer');
  for (const stepId of ['modes', 'monitor', 'timeline', 'transport', 'close'] as const) {
    assert.ok(UI_COPY.en.nleTutorial.steps[stepId].title.trim().length > 0);
    assert.ok(UI_COPY.en.nleTutorial.steps[stepId].body.trim().length > 0);
    assert.ok(UI_COPY.fr.nleTutorial.steps[stepId].title.trim().length > 0);
    assert.ok(UI_COPY.fr.nleTutorial.steps[stepId].body.trim().length > 0);
  }

  for (const syncState of ['synced', 'syncing', 'offline', 'pending', 'error'] as const) {
    assert.ok(UI_COPY.en.sync.statuses[syncState].trim().length > 0);
    assert.ok(UI_COPY.fr.sync.statuses[syncState].trim().length > 0);
    assert.ok(UI_COPY.en.sync.statusDescriptions[syncState].trim().length > 0);
    assert.ok(UI_COPY.fr.sync.statusDescriptions[syncState].trim().length > 0);
  }
  assert.equal(UI_COPY.fr.sync.panelHeading, 'Stockage Local & Synchro');
  assert.equal(UI_COPY.en.sync.panelHeading, 'Local Storage & Sync');
});
