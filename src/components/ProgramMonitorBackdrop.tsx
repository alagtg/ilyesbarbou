import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CASE_STUDIES,
  CLIENT_LOGOS,
  CREATIVE_FEATURES,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  FILMOGRAPHY_ITEMS,
  FILMS,
  LASS_LOGO_SRC,
  MERCH_ITEMS,
  PHOTO_ALBUMS,
} from '../data/portfolioData';
import type { PortfolioSection } from '../utils/timecode';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function SectionHeaderStub({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-3 flex items-end justify-between border-b border-white/10 pb-2">
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
          {eyebrow}
        </div>
        <div className="font-display text-lg font-bold text-white">{title}</div>
      </div>
      <div className="flex gap-1.5">
        <span className="h-5 w-10 rounded bg-[#ba956e]/85" />
        <span className="h-5 w-14 rounded border border-white/15 bg-[#1a1d21]" />
        <span className="h-5 w-12 rounded border border-white/15 bg-[#1a1d21]" />
      </div>
    </div>
  );
}

function renderSectionPreview(section: Exclude<PortfolioSection, 'home'>) {
  switch (section) {
    case 'portfolio':
      return (
        <div className="animate-preview-pan px-6 pt-5 pb-10">
          <SectionHeaderStub eyebrow="Portfolio" title="Films & projects edited" />
          <div className="grid grid-cols-4 gap-3">
            {FILMS.slice(0, 12).map((film) => (
              <div
                key={film.id}
                className="flex flex-col overflow-hidden rounded-lg border border-white/15 bg-[#1c1f23]"
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  <img
                    src={film.image}
                    alt={film.title}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute right-2 bottom-2 h-5 w-5 rounded-full bg-black/70 ring-1 ring-white/40" />
                </div>
                <div className="px-2.5 py-2 text-left">
                  <div className="truncate text-[11px] font-bold text-white">{film.title}</div>
                  <div className="mt-0.5 truncate text-[9px] text-white/65">{film.client}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'filmography': {
      const stripItems = [...FILMOGRAPHY_ITEMS.slice(0, 8), ...FILMOGRAPHY_ITEMS.slice(0, 8)];
      const leadFilm = FILMOGRAPHY_ITEMS[0];
      return (
        <div className="flex h-full w-full flex-col justify-between px-6 py-4">
          <SectionHeaderStub
            eyebrow="Cinema & Television · 35mm Archive"
            title="Filmography · 12 reels"
          />

          {/* Live Gliding 35mm Celluloid Filmstrip */}
          <div className="overflow-hidden rounded-xl border border-white/15 bg-[#0e1013] py-2">
            <div className="animate-filmstrip-backdrop items-stretch gap-2 px-2">
              {stripItems.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="flex w-[104px] shrink-0 flex-col rounded border border-white/15 bg-[#15181d] p-1.5"
                >
                  <div className="mb-1 flex justify-between px-0.5">
                    {[0, 1, 2, 3].map((h) => (
                      <span
                        key={h}
                        className="h-1.5 w-2 rounded-[1px] bg-[#2c313a]"
                      />
                    ))}
                  </div>
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-sm">
                    <img
                      src={item.poster}
                      alt={`${item.title} poster`}
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-1 truncate text-left text-[9px] font-semibold text-white/90">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Screening Frame Preview */}
          <div className="mt-3 grid grid-cols-[96px_1fr] items-center gap-4 rounded-xl border border-white/15 bg-[#141619] p-3 text-left">
            <div className="aspect-[3/4] overflow-hidden rounded-md border border-white/10">
              <img
                src={leadFilm.poster}
                alt={`${leadFilm.title} poster`}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="font-mono-tc text-[10px] uppercase tracking-widest text-[#ba956e]">
                Frame 01A · {leadFilm.typeLabel}
              </div>
              <div className="mt-1 font-display text-lg font-bold text-white">
                {leadFilm.title}
              </div>
              <div className="mt-1 line-clamp-2 text-[11px] text-white/70">
                {leadFilm.synopsis}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'overviews':
      return (
        <div className="animate-preview-pan px-6 pt-7 pb-10">
          {/* 3 Shape Folders */}
          <div className="grid grid-cols-3 gap-5">
            {CASE_STUDIES.map((cs, idx) => (
              <div key={cs.id} className="relative flex flex-col pt-6 text-left">
                <div className="absolute top-0 left-0 h-6 w-28 rounded-t-lg border border-b-0 border-[#ba956e]/50 bg-[#171a1e] px-3 py-1 font-mono-tc text-[10px] font-semibold text-[#ba956e]">
                  Folder 0{idx + 1}
                </div>
                <div className="flex flex-1 flex-col overflow-hidden rounded-b-xl rounded-tr-xl border border-white/15 bg-[#1c1f23] p-3">
                  <div className="aspect-video w-full overflow-hidden rounded">
                    <img
                      src={cs.image}
                      alt={cs.name}
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-2.5 font-display text-base font-bold text-white">
                    {cs.name}
                  </div>
                  <div className="mt-1 line-clamp-2 text-[10px] text-white/70">
                    {cs.tagline}
                  </div>
                  <div className="mt-2 font-mono-tc text-[10px] text-[#ba956e]">
                    {cs.tiles?.[0]?.[0]} · {cs.tiles?.[3]?.[0] ?? cs.tiles?.[1]?.[0]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'resume': {
      const milestones = [...EXPERIENCE_LIST, ...EDUCATION_LIST];
      return (
        <div className="animate-preview-pan mx-auto w-full max-w-4xl px-8 pt-6 pb-12 text-left">
          <div className="relative space-y-2.5 pl-6">
            <div className="absolute top-2 bottom-2 left-2 w-0.5 bg-[#ba956e]/60" />
            {milestones.map((entry, idx) => (
              <div
                key={`${entry.role}-${idx}`}
                className="relative flex items-center justify-between rounded-lg border border-white/15 bg-[#1c1f23] px-4 py-2.5"
              >
                <span className="absolute -left-[21px] h-2.5 w-2.5 rounded-full bg-[#ba956e]" />
                <div>
                  <div className="text-xs font-bold text-white">{entry.role}</div>
                  <div className="text-[11px] text-white/70">{entry.org}</div>
                </div>
                <span className="font-mono-tc text-[11px] text-[#ba956e]">{entry.period}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'mobile-photography': {
      const leadAlbum = PHOTO_ALBUMS[0];
      return (
        <div className="animate-preview-pan px-6 pt-5 pb-10 text-left">
          <SectionHeaderStub
            eyebrow="Mobile Photography"
            title={`${leadAlbum?.title ?? 'Photo Albums'} · ${leadAlbum?.photos.length ?? 0} frames`}
          />
          <div className="grid grid-cols-4 gap-3">
            {(leadAlbum?.photos ?? []).slice(0, 8).map((photo) => (
              <div
                key={photo.id}
                className="overflow-hidden rounded-lg border border-white/15 bg-[#1c1f23]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt || `${leadAlbum?.title ?? 'Photography'} frame`}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'lass-se':
      return (
        <div className="animate-preview-pan px-6 pt-4 pb-10 text-left">
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
                Wear Design · Lass SE
              </div>
              <div className="font-display text-lg font-bold text-white">
                Lass’ Special Edition
              </div>
            </div>
            <img src={LASS_LOGO_SRC} alt="Lass signature logo" loading="eager" className="h-9 w-auto object-contain" />
          </div>

          {/* Brass Garment Rack Bar */}
          <div className="h-2.5 w-full rounded-full bg-gradient-to-b from-[#d9ba94] via-[#ba956e] to-[#5e472f]" />
          <div className="grid grid-cols-5 gap-3 px-2">
            {MERCH_ITEMS.slice(0, 5).map((item) => (
              <div key={item.name} className="flex flex-col items-center">
                <div className="h-4 w-0.5 bg-[#ba956e]/80" />
                <div className="h-3 w-16 rounded-t-full border-t-2 border-[#ba956e]/80" />
                <div className="w-full overflow-hidden rounded-b-lg border border-white/15 bg-[#191c20]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="eager"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-2">
                    <div className="font-mono-tc text-[9px] text-[#ba956e]">{item.type}</div>
                    <div className="truncate text-[11px] font-bold text-white">{item.name}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'features':
      return (
        <div className="animate-preview-pan px-8 pt-5 pb-10 text-left">
          <SectionHeaderStub eyebrow="Features" title="What I do" />
          <div className="grid grid-cols-2 gap-4">
            {CREATIVE_FEATURES.map((feat, idx) => (
              <div
                key={feat.id}
                className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#1c1f23] p-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="h-6 w-6 rounded border border-[#ba956e]/40 bg-[#141619]" />
                    <span className="font-mono-tc text-xs font-semibold text-[#ba956e]">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-2 font-display text-lg font-bold text-white">
                    {feat.title}
                  </div>
                  <div className="text-[11px] text-[#ba956e]">{feat.subtitle}</div>
                </div>
                <div className="mt-2.5 space-y-1 border-t border-white/10 pt-2">
                  {feat.highlights.slice(0, 2).map((h) => (
                    <div key={h} className="truncate text-[10px] text-white/70">
                      · {h}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'clients':
      return (
        <div className="animate-preview-pan px-6 pt-5 pb-10 text-left">
          <SectionHeaderStub eyebrow="Popular Clients" title="Awesome clients & partners" />
          <div className="grid grid-cols-6 gap-3">
            {CLIENT_LOGOS.slice(0, 24).map((logo) => (
              <div
                key={logo.id}
                className="flex h-16 items-center justify-center rounded-lg border border-white/15 bg-[#141619] p-2.5"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  loading="eager"
                  className="max-h-10 w-auto object-contain opacity-95"
                />
              </div>
            ))}
          </div>
        </div>
      );

    case 'contact':
      return (
        <div className="animate-preview-pan px-8 pt-5 pb-10 text-left">
          <SectionHeaderStub eyebrow="Contact" title="Let’s make something." />
          <div className="grid grid-cols-[1fr_1.15fr] gap-5">
            <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#1c1f23] p-5">
              <div className="space-y-2.5">
                <div className="font-display text-lg font-bold text-white">
                  ilyesbarbou@gmail.com
                </div>
                <div className="font-mono-tc text-sm text-[#ba956e]">+216 29 799 413</div>
                <div className="flex gap-2 pt-2">
                  <span className="h-7 w-20 rounded border border-white/15 bg-[#141619]" />
                  <span className="h-7 w-20 rounded border border-white/15 bg-[#141619]" />
                  <span className="h-7 w-20 rounded border border-white/15 bg-[#141619]" />
                </div>
              </div>
              <div className="font-display text-sm italic text-white/75">
                “It’s what’s behind the creation that counts.”
              </div>
            </div>
            <div className="flex flex-col justify-center gap-2.5 rounded-xl border border-white/15 bg-[#1c1f23] p-5">
              <div className="h-8 rounded-md border border-white/15 bg-[#141619]" />
              <div className="h-8 rounded-md border border-white/15 bg-[#141619]" />
              <div className="h-16 rounded-md border border-white/15 bg-[#141619]" />
              <div className="h-9 w-36 rounded-md bg-[#ba956e]/90" />
            </div>
          </div>
        </div>
      );
  }
}

export function ProgramMonitorBackdrop({
  activeClipId,
  activeSection,
  isPlaying = true,
}: {
  activeClipId: string;
  activeSection: Exclude<PortfolioSection, 'home'>;
  isPlaying?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      data-testid="program-monitor-backdrop"
      data-active-preview={activeClipId}
      data-preview-section={activeSection}
      data-paused={!isPlaying || prefersReduced ? 'true' : 'false'}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={activeSection}
          initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0, scale: 0.99 }}
          transition={{ duration: prefersReduced ? 0 : 0.45, ease: EASE_OUT }}
          className="absolute inset-0"
        >
          <div className="h-full w-full opacity-80 blur-[2px] saturate-[0.95]">
            {renderSectionPreview(activeSection)}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Center-weighted readability vignette keeping foreground text crisp while revealing page edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(16,18,22,0.72) 0%, rgba(18,20,24,0.46) 54%, rgba(14,16,19,0.28) 100%)',
        }}
      />
    </div>
  );
}
