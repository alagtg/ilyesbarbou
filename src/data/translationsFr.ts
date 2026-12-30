import type {
  CaseEpisode,
  CaseSection,
  CaseStudy,
  FilmItem,
  FilmographyEntry,
  FeatureItem,
  MerchItem,
  PhotoAlbum,
  ResumeEntry,
  TimelineClip,
} from './portfolioData';

export const TIMELINE_CLIPS_FR: Record<string, { label: string; subtitle: string }> = {
  'v1-portfolio': {
    label: 'Portfolio',
    subtitle: 'Sélection · Films & Séries',
  },
  'v1-filmography': {
    label: 'Filmographie',
    subtitle: 'Cinéma, Documentaires & Sélections en Festivals',
  },
  'v1-overviews': {
    label: 'Dossiers Projets',
    subtitle: 'Dossiers Projets · Analyses Créatives',
  },
  'v1-resume': {
    label: 'CV',
    subtitle: 'Expériences, Résidences & Formation',
  },
  'v1-mobile-photography': {
    label: 'Photo Mobile',
    subtitle: 'Albums Photo · TN Derby & Regards de Terrain',
  },
  'v1-lass-se': {
    label: 'Lass SE',
    subtitle: 'Création Textile · Lass’ Special Edition',
  },
  'v1-features': {
    label: 'Compétences',
    subtitle: 'Montage Vidéo, Design Graphique & Direction Artistique',
  },
  'v1-clients': {
    label: 'Clients',
    subtitle: 'Partenaires & Maisons de Production',
  },
  'v1-contact': {
    label: 'Contact',
    subtitle: 'Démarrer une collaboration · Prise de contact',
  },
  'a1-clients-roll': {
    label: 'Bande Logos Clients',
    subtitle: 'Plus de 35 marques, studios et diffuseurs partenaires',
  },
};

export interface FilmTranslation {
  title?: string;
  typeLabel?: string;
  client?: string;
  clientName?: string;
  production?: string;
  productionHeading?: string;
  backstory?: string;
  backstoryHeading?: string;
  credits?: string;
  sourceLabel?: string;
  projectOverviewLabel?: string;
  pressMediaLabel?: string;
}

export const FILMS_FR: Record<string, FilmTranslation> = {
  'beb-el-rezk': {
    title: 'Beb El Rezk',
    typeLabel: 'Série TV · Drame',
    client: 'Al Watania 1 · 20 épisodes',
    clientName: 'Al Watania 1',
    production: 'Iris Production',
    backstory:
      '« Beb El Rezk » marque une étape clé dans mon parcours de monteur, en collaborant avec une équipe talentueuse pour façonner 20 épisodes captivants diffusés pendant le Ramadan 2024 sur Al Watania 1 (Chaîne de Télévision Nationale Tunisienne).',
    credits: 'Réalisé par Heifel Ben Youssef · 20 épisodes',
    sourceLabel: 'Voir les séquences montées',
  },
  'bag-of-bones': {
    title: 'Bag of Bones',
    typeLabel: 'Art · Publicité',
    client: 'Artiphany · Brika Agency',
    clientName: 'Artiphany',
    production: 'Brika Agency',
    backstoryHeading: 'Contexte',
    backstory:
      'Film de lancement cinématographique conçu pour la campagne Kickstarter du jeu de cartes « Bag of Bones » d’Artiphany. Par le rythme, les transitions et la narration visuelle, le film transforme chaque illustration en un voyage immersif révélant l’univers singulier de mystère et d’imaginaire du jeu.',
    credits: 'Co-monté avec Ahmed Oueslati',
  },
  'book-fair': {
    title: 'Foire Nationale du Livre Tunisien',
    typeLabel: 'Culture · Événement',
    client: 'Ministère des Affaires Culturelles',
    clientName: 'Ministère des Affaires Culturelles',
    production:
      'L’Établissement National pour la Promotion des Festivals et des Manifestations Culturelles et Artistiques',
    backstoryHeading: 'Contexte',
    backstory:
      'Film officiel de promotion et de couverture culturelle de la Foire Nationale du Livre Tunisien, célébrant la littérature tunisienne, les maisons d’édition et les rencontres avec le public.',
  },
  'access-denied': {
    title: 'Access Denied',
    typeLabel: 'Cinéma · Documentaire',
    client: 'Long-métrage documentaire',
    clientName: 'Long-métrage documentaire indépendant',
    production: 'Iris Production',
    backstory:
      '« Access Denied » est arrivé juste après mon stage de fin d’études, marquant ma première incursion dans le montage de long-métrage. Grâce à la confiance du réalisateur, le film a conquis le public et nourri ma passion pour la portée artistique du cinéma.',
    credits: 'Réalisé par Heifel Ben Youssef',
    pressMediaLabel: 'Presse & Médias',
  },
  'el-hess': {
    title: "It's All About",
    typeLabel: 'Cinéma · Trailer',
    client: 'Iris Production · Artify',
    clientName: 'Artify',
    production: 'Iris Production',
    backstoryHeading: 'Contexte',
    backstory:
      'Trailer promotionnel du film tunisien « It\'s All About » (الحس), écrit et réalisé par Heifel Ben Youssef et produit par Iris Production, disponible en streaming sur Artify.',
    credits: 'Réalisé par Heifel Ben Youssef',
    sourceLabel: 'Regarder sur Artify',
  },
  zina: {
    title: 'N°111 Zina',
    typeLabel: 'Cinéma · Court-métrage',
    client: 'Court-métrage de fiction',
    clientName: 'Université Centrale',
    production: 'École de Cinéma — Université Centrale',
    backstory:
      '« N°111 Zina » est un projet marquant dans mon parcours de monteur vidéo. Ce fut mon premier court-métrage et mon projet de fin d’études, où j’ai découvert la puissance du montage pour façonner les émotions et raconter une histoire. Le film a reçu la meilleure note du jury et a constitué la première étape de mon parcours au cinéma.',
    credits: 'Réalisé par Wajdi Ben Rekhaies',
    sourceLabel: 'Voir sur Vimeo',
    pressMediaLabel: 'Presse & Médias',
  },
  izanami: {
    title: 'Izanami',
    typeLabel: 'Cinéma · Court-métrage',
    client: 'Court-métrage de fiction',
    clientName: 'Université Centrale',
    production: 'École de Cinéma — Université Centrale',
    backstory:
      '« Izanami » était mon deuxième projet de fin d’études, où j’ai continué à développer mon style de montage et mon approche narrative. Travailler sur deux courts-métrages dans un calendrier exigeant m’a appris à rester concentré, à m’adapter rapidement et à maintenir la qualité sous pression.',
    credits: 'Réalisé par Mohamed Refki Ayech',
    sourceLabel: 'Regarder sur Artify',
    pressMediaLabel: 'Presse & Médias',
  },
  'the-choice': {
    title: 'The Choice',
    typeLabel: 'Cinéma · Court-métrage',
    client: 'Court-métrage de fiction',
    clientName: 'Université Centrale',
    production: 'École de Cinéma — Université Centrale',
    backstory:
      '« The Choice » a couronné mon parcours académique à l’Université Centrale, refermant un chapitre marquant au moment de passer au cinéma professionnel.',
    credits: 'Réalisé par Wajdi Ben Rekhaies',
    sourceLabel: 'Voir sur Vimeo',
  },
  'words-we-dont-say': {
    title: 'The Words We Don’t Say',
    typeLabel: 'Cinéma · Court-métrage',
    client: 'ATSR · Iris Production',
    clientName: 'ATSR',
    production: 'Iris Production',
    backstory:
      'Court-métrage de drame social produit par Iris Production pour l’Association Tunisienne de la Santé de la Reproduction (ATSR). Au montage, j’ai travaillé à construire le souffle émotionnel et la narration du film, en équilibrant la justesse intime des interprétations avec la portée des thématiques sociales abordées.',
    credits: 'Réalisé par Heifel Ben Youssef',
  },
  knots: {
    title: 'Knots (Les Nœuds)',
    typeLabel: 'Cinéma · Court-métrage',
    client: 'Court-métrage de fiction',
    clientName: 'ESAC Gammarth',
    production: 'ESAC',
    backstory:
      '« Knots — Saber Yahki » reste l’un des projets les plus marquants de mon parcours de monteur. Au-delà du défi technique consistant à transformer un ours linéaire de 19 minutes en un montage final non linéaire de 10 minutes, le film m’a permis d’explorer comment le montage peut révéler la psychologie intérieure d’un personnage.\n\nEn étroite collaboration avec le réalisateur Ghazi Arfaoui, nous avons façonné la structure narrative au fil de multiples itérations, en utilisant le rythme, la fragmentation et les glissements temporels pour refléter l’état émotionnel de Saber. Cette collaboration a été une expérience à la fois cinématographique et humaine, où le montage est devenu un espace de réécriture, de questionnement et de découverte du récit.',
    credits: 'Réalisé par Ghazi Arfaoui',
    projectOverviewLabel: 'Dossier Projet',
  },
  'les-buveurs-teaser': {
    title: 'Les Buveurs des Larmes',
    typeLabel: 'Cinéma · Trailer',
    client: 'Montage trailer · Réal. Hazar Abbassi',
    clientName: 'Hazar Abbassi',
    production: 'ESAC Gammarth',
    backstory:
      'Bande-annonce officielle montée pour le court-métrage de Hazar Abbassi « Les Buveurs des Larmes » (خنڤة العطش), sculptant la tension rythmique et l’atmosphère du trailer sans monter l’œuvre complète.',
    credits: 'Trailer monté par Ilyes Barbou · Film réalisé par Hazar Abbassi',
  },
  'amel-teaser': {
    title: 'Amel',
    typeLabel: 'Cinéma · Trailer',
    client: 'Montage trailer · Réal. Rahma Ben Jemaa',
    clientName: 'Rahma Ben Jemaa',
    production: 'ESAC Gammarth',
    backstory:
      'Trailer officiel monté pour le court-métrage de Rahma Ben Jemaa « Amel » (آمال), concentrant ses performances dramatiques et sa reconnaissance en festival en 94 secondes.',
    credits: 'Trailer monté par Ilyes Barbou · Film réalisé par Rahma Ben Jemaa',
  },
  'as-long-as-we-still-dream-trailer': {
    title: 'As Long As We Still Dream',
    typeLabel: 'Cinéma · Bande-annonce',
    client: 'Montage bande-annonce · Réal. Ghassen Jerbi',
    clientName: 'Ghassen Jerbi',
    production: 'ESAC Gammarth',
    backstory:
      'Bande-annonce officielle montée pour le film de Ghassen Jerbi « As Long As We Still Dream » (مادام نحلمو), sculptant son rythme visuel atmosphérique et sa tension dramatique.',
    credits: 'Bande-annonce montée par Ilyes Barbou · Film réalisé par Ghassen Jerbi',
  },
  'ca-symphony': {
    title: 'CA Symphony : The Harmony of History',
    typeLabel: 'Culture · Sport · Événement',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain & Socios Clubistes',
    production: 'Lefri9i Play',
    backstory:
      'Premier chapitre et prototype de la série documentaire CA Symphony, filmé le 18 mars 2025 au Théâtre Municipal de Tunis. Mêlant témoignages d’organisateurs, de spectateurs et de musiciens à des motifs musicaux récurrents, l’esthétique noir et blanc inscrit la soirée dans le patrimoine vivant.\n\nPlutôt que de conclure sur les applaudissements finaux, le film s’achève sur le public quittant le théâtre en chantant encore — le concert s’achève, mais le chant demeure.',
    projectOverviewLabel: 'Dossier Projet',
  },
  'ca-symphony-vol2': {
    title: 'CA Symphony : Beyond the First Note',
    typeLabel: 'Culture · Sport · Événement',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain & Socios Clubistes',
    production: 'Lefri9i Play',
    backstory:
      'Deuxième chapitre de la série CA Symphony, filmé le 6 septembre 2025 à l’Amphithéâtre romain d’Oudhna à ciel ouvert. Posant la question de l’après-succès, le cadre élargi et le format de 8 min 38 accordent une large place aux témoignages humains des supporters, des organisateurs et de l’orchestre.\n\nUne fois la dernière interview terminée et le public parti, quelques musiciens de l’orchestre entonnent un chant — répondant aux supporters dans leur propre langue.',
    credits: 'Vol. 2 · Amphithéâtre d’Oudhna',
    projectOverviewLabel: 'Dossier Projet',
  },
  'ca-symphony-vol3': {
    title: 'CA Symphony : Crescendo',
    typeLabel: 'Culture · Sport · Événement',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain & Socios Clubistes',
    production: 'Lefri9i Play',
    backstory:
      'Troisième chapitre tourné dans le cadre le plus majestueux de la série, le 28 août 2026 au Théâtre Romain de Carthage. Empruntant son titre à la montée progressive en intensité et porté par la devise « Remember. Believe. Belong. », il entrelace l’émotion des coulisses et l’élan symphonique.\n\nLà où les deux premiers volets s’achevaient après le concert, Crescendo se conclut au cœur même de la musique avec un plan-séquence ininterrompu de près d’une minute sur un pianiste totalement habité par son jeu.',
    credits: 'Vol. 3 · Théâtre romain de Carthage',
    projectOverviewLabel: 'Dossier Projet',
  },
  'gourbi-nidhal-yahyaoui': {
    title: 'GOURBI - Nidhal Yahyaoui',
    typeLabel: 'Culture · Musique · Concert',
    client: 'Nidhal Yahyaoui · GOURBI',
    clientName: 'Nidhal Yahyaoui',
    productionHeading: 'Production exécutive',
    production: 'Yousri Kasmi',
    backstory:
      'Film de concert officiel pour « GOURBI » de Nidhal Yahyaoui, mêlant montage rythmique de scène, lumières chaleureuses et énergie musicale tunisienne.',
  },
  'access-denied-feedbacks': {
    title: 'Access Denied — Réactions du public',
    typeLabel: 'Culture · Cinéma · Réactions',
    client: 'Iris Production · Long-métrage documentaire',
    clientName: 'Iris Production',
    production: 'Iris Production',
    backstory:
      'Réactions à chaud et témoignages recueillis à la sortie des projections du long-métrage documentaire « Access Denied » de Heifel Ben Youssef, reflétant l’émotion immédiate des spectateurs.',
    credits: 'Journaliste - Sarah Ben Ali',
  },
  chokran: {
    title: 'Chokran',
    typeLabel: 'Émission TV',
    client: 'Telvza TV · Pulse Prod',
    clientName: 'Telvza TV',
    production: 'Pulse Prod',
    backstory:
      'Émission télévisée diffusée sur Telvza TV et produite par Pulse Prod, dédiée à la gratitude et à la mise en lumière de figures et d’institutions tunisiennes inspirantes.',
    credits: 'Réalisé par Ahmed Bouriga',
  },
  'terba7-trawa7': {
    title: 'Terba7 Trawa7',
    typeLabel: 'Émission TV',
    client: 'Tunisna TV · Pulse Prod',
    clientName: 'Tunisna TV',
    production: 'Pulse Prod',
    backstory:
      'Émission télévisée de divertissement animée par Jaafar Guesmi, diffusée sur Tunisna TV et produite par Pulse Prod.',
    credits: 'Réalisé par Houssem Nefzi',
  },
  'lefri9i-podcast-ep6': {
    title: 'Lefri9i Podcast',
    typeLabel: 'Sport · Podcast',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Lefri9i Podcast est le premier podcast officiel créé par un club sportif tunisien, développé par Lefri9i Play comme une nouvelle plateforme de narration, de culture club et d’engagement des supporters. Ce format vise à mettre en lumière les voix qui font le Club Africain, à célébrer son héritage et à créer un nouveau lien entre le club, son public et ses partenaires à travers des contenus numériques au format long.\n\nPour l’épisode 6, consacré au sacre du Club Africain en Championnat Arabe de Handball, j’ai contribué au concept et au montage, en façonnant le rythme, la structure et la fluidité narrative de l’épisode. À travers des échanges exclusifs et des perspectives historiques, l’épisode capture les émotions de cet exploit tout en explorant l’héritage derrière la victoire.',
  },
  'ca-passeports-ad': {
    title: 'CA - 25-26 Season Pass Campaign',
    typeLabel: 'Sport · Publicité',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Film promotionnel produit par Lefri9i Play pour les abonnements de saison 2025/2026 du Club Africain. Bâti autour de l’identité du club et de la culture des supporters, le film mêle narration visuelle rouge et blanche et rythme dynamique pour encourager les fans à renouveler leur engagement et rester connectés au club.',
    credits: 'Sortie juillet 2025',
  },
  'handball-jersey': {
    title: 'Révélation Maillot Handball',
    typeLabel: 'Sport · Publicité',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Film commercial de lancement dévoilant le maillot officiel de handball du Club Africain pour la Boutique Lefri9i, porté par un sound design incisif et un montage dynamique.',
  },
  'inside-el-derby': {
    title: 'Inside El Derby',
    typeLabel: 'Sport · Football · Match Inside',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Immersion au cœur du Club Africain pendant la tension d’El Derby, tissant préparation dans les vestiaires, drame sur le terrain et ferveur des tribunes.',
  },
  'live-streaming-intro': {
    title: 'Générique Live Streaming',
    typeLabel: 'Sport · Motion Design',
    client: 'Motion design · Club Africain',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Ouverture officielle en motion design créée pour les retransmissions en direct des matchs du Club Africain, posant une signature visuelle énergique pour les flux numériques.',
  },
  'reportage-boutique-lefri9i': {
    title: 'Boutique Lefri9i Project Update',
    typeLabel: 'Sport · Reportage · Motion Design',
    client: 'Boutique Lefri9i · Club Africain',
    clientName: 'Boutique Lefri9i',
    production: 'Lefri9i Play',
    backstory:
      'Reportage d’avancement produit par Lefri9i Play retraçant le chantier de la Boutique officielle Lefri9i du Club Africain à Laouina. Mêlant narration en voix off et images des coulisses, la vidéo met en valeur le travail accompli, l’engagement des équipes et la contribution des supporters via l’initiative ALL4ONE.',
    credits: 'Monté par Ilyes Barbou',
  },
  'boutique-lefri9i': {
    title: 'Boutique Lefri9i',
    typeLabel: 'Sport · Publicité',
    client: 'Boutique Lefri9i · Club Africain',
    clientName: 'Boutique Lefri9i',
    production: 'Lefri9i Play',
    backstory:
      'Film vitrine présentant l’espace de vente officiel Boutique Lefri9i du Club Africain, ses collections et ses équipements de match Kelme.',
  },
  'ca-5th-basketball-aftermovie': {
    title: 'TOWARD EUDAIMONIA - The Fifth Crown',
    typeLabel: 'Sport · Basketball · Mini-Docu',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Ce mini-documentaire suit le Club Africain Basketball le jour de son cinquième titre de champion de Tunisie. Mêlant moments en coulisses, réactions des joueurs, discours de vestiaire et ferveur du public, le film capture les émotions qui ont marqué cette journée historique, de l’attente à la célébration.',
    credits: 'Mai 2025',
  },
  'nader-ghandri-message': {
    title: 'Nader Ghandri - The End of a Journey',
    typeLabel: 'Sport · Personal Branding',
    client: 'Nader Ghandri · Draman Trabelsi',
    clientName: 'Nader Ghandri',
    production: 'Draman Trabelsi',
    backstory:
      'Hommage d’adieu à Nader Ghandri, raconté à travers sa propre voix et ses souvenirs. Mêlant voix off et moments marquants de son passage au Club Africain, la vidéo capture le lien entre un joueur, un club et ses supporters alors qu’il clôt un chapitre majeur de sa carrière.',
  },
  'recru-seidu': {
    title: 'Signing Reveal - Saidou Khan',
    typeLabel: 'Sport · Annonce Recrue',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Vidéo officielle de présentation du joueur Saidou Khan auprès des supporters du Club Africain, entre éclairage rouge dramatique et design sonore sculpté.',
    credits: 'Août 2025',
  },
  'ca-vs-aqs-aftermovie': {
    title: 'CA vs AQS - First Look',
    typeLabel: 'Sport · Temps Forts',
    client: 'Club Africain & JII Sports · Lefri9i Play',
    clientName: 'Club Africain & JII Sports',
    production: 'Lefri9i Play',
    backstory:
      'Reel monté dans la foulée du match amical du Club Africain face aux Al Qods Stars, organisé par JII et le Club Africain en novembre 2025. Un trailer dynamique mettant en lumière l’ambiance de la rencontre et ses moments forts avant la sortie du récapitulatif complet.',
  },
  'win-nutrition-ca': {
    title: 'WIN x CA - Partnership Announcement',
    typeLabel: 'Sport · Publicité',
    client: 'Worth It Nutrition & Club Africain · Lefri9i Play',
    clientName: 'Worth It Nutrition & Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Film publicitaire d’annonce du partenariat entre Worth It Nutrition et le Club Africain, articulé autour de plans produits incisifs et d’un rythme sportif soutenu.',
  },
  'ca-home-jersey-djerba-2026': {
    title: 'CA - 26/27 Home Jersey Reveal',
    typeLabel: 'Sport · Publicité',
    client: 'Club Africain & Kelme · Lefri9i Play',
    clientName: 'Club Africain & Kelme',
    production: 'Lefri9i Play',
    backstoryHeading: 'À propos',
    backstory:
      'Film officiel de campagne tourné à Djerba dévoilant le maillot domicile Kelme 2026/2027 du Club Africain autour du concept créatif « Beyond the Last Breath ».',
    credits: 'Djerba 2026',
  },
  'raw-exhibition': {
    title: 'Exposition RAW',
    typeLabel: 'Art · Publicité',
    client: 'Musk & Amber · Brika Agency',
    clientName: 'Musk and Amber',
    production: 'Brika Agency',
    backstoryHeading: 'À propos',
    backstory:
      'Film vitrine capturant les œuvres, les jeux de lumière et l’atmosphère de l’exposition RAW à la galerie Musk & Amber à Tunis.',
  },
  'ai-hack-tunisia': {
    title: 'AI Hack Tunisia',
    typeLabel: 'Tech · Événement',
    client: "Innov'i — EU4Innovation · Iris Production",
    clientName: "Innov'i — EU4Innovation",
    production: 'Iris Production',
    backstoryHeading: 'À propos',
    backstory:
      'Film événementiel du hackathon d’intelligence artificielle phare de Tunisie, mettant en valeur les sprints de développement, les sessions de mentorat et les temps forts.',
  },
  'point-doc': {
    title: 'Point Doc 2022',
    typeLabel: 'Culture · Événement · Cinéma',
    client: 'Doc House · Ocean Studio',
    clientName: 'Doc House',
    production: 'Ocean Studio',
    backstory:
      'Aftermovie réalisé avec Ocean Studio pour l’édition 2022 de Point Doc par Doc House, documentant projections, masterclasses et échanges autour du cinéma documentaire tunisien.',
  },
  'jcc-feedbacks': {
    title: 'JCC 2021 Feedbacks',
    typeLabel: 'Culture · Événement · Interviews',
    client: 'Journées Cinématographiques de Carthage',
    clientName: 'Journées Cinématographiques de Carthage (JCC)',
    production: "Académie d'Art de Carthage & Université Centrale",
    backstory:
      'Cette vidéo a été réalisée lors de mon stage aux Journées Cinématographiques de Carthage dans le cadre de mes études à l’Université Centrale, capturant les réactions à vif des festivaliers.',
  },
  'fashion-week': {
    title: 'TN Fashion Week 2K21',
    typeLabel: 'Mode · Événement',
    client: 'Tunisian Fashion Week',
    clientName: 'Tunisian Fashion Week',
    production: "Académie d'Art de Carthage",
    backstory:
      'Cette vidéo a été produite lors de mon stage à la Tunisian Fashion Week – Tozeur 2K21 dans le cadre de mes études à l’Université Centrale.',
  },
  hadhara: {
    title: 'Hadhara - LMG',
    typeLabel: 'Musique · Design Graphique',
    client: 'Lefriki Musical Group',
    clientName: 'Lefriki Musical Group',
    production: 'Lefriki Musical Group',
    backstoryHeading: 'À propos',
    backstory:
      'Music Audio by Lefriki Musical Group performing "Hadhara" the 12rd track of "99 Hkeya w Hkeya Album". © 2021 CB Music Entertainment',
  },
  'joujma-denya-lia': {
    title: 'Joujma & Denya - LIA',
    typeLabel: 'Musique · Design Graphique',
    client: 'Lycée Ibn Arafa BAC21 · Lycée Ibn Arafa Djerba',
    clientName: 'Lycée Ibn Arafa BAC21',
    production: 'Lycée Ibn Arafa Djerba',
    backstoryHeading: 'À propos',
    backstory:
      'Projet musical et design graphique réalisé pour le Lycée Ibn Arafa Djerba (BAC21), mêlant typographie arabe sur mesure et direction visuelle autour du titre « Joujma & Denya ».',
  },
  'chikha-fi-ryousna-ltd': {
    title: 'Chikha Fi Ryousna - LTD',
    typeLabel: 'Musique · Design Graphique',
    client: 'Lycée Technique Djerba BAC21 · Lycée Technique Djerba',
    clientName: 'Lycée Technique Djerba BAC21',
    production: 'Lycée Technique Djerba',
    backstoryHeading: 'À propos',
    backstory:
      'Projet musical et design graphique réalisé pour le Lycée Technique Djerba (BAC21), alliant illustration sur mesure, textures papier déchiré et direction visuelle autour du titre « Chikha Fi Ryousna ».',
  },
};

export interface FilmographyTranslation {
  title?: string;
  typeLabel?: string;
  director?: string;
  synopsis?: string;
  watchLabel?: string;
  laurels?: { id: string; award: string; festival: string; location?: string }[];
}

export const FILMOGRAPHY_FR: Record<string, FilmographyTranslation> = {
  'filmo-beb-el-rezk': {
    title: 'Beb El Rezk',
    typeLabel: 'Série TV · 20 Épisodes',
    synopsis:
      'Après 23 ans d’exil, Slim rentre en Tunisie pour enterrer son père et reprendre la ferme familiale. Il découvre que son premier amour, Narjes, est mariée à l’associé de son père, Hajj Taher, un homme dont la fortune s’est bâtie sur la corruption et l’exploitation.',
    watchLabel: 'Voir les Highlights',
    laurels: [
      {
        id: 'beb-tn-radio-screenplay-2024',
        award: 'Meilleur Scénario',
        festival: 'TN Radio Ramadan Awards',
        location: '2024',
      },
      {
        id: 'beb-diwan-jury-2024',
        award: 'Prix du Jury',
        festival: 'Diwan Awards',
        location: '2024',
      },
      {
        id: 'beb-sony-best-series-2024',
        award: 'Meilleure Série',
        festival: 'Sony Tunisia Awards',
        location: '2024',
      },
      {
        id: 'beb-tn-radio-set-2024',
        award: 'Meilleur Décor',
        festival: 'TN Radio Ramadan Awards',
        location: '2024',
      },
    ],
  },
  'filmo-access-denied': {
    title: 'Access Denied',
    typeLabel: 'Documentaire',
    synopsis:
      'Ramzi est un jeune Tunisien atteint du syndrome de Gilles de la Tourette. Son seul remède est le cannabis, substance interdite en Tunisie. Il lutte pour obtenir une autorisation de traitement et découvre le monde du théâtre.',
    laurels: [
      {
        id: 'access-jcc-2022',
        award: 'Mention Spéciale',
        festival: 'JCC · Journées Cinématographiques de Carthage',
        location: '2022',
      },
      {
        id: 'access-cinema-africa-2023',
        award: 'Sélection Officielle',
        festival: 'Cinema Africa',
        location: 'Oct. 2023',
      },
    ],
  },
  'filmo-knots': {
    title: 'Knots (Les Nœuds)',
    typeLabel: 'Court-métrage de fiction',
    synopsis:
      'Passionné de psychanalyse, Saber, un jeune homme, dirige des séances de thérapie clandestines dans le garage de ses parents en échange de médicaments.',
    watchLabel: 'Voir la bande-annonce',
    laurels: [
      {
        id: 'knots-pisff-panorama-2025',
        award: 'Sélection Officielle',
        festival: 'PISFF Panorama',
        location: '2025',
      },
      {
        id: 'knots-cine-mana-2024',
        award: 'Meilleur Film',
        festival: 'Ciné Mana',
        location: '2024',
      },
      {
        id: 'knots-a-premiere-vue-jcc-2025',
        award: 'Projection Officielle',
        festival: 'À Première Vue · JCC 2025',
        location: 'TV5MONDE · COPEAM',
      },
    ],
  },
  'filmo-between-planes': {
    title: 'Between Planes',
    typeLabel: 'Court-métrage Documentaire',
    synopsis:
      'Am Moussa a passé sa jeunesse à vouloir quitter la Tunisie en quête d’un avenir meilleur à l’étranger. Après des années de tentatives avortées, il choisit de rester, comprenant que ce qu’il cherchait ailleurs résidait en lui depuis toujours.',
    laurels: [
      {
        id: 'between-jcc-regards-2024',
        award: 'Regards Croisés',
        festival: 'JCC · Journées Cinématographiques de Carthage',
        location: '2024',
      },
    ],
  },
  'filmo-terba7-trawa7': {
    title: 'Terba7 Trawa7',
    typeLabel: 'Émission TV',
    synopsis:
      'Émission télévisée de divertissement animée par Jaafar Guesmi, diffusée sur Tunisna TV et produite par Pulse Prod.',
  },
  'filmo-chokran': {
    title: 'Chokran',
    typeLabel: 'Émission TV',
    synopsis:
      'Émission télévisée dédiée à l’expression de la gratitude envers les personnalités et institutions dont l’engagement contribue positivement à la société tunisienne.',
  },
  'filmo-the-moon-tomorrow': {
    title: 'The Moon Tomorrow',
    typeLabel: 'Court-métrage de fiction',
    synopsis:
      'Andrea, architecte taïwanaise proche de la trentaine installée à Paris, retrouve sa jeune sœur Kaia venue de Taipei. Éloignée de chez elle depuis dix ans, Andrea peine à reconnaître celle que sa sœur est devenue. Au fil d’une semaine partagée, les deux sœurs traversent la distance, les souvenirs et la reconstruction fragile de leur lien.',
  },
  'filmo-eclat': {
    title: 'Éclat d’éternité',
    typeLabel: 'Court-métrage de fiction',
    synopsis:
      'Un drame psychologique plongeant dans l’obsession d’un artiste photographe pour la beauté éphémère, explorant les limites de la morale et de l’art à travers son ultime geste créateur.',
    laurels: [
      {
        id: 'eclat-cine-nomad-2024',
        award: 'Sélection Officielle',
        festival: 'Ciné Nomad School',
        location: 'Lyon · 2024',
      },
    ],
  },
  'filmo-merdum': {
    title: 'MERdum',
    typeLabel: 'Court-métrage Documentaire',
    synopsis:
      'Aux côtés de militants écologistes et de plongeurs, MERdum explore l’impact écologique et humain de la pollution marine à Oued Meliane et sur les côtes sud de Tunis.',
    laurels: [
      {
        id: 'merdum-green-docs',
        award: 'Green Docs',
        festival: 'Doc House',
        location: '2024',
      },
      {
        id: 'merdum-fifc',
        award: 'Sélection Officielle',
        festival: 'Festival international du film climatique (CinéClimat)',
        location: 'FIFC',
      },
      {
        id: 'merdum-african-sdgs',
        award: '2e Finaliste',
        festival: 'African SDGs Film Awards',
        location: 'Durabilité marine',
      },
      {
        id: 'merdum-cinema-mer',
        award: 'Grand Prix',
        festival: 'Festival International du Cinéma et la Mer',
        location: 'Meilleur Documentaire',
      },
      {
        id: 'merdum-nanocon',
        award: 'Sélection Officielle',
        festival: 'NanoCon International Film Festival',
        location: 'Washington, D.C.',
      },
      {
        id: 'merdum-neum',
        award: 'Mention Honorable',
        festival: 'Neum Underwater Film Festival',
        location: 'Herzégovine',
      },
      {
        id: 'merdum-belgrade-underwater-2026',
        award: 'Sélection Officielle',
        festival: '29th International Underwater Film Festival',
        location: 'Belgrade · 2026',
      },
    ],
  },
  'filmo-zina': {
    title: 'N°111 Zina',
    typeLabel: 'Court-métrage de fiction',
    synopsis:
      'Après qu’une pandémie a ravagé le monde, Youssef croit être l’unique survivant sur Terre jusqu’au jour où il rencontre Zina.',
    laurels: [
      {
        id: 'zina-pisff-panorama',
        award: 'Meilleur Film Étudiant',
        festival: 'PISFF Panorama',
        location: '2023',
      },
      {
        id: 'zina-cefalu-2022',
        award: 'Mention Hon.',
        festival: 'Cefalù Film Festival',
        location: '2022',
      },
      {
        id: 'zina-oujda-2022',
        award: 'Mention Spéciale',
        festival: '8e Festival d’Oujda',
        location: '2022',
      },
      {
        id: 'zina-liftoff-2022',
        award: 'Sélection Officielle',
        festival: 'Lift-Off Sessions',
        location: '2022',
      },
      {
        id: 'zina-one-earth-2022',
        award: 'Sélection Officielle',
        festival: 'One Earth Awards',
        location: '2022',
      },
      {
        id: 'zina-duemila30-2022',
        award: 'Sélection Officielle',
        festival: 'Duemila30 Film Fest.',
        location: '2022',
      },
      {
        id: 'zina-swiff-2022',
        award: 'Mention Hon.',
        festival: 'Student World Impact',
        location: '2022',
      },
    ],
  },
  'filmo-the-choice': {
    title: 'The Choice',
    typeLabel: 'Court-métrage de fiction',
    synopsis:
      'Slim, un jeune réalisateur au chômage depuis trois ans, voit sa vie basculer à la suite d’une rencontre inattendue.',
    laurels: [
      {
        id: 'choice-liftoff-2022',
        award: 'Sélection Officielle',
        festival: 'Lift-Off Sessions',
        location: '2022',
      },
      {
        id: 'choice-swiff-2022',
        award: 'Sélection Officielle',
        festival: 'Student World Impact',
        location: '2022',
      },
      {
        id: 'choice-eiff-2022',
        award: 'Finaliste',
        festival: 'Ekurhuleni Film Fest.',
        location: 'EIFF · 2022',
      },
      {
        id: 'choice-fecea-2022',
        award: 'Sélection Officielle',
        festival: 'FECEA · Alvorada',
        location: '2022',
      },
      {
        id: 'choice-light-world-2023',
        award: 'Sélection Officielle',
        festival: 'Light of the World',
        location: '2023',
      },
      {
        id: 'choice-afrika-2023',
        award: 'Sélection Officielle',
        festival: 'Afrika Filmfestival',
        location: '2023',
      },
    ],
  },
  'filmo-izanami': {
    title: 'Izanami',
    typeLabel: 'Court-métrage de fiction',
    synopsis:
      'La relation conjugale entre Maram et Sofien s’effrite. Un soir à 19 h, un événement soudain vient bouleverser le destin du couple.',
    laurels: [
      {
        id: 'izanami-oujda-actor-2022',
        award: 'Meilleur Acteur',
        festival: '8e Festival d’Oujda',
        location: '2022',
      },
      {
        id: 'izanami-oujda-jury-2022',
        award: 'Prix du Jury',
        festival: '8e Festival d’Oujda',
        location: '2022',
      },
      {
        id: 'izanami-pisff-panorama-2024',
        award: 'Sélection Officielle',
        festival: 'PISFF Panorama',
        location: '2024',
      },
      {
        id: 'izanami-liftoff-2022',
        award: 'Sélection Officielle',
        festival: 'Lift-Off Sessions',
        location: '2022',
      },
      {
        id: 'izanami-swiff-2022',
        award: 'Sélection Officielle',
        festival: 'Student World Impact',
        location: '2022',
      },
      {
        id: 'izanami-cefalu-2022',
        award: 'Sélection Officielle',
        festival: 'Cefalù Film Festival',
        location: '2022',
      },
    ],
  },
  'filmo-words': {
    title: 'The Words We Don’t Say',
    typeLabel: 'Court-métrage de fiction',
    synopsis:
      'Court-métrage de fiction sociale produit par l’Association Tunisienne de la Santé de la Reproduction (ATSR) avec Iris Production.',
  },
  'filmo-liens': {
    title: 'Les Liens du doute',
    typeLabel: 'Court-métrage de fiction',
    synopsis:
      'Lors d’une patrouille nocturne, le policier Fred remarque les lumières de sa maison vaciller alors que sa famille est absente — dévoilant un mystère bien plus proche de lui qu’il ne le pensait.',
    laurels: [
      {
        id: 'liens-kino-rive-sud-2024',
        award: 'Sélection Officielle',
        festival: 'KINO Rive-Sud',
        location: '2024',
      },
      {
        id: 'liens-short-thread-2024',
        award: 'Demi-Finaliste',
        festival: 'The Short Thread',
        location: '2024',
      },
    ],
  },
};

export const PERFORMANCE_BARS_FR: [string, number[], string[]][] = [
  ['Durée', [6.77, 8.63, 8.62], ['6:46', '8:38', '8:37']],
  ['Vues', [179.6, 183.1, 177.3], ['179,6K', '183,1K', '177,3K']],
  ['Mentions J’aime', [11.6, 8.9, 11.3], ['11,6K', '8,9K', '11,3K']],
  ['Taux de J’aime', [6.5, 4.9, 6.4], ['6,5%', '4,9%', '6,4%']],
  ['Partages', [696, 430, 288], ['696', '430', '288']],
  ['Commentaires', [352, 236, 109], ['352', '236', '109']],
];

type CaseStudyOverride = Partial<Omit<CaseStudy, 'chapters' | 'sections'>> & {
  chapters?: {
    heading: string;
    lead?: string;
    episodes: Array<Partial<CaseEpisode>>;
  };
  sections?: Array<Partial<CaseSection>>;
};

export const CASE_STUDIES_FR: Record<string, CaseStudyOverride> = {
  'ca-symphony': {
    name: 'Repenser le film d’événement',
    cardSubtitle: 'Étude de cas : CA Symphony',
    cardStats: [
      ['3', 'Éditions'],
      ['3', 'Films'],
      ['540K', 'Vues'],
    ],
    kicker: 'Dossier Projet · Récit documentaire pour le numérique',
    headlineHtml: 'CA Symphony :<br>Repenser le film <em>d’événement</em>',
    tagline: 'Trois éditions d’un concert symphonique, trois films d’inspiration documentaire',
    meta: [
      ['Format', 'Vidéos 16:9'],
      ['Approche', 'Témoignage, atmosphère et émotion plutôt qu’un résumé promotionnel'],
      ['Production · Client · Montage', 'Lefri9i Play · Club Africain & Socios Clubiste · Ilyes Barbou'],
    ],
    intro: [
      '<strong>La plupart des films d’événements répondent à « que s’est-il passé ? ». Ces trois films répondent à « qu’a-t-on ressenti en y étant ? ».</strong> Les événements sont d’ordinaire couverts par un discours officiel et un best-of rythmé : des mois de préparation, et l’essentiel de l’histoire laissé de côté. Les films CA Symphony appliquent un autre principe. Ils empruntent le langage du documentaire (témoignage, observation, silence, détail) pour raconter un événement sur les plateformes numériques.',
      '<strong>Ce ne sont pas des documentaires au sens strict.</strong> Ce sont des films inspirés du style documentaire, conçus pour les publics numériques. Cette distinction est le sujet de ce dossier.',
    ],
    tiles: [
      ['3', 'Films'],
      ['3', 'Éditions'],
      ['24 min', 'Durée totale'],
      ['540K', 'Vues cumulées'],
    ],
    quote: ['Le principe', 'Un événement n’est pas ce qui se passe sur scène. C’est ce que vivent les gens.'],
    chapters: {
      heading: 'Le projet : CA Symphony',
      lead: '<strong>CA Symphony</strong> est un concert symphonique organisé par <strong>Socios Clubiste</strong> avec la participation de l’<strong>Orchestre Philharmonique Les Solistes</strong>, pour financer les projets du Club Africain. Trois éditions à ce jour, chacune dans un lieu historique et chacune couverte par Lefri9i Play.',
      episodes: [
        {
          tab: 'Vol. 1 · The Harmony of History',
          tag: 'THE HARMONY OF HISTORY',
          footerLabel: 'NOIR & BLANC · 18 MARS 2025',
          stats: [
            ['Durée', '6:46'],
            ['Vues', '179,6K'],
            ['J’aime', '11,6K'],
            ['J’aime / vue', '6,5%'],
            ['Commentaires', '352'],
            ['Partages', '696'],
          ],
          meta: [
            ['Édition', 'Vol. 1, 18 mars 2025'],
            ['Lieu', 'Théâtre Municipal de Tunis'],
            ['Plan de fin', 'Le public quittant le théâtre en chantant.'],
          ],
          paragraphs: [
            'Le premier film pose le <strong>prototype</strong>. Ce qui a commencé comme une simple couverture est devenu, après l’émotion vécue dans le théâtre, le modèle de la série : témoignages d’organisateurs, de spectateurs et de musiciens, musique récurrente et montage qui tisse un récit. Le titre et l’esthétique noir et blanc inscrivent la soirée dans le patrimoine.',
            'Il s’achève sur le public quittant le théâtre en chantant encore : <strong>le concert est fini, pas le chant</strong>. Il domine la série en taux de J’aime (6,5% des vues), commentaires (352) et partages (696).',
          ],
          quote: ['Idée clé', 'Le concert s’achève. Le chant demeure.'],
        },
        {
          tab: 'Vol. 2 · Beyond the First Note',
          tag: 'BEYOND THE FIRST NOTE',
          footerLabel: 'ROUGE & NOIR · 6 SEPTEMBRE 2025',
          stats: [
            ['Durée', '8:38'],
            ['Vues', '183,1K'],
            ['J’aime', '8,9K'],
            ['J’aime / vue', '4,9%'],
            ['Commentaires', '236'],
            ['Partages', '430'],
          ],
          meta: [
            ['Édition', 'Vol. 2, 6 septembre 2025'],
            ['Lieu', 'Amphithéâtre d’Oudhna'],
            ['Plan de fin', 'Quelques musiciens de l’orchestre chantant après le concert et le départ du public.'],
          ],
          paragraphs: [
            'Le deuxième film pose la question de <strong>l’après-succès</strong>. Le titre répond que le concert est bien plus qu’une première note, et le passage à un amphithéâtre romain à ciel ouvert élargit le cadre. À 8:38, il est légèrement le plus long des trois et accorde le plus grand espace aux témoignages.',
            'L’interview finale a été enregistrée après le concert, une fois le public parti. Quand elle s’achève, quelques membres de l’orchestre entonnent un chant : <strong>les musiciens répondent au public dans sa propre langue</strong>. Il détient le record de vues (183,1K) avec un taux de J’aime de 4,9%.',
          ],
          quote: ['Idée clé', 'Les musiciens répondent en chantant.'],
        },
        {
          tab: 'Vol. 3 · Crescendo',
          tag: 'CRESCENDO',
          footerLabel: 'ROUGE PROFOND · 28 AOÛT 2026',
          stats: [
            ['Durée', '8:37'],
            ['Vues', '177,3K'],
            ['J’aime', '11,3K'],
            ['J’aime / vue', '6,4%'],
            ['Commentaires', '109'],
            ['Partages', '288'],
          ],
          meta: [
            ['Édition', 'Vol. 3, 28 août 2026'],
            ['Lieu', 'Théâtre Romain de Carthage'],
            ['Plan de fin', 'Un plan-séquence de près d’une minute d’un pianiste totalement immergé dans son jeu, en plein concert.'],
          ],
          paragraphs: [
            'Le troisième film s’inscrit dans le <strong>cadre le plus majestueux</strong> des trois : le Théâtre Romain de Carthage, avec tout son poids historique et artistique. Le titre reprend le terme musical de montée progressive en intensité, et la signature <em>Remember. Believe. Belong.</em> affirme les valeurs portées par la série.',
            'Là où les deux premiers s’achevaient après le concert, celui-ci se conclut <strong>à l’intérieur même</strong> : un plan-séquence de près d’une minute d’un pianiste absorbé dans son jeu. Aucune coupe, du temps réel, et un dernier acte de confiance envers l’attention du spectateur. Son taux de J’aime (6,4%) est proche du premier film.',
          ],
          quote: ['Idée clé', 'Une minute sans coupe au cœur de la musique.'],
        },
      ],
    },
    sections: [
      {
        heading: 'Trois éditions, trois lieux historiques',
        lead: 'D’un théâtre municipal couvert à un amphithéâtre romain jusqu’à la scène historique de Carthage.',
        items: [
          ['Vol. 1 · 18 mars 2025 · Théâtre Municipal de Tunis', 'Un théâtre municipal couvert. L’édition qui a révélé la force émotionnelle du projet et donné naissance à une série.'],
          ['Vol. 2 · 6 septembre 2025 · Amphithéâtre d’Oudhna', 'Le concert sort en plein air dans un amphithéâtre romain, et le film suit avec un cadre plus large.'],
          ['Vol. 3 · 28 août 2026 · Théâtre Romain de Carthage', 'Le décor le plus grandiose des trois, porté par le poids historique et artistique du site de Carthage.'],
        ],
      },
      {
        heading: 'Philosophie directrice',
        items: [
          ['Le mini-documentaire comme actif numérique.', 'De 6:46 à 8:38, bien plus longs qu’un récapitulatif classique, chacun des films a atteint environ 180K vues.', 'La thèse'],
          ['Le récit avant le résumé', 'Une histoire remplace la compilation : le film construit du sens plutôt que d’enchaîner de jolis plans.'],
          ['Authenticité et émotion', 'Réactions spontanées et échanges discrets donnent une dimension humaine impossible à mettre en scène. L’émotion se retient avant l’information.'],
          ['L’humain d’abord', 'Organisateurs, musiciens, bénévoles et spectateurs deviennent les protagonistes, et le concert trouve son identité.'],
          ['Crédibilité', 'L’écriture documentaire inspire davantage confiance qu’un film publicitaire : elle montre le réel, pas une version mise en scène.'],
          ['Un actif durable', 'Une bande-annonce vieillit vite. Un film fondé sur des histoires et des valeurs traverse les années, se repartage et explique le pourquoi de la cause.'],
        ],
      },
      {
        heading: 'La boîte à outils documentaire',
        lead: 'Des techniques empruntées au documentaire et adaptées à un concert.',
        items: [
          ['Les coulisses', 'La préparation et le travail dans l’ombre de la soirée.'],
          ['Entretiens courts et naturels', 'Organisateurs, musiciens et spectateurs s’expriment avec leurs propres mots.'],
          ['Les interactions', 'Les échanges entre participants comptent autant que la représentation.'],
          ['Les détails', 'Mains, regards, objets et lieux portent ce que les plans larges ne disent pas.'],
          ['La voix', 'La narration émane des témoignages ou d’une voix off.'],
          ['Montage progressif', 'Le montage bâtit le sens étape par étape au lieu d’énumérer les meilleurs moments.'],
          ['Temps réel', 'Une prise ininterrompue de près d’une minute dans le Vol. 3 : la durée utilisée comme émotion.'],
        ],
      },
      {
        heading: 'Une grammaire, trois films',
        lead: 'Le même langage de montage traverse la trilogie pour que chaque édition se lise comme le chapitre d’une seule œuvre plutôt qu’une vidéo isolée.',
        items: [
          ['Un style de montage', 'Identique dans les trois films : même rythme, même traitement du témoignage et du silence.'],
          ['Une polyphonie de voix', 'Courts entretiens avec organisateurs, public et musiciens dans chaque volet.'],
          ['Une signature sonore', 'Quelques thèmes musicaux reviennent dans les trois films et rendent la série identifiable en quelques secondes.'],
          ['Un habillage constant', 'Le même monogramme et cartel d’épisode encadré sur chaque miniature, seule la couleur change.'],
        ],
      },
      {
        heading: 'Identité visuelle : un habillage, trois températures',
        lead: 'Un monogramme « CA » à empattement, SYMPHONY en capitales condensées et le titre de l’épisode dans un cartel encadré restent constants tandis que la couleur monte, comme un crescendo.',
        items: [
          ['Noir & Blanc · Vol. 1', 'Une vue en plongée monochrome du théâtre. Elle se lit comme une photo d’archive : la soirée appartient déjà au patrimoine.', 'The Harmony of History'],
          ['Rouge & Noir · Vol. 2', 'Une vue aérienne inclinée avec un flou radial autour du public : ce sont les gens qui forment le paysage.', 'Beyond the First Note'],
          ['Rouge profond · Vol. 3', 'Fumée, fumigènes et supporter brandissant un drapeau : l’image la plus saturée de la série, accompagnée de la ligne « Remember. Believe. Belong. ».', 'Crescendo'],
        ],
      },
      {
        heading: 'Le plan de fin',
        lead: '<strong>Chaque film se termine sur un instant humain, jamais sur les applaudissements finaux.</strong>',
        items: [
          ['Épisode 1', 'Le public quittant le théâtre en chantant.'],
          ['Épisode 2', 'Quelques musiciens de l’orchestre chantant, filmés après l’interview finale, une fois le concert terminé et le public parti.'],
          ['Épisode 3', 'Un plan-séquence de près d’une minute : un pianiste totalement immergé dans son jeu, en plein concert.'],
        ],
        afterNote: '<strong>Lecture des trois fins :</strong> Du collectif à l’intime — un public qui chante en sortant, quelques musiciens qui chantent dans une salle vide, un pianiste seul absorbé par son instrument. L’échelle se resserre tandis que l’intensité monte, passant du récit d’une soirée au portrait d’êtres humains.',
      },
      {
        heading: 'Performance',
        lead: 'Chiffres fournis pour les trois films. La plateforme et la date de mesure ne sont pas précisées.',
        rowLabels: ['ÉP.1', 'ÉP.2', 'ÉP.3'],
        items: PERFORMANCE_BARS_FR,
        afterNote: '<strong>Cumul :</strong> Environ 24 minutes de film, 540K vues, 31,8K J’aime, 1 414 partages et 697 commentaires. <strong>Portée stable :</strong> Les vues restent à environ 3% d’écart, quelle que soit la durée ou le lieu. <strong>Plus forte réaction :</strong> Le Vol. 1 mène en J’aime par vue, commentaires et partages ; le Vol. 3 suit de près sur les J’aime.',
      },
      {
        heading: 'Réactions du public',
        lead: 'Sélection de 20 commentaires de supporters publiés sous les films sur Facebook.',
        items: [
          ['Le savoir-faire', 'Le montage, le cadrage et la qualité reviennent dans d’innombrables commentaires.'],
          ['L’émotion', 'Appartenance, histoire et amour du club.'],
          ['La demande', 'Un spectateur réclame à Netflix un documentaire consacré au Club Africain.'],
        ],
      },
      {
        heading: 'Enseignements du projet',
        lead: 'Principes pour repenser la couverture d’événements.',
        items: [
          ['Filmer les personnes', 'Organisateurs, musiciens et spectateurs portent l’histoire, pas seulement le programme.'],
          ['Tenir une grammaire unique', 'Même montage, musique récurrente et charte graphique transforment des vidéos isolées en série.'],
          ['Finir sur un moment humain', 'Le dernier plan imprime le souvenir : un public qui chante, des musiciens qui chantent, un pianiste absorbé par son jeu.'],
          ['Laisser parler le lieu', 'Un théâtre municipal, un amphithéâtre romain et le Théâtre Romain de Carthage apportent chacun leur propre gravité.'],
          ['Bâtir des œuvres, pas de simples posts', 'Trois films, 24 minutes de récit, toujours vivants longtemps après les concerts.'],
        ],
      },
      {
        heading: 'Crédits',
        lead: 'CA Symphony est organisé par Socios Clubiste avec la participation de l’Orchestre Philharmonique Les Solistes.',
        items: [
          ['Production', 'Lefri9i Play'],
          ['Client', 'Club Africain & Socios Clubiste'],
          ['Montage', 'Ilyes Barbou'],
        ],
      },
    ],
    urlLabel: 'Ouvrir le PDF complet (14 pages)',
  },
  all4one: {
    name: 'Comment les communautés deviennent parties prenantes',
    cardSubtitle: 'Étude de cas : All4One',
    kicker: 'Dossier Projet · Campagne sociale d’écriture documentaire',
    headlineHtml: 'All4One :<br>Une campagne sociale <em>d’écriture documentaire</em>',
    tagline: 'Quatre capsules documentaires verticales (9:16) pour lancer la plateforme pionnière de financement participatif du Club Africain',
    meta: [
      ['Format · Genre', 'Quatre capsules verticales (9:16) · Documentaire de marque – série testimoniale'],
      ['Direction Artistique', 'Récit émotionnel fondé sur l’identité du supporter et la mémoire collective'],
      ['Production · Client · Réalisation', 'Lefri9i Play · Club Africain · Ilyes Barbou'],
    ],
    intro: [
      '<strong>All4One est une plateforme pionnière de financement participatif créée par le Club Africain</strong> pour permettre à sa communauté de financer directement les projets stratégiques du club. Profondément ancré dans la culture des tribunes, le nom s’inspire de la <strong>Curva Nord</strong> (la communauté ultras du club), composée de quatre groupes distincts — symbolisant l’unité, la solidarité et la devise : « Tous pour un, un pour tous ».',
      '<strong>Contexte stratégique :</strong> Dans le football moderne, où la réussite sportive se forge autant dans les conseils d’administration et les écosystèmes financiers que sur la pelouse, le Club Africain franchit un cap décisif vers l’économie numérique. Il ne s’agit pas seulement d’une application, mais d’un changement de paradigme dans la gestion sportive — passant de solutions d’urgence à une institutionnalisation structurelle.',
      '<strong>Défi de communication :</strong> Comment inviter une communauté passionnée à agir en partie prenante, <em>sans jamais sonner comme un appel de fonds ?</em> La communication sportive en Tunisie parle surtout avec la voix de l’institution (annonces de matchs, communiqués, visuels sponsors), alors que la véritable force du club vit dans le langage, les rituels, les blagues et les souvenirs de ses supporters. All4One demande désormais à ce public de participer, décider et contribuer — ce qui exige la confiance avant tout marketing.',
    ],
    tiles: [
      ['4', 'Capsules verticales (9:16)'],
      ['2,38M', 'Vues Instagram'],
      ['1,78M', 'Vues Facebook'],
      ['4,16M', 'Vues cumulées'],
    ],
    quote: ['La règle d’or', 'La plateforme n’est jamais nommée pendant le récit — elle n’apparaît qu’à la fin, telle une invitation en « face à face ».'],
    chapters: {
      heading: 'Les quatre capsules',
      lead: '<strong>4 capsules, 4 invités, 4 paroles libres.</strong> Quatre personnalités publiques aux parcours, régions et manières d’aimer le club différents — deux femmes et deux hommes issus de la comédie, du journalisme, du théâtre et du sport.',
      episodes: [
        {
          tab: 'Ép. 1 · Jihed Cherni',
          tag: 'HUMOUR · SWEAT NOIR',
          footerLabel: '2:44 · ACTEUR TUNISIEN',
          stats: [
            ['Durée', '2:44'],
            ['Instagram', '643K vues'],
            ['Facebook', '631K vues'],
            ['Cumul', '1,27M vues'],
          ],
          meta: [
            ['Invité', 'Jihed Cherni, acteur tunisien'],
            ['Sujet', 'Souvenirs entre les stades d’El Menzah et de Radès'],
            ['Angle & Costume', 'Humour · Nostalgie des gradins · Sweat noir'],
          ],
          paragraphs: [
            '<strong>L’humour comme porte d’entrée.</strong> Le stade est raconté comme un lieu perdu partagé par toute une génération : la nostalgie devient une géographie commune plutôt qu’un sentiment solitaire.',
            'Les deux répliques virales montrent ce que produit le format quand l’invité est libre : des phrases mémorables qui voyagent d’elles-mêmes. La seconde est un clin d’œil à l’autocensure, donnant à l’épisode son ton de complicité avec le spectateur.',
            'Dans la série, Jihed ouvre la séquence et pose le registre : <strong>léger, populaire et accessible</strong>.',
          ],
          quote: ['Rôle éditorial', 'Ouvre la séquence avec chaleur, humour et complicité avec le spectateur.'],
          watchLabel: 'Voir la vidéo',
        },
        {
          tab: 'Ép. 2 · Zeineb Melki',
          tag: 'FAMILLE · BLEU NUIT',
          footerLabel: '6:15 · JOURNALISTE TUNISIENNE',
          stats: [
            ['Durée', '6:15'],
            ['Instagram', '359K vues'],
            ['Facebook', '342K vues'],
            ['Cumul', '701K vues'],
          ],
          meta: [
            ['Invitée', 'Zeineb Melki, journaliste tunisienne'],
            ['Sujet', 'Origines de la passion & souvenirs familiaux'],
            ['Angle & Costume', 'Famille · Histoire · Sweat bleu nuit'],
          ],
          paragraphs: [
            '<strong>C’est l’ancrage émotionnel et familial de la série.</strong> À travers son oncle et le rituel du jour de match, l’épisode montre comment un club se transmet au sein du foyer, avant même d’être vécu au stade.',
            'Il offre aussi un regard féminin sur une culture souvent codée au masculin, où le club se ressent à travers la maison, les souvenirs familiaux et une longue route rouge et blanche. En tant que journaliste, Zeineb apporte une voix posée et crédible, en accord avec une plateforme fondée sur la transparence.',
          ],
          quote: ['Rôle éditorial', 'Ancre la transmission familiale et la crédibilité journalistique au cœur de la campagne.'],
          watchLabel: 'Voir la vidéo',
        },
        {
          tab: 'Ép. 3 · Makrem',
          tag: 'HÉRITAGE · SWEAT ROUGE',
          footerLabel: '3:29 · GARDIEN SOUDANAIS',
          stats: [
            ['Durée', '3:29'],
            ['Instagram', '376K vues'],
            ['Facebook', '404K vues'],
            ['Cumul', '780K vues'],
          ],
          meta: [
            ['Invité', 'Makrem, gardien de but soudanais'],
            ['Sujet', 'Une histoire d’amour tuniso-soudanaise'],
            ['Angle & Costume', 'La popularité du Club Africain à l’étranger · Sweat rouge'],
          ],
          paragraphs: [
            '<strong>La capsule élargit le cadre de la Tunisie à toute la région</strong> et prouve que la communauté ne s’arrête pas à un passeport. L’idée centrale est celle de l’héritage qui devient responsabilité : ce qu’un père a transmis se transforme avec le temps en un dépôt porté par le fils. Une idée proche de la logique d’All4One, où l’appartenance s’exprime par la contribution.',
            'Il apporte aussi un autre visage à la série : un regard extérieur pleinement intégré. Sa phrase de fin est la plus participative des quatre, remettant l’histoire entre les mains du spectateur.',
          ],
          quote: ['Rôle éditorial', 'Transforme la passion héritée en responsabilité partagée et en appartenance active.'],
          watchLabel: 'Voir la vidéo',
        },
        {
          tab: 'Ép. 4 · Ibaa Hamli',
          tag: 'CHOIX · SWEAT BLANC',
          footerLabel: '3:06 · ACTRICE TUNISIENNE',
          stats: [
            ['Durée', '3:06'],
            ['Instagram', '999K vues'],
            ['Facebook', '403K vues'],
            ['Cumul', '1,40M vues'],
          ],
          meta: [
            ['Invitée', 'Ibaa Hamli, actrice tunisienne'],
            ['Sujet', 'Là où le théâtre et le sport rejoignent la ferveur du public'],
            ['Angle & Costume', 'La version féminine du club · Sweat blanc'],
          ],
          paragraphs: [
            '<strong>La capsule de clôture passe de l’héritage au choix — le cœur philosophique de la série.</strong> Son amour a commencé à la maison, devant un match et avec un maillot porté avant même de comprendre le football, pour devenir une décision consciente renouvelée chaque jour. C’est exactement la relation que veut All4One : non pas un don ponctuel, mais un engagement continu.',
            'Son parcours théâtral ajoute une seconde lecture, avec le stade comme scène et la foule comme public en extase. Dotée de la plus grande communauté Instagram des quatre invités, elle offre à la série sa plus forte portée de clôture (999K vues).',
          ],
          quote: ['Rôle éditorial', 'Conclut sur un engagement conscient et durable plutôt que sur un don ponctuel.'],
          watchLabel: 'Voir la vidéo',
        },
      ],
    },
    sections: [
      {
        heading: 'La nouvelle philosophie de gouvernance',
        lead: 'Le saut du Club Africain vers l’économie numérique — passant des solutions d’urgence à une institutionnalisation structurelle.',
        items: [
          ['Le club appartient à ses supporters', 'Donner directement aux fans un rôle de parties prenantes institutionnelles plutôt que de simples spectateurs.', 'Principe central'],
          ['Ses décisions leur appartiennent', 'Bâtir la confiance avant de demander aux supporters de participer, décider ou contribuer.'],
          ['Un financement enraciné dans sa base', 'Orienter la ferveur collective vers des projets stratégiques transparents soutenus par la communauté.'],
          ['L’avenir bâti par la donnée & la transparence', 'Une infrastructure numérique de long terme incarnée par des récits humains authentiques.'],
        ],
      },
      {
        heading: 'Quatre tensions façonnent la réponse créative',
        lead: 'La réponse consiste à laisser parler les supporters en premier, et à ne révéler la plateforme qu’une fois le public touché.',
        items: [
          ['Institution vs Tribune', 'Un ton officiel paraîtrait distant. Il doit sonner comme les gradins.'],
          ['Produit vs Émotion', 'Une plateforme numérique est abstraite. Les souvenirs et les lieux ne le sont pas.'],
          ['Sollicitation vs Invitation', 'Les demandes d’argent déclenchent la méfiance. Une histoire qui s’achève sur une invitation non.'],
          ['Script vs Spontanéité', 'Un texte appris sonne faux. L’improvisation sans filtre garde l’échange réel.'],
        ],
      },
      {
        heading: 'Le concept',
        lead: '4 capsules, 4 invités, 4 paroles libres : le chiffre contenu dans le nom du projet devient la structure de la campagne.',
        items: [
          ['4 invités', 'Quatre personnalités publiques aux parcours, régions et manières d’aimer le club différents.'],
          ['4 paroles libres', 'Un script écrit à l’avance comme simple ossature, laissant une vraie place à l’improvisation.'],
          ['Reels 9:16', 'Des films verticaux pensés nativement pour les flux sociaux et une écoute intimiste.'],
          ['La règle d’or', 'La plateforme n’est jamais nommée pendant le récit — elle n’apparaît qu’à la fin, telle une invitation en « face à face ».'],
        ],
        afterNote: 'Ce choix produit un impact émotionnel plus fort, car la plateforme n’est pas présentée comme un produit, mais révélée comme la continuité de tout ce qui vient d’être partagé. <strong>Chaque épisode inverse l’ordre publicitaire habituel :</strong> au lieu de marque → preuve → émotion, il déroule <strong>émotion → reconnaissance → marque</strong>.',
      },
      {
        heading: 'Structure narrative',
        lead: 'Cinq temps précis faisant passer chaque épisode de la confidence intime à l’invitation directe.',
        items: [
          ['Ouverture : le clap dans le champ', 'Un clap filmé dans le cadre signale un moment réel, pas un message fabriqué. Il brise le quatrième mur, place le spectateur dans la pièce et devient la signature de la série.'],
          ['Témoignage : improvisation guidée', 'Le script sert d’ossature tandis que la voix propre de l’invité porte le récit. Chaque histoire s’ancre dans du concret : ce sont les détails précis qui rendent un souvenir personnel universel.'],
          ['Montée : du « Je » au « Nous »', 'Chaque récit s’élargit de l’individu à la famille, puis au club et à la communauté. Lorsque l’invité évoque le collectif, le public s’y trouve déjà.'],
          ['Le pivot : du passé au présent', 'La bascule transforme la nostalgie en responsabilité : un souvenir devient « un dépôt », un drapeau à porter, une histoire encore en train de s’écrire. C’est l’instant où le spectateur demande « et maintenant ? ».'],
          ['Révélation et appel à l’action', 'C’est seulement ici qu’All4One est prononcé à voix haute. Visuellement, l’invité quitte le plan de conversation de la caméra principale de face pour se tourner vers la caméra de profil à l’épaule, les yeux dans l’objectif.'],
        ],
      },
      {
        heading: 'Objectifs',
        lead: 'Trois objectifs progressifs transformant l’émotion partagée en un premier geste léger et sincère.',
        items: [
          ['Connecter', 'Reconstruire un lien émotionnel en rappelant aux supporters une expérience qui ne se vit qu’ensemble. La réussite tient au spectateur qui reconnaît un fragment de son histoire chez un invité.'],
          ['Transmettre', 'Donner aux plus jeunes accès à une atmosphère qu’ils n’ont peut-être jamais connue, comme l’ancien stade ou les jours de match en famille. Les invités agissent comme des archives vivantes.'],
          ['Mobiliser', 'Transformer l’émotion en première action. L’appel à l’action reste volontairement léger : rejoindre, regarder, prendre part.'],
        ],
      },
      {
        heading: 'Ton éditorial',
        lead: 'Quatre repères éditoriaux gardant chaque épisode humain et exempt de jargon institutionnel.',
        items: [
          ['Authentique', 'Parole libre et caméra à l’épaule plutôt qu’une livraison léchée. Chacun parle dans son propre registre.'],
          ['Nostalgique', 'La mémoire est toujours liée aux personnes et aux lieux. La nostalgie est la porte d’entrée, pas la destination.'],
          ['Accessible', 'Aucun jargon, aucun vocabulaire financier avant la fin.'],
          ['Touches personnelles', 'Chaque invité conserve sa propre signature.'],
        ],
      },
      {
        heading: 'Impact',
        lead: 'Une visibilité immédiate alliée à un socle durable pour une gouvernance participative du club.',
        items: [
          ['Court terme', 'Un engagement accru des supporters et une visibilité immédiate pour All4One, transformant la nostalgie collective en mobilisation concrète.'],
          ['Long terme', 'Une identité populaire du club exprimée par les siens, établissant la première preuve que l’émotion peut se convertir en gouvernance active et participative.'],
        ],
      },
      {
        heading: 'Identité visuelle',
        lead: 'Une grammaire visuelle cohérente directement inspirée des bannières et inscriptions des tribunes.',
        items: [
          ['Palette de couleurs', 'Rouge du club, Blanc, Noir et Bleu nuit.'],
          ['Fond de décor', 'Le mur de carreaux « ALL4ONE » en rouge et blanc répété comme une banderole.'],
          ['Typographie', 'Lettrage arabe arrondi blanc à contour rouge, rappelant les inscriptions de virage.'],
          ['Mise en page vignette', 'Nom de l’invité discret, titre d’épisode large, adresse de la plateforme en bas, sur portrait plein cadre.'],
        ],
      },
      {
        heading: 'Dispositif de production',
        lead: 'Un studio intimiste épuré à deux caméras pensé pour laisser respirer la parole.',
        items: [
          ['Décor', 'Un studio simple et intimiste. Derrière l’invité, un mur de carreaux All4One répétés, conçu comme un fond de conférence de presse et lu comme une bannière de tribune. La marque est visible en permanence, mais jamais prononcée.'],
          ['Mise en scène', 'Une seule chaise, aucun accessoire. L’invité s’assoit en configuration confessionnale, avec un micro-cravate fixé au col (visible à l’image) pour un son proche et chaleureux.'],
          ['Caméra A', 'Fixe, frontale. Elle apporte stabilité, regard caméra et sentiment de témoignage formel, et sert d’ancre au montage.'],
          ['Caméra B', 'À l’épaule, quasi de profil. Elle insuffle mouvement, souffle et énergie spontanée de tribune, tout en offrant un second axe de coupe.'],
          ['Costume', 'Chaque invité porte un sweat de la collection Lefri9i Brand, arborant l’écusson du club et « Clubiste ». Le vêtement remplit trois fonctions : ancrer le plan dans l’identité du club, coder chaque épisode par couleur et intégrer naturellement la collection à l’image.'],
        ],
      },
      {
        heading: 'Audiences',
        lead: 'Chaque invité a ouvert une communauté distincte — faisant de la série un canal de diffusion autant qu’un contenu.',
        items: [
          ['Vues Instagram', [999, 643, 376, 359], ['999K', '643K', '376K', '359K']],
          ['Vues Facebook', [403, 631, 404, 342], ['403K', '631K', '404K', '342K']],
          ['Portée cumulée', [1402, 1274, 780, 701], ['1,40M', '1,27M', '780K', '701K']],
        ],
        afterNote: '<strong>4,16M vues cumulées</strong> (2,38M sur Instagram + 1,78M sur Facebook). Un même fil traverse les quatre récits : transmission, famille, passion, sacrifice, et un amour finalement choisi. Le casting réunit <strong>deux femmes et deux hommes</strong>, quatre origines (<strong>Tunis, Kairouan, Mahdia, Soudan</strong>) et quatre disciplines : humour, journalisme, théâtre, sport — faisant de la série le portrait d’une communauté de supporters, et non d’une voix unique.',
      },
      {
        heading: 'Crédits',
        items: [
          ['Production', 'Lefri9i Play'],
          ['Client', 'Club Africain'],
          ['Réalisation', 'Ilyes Barbou'],
        ],
      },
    ],
    urlLabel: 'Ouvrir le PDF complet (14 pages)',
  },
  'digital-explosion': {
    name: 'Transformer la gloire sportive en explosion numérique',
    cardSubtitle: 'Étude de cas : Le 14e titre de champion du CA',
    kicker: 'Dossier Projet · Transformer la gloire sportive en explosion numérique',
    headlineHtml: 'Transformer la <em>gloire</em><br>sportive en explosion numérique',
    tagline: 'Faire de la victoire décisive du Club Africain au Derby et du 14e titre de champion une expérience numérique continue de 72 heures',
    meta: [
      ['Contexte · Compte', 'Tournant du Derby vers le titre · @clubafricain_officiel'],
      ['Cycle de Production', 'Flux temps réel 24/7 sur 72 heures · 26 publications en ≈ 24 heures'],
      ['Client · Rôle', 'Club Africain · Directeur de Production & Directeur Artistique'],
    ],
    intro: [
      '<strong>Le Derby était bien plus qu’un match.</strong> Il a été le tournant vers le 14e titre de champion du Club Africain. L’objectif était de transformer cette victoire en expérience numérique durable mobilisant plusieurs communautés en Tunisie et dans la diaspora sur plusieurs jours.',
      '<strong>Un travail d’équipe colossal :</strong> Maintenir l’élan a exigé un cycle continu 24/7 pendant 72 heures — unissant captation live, idéation rapide, post-production et écriture éditoriale dans les minutes suivant le coup de sifflet final, propulsant <strong>16 publications au-delà du million de vues chacune</strong>.',
    ],
    tiles: [
      ['79,2M', 'Vues totales'],
      ['4,2M', 'Interactions'],
      ['+37 201', 'Nouveaux abonnés (11 j.)'],
      ['16', 'Posts à 1M+ vues'],
    ],
    quote: ['La force des supporters', 'Un écosystème hyperactif où les supporters ne se contentent pas de consommer les contenus — ils les amplifient en continu, sans frontières, 24/7.'],
    chapters: {
      heading: 'Au cœur de la campagne numérique 72h',
      lead: '<strong>Quatre temps forts du coup de sifflet final à la portée organique mondiale :</strong> contexte du Derby, montée vers le 14e titre, mur des 16 posts viraux et ferveur des supporters.',
      episodes: [
        {
          tab: '01 · Contexte & War Room 72h',
          titleTop: 'LE TOURNANT DU DERBY',
          titleMain: 'WAR ROOM 72H',
          tag: '26 POSTS EN ≈ 24 HEURES',
          footerLabel: 'CAPTATION · IDÉATION · MONTAGE · ÉCRITURE',
          stats: [
            ['Cycle', '72h continu'],
            ['Volume', '26 posts'],
            ['Fenêtre', '≈ 24 heures'],
            ['Titre', '#14'],
          ],
          meta: [
            ['Le match', 'Victoire décisive 0×1 au Derby qui a fait basculer le championnat'],
            ['Objectif', 'Faire d’un match une expérience numérique multi-jours et multi-communautés'],
            ['Flux', 'Relais 24/7 : captation live, idéation, post-production et rédaction'],
          ],
          paragraphs: [
            '<strong>Vitesse sans perdre l’âme :</strong> Quelques minutes après le coup de sifflet final, images terrain, vestiaires et humour de tribune passaient directement du tournage au montage puis à la publication.',
            '<strong>Identité visuelle affirmée :</strong> Croiser l’émotion réelle du match avec des illustrations anime du Club Africain et la culture de rivalité a transformé chaque post en contenu iconique à partager.',
          ],
          quote: ['Objectif éditorial', 'Transformer la victoire en expérience numérique durable mobilisant plusieurs communautés sur plusieurs jours.'],
        },
        {
          tab: '02 · 14e titre & croissance',
          titleTop: '08 MAI → 19 MAI',
          titleMain: '475K → 512K',
          tag: '+37 201 NOUVEAUX ABONNÉS',
          footerLabel: '79,2M VUES · 4,2M INTERACTIONS',
          stats: [
            ['Vues totales', '79,2M'],
            ['Interactions', '4,2M'],
            ['Départ (08 mai)', '475K'],
            ['Pic (19 mai)', '512K'],
          ],
          meta: [
            ['Gain net', '+37 201 nouveaux abonnés en seulement 11 jours (08 – 19 mai)'],
            ['Profil', '@clubafricain_officiel · 4 835 publications · 512K abonnés · 106 suivis'],
            ['Portée', '87,9% abonnés · 12,1% découverte organique hors-abonnés'],
          ],
          paragraphs: [
            '<strong>Courbe de croissance continue :</strong> Loin d’un pic éphémère, le nombre d’abonnés a progressé régulièrement les 8, 11, 14, 17 et 19 mai au rythme des célébrations du 14e titre.',
            '<strong>Quatre piliers équilibrés :</strong> Ferveur en temps réel, culture de rivalité et mèmes, rayonnement international des joueurs étrangers et ancrage émotionnel porté par les chants du club.',
          ],
          quote: ['Essor en 11 jours', '37 201 nouveaux supporters nets — gagnés organiquement sans jamais casser le rythme du récit.'],
        },
        {
          tab: '03 · Mur viral Top 16',
          titleMain: 'TOP 16 · 1M+',
          tag: '27,1M VUES CUMULÉES',
          footerLabel: '16 POSTS · 1M+',
          stats: [
            ['#1 Pic viral', '3,67M'],
            ['#2 Post', '3,35M'],
            ['#3 Post', '3,30M'],
            ['#4 Final 0×1', '2,44M'],
          ],
          meta: [
            ['Cumul Top 16', '27 128 997 vues — soit 34,3% des 79,2M de la campagne'],
            ['Seuil franchi', 'Chacune des 16 publications du mur a dépassé 1 000 000 de vues'],
            ['Plus bas du Top 16', '1 024 781 vues (fourchette : 1,02M à 3,67M)'],
          ],
          paragraphs: [
            '<strong>Une viralité répétable :</strong> Au-delà du pic à 3,67M dans le vestiaire et du visuel final du Derby (0×1, 2,44M), quatorze autres Reels et photos ont franchi le million de vues à la chaîne.',
            '<strong>Équilibre des formats :</strong> Coulisses (1,46M, 1,34M, 1,19M), temps forts terrain (1,33M, 1,16M), mèmes de rivalité (1,12M) et célébrations supporters (1,25M, 1,12M) ont tous performé.',
          ],
          quote: ['Constance du mur', '16 succès consécutifs au-dessus du million de vues — 27,1M sur le seul Top 16.'],
        },
        {
          tab: '04 · Force des supporters',
          titleTop: 'TOTAL DOMINATION',
          titleMain: 'SUPPORTERS',
          tag: 'TUNISIE & DIASPORA',
          footerLabel: '« THEY WANTED US TO FALL · WE CRUSHED THEM ALL »',
          stats: [
            ['Part Reels', '40,4%'],
            ['Part Posts', '33,5%'],
            ['Part Stories', '26,1%'],
            ['Hors-abonnés', '12,1%'],
          ],
          meta: [
            ['Résonance du tifo', '« They wanted us to fall · We crushed them all · Total domination »'],
            ['Voix de la page', '« L’admin » érigé en personnage culte salué dans des centaines de commentaires'],
            ['Boucle mondiale', 'Relais continu sur Instagram, Facebook, WhatsApp et dans toute la diaspora 24/7'],
          ],
          paragraphs: [
            '<strong>Le public a transformé la page en mouvement :</strong> Les commentaires ont célébré la voix derrière le compte — de <em>« Admin homme du match »</em> et <em>« El admin lezmou boutoula wa7dou »</em> à <em>« 0-5 lil admin »</em> et <em>« Mabrouk 3likom »</em>.',
            '<strong>Émotion & portée sans frontières :</strong> Tifos et moments décisifs ont généré des taux d’enregistrement et de partage records, prolongeant l’énergie du stade à l’échelle internationale.',
          ],
          quote: ['Boucle communautaire', 'Les supporters ne regardent pas seulement la victoire — ils la co-écrivent dans chaque fil de commentaires.'],
        },
      ],
    },
    sections: [
      {
        heading: '4 piliers de stratégie éditoriale',
        items: [
          ['Ferveur en temps réel', 'Capter l’énergie brute dès la victoire — en publiant 26 contenus en près de 24 heures.', 'Vitesse 24/7'],
          ['Rivalité & culture', 'Tirer parti des Reels « clash » et mèmes face aux rivaux pour stimuler un partage organique massif.'],
          ['Rayonnement international', 'Mettre en valeur les joueurs étrangers à travers les codes de leurs cultures d’origine.'],
          ['Ancrage émotionnel', 'Mobiliser chants du club et rétrospectives des célébrations pour raviver sentiment d’appartenance et nostalgie.'],
        ],
      },
      {
        heading: 'Flux de production 72 heures',
        lead: 'Le succès a reposé sur une rédaction créative fonctionnant sans relâche, du bord du terrain jusqu’à l’amplification communautaire.',
        items: [
          ['Captation live', 'Images immédiates au bord de la pelouse, dans le vestiaire et dans les gradins pendant et juste après le match.'],
          ['Idéation', 'Angles créatifs en temps réel calibrés sur l’humour des supporters, la rivalité et l’histoire du club.'],
          ['Post-production', 'Montage ultra-rapide, étalonnage, synchronisation audio et déclinaisons natives verticales et carrées.'],
          ['Écriture éditoriale', 'Légendes ancrées dans le parler authentique des tribunes pour provoquer conversation et partage.'],
        ],
      },
      {
        heading: 'Performance par format & répartition d’audience',
        lead: 'Les Reels ont porté l’essentiel des interactions tandis que 12,1% de la portée totale a touché des non-abonnés organiquement.',
        rowLabels: ['Reels', 'Publications', 'Stories'],
        items: [
          ['Part par format (%)', [40.4, 33.5, 26.1], ['40,4%', '33,5%', '26,1%']],
        ],
        afterNote: '<strong>Répartition de la portée : 87,9% abonnés · 12,1% non-abonnés.</strong> Gain net de <strong>37 201 nouveaux abonnés en 11 jours</strong> (475K le 8 mai → 512K le 19 mai).',
      },
      {
        heading: 'Top 4 des pics viraux (mur des 16 posts à 1M+)',
        lead: 'Les 16 publications du mur dépassent chacune le million de vues — cumulant 27,13M vues (34,3% des 79,2M de la campagne).',
        items: [
          ['#1 · 3 674 296 vues', 'Mascotte masquée et joueurs célébrant dans le vestiaire — pic viral absolu de la campagne.'],
          ['#2 · 3 354 753 vues', 'Séquence de célébration après-match captant l’émotion brute des joueurs et du staff.'],
          ['#3 · 3 302 372 vues', 'Moment fort du match capté depuis les tribunes et le bord de pelouse.'],
          ['#4 · 2 435 711 vues', 'Visuel « Fin du match · 0×1 » du Derby — scellant le tournant vers le 14e titre.'],
        ],
      },
      {
        heading: 'Moteurs d’amplification & voix des supporters',
        lead: 'Trois leviers tactiques ont maintenu la courbe d’interactions à son sommet sur Instagram, Facebook et les messageries privées.',
        items: [
          ['Gag & Clash', 'Vidéos courtes mêlant voix humoristiques et chants ciblant les rivaux pour encourager le partage entre pairs.'],
          ['Tendances Audio', 'Synchronisation des actions clés sur des sons régionaux viraux pour maximiser la portée algorithmique sur Reels et TikTok.'],
          ['Propagation organique', 'Formats pensés pour circuler sur WhatsApp et messages privés — suscitant des réactions comme « Admin homme du match », « El admin lezmou boutoula wa7dou » et « 0-5 lil admin ».'],
        ],
      },
    ],
    urlLabel: 'Ouvrir la présentation PDF originale (7 pages)',
  },
  'saber-yahki': {
    name: 'Le montage et la psyché',
    cardSubtitle: 'Étude de cas : « Knots — Saber Yahki »',
    cardStats: [
      ['19 → 10', 'Min'],
      ['10+', 'Versions'],
      ['4:3', 'Format'],
    ],
    kicker: 'Mémoire de Master · Montage · ESAC Gammarth',
    headlineHtml: 'Le montage<br>et la <em>psyché</em>',
    tagline: 'Étude de cas : « Knots — Saber Yahki » — comment le montage façonne la psychologie d’un protagoniste sur 17 pages documentées, de la lecture solitaire au montage final non linéaire de 10 minutes',
    meta: [
      ['Étude de cas · Film', '« Knots — Saber Yahki » · Un film de Ghazi Arfaoui'],
      ['Institution · Programme', 'ESAC · École Supérieure de l’Audiovisuel et du Cinéma, Gammarth · Université de Carthage'],
      ['Présenté par · Encadrement', 'Ilyès Barbou · Sous la direction de Houssem Boukef & Karim Hamouda (23/24)'],
    ],
    intro: [
      '<strong>La création cinématographique est une alchimie complexe :</strong> chaque élément — narratif, visuel, sonore ou technique — contribue à l’expression d’une vision artistique singulière. Ce mémoire est né de mon immersion dans le montage de mon film de fin d’études, <em>« Saber Yahki »</em>. Au-delà d’un exercice académique, c’est le fruit concret de mois de travail, de réflexion et de collaboration — dans une démarche réflexive et pédagogique.',
      '<strong>Les questions de recherche :</strong> Comment le montage contribue-t-il au développement psychologique du personnage principal ? Quelles techniques sont utilisées, et quel est leur impact sur le déroulement de l’intrigue ?',
    ],
    tiles: [
      ['19 → 10', 'Min : ours au montage final'],
      ['10+', 'Versions de montage'],
      ['8', 'Séquences · 1 journée'],
      ['4:3', 'Format confiné'],
    ],
    quote: ['Épigraphe · Robert Bresson', '« J’aime mieux que les gens sentent un film avant de le comprendre. »'],
    chapters: {
      heading: 'Deux volets · 12 chapitres',
      lead: 'Un mémoire de master en montage structuré en deux parties : <strong>Partie I : Le travail du monteur</strong> (chapitres 01–06) retrace le montage pratique du scénario à la timeline verrouillée ; <strong>Partie II : Théorie & Analyse filmique</strong> (chapitres 07–12) explore le titre, la structure non linéaire, la psychologie du personnage et la cognition du spectateur.',
      episodes: [
        {
          tab: 'Partie I · Le travail du monteur',
          titleMain: 'SABER YAHKI',
          tag: 'CHAPITRES 01–06 · PRATIQUE',
          footerLabel: '19 MIN LINÉAIRE → 10 MIN MONTAGE FINAL',
          stats: [
            ['Premier ours', '19 min'],
            ['Montage final', '10 min'],
            ['Versions', '10+'],
            ['Séquences', '8'],
          ],
          meta: [
            ['01–03 · Scénario', 'Introduction, « troisième écriture » & lecture solitaire'],
            ['04 · Pré-tournage', 'Réunion inter-départementale : vision & axes'],
            ['05–06 · Montage', 'Visionnage rushes, ours 19 min & itérations'],
          ],
          paragraphs: [
            '<strong>Chapitres 01–04 — Préparer le montage :</strong> À partir des questions de recherche et de l’épigraphe de Robert Bresson, l’étude envisage le montage comme la « troisième écriture » selon Emmanuelle Jay, analyse le scénario de huit séquences en dialecte tunisien et aligne axes, cadres et transitions avec le réalisateur Ghazi Arfaoui avant le tournage.',
            '<strong>Chapitres 05–06 — Sculpter le film :</strong> Tous les rushes ont été visionnés et classés dans un premier ours linéaire de 19 minutes (<code>Ours</code>) sous DaVinci Resolve Studio 18.6. Au fil de plus de dix versions et d’un dialogue constant, la chronologie s’est recomposée en un montage final non linéaire de 10 minutes porté par une vision partagée.',
          ],
          quote: ['Principe de montage · Emmanuelle Jay (2020)', 'La salle de montage est le lieu des derniers arbitrages — la « troisième et dernière écriture » du film.'],
        },
        {
          tab: 'Partie II · Titre & Analyse',
          titleTop: 'KNOTS',
          titleMain: 'TITRE & ANALYSE FILMIQUE',
          tag: 'CHAPITRES 07–12 · THÉORIE',
          footerLabel: 'COMPOSITION AFTER EFFECTS · ANIMATIONTITRE.AEP',
          stats: [
            ['Pistes affiche', '4'],
            ['Dialogue nerveux', '6 coupes / 10 s'],
            ['Format image', '4:3'],
            ['Sources citées', '9'],
          ],
          meta: [
            ['07 · Identité', 'Calligraphie Photoshop & lacets sous After Effects'],
            ['08–09 · Grammaire', 'Mémoire non linéaire, gros plans, dialogique, rythmique & métrique'],
            ['10–12 · Synthèse', 'Psychologie spectateur, conclusion, crédits & bibliographie'],
          ],
          paragraphs: [
            '<strong>De l’identité à l’architecture narrative :</strong> La typographie jaune créée sous Photoshop et animée sous After Effects enroule des traits évoquant des lacets autour des lettres arabes, en écho aux nœuds psychologiques — portée par des références non linéaires telles que <em>Memento</em>, <em>21 Grammes</em>, <em>Pulp Fiction</em>, <em>Mulholland Drive</em> et <em>Eternal Sunshine of the Spotless Mind</em>.',
            '<strong>Du protagoniste au spectateur :</strong> Gros plans de la main au visage, montage dialogique des séances, séquence de sonnerie à six coupes en dix secondes, faux raccords à la Godard et rafales métriques d’hallucination culminent dans un cadre 4:3 fermé sur un regard caméra direct.',
          ],
          quote: ['Axe du mémoire', 'La résonance émotionnelle passe en premier — provoquée par le cadre, la durée et la coupe avant l’explication.'],
        },
        {
          tab: 'Timelines · 19 → 10 min',
          titleMain: 'TIMELINE DAVINCI RESOLVE',
          tag: 'MONTAGE FINAL · 10+ VERSIONS',
          footerLabel: 'DAVINCI RESOLVE STUDIO 18.6 · MONTAGE FINAL',
          stats: [
            ['Premier ours', '19 min'],
            ['Coupe finale', '10 min'],
            ['Itérations', '10+'],
            ['Vision partagée', '1'],
          ],
          meta: [
            ['Logiciel', 'DaVinci Resolve Studio 18.6'],
            ['Ours linéaire', 'Ours · IN 01:00:00:00 – OUT 01:20:25:09'],
            ['Version finale', 'Premtg 5 V2 / SaberYahkiFinal · V.O PART 4.mp3'],
          ],
          paragraphs: [
            '<strong>De l’ordre du scénario au rythme émotionnel :</strong> Le premier assemblage chronologique a révélé les failles de rythme, incohérences et manques narratifs. Des pauses nécessaires à chaque risque d’égarement ont permis aux versions suivantes de resserrer les coupes, réordonner les scènes et affiner les transitions.',
            '<strong>La timeline verrouillée</strong> s’écarte sensiblement de l’ordre linéaire du scénario et du premier ours — divisant presque la durée par deux tout en intensifiant la tension psychologique et la cohérence narrative.',
          ],
          quote: ['Résultat', '19 → 10 minutes en plus de 10 versions, pour une même vision artistique partagée.'],
        },
      ],
    },
    sections: [
      {
        heading: 'Sommaire du mémoire',
        lead: 'République tunisienne · Université de Carthage · ESAC Gammarth — la structure intégrale en 12 chapitres (pages 2 à 16, suivies de la page portfolio 17).',
        items: [
          ['Partie I · Le travail du monteur', '01 Introduction (p.3) · 02 Étude préliminaire : la troisième écriture (p.4) · 03 Le scénario et son découpage technique (p.5) · 04 La réunion inter-départementale (p.6) · 05 Des rushes au premier ours (p.7) · 06 Travailler avec le réalisateur (p.8).', 'Chapitres 01–06'],
          ['Partie II · Théorie & Analyse filmique', '07 Titre et affiche : conception et animation (p.9) · 08 Une structure non linéaire (p.10) · 09 Le montage au service du protagoniste (p.11–12) · 10 La psychologie du spectateur (p.13) · 11 Conclusion (p.14) · 12 Crédits, bibliographie et sources (p.15–16).', 'Chapitres 07–12'],
        ],
      },
      {
        heading: '02 · Étude préliminaire : la troisième écriture',
        lead: '« Un film qui arrive en salle de montage est une première écriture, le scénario, mise à l’épreuve du réel, le tournage. Ensemble ils produisent la matière première du montage : des images fragmentées livrées dans le désordre. La salle de montage devient un sanctuaire où un autre film se construit — ni tout à fait le même ni fondamentalement différent : le lieu des derniers arbitrages, la “troisième et dernière écriture” du film. » — <strong>Emmanuelle Jay, 2020</strong>',
        items: [
          ['Synopsis', 'Passionné de psychologie, Saber, un jeune homme, reçoit des personnes dans son garage pour des séances de thérapie en échange de psychotropes.'],
          ['Le protagoniste', 'Saber, 25 ans, diplômé d’un master en psychologie clinique, vit dans un quartier moyen en Tunisie. Il n’a aucune ambition : il veut simplement survivre à la journée.'],
          ['La forme', 'Un journal intime audiovisuel dramatique traversé d’inflexions comiques. Une voix off fait entendre chaque pensée qui le ronge.'],
          ['L’intention', 'Né de l’observation par le réalisateur d’une société qui parle de tout sauf de sa psyché. Saber est un personnage qu’on comprend parfaitement, et qu’on craint de devenir.'],
        ],
      },
      {
        heading: '03–04 · Scénario, lecture solitaire & réunion inter-départementale',
        lead: 'Parce que le montage est intimement lié au récit, à la fiction et à la réalité du tournage, le travail commence dans le scénario — puis réunit réalisateur et monteur avant le tournage pour aligner intentions et techniques.',
        items: [
          ['Le scénario (8 séquences)', 'Huit séquences, principalement entre un café et un garage, suivent une seule journée de Saber. Sa voix off en dialecte tunisien porte ses pensées, et le paysage sonore est inscrit dans le scénario : alarmes, télévision, téléphones, jeux mobiles. Pour Isabelle Raynauld, un scénario efficace repose sur la logique du montage, car il est bâti sur l’agencement et l’assemblage.'],
          ['La première lecture solitaire', 'Avant le tournage et toute réunion, lire lentement de l’intérieur laisse chaque page se transformer en images — « un premier montage fait d’imagination ». Elle a permis de sentir où les pensées s’accumulent et où le film doit respirer, de séparer monde intérieur et vacarme extérieur, de questionner ce qu’il faut montrer ou retenir, et d’ouvrir des pistes de films de référence apportées à la première réunion.'],
          ['01 · Une lecture collective', 'Réalisateur et monteur lisent le scénario ensemble pour s’immerger dans l’histoire, ses nuances et ses intentions narratives.'],
          ['02 · Le découpage séquence par séquence', 'Angles de caméra, mouvements et transitions examinés pour renforcer l’impact visuel et émotionnel.'],
          ['03 · Les propositions du monteur', 'Axes et valeurs de plans, cadrages précis et enchaînements proposés pour dynamiser le récit et capter l’attention.'],
          ['04 · Types de montage explorés', 'Identification des formes de montage à exploiter en post-production au service de la psyché de Saber.'],
        ],
        afterNote: '<strong>Le résultat :</strong> Une vision cohérente et harmonieuse du projet, des intentions artistiques alignées avec la technique, et un socle commun qui a fluidifié chaque échange ultérieur.',
      },
      {
        heading: '05–06 · Des rushes au montage final',
        lead: 'Sous DaVinci Resolve Studio 18.6 — transformer les prises brutes en ours linéaire de 19 minutes, puis recomposer la chronologie au fil de plus de dix versions collaboratives.',
        items: [
          ['Visionnage des rushes', 'Visionnage intégral des prises pour retenir les meilleures et écarter les inutilisables — repérant moments clés, interprétations les plus justes et axes efficaces, classés par pertinence dramatique selon la vision artistique du réalisateur.'],
          ['Le premier ours linéaire (19 min)', 'Les prises sélectionnées disposées dans l’ordre du scénario forment un ours linéaire de 19 minutes (timeline « Ours », IN 01:00:00:00 – OUT 01:20:25:09). Vu d’un bloc, il révèle failles de rythme, incohérences et ellipses, indiquant où concentrer l’effort.'],
          ['Collaboration avec le réalisateur (19 → 10 min)', 'Un dialogue ouvert maintenu toute la post-production pour protéger la cohérence narrative, résoudre les problèmes vite et intégrer les retours — avec des pauses à chaque risque de dérive. Plus de 10 versions ont sculpté une coupe finale très éloignée du linéaire : 19 → 10 minutes, 10+ versions, 1 vision artistique partagée.'],
        ],
        images: [
          {
            src: '/assets/overviews/knots-timeline-linear.webp',
            alt: 'Capture DaVinci Resolve Studio 18.6 du premier ours linéaire de 19 minutes (Ours)',
            caption: 'Le premier ours linéaire de 19 minutes (DaVinci Resolve Studio 18.6 · « Ours »)',
          },
          {
            src: '/assets/overviews/knots-timeline-final.webp',
            alt: 'Capture DaVinci Resolve Studio 18.6 de la timeline finale (Premtg 5 V2 / SaberYahkiFinal)',
            caption: 'La timeline du montage final (DaVinci Resolve Studio 18.6 · « Premtg 5 V2 » / « SaberYahkiFinal »)',
          },
        ],
      },
      {
        heading: '07 · Titre & affiche : conception et animation',
        lead: 'Design graphique et animation au service du récit — annonçant la métaphore centrale du film avant même le premier plan.',
        items: [
          'Le titre installe l’atmosphère et le ton dès les premières secondes. À partir du style visuel et de la typographie les plus justes, nous avons construit le titre sous <strong>Photoshop</strong> avec le <strong>jaune</strong> comme couleur signature, puis l’avons animé sous <strong>After Effects</strong> (<code>AnimationTitre.aep</code>, 1920×1080, 25 ips) afin que des tracés de lacets s’enroulent autour des lettres arabes avec des mouvements dynamiques et des transitions fluides.',
          'L’affiche est passée par <strong>quatre propositions</strong> reprenant toutes la typographie du titre pour garantir une cohérence immédiate. L’équipe a retenu celle qui incarne le mieux le film : un <strong>lacet blanc sur fond sombre</strong>.',
          'Le lacet est l’image centrale du film : dans sa voix off, Saber compare les nœuds psychologiques aux nœuds de lacets. Titre et affiche annoncent le thème avant le premier plan.',
        ],
        images: [
          {
            src: '/assets/overviews/knots-title-ae.webp',
            alt: 'Projet Adobe After Effects 2023 AnimationTitre.aep animant le titre Knots / Saber Yahki',
            caption: 'Composition d’animation du titre sous After Effects 2023 (AnimationTitre.aep · 1920×1080 · 25 ips)',
          },
        ],
      },
      {
        heading: '08 · Une structure non linéaire',
        lead: 'Le montage non linéaire peut simuler la perception et la mémoire humaines et donner accès aux pensées et émotions d’un personnage (<strong>David Bordwell</strong>, cité dans le mémoire). La structure de <em>« Saber Yahki »</em> ressemble à la mémoire elle-même : des événements rappelés dans le désordre, façonnés par leur poids émotionnel.',
        items: [
          ['Dans Saber Yahki', 'Flashbacks, sauts temporels et juxtaposition passé/présent reflètent un esprit fragmenté : des souvenirs douloureux surgissent sans prévenir et le passé continue d’orienter le présent.', 'Application au mémoire'],
          ['Memento', 'Une structure éclatée nous plonge dans la perte de mémoire à court terme et la désorientation du protagoniste.'],
          ['21 Grammes', 'Des destins entrecroisés révèlent peu à peu les états émotionnels autour de la perte, de la culpabilité et de la rédemption.'],
          ['Pulp Fiction', 'Une structure brisée enrichit les personnages à travers des points de vue et temporalités multiples.'],
          ['Mulholland Drive', 'Les frontières troubles entre réalité et rêve expriment la subjectivité et la complexité psychologique.'],
          ['Eternal Sunshine of the Spotless Mind', 'Temps et mémoire manipulés révèlent désirs enfouis, peurs et regrets.'],
        ],
      },
      {
        heading: '09a · Gros plans & montage dialogique',
        lead: 'Le montage au service du protagoniste — ancrer l’intériorité de Saber dès les premières secondes et faire des séances des projections de sa propre psyché.',
        items: [
          '<strong>Gros plans :</strong> Le film découvre Saber par un gros plan sur sa main, puis la caméra glisse le long de son bras jusqu’à son visage. Il nous plonge dans son monde intérieur dès les premières secondes et marque le départ de sa voix off. Les gros plans relient aussi les séquences, procédé familier de <strong><em>Mulholland Drive</em> de David Lynch</strong>.',
          '<strong>Montage dialogique :</strong> Le montage de conversation relie répliques et actions pour tisser des liens émotionnels et narratifs, dans la lignée de <strong>Bergman</strong> et <strong>Linklater</strong>, du <strong>montage dialectique d’Eisenstein</strong> et de l’<strong>effet Koulechov</strong>. Dans les deux séances de thérapie, les images se répondent : nous voyons la projection de Saber, construite à partir des mots de ses patients.',
        ],
        images: [
          {
            src: '/assets/overviews/knots-closeups.webp',
            alt: 'Six plans rapprochés de Saber Yahki illustrant la subjectivité intérieure',
            caption: 'Gros plans — immersion de la main au visage et liaison entre séquences',
          },
          {
            src: '/assets/overviews/knots-dialogic.webp',
            alt: 'Six plans des séquences de thérapie et du café illustrant le montage dialogique',
            caption: 'Montage dialogique — les séances comme projections intérieures de Saber',
          },
        ],
      },
      {
        heading: '09b · Rythme, jump cuts & montage métrique',
        lead: 'Manipuler durée des plans, continuité et tempo pour matérialiser l’angoisse, l’instabilité et la perception altérée.',
        items: [
          ['Montage rythmique (6 coupes / 10 s)', 'Eisenstein voit le rythme comme moteur d’associations d’idées et d’émotions ; le ciné-œil de Vertov célèbre l’énergie du réel. Lorsqu’une sonnerie retentit et que le réalisateur cherche plus d’intensité, un champ/contre-champ très nerveux a été monté : six changements de plan en dix secondes.'],
          ['Jump cuts (faux raccords)', 'Nés des expérimentations de Godard et de la Nouvelle Vague, les jump cuts brisent la continuité visuelle en retranchant une portion de plan. Quand Saber ne trouve plus ses médicaments, ils traduisent son instabilité psychique : l’image d’un esprit fragmenté.'],
          ['Montage métrique', 'Selon Eisenstein, la longueur des plans provoque des réactions émotionnelles précises. Dans les séquences d’hallucination, des plans brefs et rapides entrecoupés de répliques installent confusion, étrangeté et distorsion spatio-temporelle.'],
        ],
        images: [
          {
            src: '/assets/overviews/knots-rhythmic.webp',
            alt: 'Bandeau illustrant le montage rythmique de six coupes en dix secondes',
            caption: 'Montage rythmique — 6 changements de plan en 10 secondes',
          },
          {
            src: '/assets/overviews/knots-jumpcuts.webp',
            alt: 'Bandeau illustrant les jump cuts lorsque Saber cherche ses médicaments',
            caption: 'Jump cuts — rupture de continuité pendant la quête des médicaments',
          },
          {
            src: '/assets/overviews/knots-metric.webp',
            alt: 'Bandeau illustrant le montage métrique rapide lors de l’hallucination',
            caption: 'Montage métrique — plans courts et rapides créant une distorsion temporelle',
          },
        ],
      },
      {
        heading: '10 · La psychologie du spectateur',
        lead: '« J’aime mieux que les gens sentent un film avant de le comprendre. » — La résonance émotionnelle vient en premier et se construit par des choix techniques à chaque étape de l’écriture.',
        items: [
          ['Le format 4:3', 'Un cadre plus étroit rapproche les personnages et confine l’espace, renforçant enfermement et isolement. La vie de Saber, comme le dit sa voix off, se résume au café et à la maison.'],
          ['Variabilité rythmique', 'Inspiré de 21 Grammes, le flux et le reflux du montage reflètent l’état psychique de Saber, alignent le ressenti du spectateur sur le sien et dosent tension et relâchement.'],
          ['Engagement cognitif', 'Un récit fragmenté invite le spectateur à reconstituer l’histoire (cognition filmique de Bordwell, comme dans Tenet ou 21 Grammes), faisant d’un spectateur passif un participant actif.'],
          ['Le regard caméra', 'Dans le plan final, l’acteur fixe l’objectif et brise le quatrième mur, à la manière de Godard : une confrontation directe et introspective avec les thèmes du film.'],
        ],
        images: [
          {
            src: '/assets/overviews/knots-closing-43.webp',
            alt: 'Plan final en 4:3 où Saber regarde directement l’objectif',
            caption: 'Le regard caméra qui clôt le film, en 4:3',
          },
        ],
      },
      {
        heading: '11 · Conclusion',
        lead: 'Une exploration approfondie des techniques de montage et un apprentissage déterminant des mécanismes de la narration visuelle.',
        items: [
          ['La théorie en pratique', '« Saber Yahki » a offert l’occasion d’appliquer les acquis et d’explorer concrètement les enjeux du montage.'],
          ['Problèmes et décisions', 'Chaque étape, de la préparation à l’assemblage final, a forgé la capacité à résoudre des problèmes complexes et à prendre des décisions stratégiques au service de la vision artistique.'],
          ['L’expérience du spectateur', 'Étudier comment le montage façonne émotion et perception a affiné la sensibilité à la manière dont les films dialoguent avec leur public.'],
          ['Compétences de projet', 'Gestion de projet, travail d’équipe et communication dans un environnement créatif exigeant une coordination constante.'],
          ['Un chemin vers la suite', 'Une expérience humainement et professionnellement enrichissante, qui a renforcé la passion du cinéma et préparé la carrière dans le métier.'],
        ],
      },
      {
        heading: '12a · Crédits & encadrement universitaire',
        lead: 'Générique complet issu du mémoire et cadre académique de soutenance.',
        items: [
          ['Film & Interprétation', 'Saber Yahki, un film de Ghazi Arfaoui · Avec Nebras Azizi Khalfallah.'],
          ['Production & Production exécutive', 'Produit par l’ESAC · Production exécutive : Dorra Benjemaa, Samar Ben Amara.'],
          ['Scénario & Assistante réalisation', 'Scénario : Ghazi Arfaoui · Assistante réalisation : Hazar Abassi.'],
          ['Image & Son', 'Directeur de la photographie : Raed Frih · Ingénieur du son : Sahby Ben El Ouafi (l’affiche crédite également le designer sonore Noureddine Bouhafs).'],
          ['Continuité, Décors & Post-production', 'Scripte : Refki Ayach · Chef décoratrice : Sarra Ben Hamouda · Monteur : Ilyès Barbou · Étalonneur : Abdeslem Trabelsi.'],
          ['Le mémoire', 'Film Editing and the Psyche, étude de cas « Knots — Saber Yahki », par Ilyès Barbou. Master en Montage, ESAC Gammarth, Université de Carthage, 23/24. Dirigé par Houssem Boukef & Karim Hamouda.'],
        ],
      },
      {
        heading: '12b · Bibliographie & sources',
        lead: 'Ouvrages académiques, standards techniques, entretien, films, cinéastes et sources visuelles cités dans le mémoire.',
        items: [
          ['Jay, Emmanuelle (2020)', 'Le montage : la troisième écriture du film. Armand Colin. (cairn.info/le-montage--9782200627218.htm)'],
          ['Raynauld, Isabelle (2019)', 'Lire et écrire un scénario : fiction, documentaire et nouveaux médias, in Scénarisation et principes du montage. Armand Colin. (cairn.info/lire-et-ecrire-un-scenario--9782200617707-page-83.htm)'],
          ['Bordwell, David (2008)', 'Poetics of Cinema. Routledge. (davidbordwell.net/books/poetics.php)'],
          ['Wood, Jason (2007)', '21 Grams. British Film Institute. (dialnet.unirioja.es/servlet/articulo?codigo=3269322)'],
          ['AAF Association, Inc. (2004)', 'AAF: Advanced Authoring Format. Library of Congress. (loc.gov/preservation/digital/formats/fdd/fdd000004.shtml)'],
          ['Watkinson, John (2012)', 'The MPEG Handbook. Focal Press. (archive.org/details/mpeghandbookmpeg0000watk)'],
          ['Entretien · Robert Bresson', 'Extrait d’entretien de Robert Bresson. (facebook.com/watch/?v=747724559020012)'],
          ['Films & cinéastes cités', 'Memento, 21 Grammes, Pulp Fiction, Mulholland Drive, Eternal Sunshine of the Spotless Mind, Tenet ; Bergman, Linklater, Eisenstein, Vertov, Godard, Lynch.'],
          ['Illustrations', 'Photogrammes du film, carton titre, affiche et captures du projet de montage de « Saber Yahki », adaptés du mémoire de master.'],
        ],
      },
    ],
    urlLabel: 'Ouvrir le PDF complet (17 pages)',
  },
  'cout-invisible-du-chaos': {
    name: 'Le coût invisible du chaos',
    cardSubtitle: 'Les enjeux systémiques de l’archivage audiovisuel en Tunisie',
    cardStats: [
      ['5 saisons', 'Archives structurées'],
    ],
    kicker: 'Article · Archivage Audiovisuel & MAM',
    headlineHtml:
      'Le coût invisible du <em>chaos</em> :<br>Les enjeux systémiques de l’archivage audiovisuel en Tunisie',
    tagline:
      'Le chaos documentaire n’est pas une fatalité technique : c’est une défaillance méthodologique qui ampute les institutions de leur mémoire, de leur souveraineté narrative et de leur valeur économique.',
    meta: [
      ['Auteur', 'Ilyès Barbou'],
      ['Publication', 'Juin 2026'],
      ['Étude de cas · Sujet', 'Club Africain · Media Asset Management (MAM)'],
    ],
    intro: [
      '<strong>On parle beaucoup de production de contenu, de montage, de stratégie de communication digitale — on parle très peu d’archivage.</strong> Pourtant, c’est souvent ce maillon invisible qui détermine si une institution a une mémoire… ou pas.',
      'Le chaos documentaire n’est pas une fatalité technique : c’est une défaillance méthodologique qui ampute les institutions de leur mémoire et de leur valeur économique.',
    ],
    tiles: [
      ['5 saisons', 'Archives structurées'],
      ['Fév. 2010', 'Lancement CA TV (YouTube)'],
      ['3 barrières', 'Pathologies systémiques'],
      ['3 enjeux', 'Faillite stratégique'],
    ],
    quote: [
      'Réflexion finale',
      'Dans un monde où tout est contenu, conserver correctement est déjà une forme de création.',
    ],
    sections: [
      {
        heading: 'I. La théorie du chaos informationnel : Une étude de cas',
        lead: 'De l’entropie physique à la réalité de terrain rencontrée au sein du premier club tunisien à lancer sa chaîne YouTube.',
        items: [
          'En physique, l’entropie mesure le degré de désordre d’un système. En gestion des médias (Media Asset Management), l’entropie est la force naturelle qui détruit l’information en l’absence de rigueur systémique.',
          'Quand je suis arrivé au <strong>Club Africain</strong> (le premier club tunisien à avoir lancé sa propre chaîne YouTube « CA TV » en février 2010) en tant que monteur officiel, j’ai cherché à accéder aux archives vidéo et photo antérieures à 2021. Il n’y avait quasiment rien. Pas parce que rien n’avait été filmé, mais parce que rien n’avait été conservé, classé, ni pensé pour durer. Ce que j’ai trouvé d’une mi-saison précédente était éparpillé sur un poste de travail, sans nomenclature claire, sans logique de classement. Une matière qui existait, mais qui était déjà, dans les faits, perdue.',
          'Ce n’est pas un cas isolé, c’était le symptôme d’une époque où le chaos a pris toute la place — un scénario qui met en relief un syndrome récurrent : <strong>l’illusion de la mémoire</strong>. On pense posséder une image, une information parce qu’elle est sur un disque dur ou dans une boîte d’archive, mais un fichier introuvable ou mal nommé est statistiquement équivalent à un fichier supprimé.',
        ],
        afterNote: '<strong>Constat de terrain :</strong> Un fichier introuvable ou mal nommé est statistiquement équivalent à un fichier supprimé.',
      },
      {
        heading: 'Quatre concepts clés formulés dans l’article',
        lead: 'Synthèse du vocabulaire introduit pour diagnostiquer la perte de mémoire institutionnelle en Media Asset Management.',
        items: [
          [
            'Entropie en MAM',
            'La force naturelle qui dégrade et détruit l’information audiovisuelle en l’absence de rigueur systémique et de classement clair.',
          ],
          [
            'L’illusion de la mémoire',
            'Croire posséder une image simplement parce qu’elle dort sur un disque dur ou dans une boîte d’archive — alors qu’elle est devenue introuvable.',
          ],
          [
            'Complexe du premier diffuseur',
            'Incruster définitivement un nom ou un logo sur des images d’archive pour revendiquer une propriété exclusive, au prix du signal d’origine.',
          ],
          [
            'Le fichier muet',
            'Une vidéo privée de métadonnées (date, lieu, protagonistes, droits) — traitée comme un déchet de post-production plutôt que comme une donnée réutilisable.',
          ],
        ],
      },
      {
        heading: 'II. Les pathologies de l’archivage : Les trois barrières',
        lead: 'La tentative de reconstruction de la mémoire visuelle (qui nous permet aujourd’hui d’atteindre péniblement 5 saisons successives d’archives structurées) se heurte à trois pathologies systémiques propres au contexte tunisien :',
        items: [
          [
            'L’obsolescence administrative et le coût de friction',
            'Vouloir récupérer des images historiques ou des matchs cultes en Tunisie relève de la bureaucratie pure. Entre les demandes officielles qui traînent, la paperasse interminable, les allers-retours physiques et les coups de fil ignorés, le système est conçu pour décourager les meilleures volontés. À force de verrouiller l’accès, on condamne des pans entiers de notre histoire sportive à s’effacer.',
          ],
          [
            'La crise de l’authenticité et le « Watermarking » sauvage',
            'Un phénomène sociologique et juridique majeur parasite la récupération : l’incrustation définitive de noms ou de logos sur des images d’archive par des tiers. Il s’agit d’une appropriation illégitime de la paternité de l’œuvre. En altérant le signal vidéo d’origine pour revendiquer une propriété exclusive — « le complexe du premier diffuseur » —, ces acteurs détruisent la pureté de la matière première et compliquent l’analyse de l’infrastructure source.',
          ],
          [
            'Le mépris des métadonnées (Le fichier muet)',
            'Une vidéo sans métadonnées (date, lieu, protagonistes, droits) est un fichier mort. En Tunisie, l’absence de formation aux sciences de l’information fait que le rush est traité comme un déchet de post-production et non comme une donnée brute réutilisable.',
          ],
        ],
      },
      {
        heading: 'III. Les enjeux : Pourquoi le manque d’archives est une faillite stratégique',
        lead: 'Au-delà de la conservation, l’absence d’archives érode silencieusement la valeur institutionnelle, l’autorité historique et la créativité des équipes.',
        items: [
          [
            'L’enjeu économique : La perte du capital de marque',
            'L’histoire d’un club ou d’une institution est monétisable. Les documentaires de prestige, les formats rétrospectives, le brand content à forte valeur émotionnelle dépendent exclusivement de la profondeur de la base de données. Sans archives, l’institution s’autocensure économiquement et renonce à des flux de revenus majeurs (sponsoring, droits de rediffusion, licensing…).',
            'Faillite stratégique 01',
          ],
          [
            'L’enjeu épistémologique : La perte de la souveraineté narrative',
            'Probablement, si on n’archive pas nos images, d’autres le feront à notre place : des collectionneurs privés, des plateformes tierces ou des entités étrangères. L’institution perd alors le contrôle de son propre récit historique. Elle devient dépendante de sources externes pour raconter sa propre vérité.',
            'Faillite stratégique 02',
          ],
          [
            'L’enjeu cognitif pour les équipes créatives',
            'Le désordre informationnel génère une charge cognitive lourde pour les créateurs. Passer des heures à chercher un plan spécifique réduit le temps disponible pour la réflexion conceptuelle et la qualité de l’architecture narrative.',
            'Faillite stratégique 03',
          ],
        ],
      },
      {
        heading: 'Référentiel opérationnel : Le socle minimum d’archivage',
        lead: 'Quatre garde-fous concrets répondant directement à chaque pathologie diagnostiquée dans l’article — pour transformer la méthode en discipline durable.',
        items: [
          [
            'Nomenclature & arborescence standardisées',
            'Met fin aux postes dispersés et à l’illusion de la mémoire grâce à une hiérarchie unique et prévisible (saison, compétition/événement, date, caméra, type de média) sur chaque disque.',
          ],
          [
            'Fiche de métadonnées obligatoire',
            'Transforme chaque fichier muet en donnée exploitable en renseignant dès l’ingest la date, le lieu, les protagonistes, le contexte, la source et les droits d’exploitation.',
          ],
          [
            'Préservation de masters propres',
            'Protège l’authenticité contre le watermarking sauvage en archivant les rushes originaux sans logo séparément des exports sociaux et antenne.',
          ],
          [
            'Continuité & accès documenté',
            'Brise la friction administrative et la perte liée aux départs grâce à une indexation partagée, des règles de garde claires et une redondance planifiée.',
          ],
        ],
      },
      {
        heading: 'Vers une architecture de la résilience',
        items: [
          'Passer d’un désert documentaire à 5 saisons d’archives saines n’est pas une victoire technique, c’est une <strong>transition culturelle</strong>. Et pour moi, mettre en place un système d’archivage clair n’est pas un luxe, c’est une <strong>condition de continuité</strong>. Cela permet à une institution de garder le contrôle sur sa propre image et sur son propre récit, indépendamment des personnes qui passent.',
          'C’est aussi une question de professionnalisation plus large : tant que l’archivage restera perçu comme une tâche secondaire, on continuera à perdre des pans entiers de notre histoire sportive et culturelle, sans même s’en rendre compte au moment où cela se produit.',
          'L’archivage ne se voit pas tant qu’il fonctionne. On ne mesure son absence que lorsqu’il est trop tard pour la combler. C’est peut-être le moment, collectivement (clubs, institutions, entreprises), de considérer l’archivage non plus comme une formalité technique, mais comme une véritable responsabilité envers notre propre mémoire.',
          '<strong>Dans un monde où tout est contenu, conserver correctement est déjà une forme de création.</strong>',
        ],
      },
    ],
    urlLabel: 'Lire sur LinkedIn',
  },
  'tv-vs-cinema': {
    name: 'La télé remplace-t-elle le cinéma ?',
    cardSubtitle: 'Rapport de stage · Attessia TV & Iris Production',
    kicker: 'Rapport de stage · Montage · Télévision vs Cinéma',
    headlineHtml: 'La <em>télévision</em><br>remplace-t-elle le cinéma ?',
    tagline: 'Deux stages, une question : comparer la télévision en direct chez Attessia TV et la post-production cinématographique chez Iris Production (1er mars – 1er juin 2022)',
    meta: [
      ['Diplôme · Institution', 'Licence appliquée en Cinéma et Audiovisuel (Montage) · École de Communication, Université Centrale · Honoris United Universities'],
      ['Stages · Période', 'Attessia TV & Iris Production · 1er mars – 1er juin 2022 (2021/2022)'],
      ['Présenté par · Encadrants', 'Ilyes Barbou · Hammadi Bouabid (pédagogique), Heifel Ben Youssef & Hamdi Trad (professionnels)'],
    ],
    intro: [
      '<strong>Dans ses premiers articles sur la télévision, André Bazin insiste sur le fait que « la télévision n’est pas le cinéma ».</strong> Travailler successivement au sein de deux organes différents du secteur audiovisuel — Attessia TV pendant un mois et Iris Production pendant deux mois — a transformé ce constat en enquête concrète sur le montage, le rythme et la liberté de création.',
      '<strong>Trois mois de terrain, cinq questions de recherche :</strong> intégrer une chaîne de télévision après trois années d’études de cinéma m’a permis de cumuler connaissances théoriques et pratiques, tout en interrogeant la frontière entre télévision et cinéma ainsi que mes propres orientations artistiques.',
    ],
    tiles: [
      ['3', 'Mois'],
      ['2', 'Organismes'],
      ['3', 'Années d’études'],
      ['5', 'Questions'],
    ],
    quote: ['André Bazin', '« La télévision n’est pas le cinéma. »'],
    chapters: {
      heading: 'Les trois parties du rapport de stage',
      lead: '<strong>Partie I : Étude préliminaire</strong> présente les deux organismes et les missions ; <strong>Partie II : Spécifications détaillées</strong> définit le média et oppose cinéma et direct ; <strong>Parties III & IV : Bilan personnel & Conclusion</strong> confrontent l’école à l’entreprise.',
      episodes: [
        {
          tab: 'Partie I · Le terrain',
          titleTop: 'ATTESSIA TV · IRIS PRODUCTION',
          titleMain: 'LE TERRAIN',
          tag: '1ER MARS – 1ER JUIN 2022',
          footerLabel: 'MARS : ATTESSIA TV · AVRIL–MAI : IRIS PRODUCTION',
          stats: [
            ['Attessia TV', '1 mois'],
            ['Iris Production', '2 mois'],
            ['Outil TV', 'Avid MC'],
            ['Projets Iris', '5 missions'],
          ],
          meta: [
            ['Attessia TV', 'Chaîne privée généraliste · variétés, talk-shows, séries & sport'],
            ['Iris Production', 'Fondée en 2014 par Heifel Ben Youssef · atelier d’écriture & cinéma'],
            ['Autonomie', 'Prise en charge solo de la « digit » du direct « Attessia Sport »'],
          ],
          paragraphs: [
            '<strong>Attessia TV — un mois, une tâche :</strong> Décruschage de la matière et préparation des projets sur Avid Media Composer (la « digit »). Le dernier jour, prise en charge complète et en autonomie de la digit du live streaming <em>Attessia Sport</em>.',
            '<strong>Iris Production — deux mois, cinq projets :</strong> Showreel de la boîte, capsule « BSG » (Ministère des Finances), maquette du documentaire <em>Access Denied</em> (concours de fonds Doc House), ainsi que les capsules After Movie et interviews <em>Expertise France</em> pour le projet Innov’i.',
          ],
          quote: ['Réalité du terrain', 'Chez Attessia TV, une tâche répétitive sous pression antenne ; chez Iris Production, cinq récits variés à façonner.'],
        },
        {
          tab: 'Partie II · Théorie & Analyse',
          titleTop: 'CONTINU VS DISCONTINU',
          titleMain: 'LE DIRECT N’EST PAS CRÉATION',
          tag: 'BAZIN · DELEUZE · EISENSTEIN',
          footerLabel: 'CINÉMA « ÇA A ÉTÉ » · TV « C’EST »',
          stats: [
            ['Cinéma', 'Construit'],
            ['Direct TV', 'Transmet'],
            ['2e prise', 'Aucune en direct'],
            ['Cas pratique', 'Attessia Sport'],
          ],
          meta: [
            ['Intervalle cinéma', 'L’enregistrement ménage un écart pour rectifier au tournage et créer en post-production'],
            ['Immédiateté TV', 'Aucun délai entre le faire et le voir — temps unidimensionnel'],
            ['Théoriciens clés', 'André Bazin, Gilles Deleuze, D. W. Griffith, Sergueï Eisenstein'],
          ],
          paragraphs: [
            '<strong>Continu vs discontinu :</strong> Le cinéma découpe l’action en prises répétables puis recrée une continuité perceptive par des raccords classiques qui effacent les temps morts. La télévision en direct n’offre aucune seconde prise : enchaîner des plans dans un espace-temps déjà donné relève de la communication, pas du raccord.',
            '<strong>« Attessia Sport » face à « Access Denied » :</strong> En direct, le seul raccord valide est la prise de parole ; figuratif et verbal divergent ; deux plans rapides brisent le rythme ; et la fin se répète à chaque épisode. Monter la maquette d’<em>Access Denied</em> chez Iris a permis de construire une histoire selon les règles du cinéma.',
          ],
          quote: ['Thèse centrale', 'En théorie, la télévision en direct est un organe de transmission qui ne cède pas de place à la création.'],
        },
        {
          tab: 'Parties III & IV · Bilan',
          titleTop: 'ENTRE ÉCOLE ET ENTREPRISE',
          titleMain: 'CONCLUSION',
          tag: 'PERSONNEL · PROFESSIONNEL · TECHNIQUE',
          footerLabel: 'PREMIERE PRO · AVID · AUDITION · PHOTOSHOP',
          stats: [
            ['Stage', '3 mois'],
            ['Licence cinéma', '3 ans'],
            ['Logiciels', '4 outils'],
            ['Année', '2021/2022'],
          ],
          meta: [
            ['À l’école', 'Acquisition des approches théoriques et du langage critique cinématographique'],
            ['En entreprise', 'Le principe de réalité, à la fois technique et humain'],
            ['Échappatoire créative', 'Séries TV annuelles vs survie commerciale d’une boîte de production'],
          ],
          paragraphs: [
            '<strong>Penser la télévision avec le cinéma :</strong> L’urgence quotidienne à la TV risque de transformer les monteurs en « robots » et en exécutants sous les journalistes, tandis qu’une boîte de production alterne parfois entre projets commerciaux nécessaires pour survivre et vraie liberté créative sur des After Movies et documentaires.',
            '<strong>Acquis durables :</strong> Intégration dans des équipes variées, autonomie, vocabulaire technique enrichi et progression sur <strong>Premiere Pro</strong>, <strong>Avid Media Composer</strong>, <strong>Adobe Audition</strong> et <strong>Photoshop</strong>.',
          ],
          quote: ['Karim Hamouda · 50 ans de cinéma tunisien', 'Le montage révèle l’intelligence et la sensibilité d’un cinéaste — ou en trahit les limites.'],
        },
      ],
    },
    sections: [
      {
        heading: 'Les cinq questions de recherche',
        lead: 'Nées du passage de trois années d’études de cinéma à une chaîne de télévision tunisienne.',
        items: [
          ['Nature du média', 'Qu’est-ce que la télévision et qu’est-ce qu’une émission télévisée ?'],
          ['Information ou création', 'La télévision est-elle un organe d’info ou de création ?'],
          ['Place de la création', 'La création à la télé est-elle présente ?'],
          ['Sens du montage TV', 'Peut-on vraiment parler de montage dans une émission télévisée ?'],
          ['Absence de montage', 'Qu’est-ce qui fait que dans quelques émissions il n’y a pas de montage ?'],
        ],
      },
      {
        heading: 'I.1 · Les deux organismes',
        lead: 'Deux écosystèmes contrastés découverts successivement entre mars et juin 2022.',
        items: [
          [
            'Attessia TV',
            'Chaîne de télévision généraliste privée tunisienne fondée par le journaliste Moez Ben Gharbia associé à des hommes d’affaires comme Ridha Charfeddine. Elle propose des émissions de variétés, des talk-shows, des séries et des émissions de sport.',
            'Mois 1 · Mars 2022',
          ],
          [
            'Iris Production',
            'Boîte de production audiovisuelle créée en 2014 par le réalisateur, scénariste et photographe Heifel Ben Youssef. Portée par une équipe dynamique et chevronnée, sa vision et surtout son atelier d’écriture, elle est un acteur majeur du cinéma et un partenaire privilégié des associations et de la société civile nationale et internationale. Activités : cinéma, films institutionnels, campagnes publicitaires, shootings photo, programmes télévisés et couverture d’événements.',
            'Mois 2–3 · Avril–Mai 2022',
          ],
        ],
      },
      {
        heading: 'I.2 · Missions réalisées chez Iris Production',
        lead: 'Deux mois mêlant corporate, institutionnel, documentaire et événementiel (avril–mai 2022) — en contraste avec l’unique tâche de « digit » sur Avid Media Composer chez Attessia TV.',
        items: [
          ['01 · Showreel de la boîte', 'Premier exercice qui a permis de gagner la confiance du gérant et d’ouvrir la porte à quatre autres projets.', 'Confiance acquise'],
          ['02 · Capsule « BSG »', 'Projet institutionnel réalisé pour le Ministère des Finances.'],
          ['03 · Documentaire « Access Denied »', 'Montage de la maquette destinée à la projection de la compétition de fonds Doc House.'],
          ['04 · After Movies Expertise France', 'Capsules récapitulatives réalisées pour le projet Innov’i.'],
          ['05 · Interviews Expertise France', 'Capsules d’interviews montées pour le même projet Innov’i.'],
        ],
      },
      {
        heading: 'II.1–2 · Définitions & comparaison théorique',
        lead: 'La télévision se définit comme un ensemble de techniques destinées à émettre et recevoir des séquences audiovisuelles appelées programmes télévisés (émissions, films et séquences publicitaires), tandis que l’émission télévisée est une production audiovisuelle d’une certaine durée.',
        items: [
          '<strong>Continu vs discontinu :</strong> Au cinéma, le sentiment de continuité repose sur deux phases corrélatives et complémentaires : le <strong>tournage</strong> (découper l’action en petites unités répétables appelées <em>prises</em>, formant chacune un fragment homogène d’espace et de temps) et le <strong>montage</strong> (choisir les bonnes prises, fixer leur durée et assembler les plans pour effacer temps morts et coupes). Le découpage classique emploie des raccords qui masquent la discontinuité au profit de la continuité perceptive.',
          '<strong>Transmission vs construction :</strong> À l’inverse du film, la réalisation télévisuelle ne construit pas une continuité spatio-temporelle : elle transmet. En direct, il n’y a aucune seconde prise : l’espace et le temps sont déjà donnés, et le passage d’un champ à un autre relève de la communication plutôt que du raccord. Le direct redéfinit le découpage pour rendre l’espace lisible et la transmission perceptible.',
          '<strong>Le direct n’est pas de création :</strong> Les moments clés de la télévision (journaux, débats, émissions sportives) sont généralement en direct : le sens de l’image ne se révèle que lorsque le temps du faire coïncide sans délai avec le temps du voir. Le temps du direct est donc unidimensionnel, privé de distanciation et de fonction représentative.',
          '<strong>Gilles Deleuze & l’image qui pense :</strong> En prolongeant l’idée deleuzienne selon laquelle l’image cinématographique produit le mouvement par elle-même — éveillant une réaction réflexive chez le spectateur —, l’approche pluriponctuelle du cinéma nourrit la création à travers des montages narratifs, ouverts ou fermés.',
          '<strong>« Ça a été » vs « C’est » :</strong> Le cinéma oppose le <strong>montage en douceur de D. W. Griffith</strong> au <strong>montage poing de Sergueï Eisenstein</strong>. À l’inverse, la télévision nous renvoie à un <em>« c’est »</em> immédiat et brutal qui court-circuite le faire et le voir — tandis que le <em>« ça a été »</em> de l’enregistrement cinématographique préserve un intervalle précieux pour rectifier au tournage et créer en post-production, quitte à parfois détourner tout un film.',
        ],
      },
      {
        heading: 'II.3 · Quatre constats sur le direct d’« Attessia Sport »',
        lead: 'Limites pratiques observées en assurant seul la digit du live streaming lors du dernier jour chez Attessia TV.',
        items: [
          ['Le seul raccord valide', 'Le seul raccord admis pour changer de plan est lorsqu’une personne parle.'],
          ['Tendances narratives ignorées', 'Le figuratif et le verbal divergent : on écoute quelqu’un parler mais à l’image on voit une autre personne qui ne le regarde même pas.'],
          ['Rythme perdu', 'Le rythme peut facilement être perdu par deux plans qui passent rapidement et consécutivement.'],
          ['Une fin qui se répète', 'Le dernier plan n’est pas « le fruit du montage » : chaque émission répète la même fin — le présentateur salue le public, quitte le plateau et le générique apparaît.'],
        ],
        afterNote: '<strong>Contraste chez Iris Production :</strong> Monter la maquette du documentaire <em>Access Denied</em> a permis d’appuyer la matière filmée sur les règles du cinéma pour construire une véritable histoire.',
      },
      {
        heading: 'III.1–2 · Penser la télévision avec le cinéma & école vs entreprise',
        lead: 'Un regard lucide sur la routine télévisuelle, la marge de création et la complémentarité entre enseignement et monde professionnel.',
        items: [
          '<strong>La télévision n’est pas le lieu idéal pour un étudiant en cinéma :</strong> Dès les premiers jours, les équipes semblent fonctionner comme des « robots » répétant les mêmes tâches jour après jour, mois après mois. Le rythme télévisuel tue le sens artistique : dans les reportages, les journalistes décident de tout et réduisent le monteur TV au rôle d’exécutant.',
          '<strong>Nuances créatives des deux côtés :</strong> Une petite échappatoire de création apparaît dans les séries télévisées diffusées un mois par an, loin toutefois de la liberté du cinéma face aux deadlines rapides. Symétriquement, Iris Production m’a appris qu’une boîte de production ne fait pas toujours du cinéma pur : elle réalise parfois des projets proches de la télévision pour « survivre » et financer des œuvres cinématographiques.',
          '<strong>Entre l’artiste et l’exécutant :</strong> Dans <em>50 ans de cinéma tunisien</em>, <strong>Karim Hamouda</strong> souligne que le montage est l’opération délicate qui révèle l’intelligence et la sensibilité d’un cinéaste — ou en trahit les limites. Cela résume la différence entre monteur TV et monteur cinéma. Les After Movies et la maquette documentaire m’ont offert une vraie marge créative sans urgence d’antenne.',
          '<strong>Entre l’école et l’entreprise :</strong> Après trois années d’études théoriques et pratiques, il serait illusoire de penser l’enseignement sans l’entreprise ou l’entreprise sans l’enseignement. Les deux se complètent : l’école transmet les approches théoriques, l’entreprise apporte le principe de réalité, tant technique qu’humain.',
        ],
      },
      {
        heading: 'IV · Conclusion personnelle, professionnelle & technique',
        lead: 'Les enseignements retenus de trois mois inoubliables entre deux réalités de l’audiovisuel tunisien.',
        items: [
          [
            'Sur le plan personnel',
            'Intégration au sein d’équipes différentes, gain d’autonomie et d’auto-apprentissage, missions menées à bien servant aux tâches suivantes, sentiment d’appartenir à la boîte, touche personnelle apportée, confiance renforcée et capacités d’analyse et de création adaptées à la demande.',
          ],
          [
            'Sur le plan professionnel',
            'Connaissance enrichie du domaine, des différents types de projets et du vocabulaire technique (objectif initial atteint), permettant d’affirmer mes choix futurs et d’appréhender la diversité des pratiques d’un monteur.',
          ],
          [
            'Sur le plan technique',
            'Progression sur Premiere Pro, Avid Media Composer, Adobe Audition et Photoshop grâce aux collègues qui ont pris le temps d’enseigner les bases nécessaires.',
          ],
        ],
      },
      {
        heading: 'Encadrement & références théoriques',
        lead: 'Cadre académique et auteurs clés cités dans le rapport (titre original : « La télé se substitue-t-elle au cinéma ? »).',
        items: [
          [
            'Encadrement académique & professionnel',
            'Licence appliquée en Cinéma et Audiovisuel (Montage), École de Communication, Université Centrale · Honoris United Universities (2021/2022). Encadrant pédagogique : Hammadi Bouabid. Encadrants professionnels : Heifel Ben Youssef & Hamdi Trad.',
          ],
          [
            'Références théoriques citées',
            'André Bazin (premiers articles sur la télévision) ; Gilles Deleuze (sur l’image cinématographique et le mouvement) ; D. W. Griffith (montage en douceur) & Sergueï Eisenstein (montage poing) ; Karim Hamouda (« 50 ans de cinéma tunisien »).',
          ],
        ],
      },
    ],
    urlLabel: 'Ouvrir le rapport PDF complet (12 pages)',
  },
};

export const BIOGRAPHY_DOSSIER_FR: CaseStudyOverride = {
  name: 'Biographie · Ilyes Barbou',
  kicker: 'Biographie · Ilyes Barbou',
  headlineHtml: 'Ilyes <em>Barbou</em>',
  tagline: 'Monteur Vidéo & Producteur Créatif',
  meta: [
    ['Origine', 'Djerba, Tunisie'],
    ['Formation', 'Université Centrale · ESAC Gammarth · La CinéFabrique'],
    ['Domaines', 'Montage Cinéma · Production Créative · Pratique Pluridisciplinaire'],
  ],
  intro: [
    'Ilyes Barbou est un monteur vidéo et producteur créatif tunisien né sur l’île de Djerba. Son parcours artistique repose sur une conviction : derrière chaque territoire, institution et communauté se trouve une mémoire collective façonnée par des histoires individuelles à révéler et préserver. Pour lui, le montage dépasse la technique : c’est une manière de faire émerger le sens des images et de créer une émotion durable par le rythme, la structure et la narration.',
  ],
  tiles: [
    ['2019', 'Lycée Technique de Djerba'],
    ['2019–2024', 'Licence & Master · Montage'],
    ['JCC 2022', 'Mention Spéciale · Access Denied'],
    ['2025–2026', 'Directeur de Production · Club Africain'],
  ],
  sections: [
    {
      heading: 'Origines et formation',
      items: [
        'Ilyes a grandi à Djerba et obtenu son baccalauréat Sciences Techniques au Lycée Technique de Djerba en 2019. La même année, il quitte son île natale pour Tunis afin d’étudier le cinéma.',
        'À l’Université Centrale de Tunis, il obtient une Licence en Cinéma et Audiovisuel, spécialité montage (2019-2022). Il y monte deux films de fin d’études : <em>N°111 Zina</em> de Wajdi Ben Rekhaies (Meilleur Film au Festival Panorama) et <em>Izanami</em> de Mohamed Refki Ayech (Prix du Jury au Festival International d’Oujda au Maroc). Une troisième collaboration avec Ben Rekhaies, <em>The Choice</em> (2022), clôt ce premier cycle.',
        'Il poursuit ensuite un Master en Sciences du Cinéma et de l’Audiovisuel, spécialité montage, à l’École Supérieure de l’Audiovisuel et du Cinéma (ESAC) de Gammarth (2022-2024). Son projet de fin d’études est <em>Knots</em> (2024), un court-métrage de Ghazi Arfaoui sur un jeune homme fasciné par la psychanalyse offrant des consultations clandestines dans le garage familial.',
        'En octobre 2024, il est invité à La CinéFabrique à Lyon via le programme Ciné Nomad School, où il collabore avec des cinéastes de plusieurs pays et monte <em>Éclats d’Éternité</em>, drame psychologique réalisé par Soulaima Khitouni.',
        'En parallèle de ses études, il valide plusieurs formations et certifications, dont le programme Montage d’Al Jazeera, le cours de publicité numérique Edraak, les certifications d’entrepreneuriat et communication Honoris United Universities, le Projet Voltaire en français et le test Aptis General du British Council en anglais.',
      ],
    },
    {
      heading: 'Débuts dans l’industrie audiovisuelle',
      items: [
        'Ilyes intègre très tôt le milieu professionnel. Sa première expérience remonte à 2019 lors d’un stage d’observation aux Journées Cinématographiques de Carthage (JCC). Il y revient en 2020 comme monteur stagiaire puis en 2021 pour signer le montage officiel des réactions <em>JCC 2K21 Feedbacks</em>.',
        'Il travaille également comme monteur stagiaire pour la Fashion Week de Tunisie à Tozeur (2021), monteur vidéo junior chez Rive Gauche Rive Droite Marketing (2021), effectue son stage de fin d’études à Attessia TV en 2022 et rejoint ensuite Iris Production comme monteur vidéo junior.',
      ],
    },
    {
      heading: 'Long-métrage documentaire et télévision',
      items: [
        'Son premier montage de long-métrage arrive juste après son stage de fin d’études avec <em>Access Denied</em> (2022), documentaire réalisé par Heifel Ben Youssef et produit par Iris Production. Le film suit Ramzi, jeune Tunisien atteint du syndrome de Tourette qui milite pour le droit à un traitement médical au cannabis tout en trouvant sa voie au théâtre. L’œuvre obtient une Mention Spéciale aux JCC 2022 ; Ilyes compte alors parmi les plus jeunes monteurs en compétition officielle.',
        'Il poursuit chez Iris Production en tant que monteur senior (2022-2023), signant films institutionnels et fictions, dont une nouvelle collaboration avec Heifel Ben Youssef sur <em>The Words We Don’t Say</em> (2023) pour l’ATSR, ainsi que des projets pour Expertise France, Enda Inter-Arabe, Enda Tamweel et BSG.',
        'En 2024, il intègre l’équipe de montage de <em>Beb El Rezk</em>, série dramatique de 20 épisodes réalisée par Heifel Ben Youssef et diffusée pendant le Ramadan sur Al Watania 1, marquant son passage aux grandes productions télévisuelles.',
      ],
    },
    {
      heading: 'Filmographie sélective',
      lead: 'Parallèlement à ces productions, Ilyes a monté de nombreux documentaires, fictions et émissions télévisées, parmi lesquels :',
      bullets: [
        '<em>Between Planes</em> (2024), documentaire de Mohamed Amine El Kadhi sur un homme ayant longtemps rêvé d’émigrer avant de choisir de rester.',
        '<em>MERdum</em> (2024), documentaire de Hazar Abbassi consacré à la pollution marine à Oued Meliane et dans le golfe de Tunis.',
        '<em>Les Liens du doute</em> (2024), court-métrage de fiction de Wajdi Ben Rekhaies.',
        '<em>Chokran</em> (2025), émission télévisée célébrant des parcours et institutions exemplaires, réalisée par Ahmed Bouriga pour Telvza TV et Pulse Prod.',
        '<em>Terba7 Trawa7</em> (2026), émission télévisée réalisée par Houssem Nefzi pour Tunisna TV et Pulse Prod.',
      ],
      afterParagraphs: [
        'Au-delà du cinéma et de la télévision, il a collaboré à des créations commerciales, artistiques et culturelles : co-montage avec Ahmed Oueslati de la campagne Kickstarter <em>Bag of Bones</em> (Artiphany, Brika Agency), film promotionnel de l’exposition <em>RAW</em> à la galerie Musk & Amber, aftermovie <em>AI Hack Tunisia</em> (Innov’i - EU4Innovation), <em>Point Doc 2022</em> (Doc House, Ocean Studio) et plusieurs films culturels pour le Ministère des Affaires Culturelles dont la Foire du Livre de Tunis, ainsi que pour la Fédération Tunisienne de Handball et BYD.',
      ],
    },
    {
      heading: 'Du montage à la direction de production au Club Africain',
      items: [
        'En parallèle du cinéma, Ilyes a élargi sa pratique du montage à la production et au pilotage créatif.',
        'Il rejoint le Club Africain, l’une des plus grandes institutions sportives tunisiennes, d’abord comme monteur puis monteur senior. De février 2025 à novembre 2026, il occupe le poste de Directeur de Production, développant des projets audiovisuels majeurs centrés sur la mémoire collective, l’identité et le patrimoine populaire.',
        'Il a également joué un rôle moteur sur <strong>Lefri9i Play</strong>, la plateforme VOD du club, en participant à la conception et à la production des contenus originaux.',
        'Cette responsabilité lui a permis d’encadrer les projets de l’idée initiale à la livraison finale tout en coordonnant les équipes créatives, les flux de production et la ligne éditoriale.',
      ],
    },
    {
      heading: 'Pratique pluridisciplinaire',
      items: [
        'En indépendant, Ilyes exerce comme monteur, designer graphique et producteur créatif. Il maîtrise Adobe Premiere Pro, Avid Media Composer, DaVinci Resolve, After Effects, Photoshop, Illustrator, Audition, Lightroom et OBS Studio.',
        'Il est également le créateur de <em>Lass’ Special Edition</em>, une collection vestimentaire non commerciale dont chaque pièce traduit une étape personnelle marquante, de l’obtention du diplôme aux Journées Cinématographiques de Carthage.',
        'Il s’est par ailleurs engagé bénévolement dans la communication culturelle et associative auprès de l’Association Lotos pour la Culture et les Arts et de l’Union des Étudiants Clubistes.',
      ],
    },
    {
      heading: 'Vision artistique',
      items: [
        'Aujourd’hui, Ilyes Barbou œuvre au croisement du cinéma, du documentaire, de la télévision et du numérique. Qu’il monte un long-métrage, façonne l’image d’une institution culturelle ou produise des récits au long cours, son travail poursuit une même ambition : transformer les images en récits qui préservent la mémoire, renforcent le lien collectif et suscitent une émotion durable.',
      ],
    },
  ],
};

export const MERCH_FR: Record<string, Partial<MerchItem>> = {
  Tfalguita: {
    name: 'Tfalguita',
    type: 'Sweat',
    story: 'Né du tumulte intérieur et de la foi, un hymne discret à la résilience inspiré de « Zaboubiya » d’Abderrahmen Kefi.',
  },
  'Who’s Next ?': {
    name: 'Who’s Next ?',
    type: 'Sweat',
    story: 'Un tableau clôturant les JCC, moitié histoire d’« Access Denied », moitié réflexion sur la vie dans un pays que l’on aime autant qu’on le redoute.',
  },
  'JCC’s Opening': {
    name: 'Ouverture des JCC',
    type: 'Sweat',
    story: 'Une affiche conçue pour le plus jeune monteur en compétition officielle des JCC 2022, citant Mahmoud Darwich.',
  },
  'Film Studies Graduation': {
    name: 'Diplôme d’Études Cinématographiques',
    type: 'T-Shirt',
    story: 'Ni toge ni chapeau : trois années d’école de cinéma dessinées en timeline de montage, achevées sur la dernière étape, EXPORTING.',
  },
  Baccalaureat: {
    name: 'Baccalauréat',
    type: 'T-Shirt',
    story: 'Une toile de souvenirs et de détermination marquant la fin du lycée : une armure face au doute.',
  },
  '54': {
    name: '54',
    type: 'T-Shirt',
    story: 'Une pièce graphique autonome sans aucun lien avec la politique.',
  },
};

export const CLIENT_GROUPS_FR: Record<string, { name: string; partners: string[] }> = {
  'Club Africain': {
    name: 'Club Africain',
    partners: ['Lefri9i Play', 'Boutique Lefri9i', 'Socios Clubistes', 'Attessia TV', 'All4One', 'Jamia', 'JII'],
  },
  'Iris Production': {
    name: 'Iris Production',
    partners: ['Expertise France', 'Enda Inter-Arabe', 'Enda Tamweel', 'BSG', 'ATSR', 'Al Watania TV'],
  },
  'Ministry of Culture': {
    name: 'Ministère de la Culture',
    partners: ['Maison de la Poésie de Tunis', 'Foire Nationale du Livre', 'Complexe Culturel de Kairouan'],
  },
  'Brika Agency': {
    name: 'Brika Agency',
    partners: ['Artiphany', 'Galerie Musk & Amber', 'Westerwelle Startup Haus', 'BYD'],
  },
  'Ocean Studio': {
    name: 'Ocean Studio',
    partners: ['Doc House', 'Microcred', 'IIDebate'],
  },
  'Art’Coolique Studios': {
    name: 'Art’Coolique Studios',
    partners: ['Collaboration Studio Directe', 'Grillades Torino', 'Sesame'],
  },
  'Pulse Prod': {
    name: 'Pulse Prod',
    partners: ['Telvza TV (TTV)', 'Tunisna TV'],
  },
  Other: {
    name: 'Autres',
    partners: [
      'FTHB (Fédération de Handball)',
      'El Ferqa',
      'CJC',
      '44e promotion des Docteurs en Pharmacie',
      'Lycée Technique de Djerba',
      'Lionsmane Capital',
      'ICH-IFI Tunisia',
      'Lycée Ibn Arafa',
    ],
  },
};

export function getResumeTranslationKey(entry: Pick<ResumeEntry, 'track' | 'sortDate' | 'role'>): string {
  return `${entry.track ?? 'experience'}|${entry.sortDate}|${entry.role}`;
}

export const RESUME_FR: Record<
  string,
  {
    period?: string;
    role?: string;
    org?: string;
    description?: string;
    linkLabel?: string;
  }
> = {
  'experience|2026.12|Video Editor & Creative Director': {
    period: 'Décembre 2026 - présent',
    role: 'Monteur Vidéo & Directeur Artistique',
    org: 'Indépendant (Freelance)',
  },
  'experience|2025.02|Head Of Production': {
    period: 'Février 2025 – Novembre 2026',
    role: 'Directeur de Production',
  },
  'experience|2024.09|Senior Video Editor': {
    period: 'Septembre 2024 – Janvier 2025',
    role: 'Monteur Vidéo Senior',
  },
  'experience|2023.12|Video Editor': {
    period: 'Décembre 2023 – Mars 2024',
    role: 'Monteur Vidéo',
  },
  'experience|2022.07|Video Editor': {
    period: 'Juillet 2022 – Novembre 2023',
    role: 'Monteur Vidéo',
  },
  'experience|2022.06|Video Editor': {
    period: 'Juin 2022 – Août 2023',
    role: 'Monteur Vidéo',
  },
  'experience|2018.01|Video Editor, Graphic Designer & Community Manager': {
    period: 'Janvier 2018 - Décembre 2020',
    role: 'Monteur Vidéo, Designer Graphique & Community Manager',
    org: 'Indépendant (Freelance)',
  },
  'internship|2022.04|Video Editor Intern': {
    period: 'Avril 2022 – Juin 2022',
    role: 'Stagiaire Monteur Vidéo',
  },
  'internship|2022.03|Video Editor Intern': {
    period: 'Mars 2022',
    role: 'Stagiaire Monteur Vidéo',
  },
  'internship|2021.12|Video Editor Intern': {
    period: 'Décembre 2021',
    role: 'Stagiaire Monteur Vidéo',
  },
  'internship|2021.1|Video Editor Intern': {
    period: 'Octobre 2021',
    role: 'Stagiaire Monteur Vidéo',
    org: 'Journées Cinématographiques de Carthage (JCC 2021)',
  },
  'internship|2021.025|Video Editor Intern': {
    period: 'Février 2021',
    role: 'Stagiaire Monteur Vidéo',
  },
  'internship|2020.12|Video Editor Intern': {
    period: 'Décembre 2020',
    role: 'Stagiaire Monteur Vidéo',
    org: 'Journées Cinématographiques de Carthage (JCC 2020)',
  },
  'internship|2020.03|Video Editor Intern': {
    period: 'Mars 2020',
    role: 'Stagiaire Monteur Vidéo',
    org: 'Maison de la Poésie de Tunis',
  },
  'internship|2019.1|Observational internship': {
    period: 'Octobre 2019',
    role: 'Stage d’observation',
    org: 'Journées Cinématographiques de Carthage (JCC 2019)',
  },
  'volunteering|2021.04|Member of the communication department': {
    period: 'Avril 2021 - Présent',
    role: 'Membre du département communication',
  },
  'volunteering|2021.03|Communication manager': {
    period: 'Mars 2021 - Juin 2021',
    role: 'Responsable communication',
  },
  'volunteering|2021.02|Digital Communication manager': {
    period: 'Février 2021 - Juillet 2021',
    role: 'Responsable communication digitale',
  },
  'volunteering|2013.01|Community Manager': {
    period: '2013 - 2017',
    role: 'Community Manager',
  },
  'education|2024.1|CINÉNOMAD SCHOOL': {
    period: 'Octobre 2024',
    role: 'CINÉNOMAD SCHOOL',
    description:
      'Lors de mon passage à la Ciné Nomad School de La CinéFabrique, j’ai collaboré avec des cinéastes venus d’horizons variés autour de la réalisation d’un court-métrage dans un cadre immersif et multiculturel. Cette expérience a renforcé mon agilité artistique et affiné ma vision du cinéma comme langage universel.',
  },
  "education|2024.06|MASTER'S DEGREE IN CINEMA & AUDIOVISUAL, EDITING SPECIALTY": {
    period: '2022 - 2024',
    role: 'MASTER EN CINÉMA & AUDIOVISUEL, SPÉCIALITÉ MONTAGE',
    org: 'École Supérieure de l’Audiovisuel et du Cinéma [ESAC]',
    description:
      'Avec ce Master, je maîtrise en profondeur l’art et la technique de la narration filmique, portant le montage vers une dimension à la fois exigeante et expressive.',
  },
  "education|2022.05|BACHELOR'S DEGREE IN CINEMA & AUDIOVISUAL, EDITING SPECIALTY": {
    period: '2019 - 2022',
    role: 'LICENCE EN CINÉMA & AUDIOVISUEL, SPÉCIALITÉ MONTAGE',
    org: 'École Centrale Supérieure Privée des Lettres, des Arts et des Sciences de la Communication [Université Centrale]',
    description:
      'J’ai forgé mes compétences à travers une formation dédiée au Cinéma et à l’Audiovisuel spécialisée en montage, de la pellicule à la vidéo analogique et jusqu’au montage numérique.',
    linkLabel: 'Voir le diplôme',
  },
  'education|2019.06|HIGH SCHOOL DIPLOMA IN TECHNICAL SCIENCE': {
    period: '2015 - 2019',
    role: 'BACCALAURÉAT SCIENCES TECHNIQUES',
    org: 'Lycée Technique',
    description:
      'Je me souviens qu’un professeur m’avait affirmé que je ne réussirais jamais sans les maths… et pourtant…',
  },
  'certification|2026.06|Immersion francophone – Écrire et produire un film immersif en vidéo 360°': {
    period: 'Juin 2026',
    role: 'Immersion francophone – Écrire et produire un film immersif en vidéo 360°',
    org: 'Représentation de l’OIF pour l’Afrique du Nord',
    linkLabel: 'Voir la source',
  },
  "certification|2021.07|ÉPREUVE D'ORTHOGRAPHE": {
    period: 'Juillet 2021',
    description: 'Identifiant de certification : 94VRX3',
  },
  'certification|2021.065|APTIS GENERAL - LISTENING READING': {
    period: 'Juin 2021',
    description: 'Identifiant de certification : 2480245.',
  },
  'certification|2021.06|ENTREPRENEURSHIP': {
    period: 'Juin 2021',
    role: 'ENTREPRENEURIAT',
    linkLabel: 'Voir la certification',
  },
  'certification|2021.045|COMMUNICATION & COLLABORATION': {
    period: 'Avril 2021',
    role: 'COMMUNICATION & COLLABORATION',
    linkLabel: 'Voir la certification',
  },
  'certification|2021.01|DIGITAL ADVERTISING - MANAGING PAID CAMPAIGNS': {
    period: 'Janvier 2021',
    role: 'PUBLICITÉ NUMÉRIQUE — GESTION DE CAMPAGNES',
    description:
      'Dispensé par le formateur Ibrahim Al-Bawaliz, ce programme couvre les fondamentaux de la planification, création et optimisation de campagnes publicitaires numériques.',
  },
  'certification|2020.02|MONTAGE : TECHNICAL & CREATIVE VISION': {
    period: 'Février 2020',
    role: 'MONTAGE : VISION TECHNIQUE & CRÉATIVE',
    description:
      'Formation animée par le formateur Ahmed Okbelbab, explorant les dimensions à la fois techniques et créatives de l’art du montage.',
  },
  'teaching|2026.04|Cinematic Storytelling and Narrative Architecture': {
    period: 'Avril 2026',
    role: 'Narration cinématographique et architecture du récit',
    org: 'Programme Climate Voice — Foras Khadra & Climatic Peace',
    description:
      'Session de formation en ligne animée pour le programme Climate Voice porté par Foras Khadra & Climatic Peace.',
  },
  "teaching|2024.11|Les bases du montage vidéo : de l'idée au produit final": {
    period: 'Novembre 2024',
    role: "Les bases du montage vidéo : de l'idée au produit final",
    org: 'Centre Elife Djerba',
    description:
      'Atelier pratique de 3 jours consacré au montage vidéo, couvrant la maîtrise narrative et technique de l’idée initiale jusqu’au montage final.',
  },
};

export const CREATIVE_FEATURES_FR: Record<string, Omit<FeatureItem, 'id'>> = {
  'video-editing': {
    title: 'Montage Vidéo',
    subtitle: 'Rythme Narratif & Montage',
    description:
      'À travers chaque projet, je transforme les rushes bruts, sculpte les récits humains et bâtis un rythme émotionnel pour le cinéma, les séries télévisées, le documentaire et les campagnes culturelles.',
    highlights: [
      'Montage narratif de longs et courts-métrages',
      'Séries télévisées feuilletonnantes en prime time',
      'Écriture documentaire & montage rythmique',
    ],
  },
  'graphic-design': {
    title: 'Design Graphique',
    subtitle: 'Systèmes Visuels & Textile',
    description:
      'Là où l’imagination prend forme en pixels et en impression — affiches de films, identités visuelles de campagnes, créations éditoriales et pièces textiles avec Lass’ Special Edition.',
    highlights: [
      'Affiches de cinéma & identités de festivals',
      'Habillages de campagnes numériques & réseaux sociaux',
      'Vêtements d’auteur & graphisme imprimé',
    ],
  },
  'creative-direction': {
    title: 'Direction Artistique',
    subtitle: 'Du Concept au Montage Final',
    description:
      'Accompagner les projets depuis la note d’intention jusqu’à la diffusion — en unifiant image, signature sonore, motion design et voix éditoriale dans un même univers.',
    highlights: [
      'Grammaire de série & cohérence visuelle multi-épisodes',
      'Supervision de production & architecture narrative',
      'Films de marque & campagnes d’inspiration documentaire',
    ],
  },
  'community-management': {
    title: 'Community Management',
    subtitle: 'Stratégie d’Audience & Ligne Éditoriale',
    description:
      'Stimuler l’engagement en ligne, fédérer des communautés culturelles vivantes et développer la portée des récits grâce à une planification éditoriale et vidéo sur mesure.',
    highlights: [
      'Stratégie de lancement & déploiement multiplateforme',
      'Rédaction éditoriale & animation de communauté',
      'Vidéos sociales à forte rétention & récit de marque',
    ],
  },
};

export interface PhotoAlbumTranslation {
  title: string;
  location: string;
  camera: string;
  description: string;
  photos: Record<string, { alt: string; caption: string }>;
}

export const PHOTO_ALBUMS_FR: Record<string, PhotoAlbumTranslation> = {
  'tn-derby': {
    title: 'TN Derby',
    location: 'Radès, Tunisie',
    camera: 'Photographie Mobile',
    description:
      'Fumigènes, équipes de la protection civile, tifos monumentaux et ferveur brute des jours de match captés au téléphone depuis les tribunes et le bord du terrain.',
    photos: {
      'tn-derby-01': {
        alt: 'Agent de la protection civile traversant la piste au milieu d’une épaisse fumée rouge',
        caption: 'À travers la brume écarlate — agent au bord de la pelouse sous les fumigènes',
      },
      'tn-derby-02': {
        alt: 'Équipe de la protection civile et forces de l’ordre enveloppées de fumée rose dense',
        caption: 'Veille sur le périmètre dans une fumée rose compacte',
      },
      'tn-derby-03': {
        alt: 'Secouriste posté entre la lueur rouge d’un fumigène et les projecteurs cyan du stade',
        caption: 'Fumées écarlate et cyan le long de la ligne de touche',
      },
      'tn-derby-04': {
        alt: 'Photographie monochrome granuleuse de deux secouristes casqués dans la brume',
        caption: 'Secouristes dans le brouillard — étude argentique monochrome',
      },
      'tn-derby-05': {
        alt: 'Silhouettes de secouristes sous l’arche du tunnel face au ciel couvert',
        caption: 'Lumière du tunnel et ciel couvert entre deux nuages de fumée',
      },
      'tn-derby-06': {
        alt: 'Grand tifo illustré déployé à travers les tribunes du stade',
        caption: 'Chorégraphie du tifo de la Curva déployée avant le coup d’envoi',
      },
      'tn-derby-07': {
        alt: 'Fumigènes rouges embrasant les gradins bondés au-dessus du banc de touche',
        caption: 'Fumigènes de la Curva et atmosphère le long du banc',
      },
      'tn-derby-08': {
        alt: 'Projecteurs du stade en noir et blanc perçant les nuages de fumée',
        caption: 'Projecteurs traversant la voûte de fumée',
      },
      'tn-derby-09': {
        alt: 'Vue large monochrome des charpentes métalliques du toit et faisceaux lumineux sur les gradins',
        caption: 'Charpentes d’acier et faisceaux de lumière sur les tribunes hautes',
      },
      'tn-derby-10': {
        alt: 'Filet des cages encadrant des milliers de supporters rouge et blanc dans les tribunes',
        caption: 'Les gradins rouge et blanc vus à travers les mailles du but',
      },
    },
  },
  moovma: {
    title: 'Moovma',
    location: 'Radès, Tunisie',
    camera: 'Photographie Mobile',
    description:
      'Flous cinétiques, géométrie monochrome de la Curva, tambours, étendards et fumées de torches saisis au cœur même des gradins.',
    photos: {
      'moovma-01': {
        alt: 'Mouvement radial monochrome autour d’un parapluie dans les gradins bondés',
        caption: 'Tribune en rotation — parapluie au centre d’un flou radial',
      },
      'moovma-02': {
        alt: 'Supporter en sweat Ultras rouge et bleu levant les bras dans les tribunes',
        caption: 'Couleurs Ultras levées sous la toiture du stade',
      },
      'moovma-03': {
        alt: 'Deux mains agrippant le filet du tifo devant un ciel nuageux',
        caption: 'Tenir la drisse du tifo sous un ciel couvert',
      },
      'moovma-04': {
        alt: 'Percussionniste saisi en filé cinétique animant le virage de la Curva',
        caption: 'Cadence des tambours et des chants en mouvement',
      },
      'moovma-05': {
        alt: 'Vue grand-angle monochrome du virage sous une bannière flottante',
        caption: 'Curva monochrome sous la banderole déployée',
      },
      'moovma-06': {
        alt: 'Mains en silhouette levées au milieu d’une fumée rouge intense',
        caption: 'Bras levés à travers l’épaisse fumée écarlate',
      },
      'moovma-07': {
        alt: 'Drapeau panoramique rouge et bleu fendant la tribune en liesse',
        caption: 'Balayage panoramique — drapeau claquant devant la Curva',
      },
      'moovma-08': {
        alt: 'Flou cinétique monochrome embrassant l’anneau du stade et le ciel ouvert',
        caption: 'L’enceinte du stade convergente dans un flou de pose',
      },
      'moovma-09': {
        alt: 'Main pointant vers le tableau d’affichage CA 2–0 CSS en panoramique monochrome',
        caption: 'Deux à zéro sur le tableau de Radès en panoramique monochrome',
      },
      'moovma-10': {
        alt: 'Torche rouge illuminant la fumée nocturne dans les tribunes',
        caption: 'Flamme nocturne embrasant la fumée sombre du virage',
      },
      'moovma-11': {
        alt: 'Large perspective derrière des supporters bras tendus vers le terrain',
        caption: 'Chœur de la tribune bras ouverts face à la pelouse',
      },
      'moovma-12': {
        alt: 'Jeune supporter brandissant un fumigène allumé et son écharpe dans les gradins',
        caption: 'Torche levée dans la lueur rouge des tribunes',
      },
    },
  },
  quietude: {
    title: 'Quiétude',
    location: 'Basiliques & Cathédrales',
    camera: 'Photographie Mobile',
    description:
      'Symétrie des voûtes de pierre, silence des vitraux, chapelles éclairées à la bougie et géométrie sculpturale saisis dans des sanctuaires historiques.',
    photos: {
      'quietude-01': {
        alt: 'Nef gothique s’élevant vers les voûtes de pierre, la rosace et l’autel illuminé',
        caption: 'Nef et rosace s’élevant vers les voûtes de pierre',
      },
      'quietude-02': {
        alt: 'Contre-plongée symétrique des ogives, piliers et hauts vitraux colorés',
        caption: 'Géométrie des croisées d’ogives et cadence des vitraux',
      },
      'quietude-03': {
        alt: 'Statue sculptée d’un saint tenant un livre ouvert près de colonnes cannelées',
        caption: 'Saint de pierre auprès de la colonnade cannelée et des vitraux',
      },
      'quietude-04': {
        alt: 'Fidèles recueillis devant une chapelle latérale éclairée aux cierges sous des arcs gothiques',
        caption: 'Recueillement à la lueur des bougies dans une chapelle latérale',
      },
      'quietude-05': {
        alt: 'Clocher de basilique en pierre claire et ange ailé découpés sur un ciel bleu profond',
        caption: 'Clocher de la basilique et ange sculpté sur fond d’azur',
      },
      'quietude-06': {
        alt: 'Contre-plongée d’une monumentale statue blanche bras ouverts vers le ciel',
        caption: 'Silhouette monumentale en pierre tournée vers le ciel',
      },
      'quietude-07': {
        alt: 'Statue dorée de la Vierge à l’Enfant entourée d’ex-voto de marbre et d’une maquette de navire',
        caption: 'Statue dorée du sanctuaire entourée d’ex-voto marins',
      },
      'quietude-08': {
        alt: 'Abside recouverte de mosaïques dorées surplombant un autel de marbre blanc illuminé',
        caption: 'Coupole de mosaïque dorée rayonnant au-dessus de l’autel',
      },
    },
  },
  reliquary: {
    title: 'Reliquaire',
    location: 'Musées de Lyon & Archives du Cinéma',
    camera: 'Photographie Mobile',
    description:
      'Reliques de cinéma, flacons Autochromes, mosaïques romaines et vitrines de musées cadrés entre reflets et lumière brutaliste.',
    photos: {
      'reliquary-01': {
        alt: 'Photographe cadrant l’entrée de l’Institut Lumière devant le portrait de Louis et Auguste Lumière',
        caption: 'Au seuil de l’Institut Lumière à Lyon',
      },
      'reliquary-02': {
        alt: 'Trois flacons d’Autochrome à fécule de pomme de terre teintée et livrets Lumière en vitrine',
        caption: 'Flacons originaux de colorants Autochrome et brochures Lumière',
      },
      'reliquary-03': {
        alt: 'Grande salle en béton brut du musée Lugdunum avec baie panoramique et mosaïque antique',
        caption: 'Lumière brutaliste et béton sculpté au musée Lugdunum',
      },
      'reliquary-04': {
        alt: 'Oculus circulaire en béton encadrant en plongée une mosaïque géométrique romaine',
        caption: 'Regard zénithal sur une mosaïque romaine préservée',
      },
      'reliquary-05': {
        alt: 'Parures d’or antiques, camées et main votive en bronze exposés sur velours bleu nuit',
        caption: 'Orfèvrerie antique et main de bronze sur velours sombre',
      },
      'reliquary-06': {
        alt: 'Masque original de V pour Vendetta et chapeau à large bord sous vitrine',
        caption: 'Masque et chapeau originaux de V pour Vendetta au musée du cinéma',
      },
      'reliquary-07': {
        alt: 'Reflet du photographe dans une vitrine auprès d’un crucifix sculpté et de tentures',
        caption: 'Reflet dans la vitrine entre crucifix sculpté et draperie',
      },
      'reliquary-08': {
        alt: 'Marionnette animatronique originale de Chucky exposée sous vitrine éclairée',
        caption: 'Animatronique original de Chucky en vitrine',
      },
    },
  },
  'les-jours-heureux': {
    title: 'Les Jours Heureux',
    location: 'Lyon',
    camera: 'Photographie Mobile',
    description:
      'Promenades d’automne à Lyon — passerelles fluviales, Place des Terreaux, toits de Fourvière, murs inscrits et reflets dorés sur le lac.',
    photos: {
      'les-jours-heureux-01': {
        alt: 'Famille en flou de mouvement noir et blanc longeant une passerelle métallique sur le fleuve',
        caption: 'Pas floutés le long de la passerelle métallique en noir et blanc',
      },
      'les-jours-heureux-02': {
        alt: 'Passants autour des chevaux de bronze de la fontaine Bartholdi Place des Terreaux à Lyon',
        caption: 'Fontaine Bartholdi et passants Place des Terreaux',
      },
      'les-jours-heureux-03': {
        alt: 'Panneau d’exposition de rue citant Jean Moulin et Les jours heureux traversé de reflets urbains',
        caption: 'Plaque « Les jours heureux » chargée des reflets de la rue',
      },
      'les-jours-heureux-04': {
        alt: 'Mur de béton brut portant l’inscription typographique sobre Te voilà des nôtres',
        caption: '« Te voilà des nôtres » — inscription sur mur de béton',
      },
      'les-jours-heureux-05': {
        alt: 'Escalier de pierre patiné et rampe en fer forgé près d’une citation murale du vieux Lyon',
        caption: 'Marches de pierre et inscription murale dans le Vieux Lyon',
      },
      'les-jours-heureux-06': {
        alt: 'Couple marchant sur une allée ocre en automne tandis qu’un oiseau traverse le ciel bleu',
        caption: 'Promenade d’automne sous un vol d’oiseau au Parc de la Tête d’Or',
      },
      'les-jours-heureux-07': {
        alt: 'Statue de jardin classique au-dessus de massifs floraux rouges et verts sous un ciel limpide',
        caption: 'Statue du parc au-dessus des parterres géométriques d’automne',
      },
      'les-jours-heureux-08': {
        alt: 'Toits en terre cuite de Lyon aperçus au loin à travers les ramures d’automne sur la colline',
        caption: 'Toits lyonnais encadrés par les arbres de la colline',
      },
      'les-jours-heureux-09': {
        alt: 'Canard colvert glissant sur un étang reflétant feuillages dorés et rayon solaire diagonal',
        caption: 'Reflets dorés et éclat solaire à la surface de l’étang',
      },
      'les-jours-heureux-10': {
        alt: 'Enfant à vélo et passante agenouillée photographiant deux cygnes blancs au bord du lac émeraude',
        caption: 'Deux cygnes blancs et rencontre paisible sur la rive du lac',
      },
    },
  },
  canopy: {
    title: 'Canopée',
    location: 'Ciels Botaniques & Feuillages',
    camera: 'Photographie Mobile',
    description:
      'Regards levés à travers branches nocturnes d’eucalyptus, feuillages d’acacia éclairés par les réverbères, bougainvilliers et volutes de fer forgé turquoise.',
    photos: {
      'canopy-01': {
        alt: 'Pleine lune diffusant sa lueur derrière des branches d’eucalyptus au crépuscule bleu nuit',
        caption: 'Clair de lune filtré par les branches d’eucalyptus la nuit',
      },
      'canopy-02': {
        alt: 'Feuillage d’acacia doré éclairé par un lampadaire au-dessus d’une façade crème dans la nuit',
        caption: 'Canopée d’acacia dorée au-dessus d’une façade nocturne',
      },
      'canopy-03': {
        alt: 'Bougainvilliers magenta surplombant un ciel chargé de nuages d’orage bleu-gris',
        caption: 'Bougainvillier magenta sous les nuages d’orage',
      },
      'canopy-04': {
        alt: 'Volutes d’une grille en fer forgé turquoise ouvrant sur un mur clair et des bougainvilliers',
        caption: 'Ferronnerie turquoise encadrant enduit ensoleillé et bougainvillier',
      },
    },
  },
  'letters-to-nowhere': {
    title: 'Lettres à Nulle Part',
    location: 'Murs Urbains & Traces de Rue',
    camera: 'Photographie Mobile',
    description:
      'Pochoirs, inscriptions manuscrites, plaques de transport patinées et typographies urbaines abandonnées sur les murs et chaussées de la ville.',
    photos: {
      'letters-to-nowhere-01': {
        alt: 'Gros plan monochrome d’un certificat de remerciement arabe abandonné sur le bitume',
        caption: 'Certificat abandonné sur le bitume nocturne',
      },
      'letters-to-nowhere-02': {
        alt: 'Façade de pierre courbée marquée au pochoir en calligraphie arabe noire entre deux fenêtres',
        caption: 'Pochoir arabe sur une façade de pierre courbée',
      },
      'letters-to-nowhere-03': {
        alt: 'Mur de brique rouge peint de lettres arabes près d’un pochoir vert VOTE effacé',
        caption: 'Calligraphie sur brique et pochoir effacé',
      },
      'letters-to-nowhere-04': {
        alt: 'Miroir sur carrelage blanc reflétant une porte de bois près de l’inscription IL EST 13h12',
        caption: 'Reflet sur carrelage blanc près de l’inscription IL EST 13h12',
      },
      'letters-to-nowhere-05': {
        alt: 'Mur sépia encadré de branches sèches portant une inscription arabe signée Joudran 216',
        caption: 'Vers manuscrit arabe sous des branches tombantes',
      },
      'letters-to-nowhere-06': {
        alt: 'Gros plan carré de l’inscription IL EST 13h12 au marqueur noir sur enduit',
        caption: 'Étude rapprochée de l’inscription murale IL EST 13h12',
      },
      'letters-to-nowhere-07': {
        alt: 'Panneau de transport orange usé marqué Al-Horreya 2 posé sur un véhicule sous enseigne rouge',
        caption: 'Plaque de transport Al-Horreya 2 patinée sur un toit',
      },
      'letters-to-nowhere-08': {
        alt: 'Surface de béton bleutée granuleuse portant les mots arabes Inni Muhajir et K14',
        caption: 'Grain de béton gravé Inni Muhajir · K14',
      },
    },
  },
  liminal: {
    title: 'Liminal',
    location: 'Seuils & Architecture Vide',
    camera: 'Photographie Mobile',
    description:
      'Seuils architecturaux désertés, voies ferrées vides, chaises abandonnées face à la rive, auvents de béton et objets solitaires suspendus entre immobilité et passage.',
    photos: {
      'liminal-01': {
        alt: 'Port nocturne en noir et blanc aperçu derrière une balustrade blanche avec barques amarrées',
        caption: 'Barques amarrées dans l’eau sombre derrière la balustrade',
      },
      'liminal-02': {
        alt: 'Perspective dramatique en noir et blanc de voies ferrées vides sous des nuages orageux',
        caption: 'Voies ferrées désertes fuyant sous les nuages d’orage',
      },
      'liminal-03': {
        alt: 'Plongée diagonale sur des chaises et tables en bois turquoise vides face à la mer',
        caption: 'Chaises turquoise alignées au bord du rivage rocheux',
      },
      'liminal-04': {
        alt: 'Photographie monochrome granuleuse d’un canapé abandonné dans les hautes herbes devant un stade brutaliste',
        caption: 'Canapé abandonné dans l’herbe face au stade en béton',
      },
      'liminal-05': {
        alt: 'Perspective verticale minimale sous un auvent de béton anguleux découpant un ciel couvert',
        caption: 'Auvent de béton tranchant un ciel nuageux lumineux',
      },
      'liminal-06': {
        alt: 'Chaussure à talon noire abandonnée au crépuscule face à un pont bleu sous un ciel rose',
        caption: 'Talon abandonné sur gravier crépusculaire face au pont en arc',
      },
    },
  },
  limbo: {
    title: 'Limbes',
    location: 'Rues Nocturnes & Flous de Nuit',
    camera: 'Photographie Mobile',
    description:
      'Rues tardives, passants solitaires, traînées ambrées de fenêtres, asphalte mouillé et flous lents de circulation dans l’ombre profonde.',
    photos: {
      'limbo-01': {
        alt: 'Ruelle nocturne étroite en noir et blanc avec voitures garées et silhouette solitaire s’éloignant',
        caption: 'Silhouette solitaire s’enfonçant dans une ruelle monochrome',
      },
      'limbo-02': {
        alt: 'Pose lente nocturne d’une personne enveloppée assise sur une chaise jaune au milieu du trafic flouté',
        caption: 'Immobilité sur une chaise jaune au cœur du trafic nocturne',
      },
      'limbo-03': {
        alt: 'Flou intentionnel étirant des fenêtres d’immeuble dorées dans la façade sombre la nuit',
        caption: 'Fenêtres ambrées filées dans la façade nocturne',
      },
      'limbo-04': {
        alt: 'Fourgon de police blanc garé la nuit près d’un panneau sens interdit sur asphalte mouillé',
        caption: 'Wrong turn, Real life — ruelle nocturne derrière le sens interdit',
      },
    },
  },
  courtyards: {
    title: 'Cours & Quartiers',
    location: 'Tunisie',
    camera: 'Photographie Mobile',
    description:
      'Géométrie de quartier en plein jour, vendeurs de jasmin à l’ombre des cours, grilles de fenêtres en losanges et jeux d’enfants sous les feuillages.',
    photos: {
      'courtyards-01': {
        alt: 'Maisons blanches, nuages lumineux et façade du stade aperçus à travers des barreaux en losanges',
        caption: 'Toits du quartier et stade lointain derrière la grille en losanges',
      },
      'courtyards-02': {
        alt: 'Jeunes gens coiffés de chapeaux de paille portant des paniers tressés remplis de jasmin blanc',
        caption: 'Chapeaux de paille et paniers de jasmin à l’ombre d’une cour',
      },
      'courtyards-03': {
        alt: 'Vue en plongée à travers les branches d’enfants jouant sur un tapis dans la cour d’un immeuble',
        caption: 'Jeux d’enfants dans la cour aperçus à travers les feuillages',
      },
    },
  },
  solace: {
    title: 'Réconfort',
    location: 'Compagnons Silencieux & Coins Calmes',
    camera: 'Photographie Mobile',
    description:
      'Rencontres douces en noir et blanc avec chats de rue, chatons blottis, canards au bord de l’eau et chien endormi à l’abri d’un seuil.',
    photos: {
      'solace-01': {
        alt: 'Portrait monochrome d’un chat tigré aux grands yeux près d’un tabouret en plastique la nuit',
        caption: 'Chat tigré aux aguets près d’un tabouret dans la nuit',
      },
      'solace-02': {
        alt: 'Photographie granuleuse en noir et blanc de canards rassemblés au bout d’une jetée de pierre',
        caption: 'Canards posés au bout d’une jetée sur une eau calme',
      },
      'solace-03': {
        alt: 'Étude monochrome de deux chatons errants blottis sur les dalles de pierre',
        caption: 'Deux chatons serrés l’un contre l’autre sur le pavé',
      },
      'solace-04': {
        alt: 'Seuil nocturne en noir et blanc avec chien endormi près de chaises de café sous un filet de lumière',
        caption: 'Chien endormi à l’abri près des chaises d’un café',
      },
    },
  },
  departure: {
    title: 'Départ',
    location: 'Côtes, Ports & Horizons du Soir',
    camera: 'Photographie Mobile',
    description:
      'Rivages méditerranéens, chalutiers amarrés au pied de forteresses anciennes, horizons du crépuscule et silhouettes avançant vers le large.',
    photos: {
      'departure-01': {
        alt: 'Côte rocheuse méditerranéenne baignée de soleil avec pêcheurs et mobylette bleue garée',
        caption: 'Mobylette bleue et pêcheurs face aux vagues méditerranéennes',
      },
      'departure-02': {
        alt: 'Chalutier bleu et blanc amarré au quai sous une ancienne forteresse en pierre au couchant',
        caption: 'Chalutier amarré au quai au pied de la forteresse sur la colline',
      },
      'departure-03': {
        alt: 'Barques de pêche en bois garnies de fanions rouges, chat blanc à la proue et bouée OMAR 417 NA',
        caption: 'Barques du port, chat blanc à l’avant et bouée OMAR 417',
      },
      'departure-04': {
        alt: 'Jeunes luttant amicalement sur le sable au crépuscule près d’une barque amarrée',
        caption: 'Le corps joue, l’âme se souvient — sable du soir près de la coque',
      },
      'departure-05': {
        alt: 'Deux silhouettes près d’une barque face à un coucher de soleil orangé sur la mer calme',
        caption: 'Un dialogue d’horizons — silhouettes au soleil couchant sur le rivage',
      },
      'departure-06': {
        alt: 'Baigneur âgé marchant sur les rochers du rivage vers les vagues rosées du crépuscule',
        caption: 'Baigneur avançant sur les rochers du rivage au crépuscule',
      },
    },
  },
};

export interface NavPreviewTranslation {
  eyebrow: string;
  title: string;
  summary: string;
  metric: string;
}

export function getNavPreviewsFr(counts: {
  films: number;
  filmography: number;
  cases: number;
  albums: number;
  photos: number;
  merch: number;
  features: number;
  clients: number;
}): Record<string, NavPreviewTranslation> {
  return {
    portfolio: {
      eyebrow: 'Sélection',
      title: 'Films & Projets Montés',
      summary: 'Publicités, séries, clips musicaux et campagnes numériques.',
      metric: `${counts.films} Films`,
    },
    filmography: {
      eyebrow: 'Pellicule 35mm',
      title: 'Cinéma & Télévision',
      summary: 'Courts-métrages, documentaires et génériques TV.',
      metric: `${counts.filmography} Titres`,
    },
    overviews: {
      eyebrow: 'Dossiers Projets',
      title: 'Dans les Coulisses',
      summary: 'Analyses éditoriales, métriques et mémoire de master.',
      metric: `${counts.cases} Dossiers`,
    },
    resume: {
      eyebrow: 'Parcours',
      title: 'Expériences & Formation',
      summary: 'Direction de production, montage senior et écoles de cinéma.',
      metric: '2013 – Présent',
    },
    'mobile-photography': {
      eyebrow: 'Albums Photo',
      title: 'Photographie Mobile',
      summary: 'Séries documentaires et instants saisis au téléphone.',
      metric: `${counts.albums} ${counts.albums === 1 ? 'Album' : 'Albums'} · ${counts.photos} Photos`,
    },
    'lass-se': {
      eyebrow: 'Création Textile',
      title: 'Lass’ Special Edition',
      summary: 'Portants en édition limitée — sweats et t-shirts graphiques.',
      metric: `${counts.merch} Pièces`,
    },
    features: {
      eyebrow: 'Savoir-Faire',
      title: 'Disciplines Créatives',
      summary: 'Montage, design graphique, direction artistique et social.',
      metric: `${counts.features} Piliers`,
    },
    clients: {
      eyebrow: 'Collaborations',
      title: 'Clients & Partenaires',
      summary: 'Maisons de production, clubs, marques et diffuseurs.',
      metric: `${counts.clients}+ Marques`,
    },
    contact: {
      eyebrow: 'Prise de Contact',
      title: 'Créons Ensemble',
      summary: 'Disponible dans le monde entier pour montage & direction artistique.',
      metric: 'Tunisie · À distance',
    },
  };
}
