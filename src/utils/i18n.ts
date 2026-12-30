import type {
  CaseEpisode,
  CaseSection,
  CaseStudy,
  ClientGroup,
  FeatureItem,
  FilmItem,
  FilmographyEntry,
  MerchItem,
  PhotoAlbum,
  ResumeEntry,
  ResumeTrack,
  TimelineClip,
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
import type { NleWorkspaceMode, PortfolioSection } from './timecode';

export type Language = 'en' | 'fr';

export const DEFAULT_LANGUAGE: Language = 'en';
export const LANGUAGE_STORAGE_KEY = 'portfolio-lang';

export function normalizeLanguage(raw?: string | null): Language {
  const normalized = (raw || '').trim().toLowerCase();
  if (normalized === 'fr' || normalized.startsWith('fr-')) {
    return 'fr';
  }
  return 'en';
}

export function resolveInitialLanguage(
  storage?: Pick<Storage, 'getItem'> | null,
  _navigatorLanguage?: string | null
): Language {
  try {
    const stored = storage?.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'en' || stored === 'fr') {
      return stored;
    }
    if (stored && stored.trim()) {
      return normalizeLanguage(stored);
    }
  } catch {
    // Ignore restricted storage access
  }
  return DEFAULT_LANGUAGE;
}

export function persistLanguage(
  lang: Language,
  storage?: Pick<Storage, 'setItem'> | null
): void {
  try {
    storage?.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage write errors (e.g. private mode / sandbox)
  }
}

export function toggleLanguage(current: Language): Language {
  return current === 'en' ? 'fr' : 'en';
}

export const UI_COPY = {
  en: {
    nav: {
      sections: {
        portfolio: 'Portfolio',
        filmography: 'Filmography',
        overviews: 'Projects Overviews',
        resume: 'Resume',
        'mobile-photography': 'Mobile photography',
        'lass-se': 'Lass SE',
        features: 'Features',
        clients: 'Clients',
        contact: 'Contact',
      } satisfies Record<Exclude<PortfolioSection, 'home'>, string>,
      homeLabel: 'Home',
      desktopNavAria: 'Portfolio sections',
      mobileNavAria: 'Mobile section navigation',
    },
    header: {
      scrollProgressAria: 'Section reading progress',
      switchLanguageAria: 'Switch language',
      englishShort: 'EN',
      frenchShort: 'FR',
      englishLabel: 'English',
      frenchLabel: 'Français',
    },
    closedDesktop: {
      openFolderPrefix: 'Open',
      wallpaperAlt: 'Lass desktop background',
    },
    nle: {
      closeWorkspaceAria: 'Close workspace window',
      closeTitle: 'Close',
      workspaceModeAria: 'Workspace mode',
      logoAlt: 'Lass — Ilyes Barbou',
      role: 'Video Editor & Creative Director',
      basedIn: 'Based in Tunisia',
      availableWorldwide: 'Available worldwide',
      openSectionPrefix: 'Open',
      pauseSequenceAria: 'Pause sequence playback',
      playSequenceAria: 'Play sequence playback',
      openBioAria: 'Open biography dossier',
      bioButton: 'Bio',
      contactHeading: 'Contact',
      contactPrompt: "Have a project in mind? Let's talk.",
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Email',
      takeALookBtn: 'Take a Look First',
      linksHeading: 'Links',
      downloadCvBtn: 'Download CV (PDF)',
    },
    nleTutorial: {
      dialogAria: 'Home navigation tutorial',
      reopenLabel: 'Tutorial',
      reopenAria: 'Open home navigation tutorial',
      welcomeKicker: 'Workspace Guide',
      welcomeTitle: 'Welcome to I.B Portfolio',
      welcomeBody:
        'This home page works like a film editing interface. Follow a quick 5-step walkthrough to explore every area, or skip straight to browsing.',
      startBtn: 'Start Tutorial',
      skipBtn: 'Skip',
      closeAria: 'Close tutorial',
      stepLabel: 'Step',
      prevBtn: 'Previous',
      nextBtn: 'Next',
      finishBtn: 'Finish',
      steps: {
        modes: {
          title: 'Workspace Modes & Language',
          body: 'Use the top bar to switch the side panel between direct Contact details, Social Links & CV, and vertical Reels—or switch EN / FR anytime.',
        },
        monitor: {
          title: 'Program Monitor & Quick Entry',
          body: 'The center screen tracks the active portfolio chapter as the playhead moves. Click its action button or “Take a Look First” to jump straight in.',
        },
        timeline: {
          title: 'Interactive Timeline (V1 & A1)',
          body: 'Click any clip along track V1 or scrub the time ruler to open Portfolio, Filmography, Overviews, Resume, Photography, Lass SE, Clients, or Contact.',
        },
        transport: {
          title: 'Playback, Timecode & Bio',
          body: 'Pause or resume sequence playback, open “Bio” to read Ilyes Barbou’s full editorial dossier, or reopen this tutorial anytime from the transport bar.',
        },
        close: {
          title: 'Close Interface & Desktop Folders',
          body: 'Click the gold dot at the top-left corner to close this editing interface and open the desktop view, where every page is organized as a folder.',
        },
      },
    },
    reels: {
      feedAria: 'Vertical Reels video feed',
      heading: 'Reels',
      previousReelAria: 'Previous reel',
      nextReelAria: 'Next reel',
      slowNetworkBuffering: 'Slow network · buffering…',
      loadingReel: 'Loading reel…',
      pauseNamedPrefix: 'Pause',
      playNamedPrefix: 'Play',
      pauseReelAria: 'Pause reel',
      playReelAria: 'Play reel',
      unmuteReelAria: 'Unmute reel',
      muteReelAria: 'Mute reel',
      volumeAria: 'Reel audio volume',
      indicatorsAria: 'Reel slide indicators',
      jumpToReelPrefix: 'Jump to reel',
      embedRestricted: 'Embed playback is restricted on this domain by Vimeo privacy settings.',
      watchOnVimeo: 'Watch on Vimeo',
      nextReelBtn: 'Skip to Next Reel',
    },
    videoPlayer: {
      slowConnection: 'Slow connection · optimizing stream…',
      loadingVideo: 'Loading video…',
      openExternalLink: 'Open external link',
      embedRestricted: 'This video cannot be embedded on this domain due to Vimeo privacy settings.',
      watchOnVimeo: 'Watch on Vimeo',
    },
    portfolio: {
      chooseProjectType: 'Choose Project Type',
      filterCategoryAria: 'Filter portfolio projects by category',
      openSearchAria: 'Open project search',
      searchLabel: 'Search projects by title or description keyword',
      searchPlaceholder: 'Search projects...',
      clearSearchAria: 'Clear search query',
      closeSearchAria: 'Close search',
      emptyTitle: 'No projects found',
      emptyBody: 'Try another keyword or reset your search filter.',
      resetSearch: 'Reset Search',
      watchAndSheet: 'Watch & project sheet',
      ctaLabel: "Let's Work Together",
      watchPrefix: 'Watch',
      modalScrollProgressAria: 'Project detail reading progress',
      prevProjectAria: 'Previous project',
      nextProjectAria: 'Next project',
      closeSheetAria: 'Close project sheet',
      closeButton: 'Close',
      backstoryHeading: 'About',
      productionHeading: 'Production',
      clientHeading: 'Client',
      viewSource: 'View Project Source',
      projectOverview: 'Project Overview',
      pressMedia: 'Press & Media',
    },
    secretPress: {
      backToPortfolio: 'Back to Portfolio',
      eyebrow: 'Press & Media Archive',
      readArticle: 'Read Article',
      articlesCountSuffix: 'Press Articles',
    },
    filmography: {
      chooseProjectGenre: 'Choose Project Genre',
      filterGenreAria: 'Filter filmography by genre',
      openSearchAria: 'Open filmography search',
      searchLabel: 'Search films by title, director, or synopsis keyword',
      searchPlaceholder: 'Search films...',
      clearSearchAria: 'Clear search query',
      closeSearchAria: 'Close search',
      emptyTitle: 'No projects found',
      emptyBody: 'Try another keyword or reset your search filter.',
      resetSearch: 'Reset Search',
      filmstripAria: '35mm filmography filmstrip',
      framePrefix: 'Frame',
      prevFrameAria: 'Previous filmstrip frame',
      nextFrameAria: 'Next filmstrip frame',
      directedBy: 'Directed by',
      festivalAwardsHeading: 'Festival Selections & Awards',
      showPoster: 'Show Film Poster',
      watch: 'Watch',
      festivalArchiveNote: 'Festival circuit release · Poster & synopsis archive',
      contactSheetHeading: 'Reel Contact Sheet',
      contactSheetHint: 'Select any frame to inspect in screening view',
      officialRelease: 'Official Release',
      imdbLabel: 'IMDb',
      linkLabel: 'Link',
      viewFrame: 'View Frame',
      screeningSuffix: 'screening',
      posterSuffix: 'poster',
      laurelSuffix: 'festival selections',
      inspectPrefix: 'Inspect',
      inspectSuffix: 'on screening frame',
    },
    overviews: {
      openFolder: 'Open Folder',
      modalScrollProgressAria: 'Project overview reading progress',
      closeOverviewAria: 'Close project overview',
      closeButton: 'Close',
      chaptersAria: 'Case study chapters',
      watchFilm: 'Watch Film',
      watchProject: 'Watch Project',
    },
    resume: {
      selectMilestones: 'Select milestones',
      filterTrackAria: 'Filter resume timeline by track',
      featuresEyebrow: 'Features',
      featuresHeading: 'What I do',
    },
    photography: {
      albumsAria: 'Photo albums',
      viewPhotoPrefix: 'View photo',
      emptyAlbum: 'No photographs in this album yet.',
      closeViewerAria: 'Close photo viewer',
      prevPhotoAria: 'Previous photo',
      nextPhotoAria: 'Next photo',
    },
    lassSe: {
      filterGarmentsAria: 'Filter Lass SE garments by type',
      piecesUnit: 'pieces',
      inspect: 'Inspect',
      inspectPrefix: 'Inspect',
      inspectSuffix: 'garment details',
      closeLookbookAria: 'Close garment lookbook',
      closeButton: 'Close',
      lookbookFooter: 'Designed by Ilyes Barbou · Lass SE Atelier Archive',
    },
    clients: {
      eyebrow: 'Popular Clients',
      heading: 'Awesome clients & partners',
      choosePartnerGroup: 'Choose Partner Group',
      filterPartnerAria: 'Filter clients by partner group',
    },
    contact: {
      eyebrow: 'Contact',
      heading: "Have a project in mind? Let's talk.",
      nameLabel: 'Your name',
      namePlaceholder: 'Your name',
      emailLabel: 'Your email',
      emailPlaceholder: 'you@studio.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Project, documentary, or creative direction',
      defaultMailSubject: 'Portfolio inquiry',
      messageLabel: 'Your message',
      messagePlaceholder: 'Tell me about your project, timeline, and scope...',
      submitButton: 'Send message',
      statusBeforeEmail: 'Message prepared for',
      statusAfterEmail:
        'If your email app did not open automatically, feel free to write directly.',
      previewLocationLine: 'Based in Tunisia · Available worldwide',
      previewSendButton: 'Send',
    },
    footer: {
      copyright: '© 2026 Ilyes Barbou. All rights reserved.',
      legalNavAria: 'Legal information',
      modalScrollProgressAria: 'Legal document reading progress',
      closeModalAria: 'Close legal document',
      closeButton: 'Close',
    },
    sync: {
      openPanelAria: 'Open persistent storage and sync status panel',
      closePanelAria: 'Close sync status panel',
      panelHeading: 'Local Storage & Sync',
      panelSubtitle: 'Offline reading cache',
      statuses: {
        synced: 'Synced',
        syncing: 'Syncing…',
        offline: 'Offline · Local',
        pending: 'Pending Sync',
        error: 'Cached Mode',
      },
      statusDescriptions: {
        synced: 'Portfolio content is synchronized and mirrored in persistent local storage for offline viewing.',
        syncing: 'Synchronizing latest portfolio updates with local storage…',
        offline: 'No internet connection. Browsing smoothly from persistent local storage.',
        pending: 'Local edits are queued in persistent storage and will sync automatically when online.',
        error: 'Remote refresh paused. Serving verified local cache safely.',
      },
      connectionLabel: 'Connection',
      onlineValue: 'Online',
      offlineValue: 'Offline',
      lastSyncedLabel: 'Last Sync',
      persistenceLabel: 'Persistent Storage',
      persistenceEnabled: 'Protected (Persistent)',
      persistenceStandard: 'Standard Browser Cache',
      persistenceUnsupported: 'Local Snapshot Active',
      enablePersistenceBtn: 'Keep Offline Cache Persistent',
      enablingPersistenceBtn: 'Requesting…',
      cachedItemsLabel: 'Offline Records',
      snapshotSizeLabel: 'Snapshot Size',
      browserUsageLabel: 'Browser Storage Used',
      offlineShellLabel: 'Offline App Shell',
      offlineShellReady: 'Ready (Service Worker)',
      offlineShellPending: 'Initializing…',
      pendingWritesLabel: 'Queued Updates',
      syncNowBtn: 'Sync Now',
      syncingBtn: 'Syncing…',
      clearCacheBtn: 'Clear Local Cache',
      clearingCacheBtn: 'Clearing…',
      cacheClearedFeedback: 'Local cache cleared.',
      persistenceGrantedFeedback: 'Persistent storage enabled.',
      persistenceDeniedFeedback: 'Browser retained standard storage policy (local cache remains active).',
      offlineNotice: 'Currently offline — reconnect to pull new server updates.',
    },
  },
  fr: {
    nav: {
      sections: {
        portfolio: 'Portfolio',
        filmography: 'Filmographie',
        overviews: 'Dossiers Projets',
        resume: 'CV',
        'mobile-photography': 'Photo Mobile',
        'lass-se': 'Lass SE',
        features: 'Compétences',
        clients: 'Clients',
        contact: 'Contact',
      } satisfies Record<Exclude<PortfolioSection, 'home'>, string>,
      homeLabel: 'Accueil',
      desktopNavAria: 'Sections du portfolio',
      mobileNavAria: 'Navigation mobile des sections',
    },
    header: {
      scrollProgressAria: 'Progression de lecture de la section',
      switchLanguageAria: 'Changer de langue',
      englishShort: 'EN',
      frenchShort: 'FR',
      englishLabel: 'English',
      frenchLabel: 'Français',
    },
    closedDesktop: {
      openFolderPrefix: 'Ouvrir',
      wallpaperAlt: 'Fond d’écran Lass',
    },
    nle: {
      closeWorkspaceAria: 'Fermer la fenêtre de montage',
      closeTitle: 'Fermer',
      workspaceModeAria: 'Mode de l’espace de travail',
      logoAlt: 'Lass — Ilyes Barbou',
      role: 'Monteur Vidéo & Directeur Artistique',
      basedIn: 'Basé en Tunisie',
      availableWorldwide: 'Disponible dans le monde entier',
      openSectionPrefix: 'Ouvrir',
      pauseSequenceAria: 'Mettre la séquence en pause',
      playSequenceAria: 'Lire la séquence',
      openBioAria: 'Ouvrir le dossier biographie',
      bioButton: 'Bio',
      contactHeading: 'Contact',
      contactPrompt: 'Un projet en tête ? Discutons-en.',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'E-mail',
      takeALookBtn: 'Découvrir d’abord',
      linksHeading: 'Liens',
      downloadCvBtn: 'Télécharger le CV (PDF)',
    },
    nleTutorial: {
      dialogAria: 'Tutoriel de navigation de la page d’accueil',
      reopenLabel: 'Tutoriel',
      reopenAria: 'Ouvrir le tutoriel de navigation',
      welcomeKicker: 'Guide Rapide',
      welcomeTitle: 'Welcome to I.B Portfolio',
      welcomeBody:
        'Cette page d’accueil fonctionne comme un logiciel de montage vidéo. Suivez un parcours rapide en 5 étapes pour maîtriser la navigation, ou passez directement.',
      startBtn: 'Suivre le tutoriel',
      skipBtn: 'Passer',
      closeAria: 'Fermer le tutoriel',
      stepLabel: 'Étape',
      prevBtn: 'Précédent',
      nextBtn: 'Suivant',
      finishBtn: 'Terminer',
      steps: {
        modes: {
          title: 'Modes & Langue',
          body: 'Utilisez la barre supérieure pour basculer le panneau latéral entre Contact direct, Liens & CV et Reels verticaux, ou changer la langue EN / FR.',
        },
        monitor: {
          title: 'Moniteur & Accès Rapide',
          body: 'L’écran central affiche le chapitre actif selon la tête de lecture. Cliquez sur son bouton ou sur « Découvrir d’abord » pour entrer immédiatement.',
        },
        timeline: {
          title: 'Timeline Interactive (V1 & A1)',
          body: 'Cliquez sur un bloc de la piste V1 ou déplacez le curseur sur la règle pour ouvrir Portfolio, Filmographie, Dossiers Projets, CV, Photo Mobile ou Contact.',
        },
        transport: {
          title: 'Lecture, Timecode & Bio',
          body: 'Mettez la séquence en pause ou reprenez la lecture, ouvrez « Bio » pour consulter le dossier complet d’Ilyes Barbou, ou relancez ce guide à tout moment.',
        },
        close: {
          title: 'Fermer l’interface & Dossiers',
          body: 'Cliquez sur le point doré en haut à gauche pour fermer l’interface de montage et accéder au bureau avec toutes les pages présentées sous forme de dossiers.',
        },
      },
    },
    reels: {
      feedAria: 'Flux vidéo vertical Reels',
      heading: 'Reels',
      previousReelAria: 'Reel précédent',
      nextReelAria: 'Reel suivant',
      slowNetworkBuffering: 'Connexion lente · mise en tampon…',
      loadingReel: 'Chargement du reel…',
      pauseNamedPrefix: 'Mettre en pause',
      playNamedPrefix: 'Lire',
      pauseReelAria: 'Mettre le reel en pause',
      playReelAria: 'Lire le reel',
      unmuteReelAria: 'Réactiver le son du reel',
      muteReelAria: 'Couper le son du reel',
      volumeAria: 'Volume audio du reel',
      indicatorsAria: 'Indicateurs de reels',
      jumpToReelPrefix: 'Aller au reel',
      embedRestricted: 'La lecture intégrée sur ce domaine est restreinte par Vimeo.',
      watchOnVimeo: 'Voir sur Vimeo',
      nextReelBtn: 'Passer au reel suivant',
    },
    videoPlayer: {
      slowConnection: 'Connexion lente · optimisation du flux…',
      loadingVideo: 'Chargement de la vidéo…',
      openExternalLink: 'Ouvrir le lien externe',
      embedRestricted: 'Cette vidéo ne peut pas être intégrée sur ce domaine en raison de ses paramètres Vimeo.',
      watchOnVimeo: 'Voir sur Vimeo',
    },
    portfolio: {
      chooseProjectType: 'Choisir un type de projet',
      filterCategoryAria: 'Filtrer les projets du portfolio par catégorie',
      openSearchAria: 'Ouvrir la recherche de projets',
      searchLabel: 'Rechercher des projets par titre ou mot-clé',
      searchPlaceholder: 'Rechercher des projets...',
      clearSearchAria: 'Effacer la recherche',
      closeSearchAria: 'Fermer la recherche',
      emptyTitle: 'Aucun projet trouvé',
      emptyBody: 'Essayez un autre mot-clé ou réinitialisez votre filtre.',
      resetSearch: 'Réinitialiser la recherche',
      watchAndSheet: 'Voir le film & la fiche',
      ctaLabel: 'Travaillons ensemble',
      watchPrefix: 'Regarder',
      modalScrollProgressAria: 'Progression de lecture du projet',
      prevProjectAria: 'Projet précédent',
      nextProjectAria: 'Projet suivant',
      closeSheetAria: 'Fermer la fiche projet',
      closeButton: 'Fermer',
      backstoryHeading: 'À propos',
      productionHeading: 'Production',
      clientHeading: 'Client',
      viewSource: 'Voir le lien source',
      projectOverview: 'Dossier Projet',
      pressMedia: 'Presse & Médias',
    },
    secretPress: {
      backToPortfolio: 'Retour au Portfolio',
      eyebrow: 'Archives Presse & Médias',
      readArticle: 'Lire l’article',
      articlesCountSuffix: 'Articles de Presse',
    },
    filmography: {
      chooseProjectGenre: 'Choisir un format',
      filterGenreAria: 'Filtrer la filmographie par format',
      openSearchAria: 'Ouvrir la recherche filmographique',
      searchLabel: 'Rechercher un film par titre, réalisateur ou synopsis',
      searchPlaceholder: 'Rechercher des films...',
      clearSearchAria: 'Effacer la recherche',
      closeSearchAria: 'Fermer la recherche',
      emptyTitle: 'Aucun projet trouvé',
      emptyBody: 'Essayez un autre mot-clé ou réinitialisez votre filtre.',
      resetSearch: 'Réinitialiser la recherche',
      filmstripAria: 'Pellicule filmographique 35 mm',
      framePrefix: 'Plan',
      prevFrameAria: 'Plan précédent',
      nextFrameAria: 'Plan suivant',
      directedBy: 'Réalisé par',
      festivalAwardsHeading: 'Sélections & Prix en Festivals',
      showPoster: 'Afficher l’affiche',
      watch: 'Regarder',
      festivalArchiveNote: 'Parcours en festivals · Archives affiche & synopsis',
      contactSheetHeading: 'Planche Contact',
      contactSheetHint: 'Sélectionnez un plan pour l’ouvrir en visionneuse',
      officialRelease: 'Sortie Officielle',
      imdbLabel: 'IMDb',
      linkLabel: 'Lien',
      viewFrame: 'Voir le cadre',
      screeningSuffix: 'projection',
      posterSuffix: 'affiche',
      laurelSuffix: 'sélections en festivals',
      inspectPrefix: 'Examiner',
      inspectSuffix: 'sur la visionneuse',
    },
    overviews: {
      openFolder: 'Ouvrir le dossier',
      modalScrollProgressAria: 'Progression de lecture du dossier',
      closeOverviewAria: 'Fermer le dossier projet',
      closeButton: 'Fermer',
      chaptersAria: 'Chapitres de l’étude de cas',
      watchFilm: 'Voir le film',
      watchProject: 'Voir le projet',
    },
    resume: {
      selectMilestones: 'Filtrer le parcours',
      filterTrackAria: 'Filtrer le CV par parcours',
      featuresEyebrow: 'Compétences',
      featuresHeading: 'Ce que je fais',
    },
    photography: {
      albumsAria: 'Albums photo',
      viewPhotoPrefix: 'Voir la photo',
      emptyAlbum: 'Aucune photo dans cet album pour le moment.',
      closeViewerAria: 'Fermer la visionneuse photo',
      prevPhotoAria: 'Photo précédente',
      nextPhotoAria: 'Photo suivante',
    },
    lassSe: {
      filterGarmentsAria: 'Filtrer les pièces Lass SE par catégorie',
      piecesUnit: 'pièces',
      inspect: 'Voir',
      inspectPrefix: 'Examiner',
      inspectSuffix: 'détails de la pièce',
      closeLookbookAria: 'Fermer l’aperçu de la pièce',
      closeButton: 'Fermer',
      lookbookFooter: 'Création par Ilyes Barbou · Archives Atelier Lass SE',
    },
    clients: {
      eyebrow: 'Clients & Partenaires',
      heading: 'Ils m’ont fait confiance',
      choosePartnerGroup: 'Choisir un partenaire',
      filterPartnerAria: 'Filtrer les clients par groupe',
    },
    contact: {
      eyebrow: 'Contact',
      heading: 'Un projet en tête ? Discutons-en.',
      nameLabel: 'Votre nom',
      namePlaceholder: 'Votre nom',
      emailLabel: 'Votre e-mail',
      emailPlaceholder: 'vous@studio.com',
      subjectLabel: 'Objet',
      subjectPlaceholder: 'Projet, documentaire ou direction artistique',
      defaultMailSubject: 'Demande de collaboration — Portfolio',
      messageLabel: 'Votre message',
      messagePlaceholder: 'Parlez-moi de votre projet, de vos délais et de vos besoins...',
      submitButton: 'Envoyer le message',
      statusBeforeEmail: 'Message préparé pour',
      statusAfterEmail:
        'Si votre messagerie ne s’est pas ouverte automatiquement, n’hésitez pas à écrire directement.',
      previewLocationLine: 'Basé en Tunisie · Disponible partout',
      previewSendButton: 'Envoyer',
    },
    footer: {
      copyright: '© 2026 Ilyes Barbou. Tous droits réservés.',
      legalNavAria: 'Informations légales',
      modalScrollProgressAria: 'Progression de lecture des informations légales',
      closeModalAria: 'Fermer les informations légales',
      closeButton: 'Fermer',
    },
    sync: {
      openPanelAria: 'Ouvrir l’état de synchronisation et le stockage local',
      closePanelAria: 'Fermer le panneau de synchronisation',
      panelHeading: 'Stockage Local & Synchro',
      panelSubtitle: 'Consultation hors ligne',
      statuses: {
        synced: 'Synchronisé',
        syncing: 'Synchro…',
        offline: 'Hors ligne · Local',
        pending: 'En attente',
        error: 'Mode Cache',
      },
      statusDescriptions: {
        synced: 'Le contenu du portfolio est synchronisé et sauvegardé en stockage local persistant pour la consultation hors ligne.',
        syncing: 'Synchronisation des dernières mises à jour avec le stockage local…',
        offline: 'Aucune connexion internet. Consultation fluide depuis le stockage local persistant.',
        pending: 'Modifications locales en attente : la synchronisation reprendra automatiquement dès le retour en ligne.',
        error: 'Actualisation distante en pause. Lecture sécurisée depuis le cache local.',
      },
      connectionLabel: 'Connexion',
      onlineValue: 'En ligne',
      offlineValue: 'Hors ligne',
      lastSyncedLabel: 'Dernière synchro',
      persistenceLabel: 'Stockage persistant',
      persistenceEnabled: 'Protégé (Persistant)',
      persistenceStandard: 'Cache navigateur standard',
      persistenceUnsupported: 'Instantané local actif',
      enablePersistenceBtn: 'Activer la persistance locale',
      enablingPersistenceBtn: 'Activation…',
      cachedItemsLabel: 'Contenus hors ligne',
      snapshotSizeLabel: 'Taille de l’instantané',
      browserUsageLabel: 'Espace local utilisé',
      offlineShellLabel: 'Application hors ligne',
      offlineShellReady: 'Prêt (Service Worker)',
      offlineShellPending: 'Initialisation…',
      pendingWritesLabel: 'En file d’attente',
      syncNowBtn: 'Synchroniser',
      syncingBtn: 'Synchro…',
      clearCacheBtn: 'Vider le cache local',
      clearingCacheBtn: 'Suppression…',
      cacheClearedFeedback: 'Cache local vidé.',
      persistenceGrantedFeedback: 'Stockage persistant activé.',
      persistenceDeniedFeedback: 'Le navigateur conserve sa politique standard (le cache local reste actif).',
      offlineNotice: 'Hors ligne actuellement — reconnectez-vous pour récupérer les nouveautés.',
    },
  },
} as const;

export function translateSectionLabel(
  section: Exclude<PortfolioSection, 'home'>,
  lang: Language
): string {
  return UI_COPY[lang].nav.sections[section];
}

const FILM_CATEGORY_FR: Record<string, string> = {
  All: 'Tous',
  'TV Series': 'Séries TV',
  Art: 'Art',
  Culture: 'Culture',
  Cinema: 'Cinéma',
  'TV Show': 'Émissions TV',
  Sports: 'Sport',
  Tech: 'Tech',
  Fashion: 'Mode',
  Music: 'Musique',
};

export function translateFilmCategory(category: string, lang: Language): string {
  if (lang === 'en') return category;
  return FILM_CATEGORY_FR[category] ?? category;
}

const FILMOGRAPHY_FORMAT_FR: Record<string, string> = {
  All: 'Tous',
  'Short Fiction': 'Court-métrage Fiction',
  Documentary: 'Documentaire',
  'Short Documentary': 'Court-métrage Documentaire',
  'TV Series': 'Série TV',
  'TV Show': 'Émission TV',
};

export function translateFilmographyFormat(format: string, lang: Language): string {
  if (lang === 'en') return format;
  return FILMOGRAPHY_FORMAT_FR[format] ?? format;
}

const WORKSPACE_MODE_FR: Record<NleWorkspaceMode, string> = {
  Contact: 'Contact',
  Links: 'Liens',
  Reels: 'Reels',
  Color: 'Couleur',
};

export function translateWorkspaceMode(mode: NleWorkspaceMode, lang: Language): string {
  if (lang === 'en') return mode;
  return WORKSPACE_MODE_FR[mode] ?? mode;
}

const RESUME_TRACK_TAB_FR: Record<'all' | ResumeTrack, string> = {
  all: 'Tout',
  experience: 'Expérience',
  education: 'Formation',
  internship: 'Stages',
  certification: 'Certifications',
  teaching: 'Enseignement',
  volunteering: 'Bénévolat',
};

export function translateResumeTrackLabel(
  track: 'all' | ResumeTrack,
  lang: Language
): string {
  if (lang === 'fr') return RESUME_TRACK_TAB_FR[track];
  switch (track) {
    case 'all':
      return 'All';
    case 'experience':
      return 'Experience';
    case 'education':
      return 'Education';
    case 'internship':
      return 'Internships';
    case 'certification':
      return 'Certifications';
    case 'teaching':
      return 'Teaching';
    case 'volunteering':
      return 'Volunteering';
  }
}

const RESUME_TRACK_BADGE_FR: Record<ResumeTrack, string> = {
  experience: 'Expérience',
  education: 'Formation',
  internship: 'Stage',
  certification: 'Certification',
  teaching: 'Enseignement',
  volunteering: 'Bénévolat',
};

export function translateResumeTrackBadge(track: ResumeTrack, lang: Language): string {
  if (lang === 'fr') return RESUME_TRACK_BADGE_FR[track];
  switch (track) {
    case 'experience':
      return 'Experience';
    case 'education':
      return 'Education';
    case 'internship':
      return 'Internship';
    case 'certification':
      return 'Certification';
    case 'teaching':
      return 'Teaching';
    case 'volunteering':
      return 'Volunteering';
  }
}

export function translateMerchFilterLabel(
  filter: 'All' | 'Sweatshirt' | 'T-Shirt',
  lang: Language
): string {
  if (lang === 'fr') {
    if (filter === 'All') return 'Tous';
    if (filter === 'Sweatshirt') return 'Sweats';
    return 'T-Shirts';
  }
  if (filter === 'All') return 'All';
  if (filter === 'Sweatshirt') return 'Sweatshirts';
  return 'T-Shirts';
}

export function translateMerchType(type: string, lang: Language): string {
  if (lang === 'fr' && type === 'Sweatshirt') {
    return 'Sweat';
  }
  return type;
}

const CLIENT_GROUP_FR: Record<string, string> = {
  All: 'Tous',
  'Club Africain': 'Club Africain',
  'Iris Production': 'Iris Production',
  'Ministry of Culture': 'Ministère de la Culture',
  'Brika Agency': 'Brika Agency',
  'Ocean Studio': 'Ocean Studio',
  'Art’Coolique Studios': 'Art’Coolique Studios',
  'Pulse Prod': 'Pulse Prod',
  Other: 'Autres',
};

export function translateClientGroupName(name: string, lang: Language): string {
  if (lang === 'en') return name;
  return CLIENT_GROUP_FR[name] ?? name;
}

export function localizeTimelineClips(clips: readonly TimelineClip[], lang: Language): TimelineClip[] {
  if (lang === 'en') return [...clips];
  return clips.map((clip) => {
    const tr = TIMELINE_CLIPS_FR[clip.id];
    if (!tr) return clip;
    return {
      ...clip,
      label: tr.label ?? clip.label,
      subtitle: tr.subtitle ?? clip.subtitle,
    };
  });
}

export function localizeFilms(films: readonly FilmItem[], lang: Language): FilmItem[] {
  if (lang === 'en') return [...films];
  return films.map((film) => {
    const tr = FILMS_FR[film.id];
    if (!tr) return film;
    return {
      ...film,
      ...tr,
    };
  });
}

export function localizeFilmographyItems(
  items: readonly FilmographyEntry[],
  lang: Language
): FilmographyEntry[] {
  if (lang === 'en') return [...items];
  return items.map((item) => {
    const tr = FILMOGRAPHY_FR[item.id];
    if (!tr) return item;
    const mergedLaurels = item.laurels
      ? item.laurels.map((baseLaurel) => {
          const translatedLaurel = tr.laurels?.find((entry) => entry.id === baseLaurel.id);
          return translatedLaurel ? { ...baseLaurel, ...translatedLaurel } : baseLaurel;
        })
      : undefined;
    return {
      ...item,
      ...tr,
      laurels: mergedLaurels ?? item.laurels,
    };
  });
}

function mergeCaseStudyOverride(
  study: CaseStudy,
  override?: (typeof CASE_STUDIES_FR)[string]
): CaseStudy {
  if (!override) return study;

  let mergedChapters = study.chapters;
  if (study.chapters && override.chapters) {
    const episodes: CaseEpisode[] = study.chapters.episodes.map((ep, idx) => {
      const epOverride = override.chapters?.episodes?.[idx];
      return epOverride ? { ...ep, ...epOverride } : ep;
    });
    mergedChapters = {
      ...study.chapters,
      heading: override.chapters.heading ?? study.chapters.heading,
      lead: override.chapters.lead ?? study.chapters.lead,
      episodes,
    };
  }

  let mergedSections = study.sections;
  if (study.sections && override.sections) {
    mergedSections = study.sections.map((sec, idx): CaseSection => {
      const secOverride = override.sections?.[idx];
      return secOverride ? { ...sec, ...secOverride } : sec;
    });
  }

  return {
    ...study,
    ...override,
    chapters: mergedChapters,
    sections: mergedSections,
  };
}

export function localizeCaseStudy(study: CaseStudy, lang: Language): CaseStudy {
  if (lang === 'en') return study;
  return mergeCaseStudyOverride(study, CASE_STUDIES_FR[study.id]);
}

export function localizeCaseStudies(studies: readonly CaseStudy[], lang: Language): CaseStudy[] {
  if (lang === 'en') return [...studies];
  return studies.map((cs) => localizeCaseStudy(cs, lang));
}

export function localizeBiographyDossier(dossier: CaseStudy, lang: Language): CaseStudy {
  if (lang === 'en') return dossier;
  return mergeCaseStudyOverride(dossier, BIOGRAPHY_DOSSIER_FR);
}

export function localizeMerchItems(items: readonly MerchItem[], lang: Language): MerchItem[] {
  if (lang === 'en') return [...items];
  return items.map((item) => {
    const tr = MERCH_FR[item.name];
    if (!tr) return item;
    return {
      ...item,
      name: tr.name ?? item.name,
      story: tr.story ?? item.story,
      // Keep canonical item.type ('Sweatshirt' | 'T-Shirt') for groupMerchByRack; render via translateMerchType
    };
  });
}

export function localizeClientGroups(groups: readonly ClientGroup[], lang: Language): ClientGroup[] {
  if (lang === 'en') return [...groups];
  return groups.map((group) => {
    const tr = CLIENT_GROUPS_FR[group.name];
    if (!tr) return group;
    return {
      ...group,
      partners: tr.partners ?? group.partners,
    };
  });
}

export function localizeResumeEntries<T extends ResumeEntry>(
  entries: readonly T[],
  lang: Language,
  fallbackTrack?: ResumeTrack
): T[] {
  if (lang === 'en') return [...entries];
  return entries.map((entry) => {
    const key = getResumeTranslationKey({
      track: entry.track ?? fallbackTrack,
      sortDate: entry.sortDate,
      role: entry.role,
    });
    const tr = RESUME_FR[key];
    if (!tr) return entry;
    return {
      ...entry,
      period: tr.period ?? entry.period,
      role: tr.role ?? entry.role,
      org: tr.org ?? entry.org,
      description: tr.description ?? entry.description,
      link: entry.link
        ? {
            ...entry.link,
            label: tr.linkLabel ?? entry.link.label,
          }
        : undefined,
    };
  });
}

export function localizeCreativeFeatures(
  features: readonly FeatureItem[],
  lang: Language
): FeatureItem[] {
  if (lang === 'en') return [...features];
  return features.map((feat) => {
    const tr = CREATIVE_FEATURES_FR[feat.id];
    if (!tr) return feat;
    return {
      ...feat,
      ...tr,
    };
  });
}

export function localizePhotoAlbums(albums: readonly PhotoAlbum[], lang: Language): PhotoAlbum[] {
  if (lang === 'en') return [...albums];
  return albums.map((album) => {
    const tr = PHOTO_ALBUMS_FR[album.id];
    if (!tr) return album;
    return {
      ...album,
      title: tr.title,
      location: tr.location,
      camera: tr.camera,
      description: tr.description,
      photos: album.photos.map((photo) => {
        const photoTr = tr.photos[photo.id];
        if (!photoTr) return photo;
        return {
          ...photo,
          alt: photoTr.alt,
          caption: photoTr.caption,
        };
      }),
    };
  });
}
