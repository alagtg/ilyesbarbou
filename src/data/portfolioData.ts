import type { VideoAspectRatio } from '../utils/videoPerformance';

export interface FilmItem {
  id: string;
  title: string;
  category: string;
  categories?: string[];
  typeLabel: string;
  client: string;
  clientName: string;
  production: string;
  productionHeading?: string;
  backstory: string;
  backstoryHeading?: string;
  credits?: string;
  embedUrl: string;
  url: string;
  watchUrl?: string;
  videoAspectRatio?: VideoAspectRatio;
  sourceLabel?: string;
  projectOverviewId?: string;
  projectOverviewLabel?: string;
  pressMediaSlug?: string;
  pressMediaLabel?: string;
  image: string;
  hue: number;
  year?: string;
  tags?: string[];
}

export interface FilmographyHighlight {
  label: string;
  embedUrl: string;
  url: string;
}

export interface FilmographyLaurel {
  id: string;
  award: string;
  festival: string;
  location?: string;
  logoSrc?: string;
  hasBuiltInWreath?: boolean;
  hideCaption?: boolean;
}

export interface FilmographyEntry {
  id: string;
  title: string;
  format: 'Short Fiction' | 'Documentary' | 'Short Documentary' | 'TV Series' | 'TV Show';
  typeLabel: string;
  director: string;
  year: string;
  synopsis: string;
  poster: string;
  laurel?: string;
  laurels?: FilmographyLaurel[];
  embedUrl?: string;
  url?: string;
  watchLabel?: string;
  highlights?: FilmographyHighlight[];
}

export interface CaseEpisode {
  tab: string;
  gradient: string;
  image?: string;
  layout?: 'landscape' | 'portrait';
  hideOverlayTitle?: boolean;
  titleTop?: string;
  titleMain: string;
  tag?: string;
  footerLabel?: string;
  stats?: [string, string][];
  meta: [string, string][];
  paragraphs: string[];
  quote?: [string, string];
  url?: string;
  watchLabel?: string;
}

export interface CaseSectionImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface CaseSection {
  heading: string;
  lead?: string;
  type: 'cards' | 'list' | 'bars' | 'prose';
  highlightFirst?: boolean;
  rowLabels?: string[];
  items: unknown[];
  bullets?: string[];
  afterParagraphs?: string[];
  afterNote?: string;
  images?: CaseSectionImage[];
  imageLayout?: 'grid' | 'stack';
}

export interface CaseStudy {
  id: string;
  name: string;
  accent: string;
  image?: string;
  heroImage?: string;
  kicker: string;
  headlineHtml: string;
  compactHeadline?: boolean;
  tagline: string;
  meta: [string, string][];
  intro: string[];
  cardSubtitle?: string;
  cardStats?: [string, string][];
  tiles?: [string, string][];
  quote?: [string, string];
  chapters?: {
    heading: string;
    lead?: string;
    episodes: CaseEpisode[];
  };
  sections?: CaseSection[];
  url?: string;
  urlLabel?: string;
}

export interface MerchItem {
  name: string;
  type: string;
  story: string;
  image: string;
  hue: number;
}

export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  group: string;
}

export interface ClientGroup {
  name: string;
  partners: string[];
  logos: ClientLogo[];
  url?: string;
}

export type ResumeTrack =
  | 'experience'
  | 'education'
  | 'internship'
  | 'certification'
  | 'teaching'
  | 'volunteering';

export interface ResumeEntry {
  period: string;
  role: string;
  org: string;
  sortDate: number;
  track?: ResumeTrack;
  description?: string;
  link?: {
    label: string;
    url: string;
  };
}

export interface FeatureItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface TimelineClip {
  id: string;
  track: 'V1' | 'A1';
  label: string;
  startPct: number;
  widthPct: number;
  href?: string;
  subtitle?: string;
}

export interface ReelItem {
  id: string;
  vimeoId: string;
  title: string;
  shareUrl: string;
  embedUrl: string;
}

export interface PhotoAlbumImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface PhotoAlbum {
  id: string;
  title: string;
  location: string;
  date: string;
  camera: string;
  description: string;
  coverImage: string;
  photos: PhotoAlbumImage[];
}

export const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ilyes-barbou',
    id: 'linkedin' as const,
  },
  {
    name: 'Vimeo',
    url: 'https://vimeo.com/illass',
    id: 'vimeo' as const,
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/channel/UC2bQdBSvMuYLxqREnQ5RvQQ',
    id: 'youtube' as const,
  },
  {
    name: 'IMDb',
    url: 'https://www.imdb.com/name/nm16476945/',
    id: 'imdb' as const,
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/lass_display/',
    id: 'instagram' as const,
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/ilyesbarboudotcom/',
    id: 'facebook' as const,
  },
];

export const CV_URL =
  'https://ilyesbarbou.netlify.app/assets%5Cimages%5CCVca_IlyesBarbou_March2025.pdf';

export const LASS_LOGO_SRC = '/assets/aistudio/lass_79dc3b8c.png';

export const TIMELINE_DURATION_SEC = 24;

export const TIMELINE_CLIPS: TimelineClip[] = [
  {
    id: 'v1-portfolio',
    track: 'V1',
    label: 'Portfolio',
    startPct: 0,
    widthPct: 10.0,
    href: '#portfolio',
    subtitle: 'Selected Work · 20 Films & Series',
  },
  {
    id: 'v1-filmography',
    track: 'V1',
    label: 'Filmography',
    startPct: 10.6,
    widthPct: 11.4,
    href: '#filmography',
    subtitle: 'Cinema, Documentaries & Festival Selections',
  },
  {
    id: 'v1-overviews',
    track: 'V1',
    label: 'Projects Overviews',
    startPct: 22.6,
    widthPct: 14.8,
    href: '#overviews',
    subtitle: 'Project Folders · Creative Breakdowns',
  },
  {
    id: 'v1-resume',
    track: 'V1',
    label: 'Resume',
    startPct: 38.0,
    widthPct: 9.2,
    href: '#resume',
    subtitle: 'Experience, Residencies & Education',
  },
  {
    id: 'v1-mobile-photography',
    track: 'V1',
    label: 'Mobile Photography',
    startPct: 47.8,
    widthPct: 15.0,
    href: '#mobile-photography',
    subtitle: 'Photo Albums · TN Derby & Field Stills',
  },
  {
    id: 'v1-lass-se',
    track: 'V1',
    label: 'Lass SE',
    startPct: 63.4,
    widthPct: 9.0,
    href: '#lass-se',
    subtitle: 'Wear Design · Lass’ Special Edition',
  },
  {
    id: 'v1-features',
    track: 'V1',
    label: 'Features',
    startPct: 73.0,
    widthPct: 9.4,
    href: '#features',
    subtitle: 'Video Editing, Graphic Design & Creative Direction',
  },
  {
    id: 'v1-clients',
    track: 'V1',
    label: 'Clients',
    startPct: 83.0,
    widthPct: 8.6,
    href: '#clients',
    subtitle: 'Trusted Partners & Production Houses',
  },
  {
    id: 'v1-contact',
    track: 'V1',
    label: 'Contact',
    startPct: 92.2,
    widthPct: 7.8,
    href: '#contact',
    subtitle: 'Start a Collaboration · Direct Inquiry',
  },
  {
    id: 'a1-clients-roll',
    track: 'A1',
    label: 'Client Logos Roll',
    startPct: 0,
    widthPct: 100,
    href: '#clients',
    subtitle: 'Trusted by 35+ Brands, Studios & Broadcasters',
  },
];

export const FILMS: FilmItem[] = [
  {
    id: 'beb-el-rezk',
    title: 'Beb El Rezk',
    category: 'TV Series',
    typeLabel: 'TV Series · Drama',
    client: 'Al Watania 1 · 20 episodes',
    clientName: 'Al Watania 1',
    production: 'Iris Production',
    backstory:
      '"Beb El Rezk" represents a milestone in my journey as a film editor, collaborating with a talented team to craft 20 compelling episodes aired during Ramadan 2024 on Al Watania 1 (Tunisian National Television Channel).',
    credits: 'Directed by Heifel Ben Youssef · 20 episodes',
    embedUrl: 'https://www.youtube.com/embed/pNBuihm7Gtc?start=2793',
    watchUrl: 'https://youtu.be/pNBuihm7Gtc?t=2793',
    url: 'https://vimeo.com/929375048?share=copy',
    sourceLabel: 'View edited sequences',
    image: '/assets/aistudio/90a553c1-5746-47e0-9c64-c84c90383ae3_fcf6663b.webp',
    hue: 34,
    year: '2024',
    tags: ['Broadcast'],
  },
  {
    id: 'bag-of-bones',
    title: 'Bag of Bones',
    category: 'Art',
    typeLabel: 'Art · Commercial',
    client: 'Artiphany · Brika Agency',
    clientName: 'Artiphany',
    production: 'Brika Agency',
    backstoryHeading: 'Context',
    backstory:
      'A cinematic launch film developed for Artiphany’s “Bag of Bones” playing cards campaign on Kickstarter. Through rhythm, transitions, and visual storytelling, the film transforms the artwork into an immersive journey, revealing the deck’s unique world of mystery and imagination.',
    credits: 'Co-edited with Ahmed Oueslati',
    embedUrl:
      'https://player.vimeo.com/video/980019231?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.kickstarter.com/projects/artiphany/bag-of-bones-playing-cards',
    image: '/assets/aistudio/bagofbonesvideo_dc841f71.webp',
    hue: 214,
    year: '2024',
    tags: ['Commercial'],
  },
  {
    id: 'book-fair',
    title: 'Tunisian National Book Fair',
    category: 'Culture',
    typeLabel: 'Culture · Event',
    client: 'Ministry of Culture',
    clientName: 'Ministry of Culture',
    production:
      'The National Foundation for the Development of Cultural and Artistic Festivals and Events',
    backstoryHeading: 'Context',
    backstory:
      'Official promotional and cultural coverage film for the Tunisian National Book Fair, celebrating Tunisian literature, publishing houses, and public encounters.',
    embedUrl:
      'https://player.vimeo.com/video/936307177?h=f9f64a6f10&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.facebook.com/FoireNationaleDuLivreTunisien/videos/901484331100880',
    image: '/assets/aistudio/foire_830d9e94.webp',
    hue: 16,
    year: '2023',
    tags: ['Commercial', 'Event Aftermovie'],
  },
  {
    id: 'access-denied',
    title: 'Access Denied',
    category: 'Cinema',
    typeLabel: 'Cinema · Documentary',
    client: 'Feature documentary',
    clientName: 'Independent Feature Documentary',
    production: 'Iris Production',
    backstory:
      '"Access Denied" came just after my end-term internship, marking my inaugural venture into the world of feature film editing. Thanks to the director’s trust in my abilities, the film won the hearts of the audience and deepened my appreciation for the artistry and impact of cinema.',
    credits: 'Directed by Heifel Ben Youssef',
    embedUrl: 'https://www.youtube.com/embed/pmnOvw0egKg',
    url: 'https://africultures.com/films/?no=23859',
    pressMediaSlug: 'access-denied',
    pressMediaLabel: 'Press & Media',
    image: '/assets/aistudio/95c83d81-7ced-402b-9043-2a109a19c68f_ac2455f3.webp',
    hue: 158,
    year: '2022',
    tags: ['Documentary'],
  },
  {
    id: 'el-hess',
    title: "It's All About",
    category: 'Cinema',
    typeLabel: 'Cinema · Trailer',
    client: 'Iris Production · Artify',
    clientName: 'Artify',
    production: 'Iris Production',
    backstoryHeading: 'Context',
    backstory:
      'Promotional trailer for "It\'s All About" (الحس), a Tunisian film written and directed by Heifel Ben Youssef and produced by Iris Production, available for streaming on Artify.',
    credits: 'Directed by Heifel Ben Youssef',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=315&href=https%3A%2F%2Fwww.facebook.com%2FIrisProdCinema%2Fvideos%2F807263296923603%2F&show_text=false&width=560&t=0',
    url: 'https://artify.tn/fr/media/629e10286d295f69a8ca3f32/el-hess',
    watchUrl: 'https://artify.tn/fr/media/629e10286d295f69a8ca3f32/el-hess',
    sourceLabel: 'Watch on Artify',
    image: '/assets/aistudio/el_hess_00489837.webp',
    hue: 42,
    year: '2022',
    tags: ['Trailer'],
  },
  {
    id: 'zina',
    title: 'N°111 Zina',
    category: 'Cinema',
    typeLabel: 'Cinema · Short',
    client: 'Short fiction',
    clientName: 'Université Centrale',
    production: 'Université Centrale Film School',
    backstory:
      '"N°111 Zina" is a meaningful project in my journey as a video editor. It was my first short film and my end-of-term project, where I discovered the power of editing as a way to shape emotions and tell a story. The film received the jury’s highest rating and became the first step of my path in cinema.',
    credits: 'Directed by Wajdi Ben Rekhaies',
    embedUrl: 'https://www.youtube.com/embed/MrYvy4kzQ6w',
    url: 'https://vimeo.com/751762391?share=copy',
    sourceLabel: 'View on Vimeo',
    pressMediaSlug: 'zina',
    pressMediaLabel: 'Press & Media',
    image: '/assets/aistudio/b89f5397-67ca-4d87-983a-43d2986c271f_bd18082b.webp',
    hue: 326,
    year: '2022',
    tags: ['Short Fiction'],
  },
  {
    id: 'izanami',
    title: 'Izanami',
    category: 'Cinema',
    typeLabel: 'Cinema · Short',
    client: 'Short fiction',
    clientName: 'Université Centrale',
    production: 'Université Centrale Film School',
    backstory:
      '"Izanami" was my second end-of-term project, where I continued developing my editing style and storytelling approach. Working on two short films within a demanding schedule taught me how to stay focused, adapt quickly, and maintain quality under pressure.',
    credits: 'Directed by Mohamed Refki Ayech',
    embedUrl: 'https://www.youtube.com/embed/-Bc8WKMdwpI',
    url: 'https://artify.tn/media/izanami?m=65bbde8d37194444b8565f39',
    sourceLabel: 'Watch on Artify',
    pressMediaSlug: 'izanami',
    pressMediaLabel: 'Press & Media',
    image: '/assets/aistudio/377841b4-72d4-4956-a74a-ab67c788b303_09adf8bf.webp',
    hue: 274,
    year: '2022',
    tags: ['Short Fiction'],
  },
  {
    id: 'the-choice',
    title: 'The Choice',
    category: 'Cinema',
    typeLabel: 'Cinema · Short',
    client: 'Short fiction',
    clientName: 'Université Centrale',
    production: 'Université Centrale Film School',
    backstory:
      '"The Choice" served as the culmination of my academic journey at L’Université Centrale, closing a memorable chapter as I prepared to transition into the professional world of cinema.',
    credits: 'Directed by Wajdi Ben Rekhaies',
    embedUrl: 'https://www.youtube.com/embed/PJh3iOpx5WY',
    url: 'https://vimeo.com/751765509?share=copy',
    sourceLabel: 'View on Vimeo',
    image: '/assets/aistudio/2680234b-f147-4233-b6c2-e2b70af199ba_00f39733.webp',
    hue: 6,
    year: '2022',
    tags: ['Short Fiction'],
  },
  {
    id: 'words-we-dont-say',
    title: 'The Words We Don’t Say',
    category: 'Cinema',
    typeLabel: 'Cinema · Short',
    client: 'ATSR · Iris Production',
    clientName: 'ATSR',
    production: 'Iris Production',
    backstory:
      'A social drama short film produced by Iris Production for the Tunisian Association for Reproductive Health (ATSR). Through editing, I worked on building the film’s emotional flow and storytelling, balancing intimate performances with the weight of the social themes it addresses.',
    credits: 'Directed by Heifel Ben Youssef',
    embedUrl:
      'https://player.vimeo.com/video/960471944?h=1635d1fa29&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: '',
    image: '/assets/aistudio/9862b0b8-6ee9-4c47-9d1b-6f50fcea81da_409ea8a8.webp',
    hue: 196,
    year: '2023',
    tags: ['Short Fiction'],
  },
  {
    id: 'knots',
    title: 'Knots',
    category: 'Cinema',
    typeLabel: 'Cinema · Short',
    client: 'Short fiction',
    clientName: 'ESAC Film School',
    production: 'ESAC',
    backstory:
      '"Knots — Saber Yahki" remains one of the most significant projects in my editing journey. Beyond the technical challenge of transforming a 19-minute linear assembly into a 10-minute non-linear final cut, the film allowed me to explore how editing can reveal a character’s inner psychology.\n\nWorking closely with director Ghazi Arfaoui, we shaped the narrative structure through multiple iterations, using rhythm, fragmentation, and temporal shifts to reflect Saber’s emotional state. This collaboration was both a cinematic and human experience, where editing became a space for rewriting, questioning, and discovering the story.',
    credits: 'Directed by Ghazi Arfaoui',
    embedUrl: 'https://www.youtube.com/embed/lWKrx7DKwi0',
    url: '',
    projectOverviewId: 'saber-yahki',
    projectOverviewLabel: 'Project Overview',
    image: '/assets/aistudio/saber_88102477.webp',
    hue: 256,
    year: '2024',
    tags: ['Short Fiction', 'Motion Design'],
  },
  {
    id: 'les-buveurs-teaser',
    title: 'Les Buveurs des Larmes',
    category: 'Cinema',
    typeLabel: 'Cinema · Trailer',
    client: 'Trailer edit · Dir. Hazar Abbassi',
    clientName: 'Hazar Abbassi',
    production: 'ESAC Gammarth',
    backstory:
      'Official trailer cut for Hazar Abbassi’s short film "Les Buveurs des Larmes" (خنڤة العطش), sculpting the trailer’s rhythmic tension and atmospheric cues without editing the full film.',
    credits: 'Trailer edited by Ilyes Barbou · Film directed by Hazar Abbassi',
    embedUrl:
      'https://player.vimeo.com/video/1246867249?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: '',
    image: '/assets/aistudio/a304b1a7-b3c5-4ba0-af7a-f7cc16580618_729eae68.webp',
    hue: 36,
    year: '2025',
    tags: ['Trailer'],
  },
  {
    id: 'amel-teaser',
    title: 'Amel',
    category: 'Cinema',
    typeLabel: 'Cinema · Trailer',
    client: 'Trailer edit · Dir. Rahma Ben Jemaa',
    clientName: 'Rahma Ben Jemaa',
    production: 'ESAC Gammarth',
    backstory:
      'Official trailer edited for Rahma Ben Jemaa’s short film "Amel" (آمال), distilling its dramatic performances and festival acclaim into a 94-second trailer.',
    credits: 'Trailer edited by Ilyes Barbou · Film directed by Rahma Ben Jemaa',
    embedUrl:
      'https://player.vimeo.com/video/1246047278?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: '',
    image: '/assets/aistudio/AMEL_bfad4536.webp',
    hue: 208,
    year: '2025',
    tags: ['Trailer'],
  },
  {
    id: 'as-long-as-we-still-dream-trailer',
    title: 'As Long As We Still Dream',
    category: 'Cinema',
    typeLabel: 'Cinema · Trailer',
    client: 'Trailer edit · Dir. Ghassen Jerbi',
    clientName: 'Ghassen Jerbi',
    production: 'ESAC Gammarth',
    backstory:
      'Official trailer edited for Ghassen Jerbi’s film "As Long As We Still Dream" (مادام نحلمو), shaping its atmospheric visual rhythm and emotional tension.',
    credits: 'Trailer edited by Ilyes Barbou · Film directed by Ghassen Jerbi',
    embedUrl:
      'https://player.vimeo.com/video/1252261090?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: '',
    image: '/assets/aistudio/asawd_0b746e04.webp',
    hue: 38,
    year: '2026',
    tags: ['Trailer'],
  },
  {
    id: 'ca-symphony',
    title: 'CA Symphony : The Harmony of History',
    category: 'Culture',
    categories: ['Culture', 'Sports'],
    typeLabel: 'Culture · Sports · Event',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain & Socios Clubistes',
    production: 'Lefri9i Play',
    backstory:
      'The first chapter and prototype of the CA Symphony documentary series, filmed on March 18, 2025 at the Municipal Theatre of Tunis. Blending testimonies from organisers, audience members, and musicians with recurring musical motifs, the black-and-white treatment frames the evening as living heritage.\n\nInstead of ending on the final applause, the film closes on the audience leaving the theatre still singing—capturing the core idea that the concert ends, while the song endures.',
    embedUrl:
      'https://player.vimeo.com/video/1068577436?badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.facebook.com/reel/535714969570351',
    projectOverviewId: 'ca-symphony',
    projectOverviewLabel: 'Project Overview',
    image: '/assets/aistudio/casymphony_fa0f4cf6.webp',
    hue: 348,
    year: '2025',
    tags: ['Documentary'],
  },
  {
    id: 'ca-symphony-vol2',
    title: 'CA Symphony : Beyond the First Note',
    category: 'Culture',
    categories: ['Culture', 'Sports'],
    typeLabel: 'Culture · Sports · Event',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain & Socios Clubistes',
    production: 'Lefri9i Play',
    backstory:
      'Second chapter of the CA Symphony series, filmed on September 6, 2025 at the open-air Oudhna Roman Amphitheatre. Asking what follows a successful debut, the wider outdoor frame and 8:38 runtime leave generous room for human testimony from supporters, organisers, and the orchestra.\n\nAfter the closing interview wraps and the crowd departs, a few orchestra musicians begin to sing back—answering the audience in its own language.',
    credits: 'Vol. 2 · Oudhna Amphitheatre',
    embedUrl:
      'https://player.vimeo.com/video/1245814736?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.facebook.com/reel/768551226175302',
    projectOverviewId: 'ca-symphony',
    projectOverviewLabel: 'Project Overview',
    image: '/assets/aistudio/symphony_2_eabee39a.webp',
    hue: 28,
    year: '2025',
    tags: ['Documentary'],
  },
  {
    id: 'ca-symphony-vol3',
    title: 'CA Symphony : Crescendo',
    category: 'Culture',
    categories: ['Culture', 'Sports'],
    typeLabel: 'Culture · Sports · Event',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain & Socios Clubistes',
    production: 'Lefri9i Play',
    backstory:
      'Third chapter in the series’ grandest setting, filmed on August 28, 2026 at the Roman Theatre of Carthage. Borrowing its title from the musical rise in intensity—and guided by the series values "Remember. Believe. Belong."—it weaves behind-the-scenes emotion with live symphonic momentum.\n\nWhere the first two films conclude after the concert, Crescendo ends inside the music itself through an uninterrupted nearly one-minute sequence shot of a pianist completely immersed in his playing.',
    credits: 'Vol. 3 · Roman Theatre of Carthage',
    embedUrl:
      'https://player.vimeo.com/video/1240433797?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.facebook.com/reel/1076837348067950',
    projectOverviewId: 'ca-symphony',
    projectOverviewLabel: 'Project Overview',
    image: '/assets/aistudio/symphony_3_c025e698.webp',
    hue: 14,
    year: '2026',
    tags: ['Documentary'],
  },
  {
    id: 'gourbi-nidhal-yahyaoui',
    title: 'GOURBI - Nidhal Yahyaoui',
    category: 'Culture',
    categories: ['Culture', 'Music'],
    typeLabel: 'Culture · Music · Concert',
    client: 'Nidhal Yahyaoui · GOURBI',
    clientName: 'Nidhal Yahyaoui',
    productionHeading: 'Executive Production',
    production: 'Yousri Kasmi',
    backstory:
      'Official concert film for Nidhal Yahyaoui’s "GOURBI" live performance, blending rhythmic stage cuts, warm lighting, and traditional Tunisian musical energy.',
    embedUrl:
      'https://player.vimeo.com/video/1252267825?h=7eeaa6587c&autopause=0&player_id=0&app_id=58479',
    url: 'https://youtu.be/qWL2VqC-btg',
    image: '/assets/aistudio/gourbi_a409e6fc.webp',
    hue: 22,
    year: '2026',
    tags: ['Concert'],
  },
  {
    id: 'access-denied-feedbacks',
    title: 'Access Denied - Feedbacks',
    category: 'Culture',
    categories: ['Culture', 'Cinema'],
    typeLabel: 'Culture · Cinema · Feedbacks',
    client: 'Iris Production · Feature Documentary',
    clientName: 'Iris Production',
    production: 'Iris Production',
    backstory:
      'Audience reactions and post-screening feedbacks captured around Heifel Ben Youssef’s feature documentary "Access Denied", reflecting viewers’ immediate emotional responses after watching the film.',
    credits: 'Journalist - Sarah Ben Ali',
    embedUrl:
      'https://player.vimeo.com/video/1252260708?h=3903540b13&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: '',
    image: '/assets/aistudio/Gemini_Generated_Image_8l0wc88l0wc88l0w_32a9f4a9.webp',
    hue: 28,
    year: '2022',
    tags: ['Documentary', 'Event Aftermovie'],
  },
  {
    id: 'chokran',
    title: 'Chokran',
    category: 'TV Show',
    typeLabel: 'TV Show',
    client: 'Telvza TV · Pulse Prod',
    clientName: 'Telvza TV',
    production: 'Pulse Prod',
    backstory:
      'A television program broadcast on Telvza TV and produced by Pulse Prod, dedicated to expressing gratitude and spotlighting inspiring Tunisian figures and institutions.',
    credits: 'Directed by Ahmed Bouriga',
    embedUrl: 'https://www.youtube.com/embed/H5wWbMt_56U?si=kfSL26CXk7t5UcLp',
    url: 'https://www.youtube.com/watch?v=KeXuUugJB44',
    image: '/assets/aistudio/40f7d02c-a6b1-4875-9bb6-eff75ab471bd_daf1ed58.webp',
    hue: 42,
    year: '2025',
    tags: ['Broadcast'],
  },
  {
    id: 'terba7-trawa7',
    title: 'Terba7 Trawa7',
    category: 'TV Show',
    typeLabel: 'TV Show',
    client: 'Tunisna TV · Pulse Prod',
    clientName: 'Tunisna TV',
    production: 'Pulse Prod',
    backstory:
      'A television entertainment programme hosted by Jaafar Guesmi, broadcast on Tunisna TV and produced by Pulse Prod.',
    credits: 'Directed by Houssem Nefzi',
    embedUrl: 'https://www.youtube.com/embed/2B1sw9EXYfw?start=2828',
    watchUrl: 'https://youtu.be/2B1sw9EXYfw?t=2828',
    url: 'https://youtu.be/2B1sw9EXYfw?t=2828',
    image: '/assets/portfolio/terba7-trawa7-card.webp',
    hue: 16,
    year: '2026',
    tags: ['Broadcast'],
  },
  {
    id: 'lefri9i-podcast-ep6',
    title: 'Lefri9i Podcast',
    category: 'Sports',
    typeLabel: 'Sports · Podcast',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Lefri9i Podcast is the first official podcast created by a Tunisian sports club, developed by Lefri9i Play as a new platform for storytelling, club culture, and supporter engagement. The format aims to highlight the voices behind Club Africain, celebrate its heritage, and create a new connection between the club, its audience, and its partners through long-form digital content.\n\nFor Episode 6, dedicated to Club Africain’s Arab Handball Championship triumph, I contributed to the concept and editing, shaping the episode’s rhythm, structure, and storytelling flow. Through exclusive conversations and historical perspectives, the episode captures the emotions of the achievement while exploring the legacy behind the victory.',
    embedUrl:
      'https://player.vimeo.com/video/1246993415?h=22aaac7c40&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.facebook.com/reel/1490214805383546',
    image: '/assets/aistudio/podcast_a0af4e43.webp',
    hue: 354,
    year: '2026',
    tags: ['Broadcast'],
  },
  {
    id: 'ca-passeports-ad',
    title: 'CA - 25-26 Season Pass Campaign',
    category: 'Sports',
    typeLabel: 'Sports · Commercial',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Promotional campaign film produced by Lefri9i Play for Club Africain’s 2025/2026 season passes. Built around the club’s identity and supporter culture, the film combines red-and-white visual storytelling with a dynamic rhythm to encourage fans to renew their commitment and stay connected with the club.',
    credits: 'Released July 2025',
    embedUrl:
      'https://player.vimeo.com/video/1240629338?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.facebook.com/photo?fbid=1190861393082764&set=a.684604837041758',
    image: '/assets/aistudio/fe3eb3ca-d953-46be-9952-40aed2389fd1_eda5eada.webp',
    hue: 352,
    year: '2025',
    tags: ['Commercial'],
  },
  {
    id: 'handball-jersey',
    title: 'Handball Jersey Reveal',
    category: 'Sports',
    typeLabel: 'Sports · Commercial',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Commercial launch film revealing Club Africain’s official handball jersey for Boutique Lefri9i, driven by high-impact sound design and kinetic sports pacing.',
    embedUrl:
      'https://player.vimeo.com/video/1008803301?badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.instagram.com/reels/C_nWYs1om5Q/',
    image: '/assets/aistudio/hand_3476f628.webp',
    hue: 355,
    year: '2024',
    tags: ['Commercial'],
  },
  {
    id: 'inside-el-derby',
    title: 'Inside El Derby',
    category: 'Sports',
    typeLabel: 'Sports · Football · Match Inside',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'An inside-access film following Club Africain through the intensity of El Derby, weaving dressing-room preparation, pitchside drama, and supporter fervor.',
    embedUrl: 'https://www.youtube.com/embed/IPPp1SjgxVY?si=0SsVmPI6eC1M1o6D',
    url: 'https://clubafricain.com/🎥-inside-el-derby?fbclid=IwY2xjawWFAQQBHWpnL89CDEDlJMD0kq_kCbGWj1AdT7KFWZ-IrZj_iPsehSvO2nTu4tce3Q',
    image: '/assets/aistudio/fd534412-d253-4dd5-a731-edb6ad26044b_df5f1769.webp',
    hue: 0,
    year: '2023',
    tags: ['Documentary'],
  },
  {
    id: 'live-streaming-intro',
    title: 'Live Streaming Intro',
    category: 'Sports',
    typeLabel: 'Sports · Motion Design',
    client: 'Motion design · Club Africain',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Official motion-design broadcast opener created for Club Africain’s live match coverage, establishing an energetic visual signature for digital streams.',
    embedUrl: 'https://player.vimeo.com/video/786978695?h=ed24cb70be',
    watchUrl: 'https://vimeo.com/786978695',
    url: '',
    image: '/assets/aistudio/myportfolio__soon_3ee4f311.webp',
    hue: 12,
    year: '2022',
    tags: ['Motion Design', 'Broadcast'],
  },
  {
    id: 'reportage-boutique-lefri9i',
    title: 'Boutique Lefri9i Project Update',
    category: 'Sports',
    typeLabel: 'Sports · Report · Motion Design',
    client: 'Boutique Lefri9i · Club Africain',
    clientName: 'Boutique Lefri9i',
    production: 'Lefri9i Play',
    backstory:
      'A progress report produced by Lefri9i Play, following the construction journey of Club Africain’s official Boutique Lefri9i in Laouina. Combining voice-over storytelling with behind-the-scenes footage, the video showcases the work, dedication, and supporters’ contribution through the ALL4ONE crowdfunding initiative.',
    credits: 'Edited by Ilyes Barbou',
    embedUrl:
      'https://player.vimeo.com/video/1252231131?h=83c614d2a8&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.facebook.com/reel/804870832669819',
    image: '/assets/aistudio/travaux_8ec666ce.webp',
    hue: 354,
    year: '2026',
    tags: ['Documentary'],
  },
  {
    id: 'boutique-lefri9i',
    title: 'Boutique Lefri9i',
    category: 'Sports',
    typeLabel: 'Sports · Commercial',
    client: 'Boutique Lefri9i · Club Africain',
    clientName: 'Boutique Lefri9i',
    production: 'Lefri9i Play',
    backstory:
      'Promotional showcase film presenting Club Africain’s official Boutique Lefri9i retail space, merchandise collections, and Kelme matchday kits.',
    embedUrl:
      'https://player.vimeo.com/video/1252225147?h=4927efa929&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://clubafricain.com/play',
    image: '/assets/aistudio/boutique_c663c0d5.webp',
    hue: 354,
    year: '2026',
    tags: ['Commercial'],
  },
  {
    id: 'ca-5th-basketball-aftermovie',
    title: 'TOWARD EUDAIMONIA - The Fifth Crown',
    category: 'Sports',
    typeLabel: 'Sports · Basketball · Mini-Docu',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'This mini-documentary follows Club Africain Basketball on the day of its fifth Tunisian Championship title. Blending behind-the-scenes moments, player reactions, locker room speeches, and the energy of the crowd, the film captures the emotions that defined the journey from anticipation to celebration, offering an intimate look at a historic day for the club.',
    credits: 'May 2025',
    embedUrl:
      'https://player.vimeo.com/video/1240523578?h=a758433874&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://clubafricain.com/play',
    image: '/assets/aistudio/174d645d-1313-457d-89a2-982475db58c0_6f3bea61.webp',
    hue: 356,
    year: '2025',
    tags: ['Event Aftermovie'],
  },
  {
    id: 'nader-ghandri-message',
    title: 'Nader Ghandri - The End of a Journey',
    category: 'Sports',
    typeLabel: 'Sports · Personal Branding',
    client: 'Nader Ghandri · Draman Trabelsi',
    clientName: 'Nader Ghandri',
    production: 'Draman Trabelsi',
    backstory:
      'A farewell tribute to Nader Ghandri, told through his own voice and memories. Combining voice-over with defining moments from his time at Club Africain, the video captures the bond between a player, a club, and its supporters as he closes an important chapter of his career.',
    embedUrl:
      'https://player.vimeo.com/video/1251856695?h=c3523f40cc&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.facebook.com/NaderGhandriOfficial',
    image: '/assets/aistudio/e1a7853d-fa1f-4f18-9fb1-4c61f4c5f0fa_c1f68258.webp',
    hue: 24,
    year: '2023',
    tags: ['Documentary'],
  },
  {
    id: 'recru-seidu',
    title: 'Signing Reveal - Saidou Khan',
    category: 'Sports',
    typeLabel: 'Sports · Signing Reveal',
    client: 'Club Africain · Lefri9i Play',
    clientName: 'Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Official player signing reveal film introducing Saidou Khan to Club Africain supporters with dramatic red lighting and sculpted sound design.',
    credits: 'August 2025',
    embedUrl:
      'https://player.vimeo.com/video/1252231495?h=8b22686008&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.facebook.com/reel/747114271282582',
    image: '/assets/aistudio/7c7679e2-cc0f-4424-bc96-73dd9c44d36d_b85943cb.webp',
    hue: 0,
    year: '2025',
    tags: ['Commercial'],
  },
  {
    id: 'ca-vs-aqs-aftermovie',
    title: 'CA vs AQS - First Look',
    category: 'Sports',
    typeLabel: 'Sports · Match Highlights',
    client: 'Club Africain & JII Sports · Lefri9i Play',
    clientName: 'Club Africain & JII Sports',
    production: 'Lefri9i Play',
    backstory:
      "A quick-turnaround reel edited immediately after Club Africain's friendly match against Al Qods Stars, organized by JII and Club Africain in November 2025. A dynamic trailer highlighting the game's atmosphere and standout moments before the release of the full recap.",
    embedUrl:
      'https://player.vimeo.com/video/1240585140?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.instagram.com/clubafricain__officiel/reel/DRnwi53iA21/',
    videoAspectRatio: '9:16',
    image: '/assets/aistudio/amical_2f8369b3.webp',
    hue: 180,
    year: '2025',
    tags: ['Event Aftermovie'],
  },
  {
    id: 'win-nutrition-ca',
    title: 'WIN x CA - Partnership Announcement',
    category: 'Sports',
    typeLabel: 'Sports · Commercial',
    client: 'Worth It Nutrition & Club Africain · Lefri9i Play',
    clientName: 'Worth It Nutrition & Club Africain',
    production: 'Lefri9i Play',
    backstory:
      'Partnership announcement commercial for Worth It Nutrition and Club Africain, built around high-impact product shots and athletic performance pacing.',
    embedUrl:
      'https://player.vimeo.com/video/1246854433?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.instagram.com/reels/DU1LgNDiB90/',
    videoAspectRatio: '9:16',
    image: '/assets/aistudio/c294975b-93b6-427b-b76f-d6b42eb427f3_b205cbe0.webp',
    hue: 355,
    year: '2026',
    tags: ['Commercial'],
  },
  {
    id: 'ca-home-jersey-djerba-2026',
    title: 'CA - 26/27 Home Jersey Reveal',
    category: 'Sports',
    typeLabel: 'Sports · Commercial',
    client: 'Club Africain & Kelme · Lefri9i Play',
    clientName: 'Club Africain & Kelme',
    production: 'Lefri9i Play',
    backstoryHeading: 'About',
    backstory:
      'Official campaign film filmed in Djerba unveiling Club Africain’s 2026/2027 Kelme Home Jersey under the "Beyond the Last Breath" creative concept.',
    credits: 'Djerba 2026',
    embedUrl:
      'https://player.vimeo.com/video/1251851494?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://www.instagram.com/reel/DcRRBbco7SB/',
    videoAspectRatio: '9:16',
    image: '/assets/aistudio/67e84ab4-a653-43e1-b213-07cda567bced_a94293ee.webp',
    hue: 352,
    year: '2026',
    tags: ['Commercial'],
  },
  {
    id: 'raw-exhibition',
    title: 'The New Exhibition RAW',
    category: 'Art',
    typeLabel: 'Art · Commercial',
    client: 'Musk & Amber · Brika Agency',
    clientName: 'Musk and Amber',
    production: 'Brika Agency',
    backstoryHeading: 'About',
    backstory:
      'Visual showcase capturing the artworks, lighting, and atmosphere of the RAW exhibition at Musk & Amber Gallery in Tunis.',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fmuskandambergallery%2Fvideos%2F545552117108675%2F&show_text=false&width=560&t=0',
    url: 'https://www.instagram.com/reel/CqBR99LIGsB/',
    image: '/assets/aistudio/myportfolio__raw_1a3955b8.webp',
    hue: 28,
    year: '2022',
    tags: ['Commercial', 'Event Aftermovie'],
  },
  {
    id: 'ai-hack-tunisia',
    title: 'AI Hack Tunisia',
    category: 'Tech',
    typeLabel: 'Tech · Event',
    client: "Innov'i — EU4Innovation · Iris Production",
    clientName: "Innov'i — EU4Innovation",
    production: 'Iris Production',
    backstoryHeading: 'About',
    backstory:
      'Event film highlighting Tunisia’s flagship AI hackathon, capturing developer sprints, mentorship sessions, and keynote moments.',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Finnovi.tn%2Fvideos%2F468530158493547%2F&show_text=false&width=560&t=0',
    url: 'https://www.facebook.com/reel/468530158493547?t=0',
    image: '/assets/aistudio/myportfolio__ai-hack_7ce9a9d6.webp',
    hue: 205,
    year: '2022',
    tags: ['Commercial', 'Event Aftermovie'],
  },
  {
    id: 'point-doc',
    title: 'Point Doc 2022',
    category: 'Culture',
    typeLabel: 'Culture · Event · Cinema',
    client: 'Doc House · Ocean Studio',
    clientName: 'Doc House',
    production: 'Ocean Studio',
    backstory:
      'After-movie produced with Ocean Studio for Doc House’s 2022 Point Doc gathering, documenting screenings, masterclasses, and exchanges around Tunisian documentary cinema.',
    embedUrl: 'https://www.youtube.com/embed/EoYcDORWsUg?si=AcawxHa0dU3zb2H2',
    url: 'https://www.youtube.com/watch?v=EoYcDORWsUg',
    image: '/assets/aistudio/myportfolio__pt-doc_a9100f1b.webp',
    hue: 184,
    year: '2022',
    tags: ['Documentary', 'Event Aftermovie'],
  },
  {
    id: 'jcc-feedbacks',
    title: 'JCC 2021 Feedbacks',
    category: 'Culture',
    typeLabel: 'Culture · Event · Interviews',
    client: 'Carthage Film Festival',
    clientName: 'Carthage Film Festival (JCC)',
    production: "Académie d'Art de Carthage & Université Centrale",
    backstory:
      'This video was produced during my internship at the Carthage Film Festival as part of my studies at "L’Université Centrale", capturing live festivalgoer reactions.',
    embedUrl:
      'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2FJCC.TN%2Fvideos%2F459171105782572%2F&show_text=false&width=560&t=0',
    url: 'https://www.facebook.com/JCC.TN/videos/459171105782572',
    image: '/assets/aistudio/thumbnail_jcc_800x600_df430ea7.webp',
    hue: 24,
    year: '2021',
    tags: ['Event Aftermovie'],
  },
  {
    id: 'fashion-week',
    title: 'TN Fashion Week 2K21',
    category: 'Fashion',
    typeLabel: 'Fashion · Event',
    client: 'Tunisian Fashion Week',
    clientName: 'Tunisian Fashion Week',
    production: "Académie d'Art de Carthage",
    backstory:
      'This video was produced during my internship at the Tunisian Fashion Week – Tozeur 2K21 as part of my studies at "L’Université Centrale".',
    embedUrl: 'https://www.youtube.com/embed/fW055fp7lgM?si=O_BAa_joDpNrBlv4',
    url: '',
    watchUrl: 'https://www.youtube.com/watch?v=fW055fp7lgM',
    image: '/assets/aistudio/myportfolio__sadshionweek_a6868e94.webp',
    hue: 308,
    year: '2021',
    tags: ['Commercial', 'Event Aftermovie'],
  },
  {
    id: 'hadhara',
    title: 'Hadhara - LMG',
    category: 'Music',
    typeLabel: 'Music · Graphic Design',
    client: 'Lefriki Musical Group',
    clientName: 'Lefriki Musical Group',
    production: 'Lefriki Musical Group',
    backstoryHeading: 'About',
    backstory:
      'Music Audio by Lefriki Musical Group performing "Hadhara" the 12rd track of "99 Hkeya w Hkeya Album". © 2021 CB Music Entertainment',
    embedUrl: 'https://www.youtube.com/embed/EXvynJxgZQ8?si=V35uqCQWXGd9C17n',
    url: 'https://www.youtube.com/watch?v=EXvynJxgZQ8',
    image: '/assets/aistudio/lmg_733fd368.webp',
    hue: 46,
    year: '2021',
    tags: ['Graphic Design'],
  },
  {
    id: 'joujma-denya-lia',
    title: 'Joujma & Denya - LIA',
    category: 'Music',
    typeLabel: 'Music · Graphic Design',
    client: 'Lycée Ibn Arafa BAC21 · Lycée Ibn Arafa Djerba',
    clientName: 'Lycée Ibn Arafa BAC21',
    production: 'Lycée Ibn Arafa Djerba',
    backstoryHeading: 'About',
    backstory:
      'Music visual and graphic design project created for Lycée Ibn Arafa Djerba (BAC21), pairing custom Arabic lettering and visual direction with "Joujma & Denya".',
    embedUrl: 'https://www.youtube.com/embed/bS4WL7-TYUI',
    url: 'https://www.youtube.com/watch?v=bS4WL7-TYUI',
    image: '/assets/aistudio/lia_6df71bc5.webp',
    hue: 38,
    year: '2020',
    tags: ['Graphic Design'],
  },
  {
    id: 'chikha-fi-ryousna-ltd',
    title: 'Chikha Fi Ryousna - LTD',
    category: 'Music',
    typeLabel: 'Music · Graphic Design',
    client: 'Lycée Technique Djerba BAC21 · Lycée Technique Djerba',
    clientName: 'Lycée Technique Djerba BAC21',
    production: 'Lycée Technique Djerba',
    backstoryHeading: 'About',
    backstory:
      'Music visual and graphic design project created for Lycée Technique Djerba (BAC21), pairing illustrated cover art, torn-paper textures, and visual direction with "Chikha Fi Ryousna".',
    embedUrl: 'https://www.youtube.com/embed/EJZHMliyEh0',
    url: 'https://www.youtube.com/watch?v=EJZHMliyEh0',
    image: '/assets/aistudio/ltd_eb9a0c50.webp',
    hue: 4,
    year: '2020',
    tags: ['Graphic Design'],
  },
];

export const FILMOGRAPHY_ITEMS: FilmographyEntry[] = [
  {
    id: 'filmo-beb-el-rezk',
    title: 'Beb El Rezk',
    format: 'TV Series',
    typeLabel: 'TV Series · 20 Episodes',
    director: 'Heifel Ben Youssef',
    year: '2024',
    synopsis:
      'After an exile of 23 years, Slim returns to Tunisia to bury his father and resume work on the family farm. He discovers that his first love, Narjes, is married to his father’s partner, Hajj Taher, a man whose fortune was built on corruption and exploitation.',
    poster: '/assets/aistudio/poster__beb_034124d8.webp',
    laurels: [
      {
        id: 'beb-tn-radio-screenplay-2024',
        award: 'Best Screenplay',
        festival: 'TN Radio Ramadan Awards',
        location: '2024',
        logoSrc: '/assets/aistudio/laurel_hd__beb_1.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'beb-diwan-jury-2024',
        award: 'Jury Prize',
        festival: 'Diwan Awards',
        location: '2024',
        logoSrc: '/assets/aistudio/laurel_hd__beb_2.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'beb-sony-best-series-2024',
        award: 'Best Series',
        festival: 'Sony Tunisia Awards',
        location: '2024',
        logoSrc: '/assets/aistudio/laurel_hd__beb_3.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'beb-tn-radio-set-2024',
        award: 'Best Movie Set',
        festival: 'TN Radio Ramadan Awards',
        location: '2024',
        logoSrc: '/assets/aistudio/laurel_hd__beb_4.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
    ],
    embedUrl: 'https://player.vimeo.com/video/936321532?title=0&byline=0&portrait=0&badge=0',
    url: 'https://vimeo.com/936321532',
    watchLabel: 'Watch Highlights',
    highlights: [
      {
        label: 'Highlight 01',
        embedUrl: 'https://player.vimeo.com/video/936321532?title=0&byline=0&portrait=0&badge=0',
        url: 'https://vimeo.com/936321532',
      },
      {
        label: 'Highlight 02',
        embedUrl: 'https://player.vimeo.com/video/929375048?title=0&byline=0&portrait=0&badge=0',
        url: 'https://vimeo.com/929375048',
      },
    ],
  },
  {
    id: 'filmo-access-denied',
    title: 'Access Denied',
    format: 'Documentary',
    typeLabel: 'Documentary',
    director: 'Heifel Ben Youssef',
    year: '2022',
    synopsis:
      'Ramzi is a young Tunisian with Gilles de la Tourette syndrome. His only remedy is cannabis, a banned substance in Tunisia. He fights for the right to a treatment license and discovers the world of theatre.',
    poster: '/assets/aistudio/poster__access_8f1abf00.webp',
    laurels: [
      {
        id: 'access-jcc-2022',
        award: 'Special Mention',
        festival: 'JCC · Carthage Film Festival',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__access_1.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'access-cinema-africa-2023',
        award: 'Official Selection',
        festival: 'Cinema Africa',
        location: 'Oct 2023',
        logoSrc: '/assets/aistudio/laurel_hd__access_2.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
    ],
    embedUrl: 'https://www.youtube.com/embed/pmnOvw0egKg',
    url: 'https://vimeo.com/753759397',
  },
  {
    id: 'filmo-knots',
    title: 'Knots',
    format: 'Short Fiction',
    typeLabel: 'Short Fiction',
    director: 'Ghazi Arfaoui',
    year: '2024',
    synopsis:
      'Passionate about psychoanalysis, Saber, a young boy, conducts unauthorized therapy sessions in exchange for medication from his parents’ garage.',
    poster: '/assets/aistudio/poster__knots_8027625d.webp',
    laurels: [
      {
        id: 'knots-pisff-panorama-2025',
        award: 'Official Selection',
        festival: 'PISFF Panorama',
        location: '2025',
        logoSrc: '/assets/aistudio/laurel_hd__knots_1.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'knots-cine-mana-2024',
        award: 'Best Film Award',
        festival: 'Ciné Mana',
        location: '2024',
        logoSrc: '/assets/aistudio/laurel_hd__knots_2.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'knots-a-premiere-vue-jcc-2025',
        award: 'Official Screening',
        festival: 'À Première Vue · JCC 2025',
        location: 'TV5MONDE · COPEAM',
        logoSrc: '/assets/aistudio/laurel_hd__knots_apv_logos.webp',
      },
    ],
    embedUrl: 'https://www.youtube.com/embed/lWKrx7DKwi0',
    url: 'https://vimeo.com/982530790',
    watchLabel: 'Watch Trailer',
  },
  {
    id: 'filmo-between-planes',
    title: 'Between Planes',
    format: 'Short Documentary',
    typeLabel: 'Short Documentary',
    director: 'Mohamed Amine El Kadhi',
    year: '2024',
    synopsis:
      'Am Moussa spent his youth trying to leave Tunisia, chasing a better future abroad. After years of failed attempts, he chooses to stay, realizing that what he sought elsewhere was within him all along.',
    poster: '/assets/aistudio/poster__between_1408be71.webp',
    laurels: [
      {
        id: 'between-jcc-regards-2024',
        award: 'Regards Croisés',
        festival: 'JCC · Carthage Film Festival',
        location: '2024',
        logoSrc: '/assets/aistudio/laurel_hd__between_1.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
    ],
  },
  {
    id: 'filmo-terba7-trawa7',
    title: 'Terba7 Trawa7',
    format: 'TV Show',
    typeLabel: 'TV Show',
    director: 'Houssem Nefzi',
    year: '2026',
    synopsis:
      'A television entertainment programme hosted by Jaafar Guesmi, broadcast on Tunisna TV and produced by Pulse Prod.',
    poster: '/assets/aistudio/jaafer1_11aa03ce.webp',
    embedUrl: 'https://www.youtube.com/embed/TdtxlMRbXxM',
    url: 'https://youtu.be/TdtxlMRbXxM',
  },
  {
    id: 'filmo-chokran',
    title: 'Chokran',
    format: 'TV Show',
    typeLabel: 'TV Show',
    director: 'Ahmed Bouriga',
    year: '2025',
    synopsis:
      'A television program dedicated to expressing gratitude and appreciation for individuals and institutions making meaningful contributions across Tunisian society.',
    poster: '/assets/aistudio/poster__chokran_a396adf9.webp',
    embedUrl: 'https://www.youtube.com/embed/H5wWbMt_56U?si=kfSL26CXk7t5UcLp',
    url: 'https://www.youtube.com/embed/H5wWbMt_56U',
  },
  {
    id: 'filmo-the-moon-tomorrow',
    title: 'The Moon Tomorrow',
    format: 'Short Fiction',
    typeLabel: 'Short Fiction',
    director: 'Yamin Eaindray',
    year: '2025',
    synopsis:
      'Andrea, a busy Taiwanese architect in her late 20s who has built her life in Paris, reconnects with her younger sister Kaia, visiting from Taipei. Having been away from home for a decade, Andrea struggles to understand the person her sister has become. Through a week spent together, the two sisters navigate distance, memories, and the fragile process of rebuilding their bond.',
    poster: '/assets/aistudio/Between_Planes_2233a542.webp',
    url: 'https://www.imdb.com/fr/title/tt39004179/',
  },
  {
    id: 'filmo-eclat',
    title: 'Eclat d’éternité',
    format: 'Short Fiction',
    typeLabel: 'Short Fiction',
    director: 'Soulayma Khitouni',
    year: '2024',
    synopsis:
      'A psychological drama plunging into a photographic artist’s obsession with ephemeral beauty, exploring the limits of morality and art through the prism of his final act of creation.',
    poster: '/assets/aistudio/poster__eclat_4600d489.webp',
    laurels: [
      {
        id: 'eclat-cine-nomad-2024',
        award: 'Official Selection',
        festival: 'Ciné Nomad School',
        location: 'Lyon · 2024',
        logoSrc: '/assets/aistudio/laurel_hd__eclat_1.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
    ],
  },
  {
    id: 'filmo-merdum',
    title: 'MERdum',
    format: 'Short Documentary',
    typeLabel: 'Short Documentary',
    director: 'Hazar Abbassi',
    year: '2024',
    synopsis:
      'Following environmental activists and divers, MERdum dives into the ecological and human impacts of marine pollution in Oued Meliane and the southern shores of Tunis.',
    poster: '/assets/aistudio/poster__merdum_1d4e6a87.webp',
    laurels: [
      {
        id: 'merdum-green-docs',
        award: 'Green Docs',
        festival: 'Doc House',
        location: '2024',
        logoSrc: '/assets/aistudio/laurel_hd__merdum_green_1.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'merdum-fifc',
        award: 'Official Selection',
        festival: 'CinéClimat Film Festival',
        location: 'FIFC',
        logoSrc: '/assets/aistudio/laurel__merdum_cineclimat.webp',
      },
      {
        id: 'merdum-african-sdgs',
        award: '2nd Runner-Up',
        festival: 'African SDGs Film Awards',
        location: 'Marine Sustainability',
        logoSrc: '/assets/aistudio/laurel__merdum_sdgs.webp',
      },
      {
        id: 'merdum-cinema-mer',
        award: 'Grand Prix',
        festival: 'Festival International du Cinéma et la Mer',
        location: 'Best Documentary',
        logoSrc: '/assets/aistudio/laurel__merdum_ficm.webp',
      },
      {
        id: 'merdum-nanocon',
        award: 'Official Selection',
        festival: 'NanoCon International Film Festival',
        location: 'Washington, D.C.',
        logoSrc: '/assets/aistudio/laurel__merdum_nanocon.webp',
        hasBuiltInWreath: true,
      },
      {
        id: 'merdum-neum',
        award: 'Honorable Mention',
        festival: 'Neum Underwater Film Festival',
        location: 'Herzegovina',
        logoSrc: '/assets/aistudio/laurel__merdum_neum.webp',
      },
      {
        id: 'merdum-belgrade-underwater-2026',
        award: 'Official Selection',
        festival: '29th International Underwater Film Festival',
        location: 'Belgrade · 2026',
      },
    ],
  },
  {
    id: 'filmo-zina',
    title: 'N°111 Zina',
    format: 'Short Fiction',
    typeLabel: 'Short Fiction',
    director: 'Wajdi Ben Rekhaies',
    year: '2022',
    synopsis:
      'After a pandemic takes over the world, Youssef believes he is the only survivor on earth until he encounters Zina.',
    poster: '/assets/aistudio/poster__zina_17420fe4.webp',
    laurels: [
      {
        id: 'zina-pisff-panorama',
        award: 'Best Student Film',
        festival: 'PISFF Panorama',
        location: '2023',
        logoSrc: '/assets/aistudio/laurel_hd__zina_1.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'zina-cefalu-2022',
        award: 'Hon. Mention',
        festival: 'Cefalù Film Festival',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__zina_2.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'zina-oujda-2022',
        award: 'Special Mention',
        festival: '8th Oujda Film Fest.',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__zina_3.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'zina-liftoff-2022',
        award: 'Official Selection',
        festival: 'Lift-Off Sessions',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__liftoff_2022.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'zina-one-earth-2022',
        award: 'Official Selection',
        festival: 'One Earth Awards',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__zina_5.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'zina-duemila30-2022',
        award: 'Official Selection',
        festival: 'Duemila30 Film Fest.',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__zina_6.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'zina-swiff-2022',
        award: 'Hon. Mention',
        festival: 'Student World Impact',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__swiff_2022.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
    ],
    embedUrl: 'https://www.youtube.com/embed/MrYvy4kzQ6w',
    url: 'https://vimeo.com/751762391',
  },
  {
    id: 'filmo-the-choice',
    title: 'The Choice',
    format: 'Short Fiction',
    typeLabel: 'Short Fiction',
    director: 'Wajdi Ben Rekhaies',
    year: '2022',
    synopsis:
      'Slim, a young director unemployed for three years, sees his life turned upside down following an unexpected encounter.',
    poster: '/assets/aistudio/poster__choice_6aa0bb87.webp',
    laurels: [
      {
        id: 'choice-liftoff-2022',
        award: 'Official Selection',
        festival: 'Lift-Off Sessions',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__liftoff_2022.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'choice-swiff-2022',
        award: 'Official Selection',
        festival: 'Student World Impact',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__swiff_2022.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'choice-eiff-2022',
        award: 'Finalist',
        festival: 'Ekurhuleni Film Fest.',
        location: 'EIFF · 2022',
        logoSrc: '/assets/aistudio/laurel_hd__choice_3.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'choice-fecea-2022',
        award: 'Official Selection',
        festival: 'FECEA · Alvorada',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__choice_4.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'choice-light-world-2023',
        award: 'Official Selection',
        festival: 'Light of the World',
        location: '2023',
        logoSrc: '/assets/aistudio/laurel_hd__choice_5.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'choice-afrika-2023',
        award: 'Official Selection',
        festival: 'Afrika Filmfestival',
        location: '2023',
        logoSrc: '/assets/aistudio/laurel_hd__choice_6.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
    ],
    embedUrl: 'https://www.youtube.com/embed/PJh3iOpx5WY',
    url: 'https://vimeo.com/751765509',
  },
  {
    id: 'filmo-izanami',
    title: 'Izanami',
    format: 'Short Fiction',
    typeLabel: 'Short Fiction',
    director: 'Mohamed Refki Ayech',
    year: '2022',
    synopsis:
      'The marital relationship between Maram and Sofien is fraying. One evening at 7 p.m., a sudden event upsets the couple’s trajectory.',
    poster: '/assets/aistudio/poster__izanami_172c8cdb.webp',
    laurels: [
      {
        id: 'izanami-oujda-actor-2022',
        award: 'Best Actor',
        festival: '8th Oujda Film Fest.',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__izanami_1.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'izanami-oujda-jury-2022',
        award: 'Jury Prize',
        festival: '8th Oujda Film Fest.',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__izanami_2.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'izanami-pisff-panorama-2024',
        award: 'Official Selection',
        festival: 'PISFF Panorama',
        location: '2024',
        logoSrc: '/assets/aistudio/laurel_hd__izanami_3.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'izanami-liftoff-2022',
        award: 'Official Selection',
        festival: 'Lift-Off Sessions',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__liftoff_2022.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'izanami-swiff-2022',
        award: 'Official Selection',
        festival: 'Student World Impact',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__swiff_2022.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'izanami-cefalu-2022',
        award: 'Official Selection',
        festival: 'Cefalù Film Festival',
        location: '2022',
        logoSrc: '/assets/aistudio/laurel_hd__izanami_6.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
    ],
    embedUrl: 'https://www.youtube.com/embed/-Bc8WKMdwpI',
    url: 'https://vimeo.com/751761195',
  },
  {
    id: 'filmo-words',
    title: 'The Words We Don’t Say',
    format: 'Short Fiction',
    typeLabel: 'Short Fiction',
    director: 'Heifel Ben Youssef',
    year: '2023',
    synopsis:
      'A social short fiction produced by the Tunisian Association for Reproductive Health (ATSR) with Iris Production.',
    poster: '/assets/aistudio/poster__words_12f39685.webp',
    embedUrl:
      'https://player.vimeo.com/video/960471944?h=1635d1fa29&title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    url: 'https://vimeo.com/960471944',
  },
  {
    id: 'filmo-liens',
    title: 'Les Liens du doute',
    format: 'Short Fiction',
    typeLabel: 'Short Fiction',
    director: 'Wajdi Ben Rekhaies',
    year: '2024',
    synopsis:
      'While on night patrol, police officer Fred notices his house lights flickering even though his family is away—unraveling a mystery closer to home than expected.',
    poster: '/assets/aistudio/poster__liens_039fc7a0.webp',
    laurels: [
      {
        id: 'liens-kino-rive-sud-2024',
        award: 'Official Selection',
        festival: 'KINO Rive-Sud',
        location: '2024',
        logoSrc: '/assets/aistudio/laurel_hd__liens_1.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
      {
        id: 'liens-short-thread-2024',
        award: 'Semi-Finalist',
        festival: 'The Short Thread',
        location: '2024',
        logoSrc: '/assets/aistudio/laurel_hd__liens_2.webp',
        hasBuiltInWreath: true,
        hideCaption: true,
      },
    ],
  },
];

export const PERFORMANCE_BARS: [string, number[], string[]][] = [
  ['Runtime', [6.77, 8.63, 8.62], ['6:46', '8:38', '8:37']],
  ['Views', [179.6, 183.1, 177.3], ['179.6K', '183.1K', '177.3K']],
  ['Likes', [11.6, 8.9, 11.3], ['11.6K', '8.9K', '11.3K']],
  ['Likes per view', [6.5, 4.9, 6.4], ['6.5%', '4.9%', '6.4%']],
  ['Shares', [696, 430, 288], ['696', '430', '288']],
  ['Comments', [352, 236, 109], ['352', '236', '109']],
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ca-symphony',
    name: 'Rethinking Event Coverage',
    cardSubtitle: 'Case Study: CA Symphony',
    cardStats: [
      ['3', 'Editions'],
      ['3', 'Films'],
      ['540K', 'Views'],
    ],
    accent: '#ba956e',
    image: '/assets/aistudio/thumbnail_ca_symphony_3_editions_800x600_57e79370.webp',
    kicker: 'Project Overview · Documentary storytelling for digital',
    headlineHtml: 'CA Symphony:<br>Rethinking <em>event</em> coverage',
    tagline: 'Three editions of a symphonic concert, three documentary-inspired films',
    meta: [
      ['Format', '16:9 Videos'],
      ['Approach', 'Testimony, atmosphere and emotion over a promotional recap'],
      ['Production · Client · Editor', 'Lefri9i Play · Club Africain & Socios Clubiste · Ilyes Barbou'],
    ],
    intro: [
      '<strong>Most event films answer “what happened?”. These three films answer “what did it feel like to be there?”.</strong> Events are usually covered through the official speech and a rhythmic best-of: months of preparation, and most of the story left out. The CA Symphony films apply another principle. They borrow the language of documentary (testimony, observation, silence, detail) and use it as a way of telling an event on digital platforms.',
      '<strong>These are not documentaries in the strict sense.</strong> They are films inspired by the documentary style, designed for digital audiences. That distinction is the subject of this dossier.',
    ],
    tiles: [
      ['3', 'Films'],
      ['3', 'Editions'],
      ['24 min', 'Total runtime'],
      ['540K', 'Views combined'],
    ],
    quote: ['The principle', 'An event is not what happens on stage. It is what people live.'],
    chapters: {
      heading: 'The project: CA Symphony',
      lead: '<strong>CA Symphony</strong> is a symphonic concert organised by <strong>Socios Clubiste</strong> with the participation of the <strong>Les Solistes Philharmonic Orchestra</strong>, to finance Club Africain’s projects. Three editions so far, each in a historic setting and each covered by Lefri9i Play.',
      episodes: [
        {
          tab: 'Vol. 1 · The Harmony of History',
          image: '/assets/overviews/ca-symphony-vol1.webp',
          hideOverlayTitle: true,
          gradient: 'radial-gradient(circle at 50% 40%, #6f7580, #121417 80%)',
          titleTop: 'CA',
          titleMain: 'CA Symphony · Vol. 1 · The Harmony of History',
          tag: 'THE HARMONY OF HISTORY',
          footerLabel: 'BLACK & WHITE · 18 MARCH 2025',
          stats: [
            ['Runtime', '6:46'],
            ['Views', '179.6K'],
            ['Likes', '11.6K'],
            ['Likes per view', '6.5%'],
            ['Comments', '352'],
            ['Shares', '696'],
          ],
          meta: [
            ['Edition', 'Vol. 1, 18 March 2025'],
            ['Venue', 'Municipal Theatre of Tunis'],
            ['Closing shot', 'The audience leaving the theatre, singing.'],
          ],
          paragraphs: [
            'The first film is the <strong>prototype</strong>. What began as a simple coverage became, after the emotion felt in the theatre, the template for the series: testimonies from organisers, audience and musicians, recurring music and an edit that builds a story. The title and black-and-white artwork treat the evening as heritage.',
            'It closes on the audience leaving the theatre, still singing: <strong>the concert is over, the song is not</strong>. It leads the series on likes (6.5% of views), comments (352) and shares (696).',
          ],
          quote: ['Key idea', 'The concert ends. The song doesn’t.'],
          url: 'https://vimeo.com/1068577436?share=copy',
        },
        {
          tab: 'Vol. 2 · Beyond the First Note',
          image: '/assets/aistudio/bbb_fe680688.webp',
          hideOverlayTitle: true,
          gradient: 'radial-gradient(circle at 50% 40%, #6e261f, #121417 80%)',
          titleTop: 'CA',
          titleMain: 'CA Symphony · Vol. 2 · Beyond the First Note',
          tag: 'BEYOND THE FIRST NOTE',
          footerLabel: 'RED & BLACK · 6 SEPTEMBER 2025',
          stats: [
            ['Runtime', '8:38'],
            ['Views', '183.1K'],
            ['Likes', '8.9K'],
            ['Likes per view', '4.9%'],
            ['Comments', '236'],
            ['Shares', '430'],
          ],
          meta: [
            ['Edition', 'Vol. 2, 6 September 2025'],
            ['Venue', 'Oudhna Amphitheatre'],
            ['Closing shot', 'A few orchestra members singing, filmed after the concert and the audience’s departure.'],
          ],
          paragraphs: [
            'The second film asks <strong>what comes after a successful debut</strong>. The title answers that the concert is more than a first note, and the move to an open-air Roman amphitheatre widens the frame. At 8:38 it is marginally the longest of the three, with the most room for testimony.',
            'The closing interview was recorded after the concert, once the audience had left. When it ends, a few members of the orchestra start to sing: <strong>the musicians answer the audience in its own language</strong>. It has the highest view count (183.1K) and a like rate of 4.9%.',
          ],
          quote: ['Key idea', 'The musicians sing back.'],
          url: 'https://vimeo.com/1245814736?share=copy',
        },
        {
          tab: 'Vol. 3 · Crescendo',
          image: '/assets/aistudio/2198907112-cbfe09243d44cc44bb6f0246c0a8659a112ea4b4c1c3d1a096962f4d54d49437-d_1920x1080_a9a0ec0b.webp',
          hideOverlayTitle: true,
          gradient: 'radial-gradient(circle at 50% 40%, #8e1e18, #121417 80%)',
          titleTop: 'CA',
          titleMain: 'CA Symphony · Vol. 3 · Crescendo',
          tag: 'CRESCENDO',
          footerLabel: 'DEEP RED · 28 AUGUST 2026',
          stats: [
            ['Runtime', '8:37'],
            ['Views', '177.3K'],
            ['Likes', '11.3K'],
            ['Likes per view', '6.4%'],
            ['Comments', '109'],
            ['Shares', '288'],
          ],
          meta: [
            ['Edition', 'Vol. 3, 28 August 2026'],
            ['Venue', 'Roman Theatre of Carthage'],
            ['Closing shot', 'A near one-minute sequence shot of a pianist completely immersed in his playing, during the concert.'],
          ],
          paragraphs: [
            'The third film has the <strong>grandest setting</strong> of the three: the Roman Theatre of Carthage, with all its historical and artistic weight. The title borrows the musical term for a gradual rise in intensity, and the tagline, <em>Remember. Believe. Belong.</em>, states the values the series carries.',
            'Where the first two films end after the concert, this one ends <strong>inside it</strong>: an almost one-minute sequence shot of a pianist absorbed in his playing. No cut, real time, and a last act of trust in the viewer’s attention. Its like rate (6.4%) is close to the first film’s.',
          ],
          quote: ['Key idea', 'One uncut minute inside the music.'],
          url: 'https://vimeo.com/1240433797?share=copy',
        },
      ],
    },
    sections: [
      {
        heading: 'Three editions, three historic settings',
        lead: 'From an indoor municipal theatre to a Roman-era amphitheatre and the historic stage of Carthage.',
        type: 'list',
        items: [
          ['Vol. 1 · 18 March 2025 · Municipal Theatre of Tunis', 'An indoor municipal theatre. The edition that revealed the emotional power of the project, and the reason the coverage became a series.'],
          ['Vol. 2 · 6 September 2025 · Oudhna Amphitheatre', 'The concert moves outdoors, into a Roman-era amphitheatre, and the film follows with a wider frame.'],
          ['Vol. 3 · 28 August 2026 · Roman Theatre of Carthage', 'The grandest setting of the three, given the historical and artistic weight of the Carthage site.'],
        ],
      },
      {
        heading: 'Core philosophy',
        type: 'cards',
        highlightFirst: true,
        items: [
          ['The mini-documentary as a digital asset.', 'At 6:46 to 8:38, longer than a typical social recap, each film still reached about 180K views.', 'The thesis'],
          ['Narrative over summary', 'A story replaces a recap: the film builds meaning instead of chaining attractive shots.'],
          ['Authenticity and emotion', 'Spontaneous reactions and quiet exchanges give a human dimension that cannot be staged. An emotion is remembered before information.'],
          ['People first', 'Organisers, musicians, volunteers and audience become the protagonists, and the concert gains an identity.'],
          ['Credibility', 'A documentary approach earns more trust than an advertising film: it shows reality, not a staged version.'],
          ['A durable asset', 'A promo ages fast. A film built on stories and values stays relevant for years, can be reshared, and explains the why behind the cause.'],
        ],
      },
      {
        heading: 'The documentary toolkit',
        lead: 'The techniques borrowed from documentary and adapted to a concert.',
        type: 'list',
        items: [
          ['Behind the scenes', 'The preparation and the work behind the evening.'],
          ['Short, natural interviews', 'Organisers, musicians and audience speak in their own words.'],
          ['Interactions', 'Exchanges between participants matter as much as the performance.'],
          ['Details', 'Hands, glances, objects and surroundings carry what wide shots cannot.'],
          ['Voice', 'Narration comes from the testimonies, or from a voice-over.'],
          ['Progressive edit', 'The montage builds meaning step by step instead of listing the best moments.'],
          ['Real time', 'An uninterrupted take of almost a minute in Vol. 3: duration used as emotion.'],
        ],
      },
      {
        heading: 'One grammar, three films',
        lead: 'The same editing language runs through the series, so each edition reads as a chapter of one work rather than a standalone video.',
        type: 'cards',
        items: [
          ['One editing style', 'Identical in the three films: the same pacing, the same treatment of testimony and silence.'],
          ['Many voices', 'Short interviews with organisers, audience and musicians in every episode.'],
          ['A sonic signature', 'A few background tracks return in all three films and make the series recognisable within seconds.'],
          ['A constant lockup', 'The same title mark and framed episode tag on each thumbnail, with only the colour changing.'],
        ],
      },
      {
        heading: 'Visual identity: one lockup, three temperatures',
        lead: 'A serif “CA” mark, SYMPHONY in condensed capitals and the episode title in a framed tag stay constant while the colour rises, like a crescendo.',
        type: 'cards',
        items: [
          ['Black & White · Vol. 1', 'A high-angle monochrome view of the theatre. It reads like an archival photograph: the evening is already heritage.', 'The Harmony of History'],
          ['Red & Black · Vol. 2', 'A tilted aerial view with a radial blur around the audience: the people are the landscape.', 'Beyond the First Note'],
          ['Deep Red · Vol. 3', 'Smoke, flares and a supporter raising a flag: the most saturated image of the series, with the line “Remember. Believe. Belong.”', 'Crescendo'],
        ],
      },
      {
        heading: 'The closing shot',
        lead: '<strong>Each film ends on a human moment, not on the final applause.</strong>',
        type: 'list',
        items: [
          ['Episode 1', 'The audience leaving the theatre, singing.'],
          ['Episode 2', 'A few members of the orchestra singing, filmed after the closing interview, once the concert was over and the audience had gone.'],
          ['Episode 3', 'A sequence shot of almost one minute: a pianist completely immersed in his playing, during the concert.'],
        ],
        afterNote: '<strong>Reading the three endings:</strong> From the many to the one — an audience singing as it leaves, a few musicians singing in an empty venue, a single pianist lost in his instrument. The scale narrows while the intensity rises, and the series moves from reporting an evening to portraying people.',
      },
      {
        heading: 'Performance',
        lead: 'Figures supplied for the three films. Platform and date of measurement are not specified.',
        type: 'bars',
        rowLabels: ['EP.1', 'EP.2', 'EP.3'],
        items: PERFORMANCE_BARS,
        afterNote: '<strong>Combined:</strong> About 24 minutes of film, 540K views, 31.8K likes, 1,414 shares and 697 comments. <strong>Stable reach:</strong> Views stay within about 3% of each other, whatever the runtime or the venue. <strong>Strongest reaction:</strong> Vol. 1 leads on likes per view, comments and shares; Vol. 3 follows closely on likes.',
      },
      {
        heading: 'Audience reactions',
        lead: 'A selection of 20 supporter comments under the films on Facebook.',
        type: 'cards',
        items: [
          ['The craft', 'Editing, shots and quality are named in comment after comment.'],
          ['The emotion', 'Belonging, history and love of the club.'],
          ['The ask', 'One viewer asks Netflix for a documentary on Club Africain.'],
        ],
      },
      {
        heading: 'What the project shows',
        lead: 'Principles for rethinking event coverage.',
        type: 'list',
        items: [
          ['Cover the people', 'Organisers, musicians and audience carry the story, not only the programme.'],
          ['Keep one grammar', 'Same editing, recurring music and lockup make a series instead of isolated videos.'],
          ['End on a human moment', 'The last shot carries the memory: an audience singing, musicians singing, a pianist lost in his playing.'],
          ['Let the venue speak', 'A municipal theatre, a Roman amphitheatre and the Roman Theatre of Carthage each bring their own weight.'],
          ['Build assets, not posts', 'Three films, 24 minutes of story, still relevant long after the concerts.'],
        ],
      },
      {
        heading: 'Credits',
        lead: 'CA Symphony is organised by Socios Clubiste with the participation of the Les Solistes Philharmonic Orchestra.',
        type: 'cards',
        items: [
          ['Production', 'Lefri9i Play'],
          ['Client', 'Club Africain & Socios Clubiste'],
          ['Editor', 'Ilyes Barbou'],
        ],
      },
    ],
    url: '/assets/aistudio/CA_Symphony_Rethinking_Event_Coverage_6129f40e.pdf',
    urlLabel: 'Open Full PDF (14 pages)',
  },
  {
    id: 'all4one',
    name: 'How Communities Become Stakeholders',
    cardSubtitle: 'Case Study: All4One',
    accent: '#ba956e',
    image: '/assets/aistudio/thumbnail_all4one_v3_800x600_477ed578.webp',
    kicker: 'Project Overview · A documentary-based social media campaign',
    headlineHtml: 'All4One:<br>A <em>documentary-based</em> social media campaign',
    tagline: 'Four vertical documentary capsules (9:16) launching Club Africain’s pioneering crowdfunding platform',
    meta: [
      ['Format · Genre', 'Four social media vertical capsules (9:16) · Branded documentary – testimonial series'],
      ['Creative Direction', 'Emotional storytelling through supporter identity and collective memory'],
      ['Production · Client · Director', 'Lefri9i Play · Club Africain · Ilyes Barbou'],
    ],
    intro: [
      '<strong>All4One is a pioneering crowdfunding platform created by Club Africain</strong> to empower its fanbase to directly fund the club’s strategic projects. Deeply rooted in supporter culture, the name is inspired by <strong>Curva Nord</strong> (the club’s Ultras community), composed of four distinct groups — symbolizing unity, solidarity, and the timeless motto: “All for one, one for all.”',
      '<strong>Strategic context:</strong> In modern football, where sporting success is forged in executive boardrooms and financial ecosystems just as much as on the pitch, Club Africain is making a decisive leap toward the digital economy. It is not merely an app — it represents a paradigm shift in sports management, moving away from short-term firefighting fixes toward structural institutionalization.',
      '<strong>Communication challenge:</strong> How do you ask an emotional community to behave like a stakeholder, <em>without sounding like a fundraising appeal?</em> Sports communication in Tunisia mostly speaks in the institution’s voice (match notices, press releases, sponsor visuals), while the club’s real strength lives in the language, rituals, jokes and memories of its supporters. All4One asks that public to participate, decide and contribute — which requires trust before it requires any marketing.',
    ],
    tiles: [
      ['4', 'Vertical capsules (9:16)'],
      ['2.38M', 'Instagram views'],
      ['1.78M', 'Facebook views'],
      ['4.16M', 'Views combined'],
    ],
    quote: ['The golden rule', 'The platform is never named during the story — it only appears at the end as a “face to face” invitation.'],
    chapters: {
      heading: 'The four capsules',
      lead: '<strong>4 capsules, 4 guests, 4 free talks.</strong> Four public figures with different careers, regions and ways of loving the club — two women and two men across comedy, journalism, theatre, and sport.',
      episodes: [
        {
          tab: 'Ep. 1 · Jihed Cherni',
          layout: 'portrait',
          hideOverlayTitle: true,
          image: '/assets/overviews/all4one-ep1.webp',
          gradient: 'radial-gradient(circle at 50% 35%, #4a433b, #121417 85%)',
          titleMain: 'JIHED CHERNI',
          tag: 'HUMOUR · BLACK SWEATSHIRT',
          footerLabel: '2:44 · TUNISIAN ACTOR',
          stats: [
            ['Duration', '2:44'],
            ['Instagram', '643K views'],
            ['Facebook', '631K views'],
            ['Combined', '1.27M views'],
          ],
          meta: [
            ['Guest', 'Jihed Cherni, Tunisian Actor'],
            ['Subject', 'Memories between El Menzah and Rades stadiums'],
            ['Angle & Costume', 'Humour · Nostalgia for the stands · Black sweatshirt'],
          ],
          paragraphs: [
            '<strong>Humour is the entry point.</strong> The stadium is presented as a lost place that a whole generation shares, so nostalgia becomes shared geography rather than private sentiment.',
            'The two buzz lines show what the format can produce when a guest is free: quotable, repeatable lines that travel on their own. The second one is a wink at self-censorship, which gives the episode its tone of complicity with the viewer.',
            'In the series, Jihed opens the sequence and sets the register: <strong>light, popular and accessible</strong>.',
          ],
          quote: ['Editorial role', 'Opens the sequence with warmth, humour, and complicity with the viewer.'],
          url: 'https://www.instagram.com/p/DVzLTskCEcF/?hl=fr',
          watchLabel: 'Watch Video',
        },
        {
          tab: 'Ep. 2 · Zeineb Melki',
          layout: 'portrait',
          hideOverlayTitle: true,
          image: '/assets/overviews/all4one-ep2.webp',
          gradient: 'radial-gradient(circle at 50% 35%, #2b3545, #121417 85%)',
          titleMain: 'ZEINEB MELKI',
          tag: 'FAMILY · MIDNIGHT BLUE',
          footerLabel: '6:15 · TUNISIAN JOURNALIST',
          stats: [
            ['Duration', '6:15'],
            ['Instagram', '359K views'],
            ['Facebook', '342K views'],
            ['Combined', '701K views'],
          ],
          meta: [
            ['Guest', 'Zeineb Melki, Tunisian Journalist'],
            ['Subject', 'Passion origins & family memories'],
            ['Angle & Costume', 'Family · History · Midnight blue sweatshirt'],
          ],
          paragraphs: [
            '<strong>This is the emotional and familial anchor of the series.</strong> Through her uncle and the matchday ritual, the episode shows how a club is passed on inside a household, before it is ever lived in a stadium.',
            'It also gives a woman’s view of a culture that is often coded as male, in which the club is felt through home, the memories of the family, and a long red-and-white road. As a journalist, Zeineb brings a measured, credible voice, which suits a platform built on transparency.',
          ],
          quote: ['Editorial role', 'Anchors family transmission and journalistic credibility at the heart of the campaign.'],
          url: 'https://www.instagram.com/p/DWD0Tt-CBeV/?hl=fr',
          watchLabel: 'Watch Video',
        },
        {
          tab: 'Ep. 3 · Makrem',
          layout: 'portrait',
          hideOverlayTitle: true,
          image: '/assets/overviews/all4one-ep3.webp',
          gradient: 'radial-gradient(circle at 50% 35%, #6b4e34, #121417 85%)',
          titleMain: 'MAKREM',
          tag: 'HERITAGE · RED SWEATSHIRT',
          footerLabel: '3:29 · SUDANESE GOALKEEPER',
          stats: [
            ['Duration', '3:29'],
            ['Instagram', '376K views'],
            ['Facebook', '404K views'],
            ['Combined', '780K views'],
          ],
          meta: [
            ['Guest', 'Makrem, Sudanese Goalkeeper'],
            ['Subject', 'A Tunisian-Sudanese love story'],
            ['Angle & Costume', 'The Club Africain’s popularity abroad · Red sweatshirt'],
          ],
          paragraphs: [
            '<strong>The capsule widens the frame from Tunisia to the whole region</strong> and shows that the community is not bound by a passport. The key idea is inheritance becoming responsibility: what a father passed on turns over time into a trust the son carries. That idea is close to the logic of All4One, where belonging is expressed through contribution.',
            'It also brings a different face to the series: an outsider who is fully inside. His caption ends on the most participatory line of the four, handing the story to the viewer.',
          ],
          quote: ['Editorial role', 'Turns inherited passion into shared responsibility and belonging through contribution.'],
          url: 'https://www.instagram.com/p/DW9pAzJiEQ-/?hl=fr',
          watchLabel: 'Watch Video',
        },
        {
          tab: 'Ep. 4 · Ibaa Hamli',
          layout: 'portrait',
          hideOverlayTitle: true,
          image: '/assets/overviews/all4one-ep4.webp',
          gradient: 'radial-gradient(circle at 50% 35%, #5c5349, #121417 85%)',
          titleMain: 'IBAA HAMLI',
          tag: 'CHOICE · WHITE SWEATSHIRT',
          footerLabel: '3:06 · TUNISIAN ACTRESS',
          stats: [
            ['Duration', '3:06'],
            ['Instagram', '999K views'],
            ['Facebook', '403K views'],
            ['Combined', '1.40M views'],
          ],
          meta: [
            ['Guest', 'Ibaa Hamli, Tunisian Actress'],
            ['Subject', 'Where theatre and sport meet the passion of the crowd'],
            ['Angle & Costume', 'The female version of the club · White sweatshirt'],
          ],
          paragraphs: [
            '<strong>The closing capsule moves from inheritance to choice, which is the philosophical heart of the series.</strong> Her love began at home, during the match and a jersey worn before she understood football, and became a conscious decision renewed every day. That is exactly the relationship All4One wants: not a one-off donation but a continuing commitment.',
            'Her theatre background adds a second reading, with the stadium as a stage and the crowd as an audience in ecstasy. As the guest with the largest Instagram following, she gives the series its widest closing reach (999K views).',
          ],
          quote: ['Editorial role', 'Closes on conscious, continuing commitment rather than a one-off donation.'],
          url: 'https://www.instagram.com/p/DYO6jIOIj2c/?hl=fr',
          watchLabel: 'Watch Video',
        },
      ],
    },
    sections: [
      {
        heading: 'The new governance philosophy',
        lead: 'Club Africain’s leap toward the digital economy — moving away from short-term firefighting fixes toward structural institutionalization.',
        type: 'cards',
        highlightFirst: true,
        items: [
          ['The club belongs to its supporters', 'Empowering fans directly as institutional stakeholders rather than passive spectators.', 'Core principle'],
          ['Its decisions belong to them', 'Building trust before asking supporters to participate, decide, or contribute.'],
          ['Funding is rooted in its base', 'Channeling collective passion into transparent, community-backed strategic projects.'],
          ['Future is built through data & transparency', 'Long-term digital infrastructure expressed through authentic human stories.'],
        ],
      },
      {
        heading: 'Four tensions shape the creative answer',
        lead: 'The response is to let supporters speak first, and to reveal the platform only once the audience has been moved.',
        type: 'cards',
        items: [
          ['Institution vs. Tribune', 'An official tone would feel distant. It must sound like the stands.'],
          ['Product vs. Emotion', 'A digital platform is abstract. Memories & places are not.'],
          ['Ask vs. Invitation', 'Money requests trigger scepticism. A story ending with an invitation doesn’t.'],
          ['Script vs. Spontaneity', 'Scripted feels fake. Unfiltered improvisation keeps it real.'],
        ],
      },
      {
        heading: 'The concept',
        lead: '4 capsules, 4 guests, 4 free talks: the number in the project’s name becomes the structure of the campaign.',
        type: 'cards',
        items: [
          ['4 Guests', 'Four public figures with different careers, regions and ways of loving the club.'],
          ['4 Free Talks', 'A script written in advance as a skeleton, with real room for improvisation.'],
          ['9:16 Reels', 'Vertical films designed natively for social feeds and intimate viewing.'],
          ['The Golden Rule', 'The platform is never named during the story — it only appears at the end as a “face to face” invitation.'],
        ],
        afterNote: 'This choice creates a stronger emotional impact because the platform is not introduced as a product, but revealed as the continuation of everything that has been shared. <strong>Each episode inverts the usual advertising order:</strong> instead of brand → proof → emotion, it runs <strong>emotion → recognition → brand</strong>.',
      },
      {
        heading: 'Narrative structure',
        lead: 'Five deliberate beats moving every episode from intimate confession to direct invitation.',
        type: 'list',
        items: [
          ['Cold open: the clapperboard in frame', 'A clap filmed inside the shot signals that this is a real moment, not a produced message. It breaks the fourth wall, makes the viewer feel present in the room, and works as a series signature.'],
          ['Testimony: guided improvisation', 'The written script acts as a skeleton, while the guest’s own voice does the work. Each story is anchored in something concrete. Specific details are what make a personal memory feel universal to other supporters.'],
          ['Escalation: from “I” to “We”', 'Every story widens from the individual to the family, then to the club and the community. By the time the guest speaks about the collective, the audience is already inside it.'],
          ['The turn: from past to present', 'The pivot moves nostalgia into responsibility: a memory becomes “a trust”, a flag to be carried, a story still being written. It is the moment the viewer asks “and now?”.'],
          ['Reveal and call to action', 'Only now is All4One spoken aloud. Visually, the guest breaks the conversational plane of the main front-facing lens and turns directly toward the handheld profile camera, locking eyes with the lens.'],
        ],
      },
      {
        heading: 'Objectives',
        lead: 'Three sequential goals turning shared emotion into a light, authentic first step.',
        type: 'cards',
        items: [
          ['Connect', 'Rebuild an emotional link by reminding supporters of an experience that can only be lived together. Success is a viewer who recognises a piece of their own story in a guest’s.'],
          ['Transmit', 'Give younger supporters access to an atmosphere they may never have known, such as the old stadium or matchdays with family. The guests act as living archives.'],
          ['Mobilise', 'Turn the emotion into a first action. The call to action is deliberately light: join, look, take part.'],
        ],
      },
      {
        heading: 'Tone',
        lead: 'Four editorial guardrails keeping every episode human and free of institutional jargon.',
        type: 'cards',
        items: [
          ['Authentic', 'Free talk and handheld camera over polished delivery. Guests speak in their own register.'],
          ['Nostalgic', 'Memory is always tied to people and places. Nostalgia is the way in, not the destination.'],
          ['Accessible', 'No jargon, no financial vocabulary before the end.'],
          ['Personal touches', 'Each guest keeps their own signature.'],
        ],
      },
      {
        heading: 'Impact',
        lead: 'Immediate visibility paired with a lasting foundation for participatory club governance.',
        type: 'cards',
        items: [
          ['Short-term', 'Stronger supporter engagement and immediate visibility for All4One, turning collective nostalgia into concrete mobilization.'],
          ['Long-term', 'A popular identity for the club expressed by its own people, establishing the first proof that emotion can be converted into active, participatory governance.'],
        ],
      },
      {
        heading: 'Visual identity',
        lead: 'A coherent visual grammar inspired directly by tribune banners and stand inscriptions.',
        type: 'cards',
        items: [
          ['Colour palette', 'Club Red, White, Black, and Midnight Blue.'],
          ['Backdrop', 'The “ALL4ONE” tile wall in red and white repeated like a banner.'],
          ['Lettering', 'Rounded Arabic display type, white with a red outline, recalling stand inscriptions.'],
          ['Thumbnail layout', 'Guest name small, episode title large, platform address at the bottom, over a full-frame portrait.'],
        ],
      },
      {
        heading: 'Production setup',
        lead: 'A stripped-back, intimate dual-camera studio designed to let testimony breathe.',
        type: 'list',
        items: [
          ['Set', 'A simple, intimate studio. Behind the guest, a wall of repeating All4One tiles, built like a press-conference backdrop and read like a stand banner. The brand is visible throughout, but never spoken.'],
          ['Staging', 'A single chair, no props. The guest sits in a confessional style position, with a lavalier microphone clipped to the collar (visible in the frames) for close, warm sound.'],
          ['Camera A', 'Locked-off, frontal. It gives stability, eye contact and a sense of formal testimony, and acts as the anchor of the edit.'],
          ['Camera B', 'Handheld, near profile. It brings movement, breath and a spontaneous, stand-level energy, and gives the editor a second angle to cut to.'],
          ['Costume', 'Each guest wears a sweatshirt from Lefri9i Brand collection, carrying the club crest and “Clubiste”. The costume does three jobs: it keeps the shot in club identity, colour-codes each episode, and places the brand collection naturally in the frame.'],
        ],
      },
      {
        heading: 'Audiences',
        lead: 'Each guest opened a different community — making the series a distribution channel as well as content.',
        type: 'bars',
        rowLabels: ['Ibaa Hamli', 'Jihed Cherni', 'Makrem', 'Zeineb Melki'],
        items: [
          ['Instagram Views', [999, 643, 376, 359], ['999K', '643K', '376K', '359K']],
          ['Facebook Views', [403, 631, 404, 342], ['403K', '631K', '404K', '342K']],
          ['Combined Reach', [1402, 1274, 780, 701], ['1.40M', '1.27M', '780K', '701K']],
        ],
        afterNote: '<strong>4.16M views combined</strong> (2.38M on Instagram + 1.78M on Facebook). One chain runs through all four stories: transmission, family, passion, sacrifice, and a love that is ultimately chosen. The casting brings <strong>two women and two men</strong>, four origins (<strong>Tunis, Kairouan, Mahdia, Sudan</strong>) and four fields: comedy, journalism, theatre, sport — turning the series into a portrait of a community of supporters, not a single voice.',
      },
      {
        heading: 'Credits',
        type: 'cards',
        items: [
          ['Production', 'Lefri9i Play'],
          ['Client', 'Club Africain'],
          ['Director', 'Ilyes Barbou'],
        ],
      },
    ],
    url: '/assets/aistudio/ALL40NE_AN_Interview__DOCUMENTARY_BASED_SOCIAL_MEDIA_CAMPAIGN_c25305ee.pdf',
    urlLabel: 'Open Full PDF (14 pages)',
  },
  {
    id: 'digital-explosion',
    name: 'Turning Sports Glory Into Digital Explosion',
    cardSubtitle: "Case Study: CA's 14th Championship Title",
    accent: '#ba956e',
    image: '/assets/aistudio/digital_0f912a11.webp',
    kicker: 'Project Overview · Turning sports glory into digital explosion',
    headlineHtml: 'Turning Sports <em>Glory</em><br>Into Digital Explosion',
    tagline: 'Transforming Club Africain’s decisive Derby victory and 14th championship title into a 72-hour multi-community digital experience',
    meta: [
      ['Context · Account', 'Derby turning point to title · @clubafricain_officiel'],
      ['Production Cycle', '24/7 real-time workflow over 72 hours · 26 posts in ≈ 24 hours'],
      ['Client · Role', 'Club Africain · Head of Production & Creative Direction'],
    ],
    intro: [
      '<strong>The Derby was more than a match.</strong> It was the turning point that led Club Africain to its 14th championship title. The objective was to transform that victory into a sustained digital experience mobilizing multiple communities across Tunisia and the diaspora over several days.',
      '<strong>Colossal teamwork:</strong> Sustaining momentum required a 24/7 production cycle over 72 hours — uniting live capture, rapid ideation, post-production, and editorial writing within minutes of the final whistle, powering <strong>16 posts past 1 million views each</strong>.',
    ],
    tiles: [
      ['79.2M', 'Total views'],
      ['4.2M', 'Interactions'],
      ['+37,201', 'New followers (11 days)'],
      ['16', 'Posts over 1M+ views'],
    ],
    quote: ['The power of the supporters', 'A hyper-active ecosystem where supporters don’t just consume content — they actively amplify it into continuous, borderless 24/7 visibility.'],
    chapters: {
      heading: 'Inside the 72-hour digital campaign',
      lead: '<strong>Four stages from the final whistle to borderless organic momentum:</strong> Derby context, title-celebration growth, the 16-post viral wall, and the supporters who amplified every frame.',
      episodes: [
        {
          tab: '01 · Context & 72h War Room',
          image: '/assets/overviews/digital-explosion-derby.webp',
          gradient: 'radial-gradient(circle at 50% 40%, #4d2c32, #121417 85%)',
          titleTop: 'DERBY TURNING POINT',
          titleMain: '72H WAR ROOM',
          tag: '26 POSTS IN ≈ 24 HOURS',
          footerLabel: 'LIVE CAPTURE · IDEATION · EDIT · COPY',
          stats: [
            ['Cycle', '72h nonstop'],
            ['Burst Output', '26 posts'],
            ['Burst Window', '≈ 24 hours'],
            ['Title', '#14'],
          ],
          meta: [
            ['The Match', 'The decisive 0×1 Derby victory that tipped the championship race'],
            ['Objective', 'Turn one match into a multi-day, multi-community digital experience'],
            ['Workflow', '24/7 relay: live capture, ideation, post-production, and editorial writing'],
          ],
          paragraphs: [
            '<strong>Speed without losing soul:</strong> Minutes after the final whistle, pitch-side footage, dressing-room reactions, and supporter humour moved straight from capture to editing to authentic tribune-voice captions.',
            '<strong>Visual storytelling identity:</strong> Pairing real match emotion with anime-inspired Club Africain illustrations and rivalry culture turned every upload into a collectible moment built for sharing.',
          ],
          quote: ['Editorial Objective', 'Transform the victory into a sustained digital experience that mobilizes multiple communities over several days.'],
        },
        {
          tab: '02 · 14th Title & Growth',
          image: '/assets/overviews/digital-explosion-title14.webp',
          gradient: 'radial-gradient(circle at 50% 40%, #6b4b32, #121417 85%)',
          titleTop: 'MAY 08 → MAY 19',
          titleMain: '475K → 512K',
          tag: '+37,201 NEW FOLLOWERS',
          footerLabel: '79.2M VIEWS · 4.2M INTERACTIONS',
          stats: [
            ['Total Views', '79.2M'],
            ['Interactions', '4.2M'],
            ['Start (May 08)', '475K'],
            ['Peak (May 19)', '512K'],
          ],
          meta: [
            ['Net Gain', '+37,201 new supporters in just 11 days (May 08 – May 19)'],
            ['Profile Snapshot', '@clubafricain_officiel · 4,835 publications · 512K followers · 106 following'],
            ['Reach Mix', '87.9% existing followers · 12.1% organic non-follower discovery'],
          ],
          paragraphs: [
            '<strong>Sustained compounding curve:</strong> Rather than spiking once and fading, follower growth climbed steadily across May 08, May 11, May 14, May 17, and May 19 as trophy #14 celebrations kept new waves arriving.',
            '<strong>Four balanced pillars:</strong> Real-time hype, rivalry & meme culture, global branding around foreign players, and emotional nostalgia anchored by club anthems kept momentum alive across every demographic.',
          ],
          quote: ['11-Day Surge', '37,201 net new supporters — earned organically without pausing the storytelling rhythm.'],
        },
        {
          tab: '03 · Top 16 Viral Grid',
          layout: 'portrait',
          image: '/assets/overviews/digital-explosion-grid.webp',
          gradient: 'radial-gradient(circle at 50% 35%, #2a3444, #121417 85%)',
          titleMain: 'TOP 16 · 1M+',
          tag: '27.1M VIEWS COMBINED',
          footerLabel: '16 POSTS · 1M+',
          stats: [
            ['#1 Peak Post', '3.67M'],
            ['#2 Post', '3.35M'],
            ['#3 Post', '3.30M'],
            ['#4 Final 0×1', '2.44M'],
          ],
          meta: [
            ['Top 16 Combined', '27,128,997 views — 34.3% of the entire 79.2M campaign'],
            ['Threshold Cleared', 'Every single post in the 4×4 grid crossed 1,000,000+ views'],
            ['Lowest in Top 16', '1,024,781 views (range: 1.02M to 3.67M)'],
          ],
          paragraphs: [
            '<strong>Repeatable virality, not one lucky post:</strong> Beyond the 3.67M dressing-room/mascot explosion and the 2.44M full-time Derby graphic (0×1), fourteen more Reels and photos cleared 1M+ views back-to-back.',
            '<strong>Balanced format wall:</strong> Behind-the-scenes clips (1.46M, 1.34M, 1.19M), match highlights (1.33M, 1.16M), rivalry memes (1.12M), and supporter celebrations (1.25M, 1.12M) all pulled massive organic scale.',
          ],
          quote: ['Grid Consistency', '16 consecutive hits past 1 million views — totaling 27.1M from the top grid alone.'],
        },
        {
          tab: '04 · Power of Supporters',
          image: '/assets/overviews/digital-explosion-tifo.webp',
          gradient: 'radial-gradient(circle at 50% 40%, #3d3f47, #121417 85%)',
          titleTop: 'TOTAL DOMINATION',
          titleMain: 'SUPPORTERS',
          tag: 'TUNISIA & DIASPORA',
          footerLabel: '“THEY WANTED US TO FALL · WE CRUSHED THEM ALL”',
          stats: [
            ['Reels Share', '40.4%'],
            ['Posts Share', '33.5%'],
            ['Stories Share', '26.1%'],
            ['Non-Followers', '12.1%'],
          ],
          meta: [
            ['Tifo Resonance', '“They wanted us to fall · We crushed them all · Total domination”'],
            ['Community Character', '“L’admin” became a beloved voice — praised directly in hundreds of comments'],
            ['Global Loop', 'Shared across Instagram, Facebook, WhatsApp groups, and the diaspora 24/7'],
          ],
          paragraphs: [
            '<strong>Fans turned the page into a movement:</strong> Comments turned into a celebration of the voice behind the account — from <em>“Admin homme du match”</em> and <em>“El admin lezmou boutoula wa7dou”</em> to <em>“0-5 lil admin”</em> and <em>“Mabrouk 3likom”</em>.',
            '<strong>Emotional saves & borderless reach:</strong> Stadium tifos and high-stakes title moments drove peak save and share rates, turning local stadium energy into continuous global visibility.',
          ],
          quote: ['Community Feedback Loop', 'Supporters don’t just watch the victory — they co-author it in every comment thread and private group.'],
        },
      ],
    },
    sections: [
      {
        heading: '4 pillars of content strategy',
        type: 'cards',
        highlightFirst: true,
        items: [
          ['Real-time hype', 'Capturing the raw energy within minutes of victory — shipping 26 posts in ≈ 24 hours.', '24/7 speed'],
          ['Rivalry & culture', 'Leveraging “clash” Reels and memes against rivals to stimulate high organic sharing rates.'],
          ['Global branding', 'Showcasing foreign players through the lens of their own cultures, broadening international appeal.'],
          ['Emotional anchor', 'Using club anthems and celebrations best-of to trigger deep-rooted belonging and nostalgia.'],
        ],
      },
      {
        heading: '72-hour production workflow',
        lead: 'Success required a nonstop creative newsroom operating around the clock from pitch-side capture to community amplification.',
        type: 'list',
        items: [
          ['Live capture', 'Immediate pitch-side, dressing-room, and supporter reaction footage secured during and right after the match.'],
          ['Ideation', 'Real-time creative angles calibrated to supporter humour, rivalry culture, and club heritage.'],
          ['Post-production', 'Fast-turnaround editing, colour, audio syncing, and native vertical/square packaging.'],
          ['Editorial writing', 'Authentic tribune-voice copywriting engineered to spark conversation and peer-to-peer sharing.'],
        ],
      },
      {
        heading: 'Format performance & organic reach split',
        lead: 'Reels drove the highest share of interactions, while 12.1% of total reach broke outside existing followers organically.',
        type: 'bars',
        rowLabels: ['Reels', 'Publications', 'Stories'],
        items: [
          ['Format Share (%)', [40.4, 33.5, 26.1], ['40.4%', '33.5%', '26.1%']],
        ],
        afterNote: '<strong>Audience reach split: 87.9% followers · 12.1% non-followers.</strong> Net gain of <strong>37,201 new supporters in 11 days</strong> (475K on May 08 → 512K on May 19).',
      },
      {
        heading: 'Top 4 viral peaks (from the 16-post 1M+ wall)',
        lead: 'Every post in the top 16 crossed 1 million views — contributing 27.13M views (34.3% of the 79.2M campaign total).',
        type: 'list',
        items: [
          ['#1 · 3,674,296 views', 'Masked mascot & players celebrating in the dressing room — peak viral explosion of the campaign.'],
          ['#2 · 3,354,753 views', 'Post-match celebration sequence capturing the raw emotion of players and staff.'],
          ['#3 · 3,302,372 views', 'High-intensity match moment filmed from the stadium curve and touchline.'],
          ['#4 · 2,435,711 views', 'Full-time “Fin du match · 0×1” Derby graphic — cementing the turning point to title #14.'],
        ],
      },
      {
        heading: 'Organic amplification drivers & fan voice',
        lead: 'Three tactical levers kept interactions surging across Instagram, Facebook, and private messaging.',
        type: 'cards',
        items: [
          ['Gag & Clash', 'Short-form videos using humorous voices and songs targeting rivals to encourage peer-to-peer sharing.'],
          ['Audio Trends', 'Syncing match highlights with trending regional songs to maximize algorithm placement on Reels and TikTok.'],
          ['Organic Push', 'Content built to travel through WhatsApp groups and DMs — earning comments like “Admin homme du match”, “El admin lezmou boutoula wa7dou”, and “0-5 lil admin”.'],
        ],
      },
    ],
    url: '/assets/aistudio/InstaCA_Mai2026_-_Copie_c557df2f.pdf',
    urlLabel: 'Open Original Presentation PDF (7 pages)',
  },
  {
    id: 'saber-yahki',
    name: 'Film Editing and the Psyche',
    cardSubtitle: 'Case Study: “Knots — Saber Yahki”',
    cardStats: [
      ['19 → 10', 'Min'],
      ['10+', 'Versions'],
      ['4:3', 'Format'],
    ],
    accent: '#ba956e',
    image: '/assets/aistudio/thumbnail_film_editing_psyche_800x600_7b3c6649.webp',
    kicker: 'Master’s Thesis · Editing · ESAC Gammarth',
    headlineHtml: 'Film Editing<br>and the <em>Psyche</em>',
    tagline: 'Case study: “Knots — Saber Yahki” — how editing develops a protagonist’s inner psychology across 17 documented pages, from solo script reading to a 10-minute non-linear final cut',
    meta: [
      ['Case Study · Film', '“Knots — Saber Yahki” · A film by Ghazi Arfaoui'],
      ['Institution · Program', 'ESAC · School of Audiovisual and Cinema, Gammarth · University of Carthage'],
      ['Presented By · Supervisors', 'Ilyès Barbou · Supervised by Houssem Boukef & Karim Hamouda (23/24)'],
    ],
    intro: [
      '<strong>Film creation is a complex alchemy:</strong> every element — narrative, visual, sound, or technical — contributes to the expression of a unique artistic vision. This thesis comes from my immersion in the editing of my graduation film, <em>“Saber Yahki”</em>. Beyond an academic exercise, it is the concrete result of months of work, reflection, and collaboration with classmates and supervisors — written in a reflective and pedagogical approach.',
      '<strong>The research questions:</strong> How does editing contribute to the development of the main character’s psychology? Which techniques are used, and what is their impact on the way the plot unfolds?',
    ],
    tiles: [
      ['19 → 10', 'Min assembly to final cut'],
      ['10+', 'Edit versions'],
      ['8', 'Sequences · 1 day'],
      ['4:3', 'Confined aspect ratio'],
    ],
    quote: ['Epigraph · Robert Bresson', '“I’d rather people feel a film before understanding it.”'],
    chapters: {
      heading: 'Two compartments · 12 chapters',
      lead: 'A master’s thesis in editing structured in two parts: <strong>Part I: The Editor’s Work</strong> (chapters 01–06) traces practical montage from script to locked timeline; <strong>Part II: Theory & Film Analysis</strong> (chapters 07–12) examines title design, non-linear structure, protagonist psychology, and spectator cognition.',
      episodes: [
        {
          tab: 'Part I · The Editor’s Work',
          layout: 'portrait',
          image: '/assets/aistudio/poster__knots_8027625d.webp',
          gradient: 'radial-gradient(circle at 50% 35%, #5c4b37, #121417 85%)',
          titleMain: 'SABER YAHKI',
          tag: 'CHAPTERS 01–06 · PRACTICAL WORK',
          footerLabel: '19 MIN LINEAR → 10 MIN FINAL CUT',
          stats: [
            ['First Assembly', '19 min'],
            ['Final Cut', '10 min'],
            ['Versions', '10+'],
            ['Sequences', '8'],
          ],
          meta: [
            ['01–03 · Script', 'Introduction, “third writing” study & solo reading'],
            ['04 · Pre-Shoot', 'Inter-departmental meeting aligning vision & axes'],
            ['05–06 · Edit Room', 'Rushes review, 19-min assembly & director iterations'],
          ],
          paragraphs: [
            '<strong>Chapters 01–04 — Preparing the cut:</strong> Starting from the research questions and Robert Bresson’s epigraph, the study frames editing as Emmanuelle Jay’s “third writing,” analyses the eight-sequence Tunisian-dialect script, and aligns shot axes, framings, and transitions with director Ghazi Arfaoui before the first camera rolls.',
            '<strong>Chapters 05–06 — Sculpting the film:</strong> All rushes were reviewed and logged into a 19-minute linear assembly (<code>Ours</code>) in DaVinci Resolve Studio 18.6. Through open dialogue and more than ten iterative versions, chronology dissolved into a cohesive, non-linear 10-minute final cut driven by one shared artistic vision.',
          ],
          quote: ['Editorial Principle · Emmanuelle Jay (2020)', 'The editing room is the place of the last arbitrations — the film’s “third and last writing.”'],
        },
        {
          tab: 'Part II · Title & Analysis',
          layout: 'landscape',
          hideOverlayTitle: true,
          image: '/assets/overviews/knots-title-ae.webp',
          gradient: 'radial-gradient(circle at 50% 40%, #6f5a43, #121417 85%)',
          titleTop: 'KNOTS',
          titleMain: 'TITLE & FILM ANALYSIS',
          tag: 'CHAPTERS 07–12 · THEORY',
          footerLabel: 'AFTER EFFECTS TITLE RIG · ANIMATIONTITRE.AEP',
          stats: [
            ['Poster Drafts', '4'],
            ['Rapid Dialogue', '6 cuts / 10s'],
            ['Aspect Ratio', '4:3'],
            ['Sources Cited', '9'],
          ],
          meta: [
            ['07 · Identity', 'Photoshop calligraphy & After Effects shoelace strokes'],
            ['08–09 · Grammar', 'Non-linear memory, close-ups, dialogic, rhythmic & metric'],
            ['10–12 · Synthesis', 'Viewer psychology, conclusion, credits & bibliography'],
          ],
          paragraphs: [
            '<strong>From identity to narrative architecture:</strong> Yellow signature typography built in Photoshop and animated in After Effects wraps lace-like strokes around the Arabic lettering, echoing Saber’s metaphor of psychological knots — paired with non-linear storytelling referencing <em>Memento</em>, <em>21 Grams</em>, <em>Pulp Fiction</em>, <em>Mulholland Drive</em>, and <em>Eternal Sunshine of the Spotless Mind</em>.',
            '<strong>From protagonist to viewer:</strong> Hand-to-face close-ups, dialogic therapy montage, a six-cut/ten-second anxious ringtone sequence, Godard-inspired jump cuts, and metric hallucination bursts culminate in a narrow 4:3 frame closing on a direct look to camera.',
          ],
          quote: ['Thesis Focus', 'Emotional resonance comes first — provoked by framing, timing, and cut before explanation.'],
        },
        {
          tab: 'Timelines · 19 → 10 min',
          layout: 'landscape',
          hideOverlayTitle: true,
          image: '/assets/overviews/knots-timeline-final.webp',
          gradient: 'radial-gradient(circle at 50% 40%, #4b3e30, #121417 85%)',
          titleMain: 'DAVINCI RESOLVE TIMELINE',
          tag: 'FINAL CUT · 10+ VERSIONS',
          footerLabel: 'DAVINCI RESOLVE STUDIO 18.6 · FINAL-CUT TIMELINE',
          stats: [
            ['Assembly Length', '19 min'],
            ['Final Length', '10 min'],
            ['Iterations', '10+'],
            ['Shared Vision', '1'],
          ],
          meta: [
            ['Software', 'DaVinci Resolve Studio 18.6'],
            ['Assembly Timeline', 'Ours · IN 01:00:00:00 – OUT 01:20:25:09'],
            ['Final Iteration', 'Premtg 5 V2 / SaberYahkiFinal · V.O PART 4.mp3'],
          ],
          paragraphs: [
            '<strong>From raw script order to emotional rhythm:</strong> The first chronological assembly exposed pacing flaws, inconsistencies, and narrative gaps. Pausing whenever there was risk of drifting from the initial vision allowed every subsequent version to tighten cuts, reorder scenes, and refine transitions.',
            '<strong>The locked timeline</strong> differs considerably from both the script’s linear order and the initial assembly — compressing nearly half the runtime while heightening psychological tension and narrative cohesion.',
          ],
          quote: ['Result', '19 → 10 minutes across 10+ versions, preserving one shared artistic vision.'],
        },
      ],
    },
    sections: [
      {
        heading: 'Table of contents',
        lead: 'Republic of Tunisia · University of Carthage · ESAC Gammarth — the complete 12-chapter structure of the thesis (pages 2–16, plus closing portfolio page 17).',
        type: 'cards',
        highlightFirst: true,
        items: [
          ['Part I · The Editor’s Work', '01 Introduction (p.3) · 02 Preliminary study: the third writing (p.4) · 03 The script and its technical breakdown (p.5) · 04 The inter-departmental meeting (p.6) · 05 From rushes to the first cut (p.7) · 06 Working with the director (p.8).', 'Chapters 01–06'],
          ['Part II · Theory & Film Analysis', '07 Title and poster: design and animation (p.9) · 08 A non-linear structure (p.10) · 09 Editing at the service of the protagonist (p.11–12) · 10 The viewer’s psychology (p.13) · 11 Conclusion (p.14) · 12 Credits, bibliography and sources (p.15–16).', 'Chapters 07–12'],
        ],
      },
      {
        heading: '02 · Preliminary study: the third writing',
        lead: '“A film that reaches the editing room is a first writing, the script, put to the test of reality, the shoot. Together they produce the raw material of editing: fragmented images delivered out of order. The editing room becomes a sanctuary where another film is built — neither quite the same nor fundamentally different: the place of the last arbitrations, the film’s ‘third and last writing.’” — <strong>Emmanuelle Jay, 2020</strong>',
        type: 'cards',
        items: [
          ['Synopsis', 'Fascinated by psychology, Saber, a young man, receives people in his garage for therapy sessions in exchange for psychotropic medication.'],
          ['The Protagonist', 'Saber, 25, holds a master’s in clinical psychology and lives in a middle-class neighbourhood in Tunisia. He has no ambition: he just wants to survive the day.'],
          ['The Form', 'A dramatic audiovisual diary with comic turns. A voice-over lets us hear every thought that gnaws at him.'],
          ['The Intention', 'Born from the director’s observation of a society that talks about everything except its psyche. Saber is a character people understand perfectly, and fear becoming.'],
        ],
      },
      {
        heading: '03–04 · Script, solo reading & inter-departmental meeting',
        lead: 'Because editing is intimately tied to story, fiction, and shooting reality, the workflow begins inside the script — then unites director and editor before the shoot to align intentions with techniques.',
        type: 'list',
        items: [
          ['The script (8 sequences)', 'Eight sequences, set mainly in a café and a garage, follow a single day in Saber’s life. His voice-over in Tunisian dialect carries his thoughts, and the soundscape is written into the script: alarms, television, phones, mobile games. For Isabelle Raynauld, an effective script should rest on the logic of editing, because it is built on arrangement and assembly.'],
          ['The first solo reading', 'Before the shoot or any meeting, reading slowly from the inside lets every page turn into images — “a first cut made of imagination.” It mapped where thoughts pile up versus where the film must breathe, separated inner world from surrounding noise, raised what to show or hold back, and sparked cinematic references (out-of-order memory, bare voice-over, time bent by emotion) brought into the first meeting.'],
          ['01 · A collective reading', 'Director and editor read the script together, to immerse themselves in the story, its nuances, and its narrative intentions.'],
          ['02 · Sequence-by-sequence breakdown', 'Camera angles, movements, and transitions examined carefully to reinforce the visual and emotional impact.'],
          ['03 · The editor’s proposals', 'Several shot axes and values, specific framings, and shot sequences proposed to energise the story and hold the viewer’s attention.'],
          ['04 · Editing types explored', 'Mapping which kinds of editing could be exploited in post-production to serve Saber’s psyche.'],
        ],
        afterNote: '<strong>The result:</strong> A coherent, harmonious vision of the project, artistic intentions aligned with techniques, and a common ground that made every later exchange fluid.',
      },
      {
        heading: '05–06 · From rushes to final cut',
        lead: 'Inside DaVinci Resolve Studio 18.6 — turning raw dailies into a 19-minute linear assembly, then reshaping chronology across more than ten collaborative versions.',
        type: 'list',
        items: [
          ['Reviewing the rushes', 'Watched all footage to identify the best takes and set aside unusable ones — spotting key moments, the most convincing performances, and the most effective camera angles, with detailed notes classifying material by scene relevance aligned with the director’s artistic vision.'],
          ['The first linear assembly (19 min)', 'Selected takes laid out in script order formed a 19-minute linear version (timeline “Ours”, IN 01:00:00:00 – OUT 01:20:25:09). Seen as a whole, it revealed flaws of rhythm, inconsistencies, and gaps in narration, showing exactly where to focus next.'],
          ['Working with the director (19 → 10 min)', 'An open dialogue kept alive throughout post-production to protect narrative coherence, solve problems quickly, and integrate feedback — pausing whenever we risked losing bearings and drifting from the initial vision. Over 10+ versions sculpted a final cut that differs considerably from the script’s linear order and the first assembly: 19 → 10 minutes, 10+ versions, 1 shared artistic vision.'],
        ],
        imageLayout: 'grid',
        images: [
          {
            src: '/assets/overviews/knots-timeline-linear.webp',
            alt: 'DaVinci Resolve Studio 18.6 screenshot of the 19-minute linear assembly timeline (Ours)',
            caption: 'The 19-minute linear assembly in the timeline (DaVinci Resolve Studio 18.6 · “Ours”)',
          },
          {
            src: '/assets/overviews/knots-timeline-final.webp',
            alt: 'DaVinci Resolve Studio 18.6 screenshot of the final-cut timeline (Premtg 5 V2 / SaberYahkiFinal)',
            caption: 'The final-cut timeline (DaVinci Resolve Studio 18.6 · “Premtg 5 V2” / “SaberYahkiFinal”)',
          },
        ],
      },
      {
        heading: '07 · Title & poster: design and animation',
        lead: 'Graphic design and animation at the service of the story — announcing the film’s central metaphor before the very first shot.',
        type: 'prose',
        items: [
          'The title sets the atmosphere and tone from the first seconds. We started from the visual style and typography that best fit the project’s aesthetic, built the title in <strong>Photoshop</strong> with <strong>yellow</strong> as its signature colour, then animated it in <strong>After Effects</strong> (<code>AnimationTitre.aep</code>, 1920×1080, 25 fps) so that lace-like strokes wind around the Arabic lettering, with dynamic movements and fluid transitions.',
          'The poster went through <strong>four proposals</strong>, all using the title’s typography for strong coherence and an immediate link between the two. The team chose the one that best reflects the film: a <strong>white shoelace on a dark ground</strong>.',
          'The lace is the film’s central image: in his voice-over, Saber likens psychological knots to the knots of shoelaces. Title and poster announce the theme before the first shot.',
        ],
        imageLayout: 'grid',
        images: [
          {
            src: '/assets/overviews/knots-title-ae.webp',
            alt: 'Adobe After Effects 2023 project AnimationTitre.aep animating the Knots / Saber Yahki title',
            caption: 'After Effects 2023 title animation composition (AnimationTitre.aep · 1920×1080 · 25 fps)',
          },
        ],
      },
      {
        heading: '08 · A non-linear structure',
        lead: 'Non-linear editing can simulate human perception and memory, and give access to a character’s thoughts and emotions (<strong>David Bordwell</strong>, as cited in the thesis). The structure of <em>“Saber Yahki”</em> resembles memory itself: events recalled out of order, shaped by their emotional weight.',
        type: 'cards',
        highlightFirst: true,
        items: [
          ['In Saber Yahki', 'Flashbacks, time jumps, and juxtaposed past and present mirror a fragmented mind: painful memories surface unexpectedly and past events keep shaping present acts.', 'Thesis Application'],
          ['Memento', 'A fragmented structure puts us inside the protagonist’s short-term memory loss and disorientation.'],
          ['21 Grams', 'Interwoven lives reveal emotional states gradually, around loss, guilt, and redemption.'],
          ['Pulp Fiction', 'A broken structure enriches characters through different viewpoints and timelines.'],
          ['Mulholland Drive', 'Blurred borders between reality and dream express subjectivity and psychological complexity.'],
          ['Eternal Sunshine of the Spotless Mind', 'Manipulated time and memory reveal hidden desires, fears, and regrets.'],
        ],
      },
      {
        heading: '09a · Close-ups & dialogic editing',
        lead: 'Editing at the service of the protagonist — anchoring Saber’s inner world from the opening seconds and turning therapy dialogues into projections of his own psyche.',
        type: 'prose',
        items: [
          '<strong>Close-ups:</strong> The film discovers Saber through a close-up of his hand, then the camera slides along his arm to his face. It plunges us into his inner world from the first seconds, and marks the moment he starts speaking in voice-over. Close-ups also link sequences, a technique familiar from <strong>David Lynch’s <em>Mulholland Drive</em></strong>.',
          '<strong>Dialogic editing:</strong> Conversation editing links lines and actions to build emotional and narrative connections, with roots in <strong>Bergman</strong> and <strong>Linklater</strong>, <strong>Eisenstein’s dialectical montage</strong>, and the <strong>Kuleshov effect</strong>. In the two therapy sessions, images answer each other: what we see is Saber’s projection, built from his patients’ words.',
        ],
        imageLayout: 'grid',
        images: [
          {
            src: '/assets/overviews/knots-closeups.webp',
            alt: 'Six close-up film stills from Saber Yahki illustrating inner subjectivity',
            caption: 'Close-ups — hand-to-face immersion and sequence linking',
          },
          {
            src: '/assets/overviews/knots-dialogic.webp',
            alt: 'Six film stills from the therapy and café sequences illustrating dialogic editing',
            caption: 'Dialogic editing — therapy sessions as Saber’s inner projections',
          },
        ],
      },
      {
        heading: '09b · Rhythm, jump cuts & metric editing',
        lead: 'Manipulating shot duration, continuity, and tempo to materialise anxiety, instability, and altered perception.',
        type: 'list',
        items: [
          ['Rhythmic editing (6 cuts / 10s)', 'Eisenstein sees rhythm as the engine of associations of ideas and emotions; Vertov’s kino-eye celebrates the energy of real life. When Saber hears a ringtone and the director wanted more intensity, a very dynamic shot/reverse-shot with another character was cut: six shot changes in ten seconds.'],
          ['Jump cuts', 'Born in the experiments of Godard and the New Wave, jump cuts break visual continuity by removing part of a shot. When Saber cannot find his medication, they express his psychological instability: a visual picture of a fragmented mind.'],
          ['Metric editing', 'After Eisenstein, the length of shots provokes specific emotional reactions. In the hallucination sequences, short, rapid shots interspersed with lines create confusion, strangeness, and a sense of temporal and spatial distortion.'],
        ],
        imageLayout: 'stack',
        images: [
          {
            src: '/assets/overviews/knots-rhythmic.webp',
            alt: 'Rhythmic editing strip showing six shot changes in ten seconds during the ringtone scene',
            caption: 'Rhythmic editing — 6 shot/reverse-shot changes in 10 seconds',
          },
          {
            src: '/assets/overviews/knots-jumpcuts.webp',
            alt: 'Jump cuts strip from the scene where Saber searches frantically for his medication',
            caption: 'Jump cuts — breaking visual continuity during Saber’s medication search',
          },
          {
            src: '/assets/overviews/knots-metric.webp',
            alt: 'Metric editing strip of rapid short shots from the hallucination sequence',
            caption: 'Metric editing — short rapid cuts creating temporal and spatial distortion',
          },
        ],
      },
      {
        heading: '10 · The viewer’s psychology',
        lead: '“I’d rather people feel a film before understanding it.” — Emotional resonance comes first, and it has to be provoked by techniques at every stage of the writing.',
        type: 'cards',
        items: [
          ['The 4:3 format', 'A narrower frame brings characters closer and makes space feel confined, reinforcing enclosure and isolation. Saber’s life, as his voice-over says, comes down to the café and his home.'],
          ['Rhythmic variability', 'Inspired by 21 Grams, the ebb and flow of the editing reflects Saber’s psychic state, aligns the viewer’s experience with his, and lets tension build and release on purpose.'],
          ['Cognitive engagement', 'A fragmented narrative asks viewers to rebuild the story themselves (Bordwell’s film cognition, as in Tenet or 21 Grams), turning passive spectators into active participants.'],
          ['The look to camera', 'In the final shot the actor looks into the lens and breaks the fourth wall, as Godard often did: a direct, introspective confrontation with the film’s themes.'],
        ],
        imageLayout: 'grid',
        images: [
          {
            src: '/assets/overviews/knots-closing-43.webp',
            alt: 'Final 4:3 shot of Saber looking directly into the camera lens',
            caption: 'The look to camera that closes the film, in 4:3',
          },
        ],
      },
      {
        heading: '11 · Conclusion',
        lead: 'A thorough exploration of film editing techniques, and a deep learning experience in the mechanisms of visual narration.',
        type: 'list',
        items: [
          ['Theory into practice', '“Saber Yahki” was the chance to apply acquired knowledge and explore the stakes of the editing process.'],
          ['Problems and decisions', 'Each phase, from initial planning to the final assembly, built the ability to solve complex problems and make strategic decisions that serve the film’s artistic vision.'],
          ['The viewer’s experience', 'Studying how editing choices shape emotion and perception brought a deeper sensitivity to how films communicate with their audience.'],
          ['Project skills', 'Project management, teamwork, and communication, in a creative environment where every stage of production has to be coordinated.'],
          ['A path forward', 'An enriching experience, personally and professionally, that strengthened a passion for cinema and prepared a career in the field.'],
        ],
      },
      {
        heading: '12a · Credits & academic supervision',
        lead: 'Complete crew credits from the thesis alongside academic supervision details.',
        type: 'cards',
        items: [
          ['Film & Starring', 'Saber Yahki, a film by Ghazi Arfaoui · Starring Nebras Azizi Khalfallah.'],
          ['Production & Executive Production', 'Produced by ESAC · Executive Production: Dorra Benjemaa, Samar Ben Amara.'],
          ['Screenplay & Assistant Director', 'Screenplay: Ghazi Arfaoui · Assistant Director: Hazar Abassi.'],
          ['Image & Sound', 'Director of Photography: Raed Frih · Sound Engineer: Sahby Ben El Ouafi (poster also credits Sound Designer Noureddine Bouhafs).'],
          ['Continuity, Set & Post-Production', 'Script Supervisor: Refki Ayach · Set Designer: Sarra Ben Hamouda · Editor: Ilyès Barbou · Colorist: Abdeslem Trabelsi.'],
          ['The Thesis', 'Film Editing and the Psyche, case study “Knots — Saber Yahki”, by Ilyès Barbou. Master’s in Editing, ESAC Gammarth, University of Carthage, 23/24. Supervised by Houssem Boukef & Karim Hamouda.'],
        ],
      },
      {
        heading: '12b · Bibliography & sources',
        lead: 'Academic literature, technical standards, interviews, films, filmmakers, and visual sources cited in the master’s thesis.',
        type: 'list',
        items: [
          ['Jay, Emmanuelle (2020)', 'Le montage : la troisième écriture du film. Armand Colin. (cairn.info/le-montage--9782200627218.htm)'],
          ['Raynauld, Isabelle (2019)', 'Lire et écrire un scénario : fiction, documentaire et nouveaux médias, in Scénarisation et principes du montage. Armand Colin. (cairn.info/lire-et-ecrire-un-scenario--9782200617707-page-83.htm)'],
          ['Bordwell, David (2008)', 'Poetics of Cinema. Routledge. (davidbordwell.net/books/poetics.php)'],
          ['Wood, Jason (2007)', '21 Grams. British Film Institute. (dialnet.unirioja.es/servlet/articulo?codigo=3269322)'],
          ['AAF Association, Inc. (2004)', 'AAF: Advanced Authoring Format. Library of Congress. (loc.gov/preservation/digital/formats/fdd/fdd000004.shtml)'],
          ['Watkinson, John (2012)', 'The MPEG Handbook. Focal Press. (archive.org/details/mpeghandbookmpeg0000watk)'],
          ['Interview · Robert Bresson', 'Extract of Robert Bresson’s interview. (facebook.com/watch/?v=747724559020012)'],
          ['Films & filmmakers cited', 'Memento, 21 Grams, Pulp Fiction, Mulholland Drive, Eternal Sunshine of the Spotless Mind, Tenet; Bergman, Linklater, Eisenstein, Vertov, Godard, Lynch.'],
          ['Illustrations', 'Film stills, title card, poster, and editing screenshots from “Saber Yahki” and its editing project; adapted from the master’s thesis.'],
        ],
      },
    ],
    url: '/assets/aistudio/Film_Editing_and_Psyche_-_Case_Study_4f993ea9.pdf',
    urlLabel: 'Open Full PDF (17 pages)',
  },
  {
    id: 'cout-invisible-du-chaos',
    name: 'The Invisible Cost of Chaos',
    cardSubtitle: 'Systemic Challenges of Audiovisual Archiving in Tunisia',
    cardStats: [
      ['5 Seasons', 'Structured archive built'],
    ],
    accent: '#ba956e',
    image: '/assets/aistudio/thumbnail_invisible_cost_of_chaos_800x600_76df58b8.webp',
    heroImage: '/assets/aistudio/8fa66c41-8a7d-4e8e-9fe1-bbc7ffe1e1df_714a223e.webp',
    kicker: 'Article · Audiovisual Archiving & MAM',
    headlineHtml:
      'The Invisible Cost of <em>Chaos</em>:<br>Systemic Challenges of Audiovisual Archiving in Tunisia',
    compactHeadline: true,
    tagline:
      'Why documentary chaos is not a technical inevitability — it is a methodological failure that amputates institutions of their memory, narrative sovereignty, and economic value.',
    meta: [
      ['Author', 'Ilyès Barbou'],
      ['Published', 'June 2026'],
      ['Field Case · Focus', 'Club Africain · Media Asset Management (MAM)'],
    ],
    intro: [
      '<strong>We talk a great deal about content production, editing, and digital communication strategy — yet very little about archiving.</strong> Still, it is often that invisible link that determines whether an institution possesses a memory… or not.',
      'Documentary chaos is not a technical inevitability. It is a methodological failure that amputates institutions of their memory and their economic value.',
    ],
    tiles: [
      ['5 Seasons', 'Structured archive built'],
      ['Feb 2010', 'CA TV YouTube launch'],
      ['3 Barriers', 'Systemic pathologies'],
      ['3 Stakes', 'Strategic failures'],
    ],
    quote: [
      'Closing reflection',
      'In a world where everything is content, preserving properly is already a form of creation.',
    ],
    sections: [
      {
        heading: 'I. Informational Chaos Theory: A Case Study',
        lead: 'From physical entropy to the field reality discovered inside Tunisia’s pioneering football YouTube club.',
        type: 'prose',
        items: [
          'In physics, entropy measures the degree of disorder in a system. In Media Asset Management (MAM), entropy is the natural force that destroys information in the absence of systemic rigor.',
          'When I joined <strong>Club Africain</strong> (the first Tunisian club to launch its own YouTube channel, “CA TV,” in February 2010) as official editor, I tried to access video and photo archives prior to 2021. There was almost nothing. Not because nothing had been filmed, but because nothing had been preserved, classified, or designed to last. What I found from an earlier half-season was scattered across a workstation, with no clear naming convention and no filing logic — material that existed, yet was already effectively lost.',
          'This was not an isolated case; it was the symptom of an era where chaos took over — highlighting a recurring syndrome: <strong>the illusion of memory</strong>. We assume we own an image or piece of information because it sits on a hard drive or in an archive box, yet an unfindable or misnamed file is statistically equivalent to a deleted one.',
        ],
        afterNote: '<strong>Field observation:</strong> An unfindable or misnamed file is statistically equivalent to a deleted file.',
      },
      {
        heading: 'Four Key Concepts Coined in the Article',
        lead: 'Distilling the vocabulary introduced to diagnose institutional memory loss in Media Asset Management.',
        type: 'cards',
        items: [
          [
            'MAM Entropy',
            'The natural force that degrades and destroys audiovisual information whenever systemic rigor and clear classification are absent.',
          ],
          [
            'The Illusion of Memory',
            'Believing an image is preserved simply because it sits on a hard drive or inside a box — even when it can no longer be located.',
          ],
          [
            'First-Broadcaster Complex',
            'Burning permanent third-party logos or names onto archival footage to claim exclusive ownership, corrupting the original signal.',
          ],
          [
            'The Silent File',
            'A video stripped of date, location, protagonists, and rights metadata — treated as post-production waste rather than reusable data.',
          ],
        ],
      },
      {
        heading: 'II. Pathologies of Archiving: The Three Barriers',
        lead: 'Attempting to rebuild visual memory — which today allows us to maintain five consecutive seasons of structured archives — runs into three systemic pathologies specific to the Tunisian context:',
        type: 'list',
        items: [
          [
            'Administrative obsolescence and friction cost',
            'Trying to recover historical footage or iconic matches in Tunisia turns into pure bureaucracy. Between delayed official requests, endless paperwork, in-person back-and-forth, and unanswered calls, the system is built to discourage the best intentions. By locking down access, entire chapters of our sporting history are condemned to fade away.',
          ],
          [
            'The authenticity crisis and aggressive watermarking',
            'A major sociological and legal phenomenon undermines recovery: third parties permanently burning names or logos onto archive footage. It is an illegitimate appropriation of authorship. By altering the original video signal to claim exclusive ownership — the “first-broadcaster complex” — these actors destroy the purity of raw material and complicate analysis of the source infrastructure.',
          ],
          [
            'Contempt for metadata (the silent file)',
            'A video without metadata (date, location, protagonists, rights) is a dead file. In Tunisia, the lack of training in information sciences means raw footage is treated as post-production waste rather than reusable primary data.',
          ],
        ],
      },
      {
        heading: 'III. What Is at Stake: Why Missing Archives Are a Strategic Failure',
        lead: 'Beyond preservation, weak archiving quietly erodes institutional value, historical authority, and day-to-day creative focus.',
        type: 'cards',
        highlightFirst: true,
        items: [
          [
            'Economic stake: loss of brand equity',
            'The history of a club or institution is monetizable. Prestige documentaries, retrospective formats, and emotionally resonant brand content depend exclusively on database depth. Without archives, the institution self-censors economically and forfeits major revenue streams (sponsorships, rebroadcast rights, licensing…).',
            'Strategic Failure 01',
          ],
          [
            'Epistemological stake: loss of narrative sovereignty',
            'Most likely, if we do not archive our images, others will do it in our place: private collectors, third-party platforms, or foreign entities. The institution then loses control over its own historical narrative and becomes dependent on external sources to tell its own truth.',
            'Strategic Failure 02',
          ],
          [
            'Cognitive stake for creative teams',
            'Informational disorder generates a heavy cognitive load for creators. Spending hours hunting for a specific shot reduces the time available for conceptual thinking and the quality of narrative architecture.',
            'Strategic Failure 03',
          ],
        ],
      },
      {
        heading: 'Operational Framework: Minimum Archiving Standard',
        lead: 'Four concrete safeguards directly addressing each pathology diagnosed in the article — turning theory into durable studio discipline.',
        type: 'list',
        items: [
          [
            'Standardized naming & folder tree',
            'Eliminates scattered workstations and the illusion of memory by enforcing a single predictable hierarchy (season, competition/event, date, camera, asset type) across every drive and editor.',
          ],
          [
            'Mandatory metadata sheet',
            'Turns every silent file into searchable primary data by recording date, location, key protagonists, event context, camera source, and usage rights right at ingest.',
          ],
          [
            'Clean master preservation',
            'Protects authenticity against aggressive watermarking by archiving unaltered raw camera masters separately from branded social cuts and broadcast exports.',
          ],
          [
            'Continuity & documented access',
            'Breaks administrative friction and staff-turnover loss through shared indexing, clear custody rules, and scheduled redundancy so institutional memory survives individual departures.',
          ],
        ],
      },
      {
        heading: 'Toward an Architecture of Resilience',
        type: 'prose',
        items: [
          'Moving from a documentary desert to 5 seasons of healthy archives is not a technical victory — it is a <strong>cultural transition</strong>. For me, putting a clear archiving system in place is not a luxury; it is a <strong>condition of continuity</strong>. It allows an institution to keep control over its own image and its own narrative, independently of the people who pass through.',
          'It is also a broader question of professionalization: as long as archiving remains perceived as a secondary task, we will keep losing entire chapters of our sporting and cultural history, without even noticing at the moment it happens.',
          'Archiving is invisible as long as it works. Its absence is only measured when it is too late to fill the gap. Perhaps now is the moment — collectively (clubs, institutions, companies) — to consider archiving no longer as a technical formality, but as a genuine responsibility toward our own memory.',
          '<strong>In a world where everything is content, preserving properly is already a form of creation.</strong>',
        ],
      },
    ],
    url: 'https://www.linkedin.com/pulse/le-co%C3%BBt-invisible-du-chaos-les-enjeux-syst%C3%A9miques-de-en-ily%C3%A8s-barbou-pj4jf/',
    urlLabel: 'Read on LinkedIn',
  },
  {
    id: 'tv-vs-cinema',
    name: 'Does TV Replace Cinema?',
    cardSubtitle: 'Internship Report · Attessia TV & Iris Production',
    accent: '#ba956e',
    image: '/assets/overviews/tv-vs-cinema.webp',
    kicker: 'Internship Report · Editing · Television vs. Cinema',
    headlineHtml: 'Does <em>Television</em><br>Replace Cinema?',
    tagline: 'Two internships, one question: comparing live television at Attessia TV with cinematic post-production at Iris Production (1 Mar – 1 Jun 2022)',
    meta: [
      ['Degree · Institution', 'Applied Bachelor in Cinema & Audiovisual (Editing) · School of Communication, Central University · Honoris United Universities'],
      ['Internships · Period', 'Attessia TV & Iris Production · 1 Mar – 1 Jun 2022 (2021/2022)'],
      ['Presented By · Supervisors', 'Ilyes Barbou · Hammadi Bouabid (pedagogical), Heifel Ben Youssef & Hamdi Trad (professional)'],
    ],
    intro: [
      '<strong>In his early articles on television, André Bazin insists that “television is not cinema.”</strong> Experiencing two contrasting bodies of the audiovisual sector — Attessia TV for one month and Iris Production for two months — turned that thesis into a lived investigation of editing, rhythm, and creative agency.',
      '<strong>Three months of field work, five research questions:</strong> completing three years of cinema study inside a live TV channel meant accumulating theoretical and practical knowledge while questioning both the difference between television and cinema and my own artistic direction.',
    ],
    tiles: [
      ['3', 'Months'],
      ['2', 'Organisations'],
      ['3', 'Years of study'],
      ['5', 'Research questions'],
    ],
    quote: ['André Bazin', '“Television is not cinema.”'],
    chapters: {
      heading: 'Three parts of the internship report',
      lead: '<strong>Part I: Preliminary Study</strong> documents both organisations and missions; <strong>Part II: Detailed Analysis</strong> defines the medium and contrasts cinema with live broadcast; <strong>Part III & IV: Personal Assessment & Conclusion</strong> weigh school against industry.',
      episodes: [
        {
          tab: 'Part I · The Field',
          gradient: 'radial-gradient(circle at 50% 40%, #6b4b43, #121417 85%)',
          titleTop: 'ATTESSIA TV · IRIS PRODUCTION',
          titleMain: 'THE FIELD',
          tag: '1 MAR – 1 JUN 2022',
          footerLabel: 'MARCH: ATTESSIA TV · APRIL–MAY: IRIS PRODUCTION',
          stats: [
            ['Attessia TV', '1 month'],
            ['Iris Production', '2 months'],
            ['TV Tool', 'Avid MC'],
            ['Iris Projects', '5 missions'],
          ],
          meta: [
            ['Attessia TV', 'Private generalist channel · variety, talk shows, series & sport'],
            ['Iris Production', 'Founded 2014 by Heifel Ben Youssef · writing workshop & cinema'],
            ['Solo Milestone', 'Full responsibility for the digit of “Attessia Sport” live stream'],
          ],
          paragraphs: [
            '<strong>Attessia TV — one month, one task:</strong> Processing rushes and preparing projects on Avid Media Composer (the “digit”). On the final day, taking sole responsibility for the digit of the live broadcast <em>Attessia Sport</em>.',
            '<strong>Iris Production — two months, five projects:</strong> Company Showreel, Capsule “BSG” (Ministry of Finance), documentary mock-up <em>Access Denied</em> (Doc House funding competition), plus <em>Expertise France</em> After Movies and interview capsules for Innov’i.',
          ],
          quote: ['Field Reality', 'At Attessia TV, one repeatable task under broadcast pressure; at Iris Production, five diverse stories to shape.'],
        },
        {
          tab: 'Part II · Theory & Analysis',
          gradient: 'radial-gradient(circle at 50% 40%, #6f5a43, #121417 85%)',
          titleTop: 'CONTINUOUS VS DISCONTINUOUS',
          titleMain: 'LIVE IS NOT CREATION',
          tag: 'BAZIN · DELEUZE · EISENSTEIN',
          footerLabel: 'CINEMA “THAT HAS BEEN” · TV “IT IS”',
          stats: [
            ['Cinema', 'Constructs'],
            ['Live TV', 'Transmits'],
            ['Second Take', 'None live'],
            ['Case Study', 'Attessia Sport'],
          ],
          meta: [
            ['Cinema’s Interval', 'Recording creates distance to rectify on set and redirect in post'],
            ['Live TV’s Immediacy', 'Zero delay between making and seeing — unidimensional time'],
            ['Key Theorists', 'André Bazin, Gilles Deleuze, D. W. Griffith, Sergei Eisenstein'],
          ],
          paragraphs: [
            '<strong>Continuous vs. discontinuous:</strong> Cinema breaks action into repeatable takes and restores perceptual continuity via classical matches, erasing dead time. Live television has no second take — chaining shots over pre-existing space and time belongs to communication, not matching.',
            '<strong>“Attessia Sport” vs. “Access Denied”:</strong> On live TV, the only valid cut is when someone speaks; figurative and verbal drift apart; rapid cuts break rhythm; and every show ends identically. Editing <em>Access Denied</em> at Iris let the material build a story by the rules of cinema.',
          ],
          quote: ['Core Thesis', 'In theory, live television is an organ of transmission that leaves no room for creation.'],
        },
        {
          tab: 'Part III & IV · Assessment',
          gradient: 'radial-gradient(circle at 50% 40%, #5c4f41, #121417 85%)',
          titleTop: 'BETWEEN SCHOOL & COMPANY',
          titleMain: 'CONCLUSION',
          tag: 'PERSONAL · PROFESSIONAL · TECHNICAL',
          footerLabel: 'PREMIERE PRO · AVID · AUDITION · PHOTOSHOP',
          stats: [
            ['Internship', '3 months'],
            ['Cinema Degree', '3 years'],
            ['Software', '4 tools'],
            ['Year', '2021/2022'],
          ],
          meta: [
            ['At School', 'Theoretical approaches and critical cinema language are acquired'],
            ['In the Company', 'The technical and human principle of reality takes over'],
            ['Creative Escape', 'Annual TV series vs. production house commercial survival'],
          ],
          paragraphs: [
            '<strong>Thinking television with cinema:</strong> Daily TV urgency risks turning editors into “robots” and executors under journalists, while even a production house mixes commercial work to survive with true creative latitude on After Movies and documentaries.',
            '<strong>Lasting takeaways:</strong> Integrating across diverse teams, earning autonomy, sharpening technical vocabulary, and progressing across <strong>Premiere Pro</strong>, <strong>Avid Media Composer</strong>, <strong>Adobe Audition</strong>, and <strong>Photoshop</strong>.',
          ],
          quote: ['Karim Hamouda · 50 ans de cinéma tunisien', 'Editing reveals a filmmaker’s intelligence and sensitivity — or exposes their limits.'],
        },
      ],
    },
    sections: [
      {
        heading: 'The five research questions',
        lead: 'Raised while moving from three years of cinema studies into a live Tunisian television channel.',
        type: 'list',
        items: [
          ['Nature of the medium', 'What is television, and what defines a televised programme?'],
          ['Information or creation', 'Is television an organ of information or of creation?'],
          ['Room for authorship', 'Is creation present on television?'],
          ['Defining broadcast cuts', 'Can we really speak of editing in a televised programme?'],
          ['Absence of montage', 'Why do some programmes have no editing at all?'],
        ],
      },
      {
        heading: 'I.1 · The two organisations',
        lead: 'Two contrasting ecosystems experienced consecutively between March and June 2022.',
        type: 'cards',
        items: [
          [
            'Attessia TV',
            'A private generalist Tunisian television channel founded by journalist Moez Ben Gharbia alongside businessmen including Ridha Charfeddine. Its programming features variety shows, talk shows, series, and sports broadcasts.',
            'Month 1 · March 2022',
          ],
          [
            'Iris Production',
            'An audiovisual production company created in 2014 by director, screenwriter, and photographer Heifel Ben Youssef. Driven by a versatile team, a strong vision, and its writing workshop (atelier d’écriture), it stands as a major cinema player and preferred partner for national and international associations and civil society. Core activities: cinema, institutional films, advertising campaigns, photo shoots, TV programmes, and event coverage.',
            'Months 2–3 · April–May 2022',
          ],
        ],
      },
      {
        heading: 'I.2 · Field missions at Iris Production',
        lead: 'Two months spanning corporate, institutional, documentary, and event storytelling (April–May 2022) — contrasted with the single repeated “digit” task at Attessia TV on Avid Media Composer.',
        type: 'cards',
        highlightFirst: true,
        items: [
          ['01 · Company Showreel', 'First exercise that earned the manager’s trust and unlocked four additional productions.', 'Trust Builder'],
          ['02 · Capsule “BSG”', 'Institutional project delivered for the Ministry of Finance.'],
          ['03 · Documentary “Access Denied”', 'Edited the mock-up screened for the Doc House funding competition.'],
          ['04 · Expertise France After Movies', 'Event recap capsules created for the Innov’i project.'],
          ['05 · Expertise France Interviews', 'Interview capsules edited for the same Innov’i programme.'],
        ],
      },
      {
        heading: 'II.1–2 · Definitions & theoretical comparison',
        lead: 'Television is defined as a set of techniques designed to emit and receive audiovisual sequences called televised programmes (broadcasts, films, and advertising sequences), while a televised programme (émission télévisée) is an audiovisual production of a certain duration.',
        type: 'prose',
        items: [
          '<strong>Continuous vs. discontinuous:</strong> In cinema, the viewer’s sense of continuity results from two correlative and complementary phases: <strong>shooting</strong> (cutting action into small repeatable units called <em>takes</em>, each forming a homogeneous fragment of space and time) and <strong>editing</strong> (selecting the best takes, setting duration, and assembling shots to erase dead time and cutting seams). Classical découpage uses matches (<em>raccords</em>) that mask discontinuity for maximum perceptual continuity.',
          '<strong>Transmission vs. construction:</strong> Unlike film, television directing does not construct spatio-temporal continuity — it transmits. In live TV, there is no second take: space and time are already given, and passing from one shot to another belongs to communication rather than matching. Live TV redefines découpage: the goal is to keep space legible and convey the performance of transmission.',
          '<strong>Live is not creation:</strong> Television’s key moments (news bulletins, debates, sports broadcasts) happen live — meaning access to image sense occurs only when the time of making coincides with zero delay with the time of seeing. Live time is unidimensional, losing distancing and representative function.',
          '<strong>Gilles Deleuze & the thinking image:</strong> Drawing on Deleuze’s idea of the cinematic image creating movement directly — awakening a reflective response in the viewer — cinema’s pluripunctual approach sustains creation across narrative, open, and closed forms of editing.',
          '<strong>“That has been” vs. “It is”:</strong> Cinema contrasts <strong>D. W. Griffith’s gentle montage</strong> (<em>montage en douceur</em>) with <strong>Sergei Eisenstein’s punch montage</strong> (<em>montage poing</em>). By contrast, live TV locks us into an immediate, brutal <em>“it is”</em> (<em>« c’est »</em>) that short-circuits making and seeing — whereas cinema’s recorded <em>“that has been”</em> (<em>« ça a été »</em>) preserves a vital interval to rectify during shooting and create in post-production, which can sometimes redirect an entire film.',
        ],
      },
      {
        heading: 'II.3 · Four observations from “Attessia Sport” live digit',
        lead: 'Practical limits noticed while handling the live streaming digit solo on the final day at Attessia TV.',
        type: 'list',
        items: [
          ['The only valid cut', 'The only accepted match for switching camera angle is when a person speaks.'],
          ['Narrative tendencies ignored', 'Figurative and verbal diverge: we hear someone speaking while seeing another person who is not even looking at them.'],
          ['Lost rhythm', 'Rhythm can easily be broken by two shots passing rapidly and consecutively.'],
          ['An ending that repeats', 'The closing shot is never “the fruit of editing”: every episode repeats the same ending — the presenter greets the audience, exits the set, and credits roll.'],
        ],
        afterNote: '<strong>Contrast at Iris Production:</strong> Editing the mock-up of the documentary <em>Access Denied</em> allowed the filmed material to build a story strictly according to the rules of cinema.',
      },
      {
        heading: 'III.1–2 · Thinking television with cinema & school vs. company',
        lead: 'Reflecting honestly on broadcast routine, creative freedom, and the complementarity between academic study and industry.',
        type: 'prose',
        items: [
          '<strong>Television is not the ideal school for a cinema student:</strong> From the very first days, people at the station seemed like “robots” repeating the exact same tasks every day, week, month, and year. Television’s pace kills artistic sense: the method and style used to cut news reports prove that journalists drive everything, reducing the TV editor to an executor.',
          '<strong>Creative nuance on both sides:</strong> A small creative escape still surfaces in TV series aired once a year, though it remains far from cinema, which generally frees filmmakers from tight deadlines and time pressure. Conversely, Iris Production showed that even a production house is not always pure cinema — sometimes taking on TV-like projects to “survive” and fund cinematic works.',
          '<strong>Between the artist and the executor:</strong> As <strong>Karim Hamouda</strong> argues in <em>50 ans de cinéma tunisien</em>, editing is the delicate operation that reveals a filmmaker’s intelligence and sensitivity — or exposes their limits. That distinction captures the gap between a TV editor and a film editor. Working on After Movies and the documentary mock-up offered genuine creative latitude without broadcast urgency.',
          '<strong>Between school and company:</strong> After three years of theoretical and practical study, it would be illusory to think of school without company or company without school. Both organs complement each other: school delivers theoretical approaches, while the company provides the principle of reality — both technical and human.',
        ],
      },
      {
        heading: 'IV · Personal, professional & technical conclusion',
        lead: 'Key outcomes from three unforgettable months across two corners of the Tunisian audiovisual industry.',
        type: 'cards',
        items: [
          [
            'Personal growth',
            'Integrated into different teams, gained autonomy and self-teaching habits, completed every mission feeding downstream work, felt part of the company, left a personal touch, gained confidence, and sharpened analytical adaptability.',
          ],
          [
            'Professional growth',
            'Enriched field knowledge, project variety, and technical vocabulary (a key personal goal), confirming future career choices and grasping the real diversity of an editor’s practices.',
          ],
          [
            'Technical growth',
            'Progressed across Premiere Pro, Avid Media Composer, Adobe Audition, and Photoshop thanks to colleagues who took the time to teach the necessary foundations.',
          ],
        ],
      },
      {
        heading: 'Supervision & theoretical references',
        lead: 'Academic framing and core authors cited in the report (original French title: “La télé se substitue-t-elle au cinéma ?”).',
        type: 'cards',
        items: [
          [
            'Academic & professional supervision',
            'Applied Bachelor in Cinema & Audiovisual (Editing), School of Communication, Central University · Honoris United Universities (2021/2022). Pedagogical supervisor: Hammadi Bouabid. Professional supervisors: Heifel Ben Youssef & Hamdi Trad.',
          ],
          [
            'Theoretical references cited',
            'André Bazin (early articles on television); Gilles Deleuze (on the cinematic image and movement); D. W. Griffith (gentle montage) & Sergei Eisenstein (punch montage); Karim Hamouda (“50 ans de cinéma tunisien”).',
          ],
        ],
      },
    ],
    url: '/assets/aistudio/Does_TV_Replace_Cinema_Internship_Dossier_93c5bb81.pdf',
    urlLabel: 'Open Full PDF Report (12 pages)',
  },
];

export const MERCH_ITEMS: MerchItem[] = [
  {
    name: 'Tfalguita',
    type: 'Sweatshirt',
    story: 'Born from mental turmoil and faith, a quiet anthem of resilience inspired by Abderrahmen Kefi’s “Zaboubiya”.',
    image: '/assets/aistudio/lassse__01_244cf67d.webp',
    hue: 10,
  },
  {
    name: 'Who’s Next ?',
    type: 'Sweatshirt',
    story: 'A tableau closing JCC, half the story of “Access Denied”, half a reflection on life in a country that hates us as much as we hate it.',
    image: '/assets/aistudio/lassse__02_a9c174ff.webp',
    hue: 71,
  },
  {
    name: 'JCC’s Opening',
    type: 'Sweatshirt',
    story: 'A poster for the youngest editor in the official feature competition of Carthage Film Festival 2022, quoting Mahmoud Darwish.',
    image: '/assets/aistudio/lassse__03_48041b60.webp',
    hue: 132,
  },
  {
    name: 'Film Studies Graduation',
    type: 'T-Shirt',
    story: 'No caps and gowns: three years of film school drawn as an editing timeline, ending with the final step, EXPORTING.',
    image: '/assets/aistudio/lassse__04_1b0be6ae.webp',
    hue: 193,
  },
  {
    name: 'Baccalaureat',
    type: 'T-Shirt',
    story: 'A canvas of memories and determination marking the end of high school: armor against doubt.',
    image: '/assets/aistudio/lassse__05_fe474a75.webp',
    hue: 254,
  },
  {
    name: '54',
    type: 'T-Shirt',
    story: 'A standalone graphic piece with no relation to politics.',
    image: '/assets/aistudio/54_5cf41302.webp',
    hue: 315,
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  // Club Africain / Lefri9i Play
  { id: 'lefri9i-1', name: 'Club Africain', src: '/assets/aistudio/logo__lefri9iplay__1-lefri9i_51b6b165.webp', group: 'Club Africain' },
  { id: 'lefri9i-2', name: 'Lefri9i Play', src: '/assets/aistudio/logo__lefri9iplay__2-lefri9i_5c9b1701.webp', group: 'Club Africain' },
  { id: 'lefri9i-3', name: 'Socios Clubistes', src: '/assets/aistudio/logo__lefri9iplay__3-lefri9i_83bb4abf.webp', group: 'Club Africain' },
  { id: 'lefri9i-4', name: 'CA Partner', src: '/assets/aistudio/logo__lefri9iplay__4-lefri9i_265e7153.webp', group: 'Club Africain' },
  { id: 'lefri9i-brand', name: 'Lefri9i Brand', src: '/assets/aistudio/logo__lefri9i-brand_774d8f4f.webp', group: 'Club Africain' },
  { id: 'lefri9i-5', name: 'Boutique Lefri9i', src: '/assets/aistudio/logo__lefri9iplay__5-lefri9i_b94f5d75.webp', group: 'Club Africain' },
  { id: 'lefri9i-6', name: 'Attessia TV', src: '/assets/aistudio/logo__lefri9iplay__6-lefri9i_f78bcfdf.webp', group: 'Club Africain' },
  { id: 'lefri9i-7', name: 'CA Media', src: '/assets/aistudio/logo__lefri9iplay__7-lefri9i_c34b06b4.webp', group: 'Club Africain' },
  { id: 'ca-all4one', name: 'All4One', src: '/assets/aistudio/logo__ca__all4one.png', group: 'Club Africain' },
  { id: 'ca-jamia', name: 'Jamia', src: '/assets/aistudio/logo__ca__jamia.png', group: 'Club Africain' },
  { id: 'ca-jii', name: 'JII', src: '/assets/aistudio/logo__ca__jii.png', group: 'Club Africain' },
  // Iris Production
  { id: 'iris-1', name: 'Iris Production', src: '/assets/aistudio/logo__iris__1-iris_80d72c7a.webp', group: 'Iris Production' },
  { id: 'iris-watania', name: 'Al Watania TV', src: '/assets/aistudio/logo__wataniairis_d6736a50.webp', group: 'Iris Production' },
  { id: 'iris-2', name: 'Expertise France', src: '/assets/aistudio/logo__iris__2-iris_26430479.webp', group: 'Iris Production' },
  { id: 'iris-3', name: 'Enda Inter-Arabe', src: '/assets/aistudio/logo__iris__3-irsis_56f87413.webp', group: 'Iris Production' },
  { id: 'iris-4', name: 'Enda Tamweel', src: '/assets/aistudio/logo__iris__4-iris_0e21b2de.webp', group: 'Iris Production' },
  { id: 'iris-5', name: 'ATSR', src: '/assets/aistudio/logo__iris__5-iris_53674170.webp', group: 'Iris Production' },
  { id: 'iris-6', name: 'BSG', src: '/assets/aistudio/logo__iris__6-iris_a89731fa.webp', group: 'Iris Production' },
  // Ministry of Culture
  { id: 'min-1', name: 'Ministry of Culture', src: '/assets/aistudio/logo__minestere__1-ministere_c066ba7a.webp', group: 'Ministry of Culture' },
  { id: 'min-2', name: 'National Book Fair', src: '/assets/aistudio/logo__minestere__2-ministere_5d48ff66.webp', group: 'Ministry of Culture' },
  { id: 'min-3', name: 'Tunisian Poetry House', src: '/assets/aistudio/logo__minestere__3-ministere_d263ef55.webp', group: 'Ministry of Culture' },
  { id: 'min-4', name: 'Kairouan Cultural Complex', src: '/assets/aistudio/logo__minestere__4-ministere_62d1f89c.webp', group: 'Ministry of Culture' },
  // Brika Agency
  { id: 'brika-1', name: 'Brika Agency', src: '/assets/aistudio/logo__brika__1-brika_466b92a6.webp', group: 'Brika Agency' },
  { id: 'brika-artiphany', name: 'Artiphany', src: '/assets/aistudio/logo__artiphanybrika_1f67115b.webp', group: 'Brika Agency' },
  { id: 'brika-2', name: 'Musk & Amber Gallery', src: '/assets/aistudio/logo__brika__2-brika_771e8d41.webp', group: 'Brika Agency' },
  { id: 'brika-3', name: 'Westerwelle Startup Haus', src: '/assets/aistudio/logo__brika__3-brika_6adbb3ac.webp', group: 'Brika Agency' },
  { id: 'brika-byd', name: 'BYD', src: '/assets/aistudio/logo__byd_b8d9e016.webp', group: 'Brika Agency' },
  // Ocean Studio
  { id: 'ocean-1', name: 'Ocean Studio', src: '/assets/aistudio/logo__othena__1-ocean_86e96110.webp', group: 'Ocean Studio' },
  { id: 'ocean-microcred', name: 'Microcred', src: '/assets/aistudio/logo__ocianmicrocred_b0a3698c.webp', group: 'Ocean Studio' },
  { id: 'ocean-2', name: 'Doc House / IIDebate', src: '/assets/aistudio/logo__othena__2-ocean_5d4392f1.webp', group: 'Ocean Studio' },
  // Art'Coolique Studios
  { id: 'artcoolique', name: 'Art’Coolique Studios', src: '/assets/aistudio/logo__artcoolique_8bf711ce.webp', group: 'Art’Coolique Studios' },
  { id: 'artcoolique-torino', name: 'Grillades Torino', src: '/assets/aistudio/logo__artcoolique__grillades-torino.png', group: 'Art’Coolique Studios' },
  { id: 'artcoolique-sesame', name: 'Sesame', src: '/assets/aistudio/logo__artcoolique__sesame.png', group: 'Art’Coolique Studios' },
  // Pulse Prod
  { id: 'pulse', name: 'Pulse Prod', src: '/assets/aistudio/logo__pulse_2bc2ca5e.webp', group: 'Pulse Prod' },
  { id: 'ttv', name: 'Telvza TV (TTV)', src: '/assets/aistudio/logo__ttv_31270f43.webp', group: 'Pulse Prod' },
  { id: 'tunisna', name: 'Tunisna TV', src: '/assets/aistudio/logo__pulse__tunisna.png', group: 'Pulse Prod' },
  // Other
  { id: 'other-1', name: 'FTHB', src: '/assets/aistudio/logo__other__1-other_78644bb7.webp', group: 'Other' },
  { id: 'other-2', name: 'El Ferqa', src: '/assets/aistudio/logo__other__2-other_b54d2cd6.webp', group: 'Other' },
  { id: 'other-3', name: 'CJC', src: '/assets/aistudio/logo__other__3-other_a2c08fed.webp', group: 'Other' },
  { id: 'other-4', name: '44th Pharmacy Doctors', src: '/assets/aistudio/logo__other__4-other_c9b30e34.webp', group: 'Other' },
  { id: 'other-5', name: 'Lycée Technique Djerba', src: '/assets/aistudio/logo__other__5-other_46fc5576.webp', group: 'Other' },
  { id: 'other-6', name: 'Lionsmane Capital', src: '/assets/aistudio/logo__other__6-lionsmane.png', group: 'Other' },
  { id: 'other-7', name: 'ICH-IFI Tunisia', src: '/assets/aistudio/logo__other__7-ich-ifi.png', group: 'Other' },
  { id: 'other-8', name: 'Lycée Ibn Arafa', src: '/assets/aistudio/logo__other__8-lycee-ibn-arafa.png', group: 'Other' },
];

export const CLIENT_GROUPS: ClientGroup[] = [
  {
    name: 'Club Africain',
    partners: ['Lefri9i Play', 'Boutique Lefri9i', 'Socios Clubistes', 'Attessia TV', 'All4One', 'Jamia', 'JII'],
    logos: CLIENT_LOGOS.filter((l) => l.group === 'Club Africain'),
    url: 'https://clubafricain.com',
  },
  {
    name: 'Iris Production',
    partners: ['Expertise France', 'Enda Inter-Arabe', 'Enda Tamweel', 'BSG', 'ATSR', 'Al Watania TV'],
    logos: CLIENT_LOGOS.filter((l) => l.group === 'Iris Production'),
    url: 'http://iris-prod.com',
  },
  {
    name: 'Ministry of Culture',
    partners: ['Tunisian Poetry House', 'National Book Fair', 'Kairouan Cultural Complex'],
    logos: CLIENT_LOGOS.filter((l) => l.group === 'Ministry of Culture'),
    url: 'http://www.culture.gov.tn',
  },
  {
    name: 'Brika Agency',
    partners: ['Artiphany', 'Musk & Amber Gallery', 'Westerwelle Startup Haus', 'BYD'],
    logos: CLIENT_LOGOS.filter((l) => l.group === 'Brika Agency'),
    url: 'https://brikaagency.com',
  },
  {
    name: 'Ocean Studio',
    partners: ['Doc House', 'Microcred', 'IIDebate'],
    logos: CLIENT_LOGOS.filter((l) => l.group === 'Ocean Studio'),
  },
  {
    name: 'Art’Coolique Studios',
    partners: ['Direct Studio Collaboration', 'Grillades Torino', 'Sesame'],
    logos: CLIENT_LOGOS.filter((l) => l.group === 'Art’Coolique Studios'),
    url: 'http://www.artcoolique.ca',
  },
  {
    name: 'Pulse Prod',
    partners: ['Telvza TV (TTV)', 'Tunisna TV'],
    logos: CLIENT_LOGOS.filter((l) => l.group === 'Pulse Prod'),
  },
  {
    name: 'Other',
    partners: [
      'FTHB (Handball Federation)',
      'El Ferqa',
      'CJC',
      '44th class of Pharmacy Doctors',
      'Lycée Technique Djerba',
      'Lionsmane Capital',
      'ICH-IFI Tunisia',
      'Lycée Ibn Arafa',
    ],
    logos: CLIENT_LOGOS.filter((l) => l.group === 'Other'),
    url: 'https://www.federationhandball.tn',
  },
];

export const EXPERIENCE_LIST: ResumeEntry[] = [
  {
    period: 'December 2026 - now',
    role: 'Video Editor & Creative Director',
    org: 'Freelance',
    sortDate: 2026.12,
    track: 'experience',
  },
  {
    period: 'February 2025 – November 2026',
    role: 'Head Of Production',
    org: 'Club Africain',
    sortDate: 2025.02,
    track: 'experience',
  },
  {
    period: 'September 2024 – January 2025',
    role: 'Senior Video Editor',
    org: 'Club Africain',
    sortDate: 2024.09,
    track: 'experience',
  },
  {
    period: 'December 2023 – March 2024',
    role: 'Video Editor',
    org: 'Iris Production',
    sortDate: 2023.12,
    track: 'experience',
  },
  {
    period: 'July 2022 – November 2023',
    role: 'Video Editor',
    org: 'Club Africain',
    sortDate: 2022.07,
    track: 'experience',
  },
  {
    period: 'June 2022 – August 2023',
    role: 'Video Editor',
    org: 'Iris Production',
    sortDate: 2022.06,
    track: 'experience',
  },
  {
    period: 'January 2018 - December 2020',
    role: 'Video Editor, Graphic Designer & Community Manager',
    org: 'Freelance',
    sortDate: 2018.01,
    track: 'experience',
  },
];

export const INTERNSHIP_LIST: ResumeEntry[] = [
  {
    period: 'April 2022 – June 2022',
    role: 'Video Editor Intern',
    org: 'Iris Production',
    sortDate: 2022.04,
    track: 'internship',
  },
  {
    period: 'March 2022',
    role: 'Video Editor Intern',
    org: 'Attessia TV',
    sortDate: 2022.03,
    track: 'internship',
  },
  {
    period: 'December 2021',
    role: 'Video Editor Intern',
    org: 'Fashion Week Tunisia (Tozeur 2021)',
    sortDate: 2021.12,
    track: 'internship',
  },
  {
    period: 'October 2021',
    role: 'Video Editor Intern',
    org: 'Carthage Film Festival (JCC 2021)',
    sortDate: 2021.10,
    track: 'internship',
  },
  {
    period: 'February 2021',
    role: 'Video Editor Intern',
    org: 'Rive Gauche Rive Droite Marketing',
    sortDate: 2021.025,
    track: 'internship',
  },
  {
    period: 'December 2020',
    role: 'Video Editor Intern',
    org: 'Carthage Film Festival (JCC 2020)',
    sortDate: 2020.12,
    track: 'internship',
  },
  {
    period: 'March 2020',
    role: 'Video Editor Intern',
    org: 'Tunisian Poetry House',
    sortDate: 2020.03,
    track: 'internship',
  },
  {
    period: 'October 2019',
    role: 'Observational internship',
    org: 'Carthage Film Festival (JCC 2019)',
    sortDate: 2019.10,
    track: 'internship',
  },
];

export const VOLUNTEERING_LIST: ResumeEntry[] = [
  {
    period: 'April 2021 - Present',
    role: 'Member of the communication department',
    org: 'ASSOCIATION LOTOS POUR LA CULTURE ET LES ARTS',
    sortDate: 2021.04,
    track: 'volunteering',
    link: {
      label: 'LOTOS',
      url: 'https://www.facebook.com/profile.php?id=100064323504554',
    },
  },
  {
    period: 'March 2021 - June 2021',
    role: 'Communication manager',
    org: 'UNION DES ÉTUDIANTS CLUBISTES',
    sortDate: 2021.03,
    track: 'volunteering',
    link: {
      label: 'UEC',
      url: 'https://www.facebook.com/chushuho3',
    },
  },
  {
    period: 'February 2021 - July 2021',
    role: 'Digital Communication manager',
    org: 'CLUB AFRICAIN (MINIFOOTBALL)',
    sortDate: 2021.02,
    track: 'volunteering',
  },
  {
    period: '2013 - 2017',
    role: 'Community Manager',
    org: 'CELLULE DES SUPPORTERS DU CLUB AFRICAIN À DJERBA',
    sortDate: 2013.01,
    track: 'volunteering',
    link: {
      label: 'Cellule',
      url: 'https://www.facebook.com/clubistes.djerbiens.officiel',
    },
  },
];

export const EDUCATION_LIST: ResumeEntry[] = [
  {
    period: 'October 2024',
    role: 'CINÉNOMAD SCHOOL',
    org: 'École Nationale Supérieure de Cinéma à Lyon [La CinéFabrique]',
    sortDate: 2024.10,
    track: 'education',
    description:
      'During my time at the Ciné Nomad School of CinéFabrique, I had the opportunity to collaborate with filmmakers from diverse backgrounds, creating a short film in a truly immersive and multicultural environment. The experience pushed me to adapt quickly, work within different creative approaches, and refine my storytelling skills. It was an enriching journey that deepened my passion for cinema and expanded my perspective on filmmaking as a universal language.',
  },
  {
    period: '2022 - 2024',
    role: "MASTER'S DEGREE IN CINEMA & AUDIOVISUAL, EDITING SPECIALTY",
    org: "Ecole Supérieure de l'Audiovisuel et du Cinéma [ESAC]",
    sortDate: 2024.06,
    track: 'education',
    description:
      "With the Master's degree, I possess an advanced understanding of the art and technique of storytelling, allowing me to elevate video editing to new heights of creativity and impact.",
  },
  {
    period: '2019 - 2022',
    role: "BACHELOR'S DEGREE IN CINEMA & AUDIOVISUAL, EDITING SPECIALTY",
    org: 'Ecole Centrale Supérieure Privée des Lettres, des Arts et des Sciences de la Communication [Université Centrale]',
    sortDate: 2022.05,
    track: 'education',
    description:
      'I have honed my skills through focused study in Cinema & Audiovisuals, specializing in editing, equipping me with the knowledge and artistry of the film technique (cinema), the analog technique (video) to the digital technique (virtual).',
    link: {
      label: 'Show Certification',
      url: 'https://certificate.bcdiploma.com/check/7EBA08439582EEF61819B4671B71CF93507E77139E821FCF62A3E13E769CB9C6bjl5UkVhdkNuMDJhaWJKSW50MGIvY0NyMFJLMGphSGRNdmlQZlMvQnJGQ0FuU1Z6?fbclid=IwAR2mbm8CPiGeKZfaiw9rTv97-4OrZsZP9vN64OZvOR9yRdB63stozqdJABY',
    },
  },
  {
    period: '2015 - 2019',
    role: 'HIGH SCHOOL DIPLOMA IN TECHNICAL SCIENCE',
    org: 'Lycée Technique',
    sortDate: 2019.06,
    track: 'education',
    description:
      'I remember a teacher once said that I would never succeed without math, but well ...',
  },
];

export const CERTIFICATION_LIST: ResumeEntry[] = [
  {
    period: 'June 2026',
    role: 'Immersion francophone – Écrire et produire un film immersif en vidéo 360°',
    org: 'Représentation de l’OIF pour l’Afrique du Nord',
    sortDate: 2026.06,
    track: 'certification',
    link: {
      label: 'Show Source',
      url: 'https://lnkd.in/p/dcvQrauh',
    },
  },
  {
    period: 'July 2021',
    role: "ÉPREUVE D'ORTHOGRAPHE",
    org: 'Projet Voltaire',
    sortDate: 2021.07,
    track: 'certification',
    description: 'Certification ID 94VRX3',
  },
  {
    period: 'June 2021',
    role: 'APTIS GENERAL - LISTENING READING',
    org: 'British Council',
    sortDate: 2021.065,
    track: 'certification',
    description: 'Certification ID 2480245.',
  },
  {
    period: 'June 2021',
    role: 'ENTREPRENEURSHIP',
    org: 'Honoris United Universities',
    sortDate: 2021.06,
    track: 'certification',
    link: {
      label: 'Show Certification ID',
      url: 'https://certificate.bcdiploma.com/check/3855FA377D64247313B7578AAD5655E3C05B9BB1C363F64237BAC8B7F58EA4F1UTVVakJOZFkzRGYvN3U5aEZ0S3F6ZVIrL2F5Wk5ER2VMTEpkUXM3d1lJd0JZRGhR',
    },
  },
  {
    period: 'April 2021',
    role: 'COMMUNICATION & COLLABORATION',
    org: 'Honoris United Universities',
    sortDate: 2021.045,
    track: 'certification',
    link: {
      label: 'Show Certification ID',
      url: 'https://certificate.bcdiploma.com/check/6571A4D1B908A28A87317E9BACADE23370928AA2B4D3DEFDF522329B0B81016DU0paMjYyeUNDODNkS1k5MktBWkgzVkRJSXh3MTFIN2xZaStsNmdTamhXbjAzZzhH',
    },
  },
  {
    period: 'January 2021',
    role: 'DIGITAL ADVERTISING - MANAGING PAID CAMPAIGNS',
    org: 'Edraak',
    sortDate: 2021.01,
    track: 'certification',
    description:
      'Planned and led trainer "Ibrahim Al-Bawaliz”, this course covers the essentials of planning, creating, and optimizing paid digital advertising campaigns.',
  },
  {
    period: 'February 2020',
    role: 'MONTAGE : TECHNICAL & CREATIVE VISION',
    org: 'Al Jazeera - e-learning',
    sortDate: 2020.02,
    track: 'certification',
    description:
      'The course was planned and led by “trainer Ahmed Okbelbab”. It casts the light upon the technical and creative dimensions of montage.',
  },
];

export const TEACHING_LIST: ResumeEntry[] = [
  {
    period: 'April 2026',
    role: 'Cinematic Storytelling and Narrative Architecture',
    org: 'Climate Voice Program — Foras Khadra & Climatic Peace',
    sortDate: 2026.04,
    track: 'teaching',
    description:
      'Online training session led for the Climate Voice Program, brought by Foras Khadra & Climatic Peace.',
  },
  {
    period: 'November 2024',
    role: "Les bases du montage vidéo : de l'idée au produit final",
    org: 'Centre Elife Djerba',
    sortDate: 2024.11,
    track: 'teaching',
    description:
      '3-day hands-on video editing workshop covering narrative and technical craft from initial concept to final cut.',
  },
];

export const CREATIVE_FEATURES: FeatureItem[] = [
  {
    id: 'video-editing',
    title: 'Video Editing',
    subtitle: 'Narrative Pacing & Montage',
    description:
      'Through each project, I transform raw footage, shape human stories, and build emotional rhythm across cinema, prime-time television drama, documentary storytelling, and cultural campaigns.',
    highlights: [
      'Feature & short-film narrative editing',
      'Prime-time episodic television series',
      'Documentary storytelling & rhythmic pacing',
    ],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    subtitle: 'Visual Systems & Apparel',
    description:
      'Where imagination takes form in pixels and print—crafting film posters, campaign visual identities, editorial artwork, and statement apparel under Lass’ Special Edition.',
    highlights: [
      'Film key art, posters & festival visual identity',
      'Digital campaign assets & social visual systems',
      'Custom apparel & editorial print graphics',
    ],
  },
  {
    id: 'creative-direction',
    title: 'Creative Direction',
    subtitle: 'Concept to Final Cut',
    description:
      'Guiding projects from initial narrative thesis to final screen delivery—unifying cinematography, sound signature, motion design, and editorial voice into one cohesive world.',
    highlights: [
      'Series grammar & multi-episode visual consistency',
      'Production supervision & storytelling architecture',
      'Brand films & documentary-style campaign direction',
    ],
  },
  {
    id: 'community-management',
    title: 'Community Management',
    subtitle: 'Audience Strategy & Editorial Voice',
    description:
      'Fueling online engagement, fostering meaningful cultural connections, and nurturing digital communities through strategic planning, editorial copywriting, and tailored video storytelling.',
    highlights: [
      'Digital launch strategy & multi-platform rollout',
      'Editorial copywriting & audience engagement',
      'High-retention social video & brand storytelling',
    ],
  },
];

const RAW_REEL_ENTRIES: Array<{ url: string; title: string }> = [
  { url: 'https://vimeo.com/1252260710/e132ee02e1?share=copy', title: 'Access Denied · 3rd Screening Reactions' },
  { url: 'https://vimeo.com/1246854433?share=copy', title: 'WIN Nutrition × Club Africain · Announcement' },
  { url: 'https://vimeo.com/1252184283/c2ba7979ba?share=copy', title: 'PointDoc · J1' },
  { url: 'https://vimeo.com/1246880622?share=copy', title: 'Lefri9i Podcast · EP6 Trailer' },
  { url: 'https://vimeo.com/1251901012/19e416a8f0?share=copy', title: 'Kalthoumeyet · Soukara' },
  { url: 'https://vimeo.com/1245813676?share=copy', title: 'All4One · Jihed Cherni' },
  { url: 'https://vimeo.com/1252260709/7db9e24c68?share=copy', title: 'Access Denied · 2nd Screening Reactions' },
  { url: 'https://vimeo.com/1240400685?share=copy', title: 'All4One · Ibaa Hamli' },
  { url: 'https://vimeo.com/1251851494?share=copy', title: 'Club Africain · 2026/2027 Home Jersey Reveal' },
  { url: 'https://vimeo.com/1240543202?share=copy', title: 'All4One · Makrem le Soudanais' },
  { url: 'https://vimeo.com/1252163798/ddac3b40d7?share=copy', title: 'LionsMane Capital · Capsule 4' },
  { url: 'https://vimeo.com/1240523660?share=copy', title: 'CA Symphony Vol.2 · Trailer' },
  { url: 'https://vimeo.com/1251901790/380597b339?share=copy', title: 'VIENNA Event' },
  { url: 'https://vimeo.com/1240614065?share=copy', title: 'Making Of Lefri9i Play Studios (2)' },
  { url: 'https://vimeo.com/1252232105/b5564a54f2?share=copy', title: 'Club Africain Basketball · Shooting' },
  { url: 'https://vimeo.com/1240610750?share=copy', title: 'Making Of Lefri9i Play Studios (1)' },
  { url: 'https://vimeo.com/1252163984/db7b2f9b5c?share=copy', title: 'LionsMane Capital · Capsule 2' },
  { url: 'https://vimeo.com/1240585140?share=copy', title: 'CA vs AQS · AfterMovie' },
  { url: 'https://vimeo.com/1251901943/4700084bc5?share=copy', title: 'BYD' },
  { url: 'https://vimeo.com/1240380082?share=copy', title: 'CAmpione · Dubai Basketball Final' },
];

export const REELS_VIDEOS: ReelItem[] = (() => {
  const seen = new Set<string>();
  const list: ReelItem[] = [];
  for (const entry of RAW_REEL_ENTRIES) {
    const match = entry.url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-z0-9]+))?/i);
    const vimeoId = match?.[1] ?? '';
    const vimeoHash = match?.[2] ?? '';
    if (!vimeoId || seen.has(vimeoId)) continue;
    seen.add(vimeoId);
    const hashParam = vimeoHash ? `h=${vimeoHash}&` : '';
    list.push({
      id: `reel-${vimeoId}`,
      vimeoId,
      title: entry.title,
      shareUrl: entry.url,
      embedUrl: `https://player.vimeo.com/video/${vimeoId}?${hashParam}controls=0&loop=0&title=0&byline=0&portrait=0&badge=0&autopause=0&playsinline=1&player_id=0&app_id=58479&dnt=1`,
    });
  }
  return list;
})();

export const BIOGRAPHY_DOSSIER: CaseStudy = {
  id: 'bio-ilyes-barbou',
  name: 'Biography · Ilyes Barbou',
  accent: '#ba956e',
  kicker: 'Biography · Ilyes Barbou',
  headlineHtml: 'Ilyes <em>Barbou</em>',
  tagline: 'Film Editor & Creative Producer',
  meta: [
    ['Origin', 'Djerba, Tunisia'],
    ['Education', 'Université Centrale · ESAC Gammarth · La CinéFabrique'],
    ['Focus', 'Film Editing · Creative Production · Multidisciplinary Practice'],
  ],
  intro: [
    'Ilyes Barbou is a Tunisian film editor and creative producer born on the island of Djerba. His artistic journey is guided by one conviction: behind every territory, institution and community lies a collective memory shaped by individual stories waiting to be revealed and preserved. For him, editing is more than a technical craft. It is a way of uncovering meaning within images and creating lasting emotion through rhythm, structure and storytelling.',
  ],
  tiles: [
    ['2019', 'Lycée Technique de Djerba'],
    ['2019–2024', 'Bachelor & Master · Editing'],
    ['JCC 2022', 'Special Mention · Access Denied'],
    ['2025–2026', 'Head of Production · Club Africain'],
  ],
  sections: [
    {
      heading: 'Early Life and Education',
      type: 'prose',
      items: [
        'Ilyes grew up in Djerba and graduated from the Lycée Technique de Djerba with a Technical Sciences diploma in 2019. That same year, he left his native island for Tunis to study cinema.',
        "At Université Centrale de Tunis, he earned a Bachelor's degree in Cinema and Audiovisual Studies, specializing in film editing (2019-2022). During this period, he edited two graduation films. <em>N°111 Zina</em>, directed by Wajdi Ben Rekhaies, received the Best Film Award at the Panorama Film Festival, while <em>Izanami</em>, directed by Mohamed Refki Ayech, won the Jury Prize at the Oujda International Film Festival in Morocco. A third academic collaboration with Ben Rekhaies, <em>The Choice</em> (2022), marked the end of this first chapter of his studies.",
        "He then pursued a Master's degree in Cinema and Audiovisual Sciences, specializing in film editing, at the École Supérieure de l'Audiovisuel et du Cinéma (ESAC) in Gammarth (2022-2024). His graduation project was <em>Knots</em> (2024), a short fiction film directed by Ghazi Arfaoui about a young boy fascinated by psychoanalysis who secretly offers therapy sessions from his parents' garage.",
        "In October 2024, he was invited to La CinéFabrique in Lyon through the Ciné Nomad School programme, where he collaborated with filmmakers from different countries and edited <em>Éclats d'Éternité</em>, a psychological drama directed by Soulaima Khitouni.",
        "Alongside his academic studies, he completed several professional training programmes and certifications, including Al Jazeera's Editing course, Edraak's Digital Advertising programme, entrepreneurship and communication courses from Honoris United Universities, the Projet Voltaire French language certification, and the British Council's Aptis General English assessment.",
      ],
    },
    {
      heading: 'Beginnings in the Film Industry',
      type: 'prose',
      items: [
        'Ilyes entered the professional film industry at an early stage of his career. His first experience came in 2019 during an observational internship at the Carthage Film Festival (JCC). He returned to the festival in 2020 as a trainee video editor and again in 2021, when he edited the official <em>JCC 2K21 Feedbacks</em> video.',
        'He also worked as a trainee video editor for Tunisia Fashion Week in Tozeur (2021), as a junior video editor at Rive Gauche Rive Droite Marketing (2021), completed his end-of-study internship at Attessia TV in 2022, and later joined Iris Production as a junior video editor.',
      ],
    },
    {
      heading: 'Feature Documentary and Television',
      type: 'prose',
      items: [
        "His first feature-length editing project came immediately after his graduation internship with <em>Access Denied</em> (2022), a documentary directed by Heifel Ben Youssef and produced by Iris Production. The film follows Ramzi, a young Tunisian living with Tourette syndrome who fights for access to cannabis-based medical treatment while gradually finding purpose through theatre. It received a Special Mention at the 2022 Carthage Film Festival (JCC) before touring through several public screenings. At the time, Ilyes was among the youngest editors represented in the festival's official competition.",
        "He remained at Iris Production as a senior video editor (2022-2023), contributing to corporate films, institutional productions and fiction projects. During this period, he collaborated again with Heifel Ben Youssef on <em>The Words We Don't Say</em> (2023), a short fiction film produced for the Tunisian Association for Reproductive Health (ATSR). His clients also included Expertise France, Enda Inter-Arabe, Enda Tamweel and BSG.",
        'In 2024, he joined the editing team of <em>Beb El Rezk</em>, a 20-episode television drama directed by Heifel Ben Youssef and broadcast during Ramadan on Al Watania 1. The series follows Slim, who returns to Tunisia after twenty-three years of exile and confronts a powerful businessman whose fortune was built on corruption and the exploitation of workers. The project marked an important milestone in his transition toward large-scale television productions.',
      ],
    },
    {
      heading: 'Selected Filmography',
      lead: 'Alongside these productions, Ilyes has edited a wide range of documentaries, fiction films and television programmes, including:',
      type: 'prose',
      items: [],
      bullets: [
        '<em>Between Planes</em> (2024), a documentary directed by Mohamed Amine El Kadhi about a man who spends his youth dreaming of leaving Tunisia before ultimately deciding to stay.',
        '<em>MERdum</em> (2024), a documentary directed by Hazar Abbassi exploring marine pollution in the Oued Meliane and the Gulf of Tunis.',
        '<em>Les Liens du doute</em> (2024), a short fiction film directed by Wajdi Ben Rekhaies.',
        '<em>Chokran</em> (2025), a television programme celebrating people and institutions whose contributions have positively impacted society, directed by Ahmed Bouriga for Telvza TV and produced by Pulse Prod.',
        "<em>Terba7 Trawa7</em> (2026), a children's television programme directed by Houssem Nefzi for Tunisna TV and produced by Pulse Prod.",
      ],
      afterParagraphs: [
        "Beyond cinema and television, he has collaborated on commercial, artistic and cultural productions. He co-edited, alongside Ahmed Oueslati, the Kickstarter campaign film for <em>Bag of Bones</em> playing cards (Artiphany, produced by Brika Agency), edited the promotional film for the <em>RAW</em> exhibition at Musk & Amber Gallery, produced the <em>AI Hack Tunisia</em> aftermovie for Innov'i - EU4Innovation, the <em>Point Doc 2022</em> aftermovie for Doc House and Ocean Studio, and several cultural films for the Tunisian Ministry of Cultural Affairs, including the Tunis International Book Fair. His clients have also included the Tunisian Handball Federation and BYD.",
      ],
    },
    {
      heading: 'From Editing to Production at Club Africain',
      type: 'prose',
      items: [
        'Alongside his work in cinema, Ilyes gradually expanded his practice beyond editing into production and creative management.',
        "He joined Club Africain, one of Tunisia's most historic sports institutions, first as a video editor and later as a senior video editor. From February 2025 to November 2026, he served as Head of Production, contributing to the development of several audiovisual initiatives centred on collective memory, identity and popular heritage.",
        "He was also a key contributor to <strong>Lefri9i Play</strong>, the club's video-on-demand platform, where he participated in the conception and production of original digital content.",
        'This experience broadened his role beyond editing, allowing him to oversee projects from concept development to final delivery while coordinating creative teams, production workflows and editorial direction.',
      ],
    },
    {
      heading: 'Multidisciplinary Practice',
      type: 'prose',
      items: [
        'Alongside filmmaking, Ilyes works as a freelance film editor, graphic designer and creative producer. He is proficient in Adobe Premiere Pro, Avid Media Composer, DaVinci Resolve, After Effects, Photoshop, Illustrator, Audition, Lightroom and OBS Studio.',
        "He is also the creator of <em>Lass' Special Edition</em>, a non-commercial clothing line in which every design reflects a personal story or significant milestone, from his graduation to his experiences at the Carthage Film Festival.",
        'In addition, he has volunteered in communication and media roles for several cultural and student organizations, including the Association Lotos pour la Culture et les Arts and the Union des Étudiants Clubistes.',
      ],
    },
    {
      heading: 'Artistic Vision',
      type: 'prose',
      items: [
        'Today, Ilyes Barbou works at the intersection of cinema, documentary storytelling, television and digital media. Whether editing a feature documentary, shaping the identity of a cultural institution or developing long-form audiovisual projects, his work is driven by the same ambition: transforming images into stories that preserve memory, strengthen collective identity and create lasting emotional impact.',
      ],
    },
  ],
};

export const PHOTO_ALBUMS: PhotoAlbum[] = [
  {
    id: 'tn-derby',
    title: 'TN Derby',
    location: 'Radès, Tunisia',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Flare smoke, civil protection crews, supporter choreographies, and raw matchday atmosphere captured on mobile from the pitch perimeter and stands.',
    coverImage: '/assets/aistudio/1762745637649_8473eb5f.webp',
    photos: [
      {
        id: 'tn-derby-01',
        src: '/assets/aistudio/1762745637649_8473eb5f.webp',
        alt: 'Civil protection responder striding across the track through red flare smoke',
        caption: 'Through the crimson haze — pitchside responder during flare smoke',
        width: 1280,
        height: 885,
      },
      {
        id: 'tn-derby-02',
        src: '/assets/aistudio/1762745634702_1903d966.jpg',
        alt: 'Civil protection crew and security officers framed in thick pink smoke',
        caption: 'Perimeter watch inside dense pink smoke',
        width: 1280,
        height: 798,
      },
      {
        id: 'tn-derby-03',
        src: '/assets/aistudio/1762745635451_1548db03.jpg',
        alt: 'Responder standing guard between crimson flare glow and cyan stadium lights',
        caption: 'Crimson and cyan smoke across the touchline',
        width: 1280,
        height: 655,
      },
      {
        id: 'tn-derby-04',
        src: '/assets/aistudio/1762745642065_7eefedb7.webp',
        alt: 'Monochrome grain photograph of two civil protection volunteers in helmets surrounded by smoke',
        caption: 'Volunteers in the mist — monochrome grain study',
        width: 1280,
        height: 653,
      },
      {
        id: 'tn-derby-05',
        src: '/assets/aistudio/1762745635321_4bc36ada.jpg',
        alt: 'Silhouetted emergency responders beneath the stadium tunnel opening',
        caption: 'Tunnel exit light & overcast sky between clouds of smoke',
        width: 800,
        height: 869,
      },
      {
        id: 'tn-derby-06',
        src: '/assets/aistudio/1762745636228_21d893f1.webp',
        alt: 'Large illustrated supporter tifo unfurled across the stadium stands',
        caption: 'Curva tifo choreography unfurled ahead of kickoff',
        width: 800,
        height: 757,
      },
      {
        id: 'tn-derby-07',
        src: '/assets/aistudio/1762745637199_cc7ba3d3.webp',
        alt: 'Red flares burning above packed stands while smoke drifts over the team bench',
        caption: 'Curva flares and bench atmosphere along the sideline',
        width: 1280,
        height: 690,
      },
      {
        id: 'tn-derby-08',
        src: '/assets/aistudio/1762745645685_63f07d73.webp',
        alt: 'Monochrome stadium floodlights piercing through dark smoke',
        caption: 'Floodlights piercing the smoke canopy',
        width: 1280,
        height: 911,
      },
      {
        id: 'tn-derby-09',
        src: '/assets/aistudio/1762745648461_46cef32d.jpg',
        alt: 'Monochrome wide view of stadium roof trusses and light beams above packed supporters',
        caption: 'Steel trusses and light shafts over the upper stands',
        width: 1280,
        height: 906,
      },
      {
        id: 'tn-derby-10',
        src: '/assets/aistudio/1762745651556_104e58c7.jpg',
        alt: 'Goalpost net framing thousands of red-and-white supporters in the stands',
        caption: 'Red and white stands seen through the goal net',
        width: 1280,
        height: 916,
      },
    ],
  },
  {
    id: 'moovma',
    title: 'Moovma',
    location: 'Radès, Tunisia',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Kinetic shutter blur, monochrome Curva geometry, drums, banners, and red flare smoke captured inside the heart of the stands.',
    coverImage: '/assets/aistudio/1__1__a129986b.webp',
    photos: [
      {
        id: 'moovma-01',
        src: '/assets/aistudio/1__1__a129986b.webp',
        alt: 'Monochrome radial motion around a supporter umbrella in the packed stands',
        caption: 'Spinning terrace — umbrella centered in radial crowd blur',
        width: 1280,
        height: 960,
      },
      {
        id: 'moovma-02',
        src: '/assets/aistudio/1__2__410fdc98.webp',
        alt: 'Supporter in red and blue Ultras hoodie raising both arms in the stands',
        caption: 'Ultras colors raised under the stadium canopy',
        width: 1280,
        height: 1080,
      },
      {
        id: 'moovma-03',
        src: '/assets/aistudio/1__3__a73556dc.webp',
        alt: 'Two hands gripping the tifo rigging net against moody stadium clouds',
        caption: 'Holding the tifo rigging line beneath overcast skies',
        width: 1280,
        height: 960,
      },
      {
        id: 'moovma-04',
        src: '/assets/aistudio/1__4__da85ea49.webp',
        alt: 'Motion-blurred drummer energizing the Curva terrace',
        caption: 'Drumbeat and chant cadence in kinetic motion',
        width: 1280,
        height: 916,
      },
      {
        id: 'moovma-05',
        src: '/assets/aistudio/1__5__1ddda762.webp',
        alt: 'Monochrome wide-angle Curva stands beneath a waving banner and stadium roof',
        caption: 'Monochrome Curva beneath the waving terrace banner',
        width: 1280,
        height: 916,
      },
      {
        id: 'moovma-06',
        src: '/assets/aistudio/1__6__12ad628b.jpg',
        alt: 'Silhouetted hands raised inside dense crimson flare smoke',
        caption: 'Hands reaching through dense crimson flare smoke',
        width: 1280,
        height: 716,
      },
      {
        id: 'moovma-07',
        src: '/assets/aistudio/1__7__48c3f1e9.jpg',
        alt: 'Panoramic red-and-blue flag cutting across the roaring terrace',
        caption: 'Panoramic sweep — flag flying across the Curva',
        width: 1280,
        height: 391,
      },
      {
        id: 'moovma-08',
        src: '/assets/aistudio/1__8__3381c08e.jpg',
        alt: 'Monochrome radial blur across the packed stadium bowl and open sky',
        caption: 'Stadium bowl converging in monochrome shutter blur',
        width: 1280,
        height: 759,
      },
      {
        id: 'moovma-09',
        src: '/assets/aistudio/1__9__16be7a17.webp',
        alt: 'Hand gesturing toward the CA 2–0 CSS stadium scoreboard in monochrome',
        caption: 'Two-nil on the Radès scoreboard in monochrome panorama',
        width: 1280,
        height: 455,
      },
      {
        id: 'moovma-10',
        src: '/assets/aistudio/1__10__75daa42f.webp',
        alt: 'Crimson flare burning bright amid rising night smoke in the stands',
        caption: 'Night flare igniting the dark terrace smoke',
        width: 1280,
        height: 960,
      },
      {
        id: 'moovma-11',
        src: '/assets/aistudio/1__11__28688857.webp',
        alt: 'Wide terrace view behind supporters raising arms toward the pitch perimeter',
        caption: 'Open-arm terrace chorus overlooking the pitch',
        width: 1280,
        height: 709,
      },
      {
        id: 'moovma-12',
        src: '/assets/aistudio/1__12__79d253a7.jpg',
        alt: 'Young supporter holding a blazing red flare and scarf aloft in the stands',
        caption: 'Torch held high in red flare light',
        width: 1280,
        height: 598,
      },
    ],
  },
  {
    id: 'quietude',
    title: 'Quietude',
    location: 'Basilica & Cathedral Studies',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Vaulted stone symmetry, stained-glass silence, candlelit chapels, and sculptural geometry photographed across historic sanctuaries.',
    coverImage: '/assets/aistudio/1000041234_c39552be.webp',
    photos: [
      {
        id: 'quietude-01',
        src: '/assets/aistudio/1000041234_c39552be.webp',
        alt: 'Gothic cathedral nave looking up toward vaulted stone ceiling, rose window, and illuminated altar',
        caption: 'Cathedral nave and rose window rising into stone vaults',
        width: 3000,
        height: 4000,
      },
      {
        id: 'quietude-02',
        src: '/assets/aistudio/1000041246_2bb1d6bc.webp',
        alt: 'Symmetrical low-angle view of ribbed stone cathedral arches, columns, and stained-glass clerestory windows',
        caption: 'Ribbed vault geometry and stained-glass clerestory rhythm',
        width: 3000,
        height: 4000,
      },
      {
        id: 'quietude-03',
        src: '/assets/aistudio/1000041248_07292462.webp',
        alt: 'Sculpted stone saint statue holding an open book beside fluted church pillars and stained glass',
        caption: 'Stone saint beside fluted colonnade and stained glass',
        width: 2768,
        height: 3690,
      },
      {
        id: 'quietude-04',
        src: '/assets/aistudio/1000041252_840790ce.webp',
        alt: 'Quiet worshippers seated at a candlelit side chapel altar beneath a classical Nativity painting and Gothic arches',
        caption: 'Candlelit side chapel stillness beneath arched stone',
        width: 2951,
        height: 3999,
      },
      {
        id: 'quietude-05',
        src: '/assets/aistudio/1000042562_13a9d040.webp',
        alt: 'Low-angle limestone basilica bell tower with carved winged angel sculpture set against a deep blue sky',
        caption: 'Basilica bell tower and winged angel against clear blue sky',
        width: 3000,
        height: 4000,
      },
      {
        id: 'quietude-06',
        src: '/assets/aistudio/1000042571_c818e3a9.webp',
        alt: 'Low-angle monumental white stone statue with arms raised against a crisp blue sky',
        caption: 'Monumental stone silhouette reaching toward the sky',
        width: 3000,
        height: 4000,
      },
      {
        id: 'quietude-07',
        src: '/assets/aistudio/1000042584_809a5e37.webp',
        alt: 'Gilded Madonna and Child statue framed by marble ex-voto plaques and a carved wooden ship votive offering',
        caption: 'Gilded sanctuary statue surrounded by maritime ex-voto offerings',
        width: 3000,
        height: 4000,
      },
      {
        id: 'quietude-08',
        src: '/assets/aistudio/1000042588_e19886b9.webp',
        alt: 'Ornate mosaic-vaulted apse and illuminated white marble altar inside a richly decorated basilica',
        caption: 'Golden mosaic dome glowing above the marble altar',
        width: 2992,
        height: 3990,
      },
    ],
  },
  {
    id: 'reliquary',
    title: 'Reliquary',
    location: 'Lyon Museums & Cinema Archives',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Cinema relics, Autochrome glass flasks, Roman mosaics, and museum vitrines framed through reflections and Brutalist light.',
    coverImage: '/assets/aistudio/1000041607_6b11aabf.webp',
    photos: [
      {
        id: 'reliquary-01',
        src: '/assets/aistudio/1000041495_730af543.webp',
        alt: 'Photographer framing the Institut Lumière entrance beside a portrait billboard of Louis and Auguste Lumière in Lyon',
        caption: 'At the threshold of the Institut Lumière in Lyon',
        width: 2861,
        height: 3943,
      },
      {
        id: 'reliquary-02',
        src: '/assets/aistudio/1000041607_6b11aabf.webp',
        alt: 'Three dyed potato-starch Autochrome glass flasks and historic Lumière color photography booklets lit inside a wooden vitrine',
        caption: 'Original Lumière Autochrome color dye flasks and booklets',
        width: 2959,
        height: 3584,
      },
      {
        id: 'reliquary-03',
        src: '/assets/aistudio/1000042666_10872484.webp',
        alt: 'Brutalist concrete gallery hall at Lugdunum Museum with curved panoramic window, glass vitrine, and ancient mosaic',
        caption: 'Brutalist concrete light inside the Lugdunum gallery',
        width: 2464,
        height: 3280,
      },
      {
        id: 'reliquary-04',
        src: '/assets/aistudio/1000042656_49f68c89.webp',
        alt: 'Circular concrete overlook framing an ancient geometric Roman mosaic floor from above',
        caption: 'Oculus view over a preserved Roman floor mosaic',
        width: 3000,
        height: 4000,
      },
      {
        id: 'reliquary-05',
        src: '/assets/aistudio/1000042664_746b4461.webp',
        alt: 'Ancient gold necklaces, cameo rings, and sculpted bronze hand wearing jewelry displayed against deep blue velvet',
        caption: 'Antiquity goldwork and bronze hand on midnight velvet',
        width: 2632,
        height: 3999,
      },
      {
        id: 'reliquary-06',
        src: '/assets/aistudio/1000041328_62fc3fa9.webp',
        alt: 'Original V for Vendetta Guy Fawkes mask and wide-brimmed hat preserved behind cinema museum glass',
        caption: 'V for Vendetta mask and hat in the cinema collection',
        width: 3000,
        height: 4000,
      },
      {
        id: 'reliquary-07',
        src: '/assets/aistudio/1000041279_169ad0e3.webp',
        alt: 'Photographer silhouette reflected in glass beside a carved wooden crucifix and draped velvet curtain',
        caption: 'Glass reflection beside carved crucifix and stage drapery',
        width: 3000,
        height: 4000,
      },
      {
        id: 'reliquary-08',
        src: '/assets/aistudio/1000041304_2a4712cf.webp',
        alt: 'Screen-used Chucky animatronic puppet from Bride of Chucky exhibited inside an illuminated museum display case',
        caption: 'Screen-used Chucky animatronic inside the horror vitrine',
        width: 3000,
        height: 4000,
      },
    ],
  },
  {
    id: 'les-jours-heureux',
    title: 'Les Jours Heureux',
    location: 'Lyon',
    date: '2024–2025',
    camera: 'Mobile Photography',
    description:
      'Autumn walks across Lyon—riverside footbridges, Place des Terreaux, hillside rooftops, inscribed walls, and sunlit lake reflections.',
    coverImage: '/assets/aistudio/1000041717_12dad203.webp',
    photos: [
      {
        id: 'les-jours-heureux-01',
        src: '/assets/aistudio/IMG_20241011_115720_037_f20f9673.webp',
        alt: 'Motion-blurred black-and-white family walking beside a steel truss footbridge overlooking the river and hillside',
        caption: 'Blurred footsteps along the steel footbridge in monochrome',
        width: 2661,
        height: 2661,
      },
      {
        id: 'les-jours-heureux-02',
        src: '/assets/aistudio/1000041416_65187a4a.webp',
        alt: 'Pedestrians gathering beside the bronze Bartholdi Fountain horses and historic facades on Place des Terreaux in Lyon',
        caption: 'Bartholdi Fountain and passersby on Place des Terreaux',
        width: 3000,
        height: 3603,
      },
      {
        id: 'les-jours-heureux-03',
        src: '/assets/aistudio/1000041717_12dad203.webp',
        alt: 'Street exhibition panel quoting Jean Moulin and the 1944 CNR program Les jours heureux layered with street reflections',
        caption: 'Les jours heureux exhibition plaque with street reflections',
        width: 3000,
        height: 4000,
      },
      {
        id: 'les-jours-heureux-04',
        src: '/assets/aistudio/1000042651_70e4586f.webp',
        alt: 'Raw concrete wall stamped with minimalist dark typography reading Te voilà des nôtres',
        caption: 'Te voilà des nôtres — concrete gallery inscription',
        width: 3000,
        height: 4000,
      },
      {
        id: 'les-jours-heureux-05',
        src: '/assets/aistudio/1000041388_e6537011.webp',
        alt: 'Weathered stone stairs and wrought-iron handrail beside a barred window and wall quote reading Ceux qui ne se souviennent pas du passé sont condamnés à le revivre',
        caption: 'Hillside stone steps and wall inscription in old Lyon',
        width: 3000,
        height: 3001,
      },
      {
        id: 'les-jours-heureux-06',
        src: '/assets/aistudio/1000042379_bc771440.webp',
        alt: 'Couple walking along a red park path in autumn light while a dark bird flies across a blue sky overhead',
        caption: 'Autumn stroll under open wings in Parc de la Tête d’Or',
        width: 2848,
        height: 3797,
      },
      {
        id: 'les-jours-heureux-07',
        src: '/assets/aistudio/1000042433_9794ea69.webp',
        alt: 'Classical stone garden statue rising above patterned red and green floral beds against a clear blue sky',
        caption: 'Garden statue above geometric autumn flowerbeds',
        width: 3000,
        height: 4000,
      },
      {
        id: 'les-jours-heureux-08',
        src: '/assets/aistudio/1000041393_6ef98875.webp',
        alt: 'Terracotta rooftops of Lyon glimpsed in the distance through tall hillside trees and autumn branches',
        caption: 'Lyon terracotta rooftops framed through hillside trees',
        width: 3000,
        height: 4000,
      },
      {
        id: 'les-jours-heureux-09',
        src: '/assets/aistudio/1000042258_374e225b.webp',
        alt: 'Mallard duck swimming across a calm park pond filled with reflected golden foliage, floating leaves, and a diagonal sun flare',
        caption: 'Golden foliage reflections and sun flare on the pond',
        width: 3000,
        height: 4000,
      },
      {
        id: 'les-jours-heureux-10',
        src: '/assets/aistudio/1000042411_b8d97872.webp',
        alt: 'Young boy beside a bicycle and crouching woman photographing two white swans gliding along an emerald lake edge',
        caption: 'Two white swans and quiet shoreline encounter by the lake',
        width: 3000,
        height: 4000,
      },
    ],
  },
  {
    id: 'canopy',
    title: 'Canopy',
    location: 'Botanical Skies & Foliage',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Looking upward through night eucalyptus branches, streetlit acacia foliage, bougainvillea blossoms, and turquoise iron loops against shifting skies.',
    coverImage: '/assets/aistudio/img2_27de66f1.webp',
    photos: [
      {
        id: 'canopy-01',
        src: '/assets/aistudio/504060503_18277510831261426_2948023139735074460_n_54d1f76f.jpg',
        alt: 'Full moon glowing softly behind dark eucalyptus branches and silhouetted treetops against a deep blue twilight sky',
        caption: 'Moonlight filtered through night eucalyptus branches',
        width: 1170,
        height: 1490,
      },
      {
        id: 'canopy-02',
        src: '/assets/aistudio/img2_27de66f1.webp',
        alt: 'Streetlit golden and russet acacia leaves arching above a weathered cream apartment facade under a pitch-dark night sky',
        caption: 'Warm streetlit acacia canopy above a quiet facade',
        width: 2464,
        height: 2464,
      },
      {
        id: 'canopy-03',
        src: '/assets/aistudio/1000027840-01_f0dd2bcf.webp',
        alt: 'Vibrant magenta bougainvillea canopy overhanging from above against moody teal-grey storm clouds',
        caption: 'Magenta bougainvillea canopy beneath storm clouds',
        width: 2416,
        height: 3999,
      },
      {
        id: 'canopy-04',
        src: '/assets/aistudio/825277451_18338054563261426_9025824688082311588_n_86dcaa42.webp',
        alt: 'Shallow-depth close-up of turquoise wrought-iron railing loops framing sunlit plaster walls and magenta bougainvillea',
        caption: 'Turquoise iron railing framing sunlit plaster and bougainvillea',
        width: 2752,
        height: 3680,
      },
    ],
  },
  {
    id: 'letters-to-nowhere',
    title: 'Letters to Nowhere',
    location: 'Urban Walls & Street Traces',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Stencils, handwritten inscriptions, weathered transit plaques, and torn street typography left across city walls and pavement.',
    coverImage: '/assets/aistudio/703907482_18320823721261426_2721042397631350288_n_89ca100a.jpg',
    photos: [
      {
        id: 'letters-to-nowhere-01',
        src: '/assets/aistudio/502668933_18276802054261426_1967783524868909600_n_75509f10.jpg',
        alt: 'Monochrome close-up of a discarded Arabic certificate of appreciation resting on pavement beside a black plastic bag',
        caption: 'Discarded recognition certificate on night pavement',
        width: 1170,
        height: 1170,
      },
      {
        id: 'letters-to-nowhere-02',
        src: '/assets/aistudio/658038568_18314216362261426_953814648421562386_n_2eed9566.jpg',
        alt: 'Curved stone building facade stenciled in black Arabic script between iron-barred windows',
        caption: 'Arabic street stencil across a curved stone facade',
        width: 1170,
        height: 1337,
      },
      {
        id: 'letters-to-nowhere-03',
        src: '/assets/aistudio/660295828_18314217322261426_685064219997805120_n_f749297d.jpg',
        alt: 'Red brick wall painted with bold Arabic calligraphy beside a faded green VOTE stencil peeking over foreground concrete',
        caption: 'Layered brick calligraphy and faded vote stencil',
        width: 1170,
        height: 613,
      },
      {
        id: 'letters-to-nowhere-04',
        src: '/assets/aistudio/589905113_18300160468261426_5656904257450887248_n_d6d70c85.webp',
        alt: 'Wall mirror on white tiles reflecting a wooden door beside handwritten marker text reading IL EST 13h12',
        caption: 'Tiled mirror reflection beside IL EST 13h12 inscription',
        width: 1170,
        height: 410,
      },
      {
        id: 'letters-to-nowhere-05',
        src: '/assets/aistudio/703907482_18320823721261426_2721042397631350288_n_89ca100a.jpg',
        alt: 'Sepia concrete wall framed by hanging dry branches bearing handwritten Arabic graffiti signed Joudran 216',
        caption: 'Handwritten Arabic verse under overhanging branches',
        width: 1170,
        height: 1170,
      },
      {
        id: 'letters-to-nowhere-06',
        src: '/assets/aistudio/703924574_18320823997261426_8632263750474513554_n_7432674e.webp',
        alt: 'Square-framed handwritten black marker inscription reading IL EST 13h12 with smudged handprints on plaster',
        caption: 'Close study of IL EST 13h12 wall inscription',
        width: 1170,
        height: 1170,
      },
      {
        id: 'letters-to-nowhere-07',
        src: '/assets/aistudio/498149026_18275509534261426_2000028258903944161_n_7d8f30a9.jpg',
        alt: 'Weathered orange transit roof sign marked Al-Horreya 2 resting on a vehicle roof beneath red storefront lettering',
        caption: 'Weathered Al-Horreya 2 transit plaque on a rooftop',
        width: 1170,
        height: 722,
      },
      {
        id: 'letters-to-nowhere-08',
        src: '/assets/aistudio/504511273_18277511098261426_2947966467121242688_n_cf78cfd5.jpg',
        alt: 'Grainy blue-toned concrete surface bearing handwritten Arabic text reading Inni Muhajir and K14',
        caption: 'Concrete grain inscribed Inni Muhajir · K14',
        width: 1170,
        height: 1170,
      },
    ],
  },
  {
    id: 'liminal',
    title: 'Liminal',
    location: 'Thresholds & Empty Architecture',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Unpeopled architectural thresholds, deserted tracks, empty shoreline seating, concrete overhangs, and solitary objects suspended between stillness and transit.',
    coverImage: '/assets/aistudio/625056616_18103216552644309_3072945956923079543_n_d076c8ae.webp',
    photos: [
      {
        id: 'liminal-01',
        src: '/assets/aistudio/624088421_18109535230589286_1853850717118676304_n_ef2fc080.webp',
        alt: 'Monochrome night harbor scene framed behind a white balustrade with small moored boats resting in dark still water',
        caption: 'Moored boats in dark harbor water beyond the balustrade',
        width: 1170,
        height: 1186,
      },
      {
        id: 'liminal-02',
        src: '/assets/aistudio/625056616_18103216552644309_3072945956923079543_n_d076c8ae.webp',
        alt: 'Dramatic black-and-white wide-angle view along empty railway tracks and overhead catenary gantries under dark storm clouds',
        caption: 'Empty railway tracks disappearing beneath gathering storm clouds',
        width: 1170,
        height: 1170,
      },
      {
        id: 'liminal-03',
        src: '/assets/aistudio/541185087_18286801879261426_213874924175062262_n_7a118452.jpg',
        alt: 'Diagonal high-angle view of empty turquoise wooden chairs and tables aligned along a rocky shoreline beside rippled water',
        caption: 'Empty turquoise wooden chairs lined along the rocky shore',
        width: 1170,
        height: 828,
      },
      {
        id: 'liminal-04',
        src: '/assets/aistudio/659633597_18575860177016220_740452721289571848_n_ec841719.webp',
        alt: 'Grainy monochrome low-angle photograph of an abandoned sofa standing in wild grass in front of a brutalist concrete stadium',
        caption: 'Abandoned sofa in wild grass facing the concrete stadium',
        width: 1440,
        height: 1689,
      },
      {
        id: 'liminal-05',
        src: '/assets/aistudio/1000023311-01_579e8e30.webp',
        alt: 'Minimalist upward perspective framed by an angular concrete balcony overhang against bright overcast clouds',
        caption: 'Concrete overhang slicing a bright overcast sky',
        width: 1079,
        height: 1920,
      },
      {
        id: 'liminal-06',
        src: '/assets/aistudio/517437408_18281281120261426_2902627878318554264_n_b41fb1e2.jpg',
        alt: 'Single discarded black heeled shoe lying on dusk gravel looking toward an arched blue bridge beneath a pink-to-teal twilight sky',
        caption: 'Discarded heel on twilight gravel facing the arched bridge',
        width: 1440,
        height: 1440,
      },
    ],
  },
  {
    id: 'limbo',
    title: 'Limbo',
    location: 'Nocturnal Streets & Night Blur',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Late-night streets, solitary pedestrians, amber window streaks, rain-slicked tarmac, and slow-shutter traffic blur in deep shadow.',
    coverImage: '/assets/aistudio/499074393_18275509936261426_798294144338152061_n_d6b19d2d.webp',
    photos: [
      {
        id: 'limbo-01',
        src: '/assets/aistudio/623204867_18076589087594004_6371772742050723147_n_bef1a018.webp',
        alt: 'Monochrome narrow night street lined with parked cars and streetlamps as a solitary pedestrian walks into shadow',
        caption: 'Solitary figure walking down a monochrome night alley',
        width: 1170,
        height: 1170,
      },
      {
        id: 'limbo-02',
        src: '/assets/aistudio/499074393_18275509936261426_798294144338152061_n_d6b19d2d.webp',
        alt: 'Slow-shutter night street frame capturing a blanket-wrapped person seated on a yellow chair beside a blue-lit cart as traffic blurs past',
        caption: 'Stillness on a yellow street chair amidst blurred night traffic',
        width: 1170,
        height: 1153,
      },
      {
        id: 'limbo-03',
        src: '/assets/aistudio/598646425_18300535105261426_4686207038104649641_n_288f8c77.webp',
        alt: 'Intentional camera-movement blur streaking warm golden apartment windows across a dark building facade at night',
        caption: 'Blurred amber apartment windows glowing at night',
        width: 1170,
        height: 1170,
      },
      {
        id: 'limbo-04',
        src: '/assets/aistudio/614472223_18304005019261426_5879706433999948011_n_85156bf5.webp',
        alt: 'White barred police van parked at night beside a red no-entry sign and peeling plaster wall on rain-slicked asphalt with caption Wrong turn, Real life',
        caption: 'Wrong turn, Real life — night alley behind the no-entry sign',
        width: 1170,
        height: 1170,
      },
    ],
  },
  {
    id: 'courtyards',
    title: 'Sunlit Courtyards',
    location: 'Tunisia',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Daylight neighborhood geometry, jasmine sellers under courtyard shade, diamond iron window grates, and children playing beneath leafy balconies.',
    coverImage: '/assets/aistudio/626450225_18170634376384186_8003978193180673165_n_18ff9eff.webp',
    photos: [
      {
        id: 'courtyards-01',
        src: '/assets/aistudio/626450225_18170634376384186_8003978193180673165_n_18ff9eff.webp',
        alt: 'Whitewashed courtyard houses, bright cumulus clouds, and a distant concrete stadium facade framed through diamond iron window bars',
        caption: 'Neighborhood rooftops and distant stadium behind diamond bars',
        width: 1440,
        height: 1476,
      },
      {
        id: 'courtyards-02',
        src: '/assets/aistudio/732504744_18326752447261426_1638501502523982307_n_64266953.webp',
        alt: 'Young people in straw hats and bright shirts holding woven baskets filled with white jasmine bouquets beneath courtyard shade',
        caption: 'Straw hats and woven jasmine baskets in courtyard shade',
        width: 1031,
        height: 1031,
      },
      {
        id: 'courtyards-03',
        src: '/assets/aistudio/658016439_18573180838028377_574663813139090260_n_5ad81443.webp',
        alt: 'Elevated view through leafy courtyard branches of neighborhood children playing on a mat in front of an apartment building',
        caption: 'Children playing in the courtyard seen through leafy branches',
        width: 1170,
        height: 1463,
      },
    ],
  },
  {
    id: 'solace',
    title: 'Solace',
    location: 'Quiet Companions & Still Corners',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Gentle monochrome encounters with stray cats, huddled kittens, lakeside ducks, and a sleeping dog resting in sheltered street corners.',
    coverImage: '/assets/aistudio/502544213_18276802384261426_2010272716166577992_n_c9735c8e.jpg',
    photos: [
      {
        id: 'solace-01',
        src: '/assets/aistudio/623210497_18088322329874827_3737916982865169279_n_7ab30b1a.webp',
        alt: 'Monochrome portrait of a wide-eyed tabby street cat standing beside a plastic stool in a quiet shadowed alley',
        caption: 'Wide-eyed tabby resting beside a street stool at night',
        width: 1170,
        height: 1231,
      },
      {
        id: 'solace-02',
        src: '/assets/aistudio/625121342_18095241854496124_5325010704342107058_n_10c3bf9a.webp',
        alt: 'Grainy black-and-white frame of ducks gathered at the tip of a stone jetty surrounded by rippled water and overhanging trees',
        caption: 'Ducks resting at the tip of a stone jetty on calm water',
        width: 1170,
        height: 1170,
      },
      {
        id: 'solace-03',
        src: '/assets/aistudio/502544213_18276802384261426_2010272716166577992_n_c9735c8e.jpg',
        alt: 'Monochrome study of two stray kittens curled together on stone pavement, one watching calmly while the other sleeps',
        caption: 'Two kittens huddled together on stone pavement',
        width: 1440,
        height: 1440,
      },
      {
        id: 'solace-04',
        src: '/assets/aistudio/619647378_18055382945377624_7944850289225721199_n_b03dcf5b.jpg',
        alt: 'Monochrome doorway at night with a stray dog curled asleep beside café chairs as a soft beam of light crosses the iron gate',
        caption: 'Sleeping dog sheltered beside café chairs in a quiet doorway',
        width: 1170,
        height: 1170,
      },
    ],
  },
  {
    id: 'departure',
    title: 'Departure',
    location: 'Coasts, Harbors & Dusk Horizons',
    date: '2025',
    camera: 'Mobile Photography',
    description:
      'Mediterranean coasts, fishing trawlers moored below old fortresses, twilight horizons, and figures wading into open sea.',
    coverImage: '/assets/aistudio/541552396_18286685449261426_3866145647259369371_n_a8b5f52b.jpg',
    photos: [
      {
        id: 'departure-01',
        src: '/assets/aistudio/541552396_18286685449261426_3866145647259369371_n_a8b5f52b.jpg',
        alt: 'Rocky sunlit Mediterranean coast where anglers cast fishing lines beside a parked blue moped carrying a yellow plastic crate',
        caption: 'Blue moped and anglers overlooking rocky Mediterranean surf',
        width: 1170,
        height: 752,
      },
      {
        id: 'departure-02',
        src: '/assets/aistudio/541191734_18286685278261426_3924158549734768261_n_1589ff68.jpg',
        alt: 'Blue-and-white fishing trawler moored at a concrete harbor quay beneath an ancient hilltop stone fortress in late-afternoon sun',
        caption: 'Moored trawler at the harbor quay below the hilltop fortress',
        width: 1440,
        height: 757,
      },
      {
        id: 'departure-03',
        src: '/assets/aistudio/541562859_18286685395261426_5339776806987827106_n_ed4d743d.jpg',
        alt: 'Clustered wooden fishing boats rigged with red flags and canopy nets, a white cat resting on the bow, and a lifebuoy marked OMAR 417 NA',
        caption: 'Harbor skiffs, resting white cat, and OMAR 417 lifebuoy',
        width: 1170,
        height: 648,
      },
      {
        id: 'departure-04',
        src: '/assets/aistudio/539120661_18286148017261426_8068388588806734741_n_2331041e.webp',
        alt: 'Teenagers wrestling playfully on coastal sand beside a moored white-and-red fishing boat at twilight with caption The body plays, the soul remembers',
        caption: 'The body plays, the soul remembers — twilight sand beside the hull',
        width: 1170,
        height: 528,
      },
      {
        id: 'departure-05',
        src: '/assets/aistudio/539354686_18286172992261426_1285647615098791643_n_83ef46e2.jpg',
        alt: 'Two silhouettes standing by a fishing boat facing an orange sunset over calm sea water with caption A dialogue of horizons',
        caption: 'A dialogue of horizons — sunset silhouettes along the shoreline',
        width: 1148,
        height: 464,
      },
      {
        id: 'departure-06',
        src: '/assets/aistudio/825277232_18338054653261426_4245565218581975293_n_f3ccde4e.jpg',
        alt: 'Older swimmer stepping across shoreline rocks into rolling dusk waves beneath soft pink clouds, framed beside a concrete wall',
        caption: 'Older swimmer stepping along coastal rocks at dusk',
        width: 1170,
        height: 1558,
      },
    ],
  },
];

export const DESKTOP_WALLPAPER_URL = '/assets/aistudio/image_5834a72a.png';
export const PORTFOLIO_FOLDER_LABEL = 'Home Page';

export interface PressArticle {
  id: string;
  title: string;
  outlet: string;
  publishedDate: string;
  publishedDateFr: string;
  excerpt: string;
  excerptFr: string;
  thumbnail: string;
  url: string;
}

export interface SecretPressArchive {
  slug: string;
  hash: string;
  filmId: string;
  title: string;
  subtitle: string;
  subtitleFr: string;
  intro: string;
  introFr: string;
  articles: PressArticle[];
}

export const SECRET_PRESS_ARCHIVES: Record<string, SecretPressArchive> = {
  'access-denied': {
    slug: 'access-denied',
    hash: '#access-denied-press',
    filmId: 'access-denied',
    title: 'Access Denied — Press & Media',
    subtitle: 'Carthage Film Festival (JCC 2022) · Special Mention · Feature Documentary',
    subtitleFr: 'Journées Cinématographiques de Carthage (JCC 2022) · Mention Spéciale · Long-métrage Documentaire',
    intro:
      'Selected Tunisian and Maghreb press reviews, interviews, and JCC 2022 festival dispatches covering Heifel Ben Youssef’s feature documentary edited by Ilyes Barbou.',
    introFr:
      'Sélection d’articles, critiques et comptes rendus parus dans la presse tunisienne et maghrébine autour du long-métrage documentaire réalisé par Heifel Ben Youssef et monté par Ilyes Barbou aux JCC 2022.',
    articles: [
      {
        id: 'nawaat-jcc-2022',
        outlet: 'Nawaat',
        title: 'JCC 2022 : « Access denied », quand le symbole dépasse l’histoire',
        publishedDate: 'Nov 7, 2022',
        publishedDateFr: '7 nov. 2022',
        excerpt:
          'Review highlighting the tragicomic opening tone, Ramzi’s rare neurological struggle, and the film’s Special Mention in the JCC 2022 Documentary Feature competition.',
        excerptFr:
          'Critique soulignant le ton tragicomique d’ouverture, le combat de Ramzi et la Mention Spéciale obtenue aux JCC 2022 en compétition longs-métrages documentaires.',
        thumbnail: 'https://cdn.nawaat.org/wp-content/uploads/2022/11/access-denied-film-feat.jpg',
        url: 'https://nawaat.org/2022/11/07/jcc-2022-access-denied-quand-le-symbole-depasse-lhistoire/',
      },
      {
        id: 'kapitalis-bouleverse',
        outlet: 'Kapitalis',
        title: 'Cinéma tunisien : « Denied access », le film qui a bouleversé le public des JCC 2022',
        publishedDate: 'Nov 1, 2022',
        publishedDateFr: '1 nov. 2022',
        excerpt:
          'Feature coverage of the emotional Carthage Film Festival screening where audiences left deeply moved by Heifel Ben Youssef’s documentary.',
        excerptFr:
          'Retour sur la projection poignante aux JCC 2022 d’un public profondément bouleversé par le documentaire de Heifel Ben Youssef.',
        thumbnail: 'https://kapitalis.com/tunisie/wp-content/uploads/2022/11/Denied-access-JCC.jpg',
        url: 'https://kapitalis.com/tunisie/2022/11/01/cinema-tunisien-denied-access-le-film-qui-a-bouleverse-le-public-des-jcc-2022/',
      },
      {
        id: 'tekiano-loi-52',
        outlet: 'Tekiano',
        title:
          'Film Access Denied : Le combat poignant de Ramzi pour changer la loi sur les stupéfiants aka Loi 52',
        publishedDate: 'Oct 31, 2022',
        publishedDateFr: '31 oct. 2022',
        excerpt:
          'Spotlight on Ramzi’s personal fight against Tunisia’s Law 52 for medical access to cannabis treatment to ease his Tourette syndrome symptoms.',
        excerptFr:
          'Éclairage sur le combat personnel de Ramzi face à la Loi 52 pour obtenir une autorisation de traitement médical apaisant son syndrome de Tourette.',
        thumbnail: 'https://cdn1.webmanagercenter.com/tekiano/wp-content/uploads/2022/10/film-access-denied-.jpg',
        url: 'https://www.tekiano.com/2022/10/31/film-access-denied-le-combat-poignant-de-ramzi-pour-changer-la-loi-sur-les-stupefiants-aka-loi-52/',
      },
      {
        id: 'kapitalis-competition',
        outlet: 'Kapitalis',
        title: '« Access denied » nouveau film de Heifel Ben Youssef dans la compétition des JCC 2022',
        publishedDate: 'Oct 17, 2022',
        publishedDateFr: '17 oct. 2022',
        excerpt:
          'Official selection announcement as Access Denied entered the JCC 2022 feature documentary official competition.',
        excerptFr:
          'Annonce de la sélection officielle d’Access Denied en compétition des longs-métrages documentaires lors de la 33e édition des JCC 2022.',
        thumbnail: 'https://kapitalis.com/tunisie/wp-content/uploads/2022/10/Access-denied.jpg',
        url: 'https://kapitalis.com/tunisie/2022/10/17/access-denied-nouveau-film-de-heifel-ben-youssef-dans-la-competition-des-jcc-2022/',
      },
      {
        id: 'leaders-palmares',
        outlet: 'Leaders',
        title: 'Clôture en beauté des JCC 2022 : Un palmarès éloquent (Album photos)',
        publishedDate: 'Nov 6, 2022',
        publishedDateFr: '6 nov. 2022',
        excerpt:
          'JCC 2022 closing ceremony report and photo gallery documenting the official awards and distinctions.',
        excerptFr:
          'Compte rendu et album photo de la cérémonie de clôture des JCC 2022 revenant sur l’ensemble du palmarès officiel.',
        thumbnail: 'https://www.leaders.com.tn/uploads/content/thumbnails/166775882850_content.jpg',
        url: 'https://www.leaders.com.tn/article/34066-cloture-en-beaute-des-jcc-2022-un-palmares-eloquent-album-photos',
      },
      {
        id: 'tekiano-palmares',
        outlet: 'Tekiano',
        title: 'JCC 2022 : Les films tunisiens remportent 3 prix et 2 mentions spéciales',
        publishedDate: 'Nov 6, 2022',
        publishedDateFr: '6 nov. 2022',
        excerpt:
          'Full JCC 2022 awards roundup noting the Tunisian documentary prizes and official Special Mentions.',
        excerptFr:
          'Bilan complet du palmarès des JCC 2022 saluant les films tunisiens récompensés par trois prix et deux mentions spéciales.',
        thumbnail: 'https://cdn1.webmanagercenter.com/tekiano/wp-content/uploads/2022/11/JCC-2022-3nov-01.jpg',
        url: 'https://www.tekiano.com/2022/11/06/journees-cinematographiques-de-carthage-jcc-2022-les-films-tunisiens-remportent-3-prix-et-2-mentions-speciales/',
      },
    ],
  },
  zina: {
    slug: 'zina',
    hash: '#zina-press',
    filmId: 'zina',
    title: 'N°111 Zina — Press & Media',
    subtitle: 'Short Fiction · Festival Selections, Jury Honours & Screenings',
    subtitleFr: 'Court-métrage de fiction · Sélections en festivals, Prix du Jury & Projections',
    intro:
      'Press coverage, festival awards, and academic highlights celebrating Wajdi Ben Rekhaies’s short film N°111 Zina edited by Ilyes Barbou—from Oujda to the 8th Panorama International Short Film Festival.',
    introFr:
      'Revue de presse, distinctions en festivals et retours académiques autour du court-métrage N°111 Zina de Wajdi Ben Rekhaies monté par Ilyes Barbou — d’Oujda à la 8e édition du Festival International du Court-Métrage Panorama.',
    articles: [
      {
        id: 'uc-zina-panorama',
        outlet: 'Université Centrale',
        title:
          'Les étudiants de l’Université Centrale de Communication ont remporté le prix du meilleur film d’école au PISFF Panorama — N°111 Zina',
        publishedDate: 'Feb 2023',
        publishedDateFr: 'Fév. 2023',
        excerpt:
          'Official announcement from Université Centrale celebrating N°111 Zina winning Best School Film at the 8th Panorama International Short Film Festival.',
        excerptFr:
          'Annonce de l’Université Centrale saluant le prix du meilleur film d’école remporté par N°111 Zina lors de la 8e édition du festival Panorama.',
        thumbnail: '/assets/press/uc-zina-panorama.jpg',
        url: 'https://www.facebook.com/universitecentraledetunisie/posts/les-étudiants-de-luniversité-centrale-de-communication-ont-remporté-le-prix-du-m/6539258422755034/',
      },
      {
        id: 'kapitalis-panorama-palmares',
        outlet: 'Kapitalis',
        title: 'Trois films tunisiens primés au Festival international du court-métrage (Panorama)',
        publishedDate: 'Feb 13, 2023',
        publishedDateFr: '13 fév. 2023',
        excerpt:
          'Coverage of the 8th Panorama International Short Film Festival awards at the Tunisian Cinematheque, spotlighting the winning Tunisian shorts.',
        excerptFr:
          'Compte rendu du palmarès de la 8e édition du Festival international du court-métrage Panorama à la Cinémathèque tunisienne mettant à l’honneur les courts-métrages tunisiens primés.',
        thumbnail: 'https://kapitalis.com/tunisie/wp-content/uploads/2023/02/Panorama-Festival.jpg',
        url: 'https://kapitalis.com/tunisie/2023/02/13/trois-films-tunisiens-primes-au-festival-international-du-court-metrage-panorama/',
      },
      {
        id: 'kapitalis-panorama-cinematheque',
        outlet: 'Kapitalis',
        title: 'Cinémathèque tunisienne : Projection des films gagnants du Festival Panorama',
        publishedDate: 'Feb 28, 2023',
        publishedDateFr: '28 fév. 2023',
        excerpt:
          'Announcement of the special screening of the 8th Panorama International Short Film Festival winning films at the Tunisian Cinematheque.',
        excerptFr:
          'Annonce de la projection spéciale des films lauréats de la 8e édition du Festival Panorama à la Cinémathèque tunisienne.',
        thumbnail: 'https://kapitalis.com/tunisie/wp-content/uploads/2023/02/8e-edition-festival-Panorama.jpg',
        url: 'https://kapitalis.com/tunisie/2023/02/28/cinematheque-tunisienne-projection-des-films-gagnants-du-festival-panorama-2/',
      },
      {
        id: 'aujourdhui-oujda-festival',
        outlet: "Aujourd'hui le Maroc",
        title: 'Oujda : «Fairplay» remporte le Grand prix du 8ème Festival international du film amateur',
        publishedDate: 'Nov 29, 2022',
        publishedDateFr: '29 nov. 2022',
        excerpt:
          'Awards report from the 8th Oujda International Amateur Film Festival noting the Jury Special Mention awarded to Wajdi Ben Rekhaies for N°111 Zina.',
        excerptFr:
          'Palmarès du 8e Festival international du film amateur d’Oujda soulignant la Mention Spéciale du jury décernée à Wajdi Ben Rekhaies pour « N°111 Zina ».',
        thumbnail: 'https://aujourdhui.ma/wp-content/uploads/2022/11/Le-film-francais-Fairplay-realise-par-Zoel-Aeschbacher.jpg',
        url: 'https://aujourdhui.ma/culture/oujda-fairplay-remporte-le-grand-prix-du-8eme-festival-international-du-film-amateur',
      },
    ],
  },
  izanami: {
    slug: 'izanami',
    hash: '#izanami-press',
    filmId: 'izanami',
    title: 'Izanami — Press & Media',
    subtitle: 'Short Fiction · International Festival Distinctions',
    subtitleFr: 'Court-métrage de fiction · Distinctions en festivals internationaux',
    intro:
      'Press highlight celebrating Mohamed Refki Ayech’s short film Izanami edited by Ilyes Barbou following its international jury recognition.',
    introFr:
      'Focus presse célébrant le rayonnement international du court-métrage Izanami réalisé par Mohamed Refki Ayech et monté par Ilyes Barbou.',
    articles: [
      {
        id: 'uc-izanami-oujda',
        outlet: 'Université Centrale',
        title:
          'Après avoir rayonné dans les festivals nationaux, nos étudiants nous ont rendu encore plus fiers à l’échelle internationale — Izanami & N°111 Zina',
        publishedDate: 'Nov 2022',
        publishedDateFr: 'Nov. 2022',
        excerpt:
          'Feature post from Université Centrale celebrating its communication and cinema students’ international honors at the 8th Oujda Film Festival in Morocco.',
        excerptFr:
          'Publication de l’Université Centrale saluant les distinctions internationales de ses étudiants en cinéma lors du 8e Festival d’Oujda au Maroc.',
        thumbnail: '/assets/press/uc-izanami-fifej.jpg',
        url: 'https://www.facebook.com/universitecentraledetunisie/posts/après-avoir-rayonné-dans-les-festivals-nationaux-nos-étudiants-nous-ont-rendu-en/6282801405067405/',
      },
    ],
  },
};


