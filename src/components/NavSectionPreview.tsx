import React from 'react';
import { motion } from 'motion/react';
import {
  CASE_STUDIES,
  CLIENT_LOGOS,
  CREATIVE_FEATURES,
  FILMOGRAPHY_ITEMS,
  FILMS,
  LASS_LOGO_SRC,
  MERCH_ITEMS,
  PHOTO_ALBUMS,
} from '../data/portfolioData';
import { getNavPreviewsFr } from '../data/translationsFr';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { translateMerchType, type Language } from '../utils/i18n';
import type { MergedPortfolioContent } from '../utils/cmsContent';
import type { NavPreviewAlignment, PortfolioSection } from '../utils/timecode';

type SectionTabId = Exclude<PortfolioSection, 'home'>;

export interface NavSectionPreviewMeta {
  eyebrow: string;
  title: string;
  summary: string;
  metric: string;
}

export const SECTION_NAV_PREVIEWS: Record<SectionTabId, NavSectionPreviewMeta> = {
  portfolio: {
    eyebrow: 'Selected Work',
    title: 'Films & Projects Edited',
    summary: 'Commercials, series, music videos & digital campaigns.',
    metric: `${FILMS.length} Films`,
  },
  filmography: {
    eyebrow: '35mm Archive',
    title: 'Cinema & Television',
    summary: 'Short fiction, feature documentaries & broadcast credits.',
    metric: `${FILMOGRAPHY_ITEMS.length} Titles`,
  },
  overviews: {
    eyebrow: 'Project Folders',
    title: 'Behind the Projects',
    summary: 'Deep editorial breakdowns, metrics & thesis study.',
    metric: `${CASE_STUDIES.length} Folders`,
  },
  resume: {
    eyebrow: 'Timeline',
    title: 'Experience & Education',
    summary: 'Production leadership, lead editing & film training.',
    metric: '2013 – Present',
  },
  'mobile-photography': {
    eyebrow: 'Photo Albums',
    title: 'Mobile Photography',
    summary: 'Documentary albums & matchday stills captured on mobile.',
    metric: `${PHOTO_ALBUMS.length} ${PHOTO_ALBUMS.length === 1 ? 'Album' : 'Albums'} · ${PHOTO_ALBUMS.reduce((sum, album) => sum + album.photos.length, 0)} Frames`,
  },
  'lass-se': {
    eyebrow: 'Wear Design',
    title: 'Lass’ Special Edition',
    summary: 'Limited streetwear rails — sweatshirts & graphic tees.',
    metric: `${MERCH_ITEMS.length} Pieces`,
  },
  features: {
    eyebrow: 'Capabilities',
    title: 'Creative Disciplines',
    summary: 'Editing, graphic design, creative direction & social.',
    metric: `${CREATIVE_FEATURES.length} Pillars`,
  },
  clients: {
    eyebrow: 'Collaborations',
    title: 'Clients & Partners',
    summary: 'Production houses, clubs, brands & broadcasters.',
    metric: `${CLIENT_LOGOS.length}+ Brands`,
  },
  contact: {
    eyebrow: 'Direct Inquiry',
    title: 'Let’s Make Something',
    summary: 'Available worldwide for editing & creative direction.',
    metric: 'Tunisia · Remote',
  },
};

function renderMiniVisual(
  section: SectionTabId,
  language: Language,
  content: MergedPortfolioContent,
  previewLocationLine: string,
  previewSendButton: string
) {
  switch (section) {
    case 'portfolio':
      return (
        <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1 bg-[#0e1013] p-1">
          {content.films.slice(0, 4).map((film) => (
            <div key={film.id} className="relative overflow-hidden rounded-[4px]">
              <img
                src={film.image}
                alt={film.title}
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            </div>
          ))}
        </div>
      );

    case 'filmography':
      return (
        <div className="flex h-full w-full items-center justify-center gap-1.5 bg-[#0e1013] px-2.5 py-2">
          {content.filmography.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="flex h-full flex-1 flex-col overflow-hidden rounded-[4px] border border-white/10 bg-[#171a1e] p-1"
            >
              <div className="min-h-0 flex-1 overflow-hidden rounded-[2px]">
                <img
                  src={item.poster}
                  alt={`${item.title} poster`}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-1 truncate text-[8px] font-medium text-white/80">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      );

    case 'overviews': {
      const studies = [content.caseStudies[0], content.caseStudies[3]].filter(Boolean);
      const displayStudies = studies.length > 0 ? studies : content.caseStudies.slice(0, 2);
      return (
        <div className="grid h-full w-full grid-cols-2 gap-1.5 bg-[#0e1013] p-2">
          {displayStudies.map((cs, idx) => (
            <div key={cs.id} className="relative flex flex-col pt-2.5">
              <span className="absolute top-0 left-0 rounded-t border border-b-0 border-[#ba956e]/50 bg-[#171a1e] px-1.5 py-0.5 font-mono-tc text-[7px] font-semibold uppercase tracking-wider text-[#ba956e]">
                0{idx === 0 ? 1 : 4}
              </span>
              <div className="flex flex-1 flex-col overflow-hidden rounded-b rounded-tr border border-[#343a44] bg-[#1c1f23] p-1">
                <div className="min-h-0 flex-1 overflow-hidden rounded-[2px]">
                  <img
                    src={cs.image}
                    alt={cs.name}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-1 truncate text-[8px] font-semibold text-white">
                  {cs.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    case 'resume':
      return (
        <div className="relative flex h-full w-full flex-col justify-center gap-1.5 bg-[#0e1013] px-3 py-2 pl-5">
          <div className="absolute top-3 bottom-3 left-3 w-[1.5px] bg-[#ba956e]/65" />
          {content.resumeByTrack.experience.slice(0, 3).map((item, idx) => (
            <div
              key={`${item.role}-${idx}`}
              className="relative flex items-center justify-between gap-2 rounded border border-white/10 bg-[#1a1d22] px-2 py-1"
            >
              <span className="absolute -left-[11px] h-2 w-2 rounded-full bg-[#ba956e]" />
              <span className="truncate text-[9px] font-semibold text-white">{item.role}</span>
              <span className="shrink-0 font-mono-tc text-[8px] text-[#ba956e]">
                {item.period.split('–')[0].split('-')[0].trim()}
              </span>
            </div>
          ))}
        </div>
      );

    case 'mobile-photography': {
      const leadAlbum = content.albums[0];
      return (
        <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1 bg-[#0e1013] p-1">
          {(leadAlbum?.photos ?? []).slice(0, 4).map((photo) => (
            <div key={photo.id} className="relative overflow-hidden rounded-[4px]">
              <img
                src={photo.src}
                alt={photo.alt || `${leadAlbum?.title ?? 'Photography'} frame`}
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            </div>
          ))}
        </div>
      );
    }

    case 'lass-se':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#0e1013] p-2">
          <div className="flex items-center justify-between">
            <div className="h-[2px] flex-1 rounded-full bg-gradient-to-r from-[#d9ba94] via-[#ba956e] to-[#5e472f]" />
            <img
              src={content.siteSettings.heroLogoUrl || LASS_LOGO_SRC}
              alt="Lass signature logo"
              loading="eager"
              className="ml-2 h-3.5 w-auto object-contain opacity-90"
            />
          </div>
          <div className="mt-1.5 grid min-h-0 flex-1 grid-cols-2 gap-1.5">
            {content.merch.slice(0, 2).map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="relative overflow-hidden rounded-[4px] border border-white/10 bg-[#181b20]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-1.5 py-0.5 text-[8px] font-medium text-white truncate">
                  {translateMerchType(item.type, language)}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'features':
      return (
        <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1.5 bg-[#0e1013] p-2">
          {content.features.slice(0, 4).map((feat, idx) => (
            <div
              key={feat.id}
              className="flex flex-col justify-between rounded border border-white/10 bg-[#191c21] p-1.5"
            >
              <span className="font-mono-tc text-[8px] font-semibold text-[#ba956e]">
                0{idx + 1}
              </span>
              <span className="truncate text-[9px] font-bold text-white">{feat.title}</span>
            </div>
          ))}
        </div>
      );

    case 'clients':
      return (
        <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-1.5 bg-[#0e1013] p-2">
          {content.clientLogos.slice(0, 6).map((logo) => (
            <div
              key={logo.id}
              className="flex items-center justify-center rounded border border-white/10 bg-[#171a1e] p-1.5"
            >
              <img
                src={logo.src}
                alt={logo.name}
                loading="eager"
                className="max-h-full max-w-full object-contain opacity-90"
              />
            </div>
          ))}
        </div>
      );

    case 'contact':
      return (
        <div className="grid h-full w-full grid-cols-[1.1fr_1fr] gap-2 bg-[#0e1013] p-2.5">
          <div className="flex flex-col justify-between rounded border border-white/10 bg-[#171a1e] p-2">
            <div>
              <div className="truncate font-display text-[9px] font-bold text-white">
                {content.siteSettings.email || 'ilyesbarbou@gmail.com'}
              </div>
              <div className="mt-0.5 font-mono-tc text-[8px] text-[#ba956e]">
                {content.siteSettings.phone || '+21629799413'}
              </div>
            </div>
            <div className="text-[8px] leading-tight text-white/60">
              {previewLocationLine}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-1 rounded border border-white/10 bg-[#171a1e] p-2">
            <div className="h-2 rounded-[2px] border border-white/10 bg-[#0e1013]" />
            <div className="h-2 rounded-[2px] border border-white/10 bg-[#0e1013]" />
            <div className="h-4 rounded-[2px] border border-white/10 bg-[#0e1013]" />
            <div className="flex h-3.5 items-center justify-center rounded-[2px] bg-[#ba956e] px-1 text-[7px] font-bold whitespace-nowrap text-[#121417]">
              {previewSendButton}
            </div>
          </div>
        </div>
      );
  }
}

export function NavSectionPreview({
  section,
  alignment,
  prefersReduced,
}: {
  section: SectionTabId;
  alignment: NavPreviewAlignment;
  prefersReduced: boolean;
}) {
  const { language, copy } = useLanguage();
  const { content } = usePortfolioContent();
  const totalPhotos = content.albums.reduce((sum, album) => sum + album.photos.length, 0);
  const frPreviews =
    language === 'fr'
      ? getNavPreviewsFr({
          films: content.films.length,
          filmography: content.filmography.length,
          cases: content.caseStudies.length,
          albums: content.albums.length,
          photos: totalPhotos,
          merch: content.merch.length,
          features: content.features.length,
          clients: content.clientLogos.length,
        })
      : null;

  const dynamicEnMetrics: Partial<Record<SectionTabId, string>> = {
    portfolio: `${content.films.length} Films`,
    filmography: `${content.filmography.length} Titles`,
    overviews: `${content.caseStudies.length} Folders`,
    'mobile-photography': `${content.albums.length} ${content.albums.length === 1 ? 'Album' : 'Albums'} · ${totalPhotos} Frames`,
    'lass-se': `${content.merch.length} Pieces`,
    features: `${content.features.length} Pillars`,
    clients: `${content.clientLogos.length}+ Brands`,
  };

  const baseEnMeta = SECTION_NAV_PREVIEWS[section];
  const meta = frPreviews?.[section] ?? {
    ...baseEnMeta,
    metric: dynamicEnMetrics[section] ?? baseEnMeta.metric,
  };

  const positionClass =
    alignment === 'left'
      ? 'left-0'
      : alignment === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  const notchClass =
    alignment === 'left'
      ? 'left-5'
      : alignment === 'right'
        ? 'right-5'
        : 'left-1/2 -translate-x-1/2';

  return (
    <motion.div
      role="tooltip"
      data-testid={`nav-preview-${section}`}
      data-alignment={alignment}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.97 }}
      transition={{ duration: prefersReduced ? 0.01 : 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none absolute top-[calc(100%+10px)] z-50 hidden w-64 select-none md:block ${positionClass}`}
    >
      {/* Subtle Top Pointer Notch */}
      <span
        aria-hidden="true"
        className={`absolute -top-1.5 h-3 w-3 rotate-45 border-t border-l border-[#3a404c] bg-[#16181c] ${notchClass}`}
      />

      <div className="relative overflow-hidden rounded-xl border border-[#3a404c] bg-[#16181c]/98 p-2.5 shadow-[0_20px_44px_-12px_rgba(0,0,0,0.92)] backdrop-blur-md">
        {/* Subtle Gold NLE Accent Bar */}
        <div
          aria-hidden="true"
          className="mb-2 h-[2px] w-full rounded-full bg-gradient-to-r from-[#ba956e]/85 via-[#ba956e]/30 to-transparent"
        />

        {/* Miniature 16:9 Section Preview Window */}
        <div className="aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-[#0e1013]">
          {renderMiniVisual(
            section,
            language,
            content,
            copy.contact.previewLocationLine,
            copy.contact.previewSendButton
          )}
        </div>

        {/* Concise Preview Caption */}
        <div className="mt-2.5 px-0.5 text-left">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ba956e]">
              {meta.eyebrow}
            </span>
            <span className="font-mono-tc text-[10px] text-[#878e99]">{meta.metric}</span>
          </div>
          <div className="mt-0.5 font-display text-sm font-bold leading-snug text-white">
            {meta.title}
          </div>
          <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#9da5b1]">
            {meta.summary}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
