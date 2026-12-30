import React, { useEffect, useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { LASS_LOGO_SRC } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { sanitizeMediaUrl } from '../utils/security';
import type { HomeEntryDestination } from '../utils/homeEntry';
import { LanguageToggle } from './LanguageToggle';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const ENTRY_AVATAR_SRC = '/assets/aistudio/SIGN_GMAIL_cae0fec5.webp';

const V1_MINI_CLIPS = [
  { left: 0, width: 17, active: true },
  { left: 18, width: 15, active: false },
  { left: 34, width: 16, active: false },
  { left: 51, width: 14, active: false },
  { left: 66, width: 16, active: false },
  { left: 83, width: 17, active: false },
];

export function HomeEntryChoiceModal({
  isOpen,
  onSelect,
}: {
  isOpen: boolean;
  onSelect: (destination: HomeEntryDestination) => void;
}) {
  const prefersReduced = Boolean(useReducedMotion());
  const { language } = useLanguage();
  const {
    content: { films, clientLogos, siteSettings },
  } = usePortfolioContent();
  const isFr = language === 'fr';
  const dialogCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      dialogCardRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onSelect('home');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onSelect]);

  const heroLogoSrc = sanitizeMediaUrl(siteSettings.heroLogoUrl || LASS_LOGO_SRC) ?? LASS_LOGO_SRC;
  const previewFilms = films.slice(0, 4);
  const previewLogos = clientLogos.slice(0, 5);
  const filmsCount = films.length;

  const copy = isFr
    ? {
        dialogAria: 'Choisir votre point de départ',
        role: siteSettings.role || 'Monteur Vidéo & Directeur Artistique',
        heading: 'Par où souhaitez-vous commencer ?',
        subheading: 'Aperçu de chaque espace avant d’entrer.',
        homeEyebrow: '01 · Studio Interactif',
        homeTitle: 'Accueil',
        homeSummary:
          'Explorez l’interface de montage, la timeline interactive, les reels et le contact direct.',
        homeCta: 'Entrer sur l’accueil',
        portfolioEyebrow: `02 · Sélection · ${filmsCount} Projets`,
        portfolioTitle: 'Portfolio',
        portfolioSummary:
          'Accédez directement aux films, publicités, clips vidéo et fiches de projets détaillées.',
        portfolioCta: 'Ouvrir le portfolio',
      }
    : {
        dialogAria: 'Choose your starting destination',
        role: siteSettings.role || 'Video Editor & Creative Director',
        heading: 'Where would you like to start?',
        subheading: 'Preview each experience before entering.',
        homeEyebrow: '01 · Interactive Studio',
        homeTitle: 'Home',
        homeSummary:
          'Explore the editing workspace, interactive timeline, vertical reels and direct contact.',
        homeCta: 'Enter Home',
        portfolioEyebrow: `02 · Selected Work · ${filmsCount} Projects`,
        portfolioTitle: 'Portfolio',
        portfolioSummary:
          'Jump straight into films, commercials, music videos and detailed project sheets.',
        portfolioCta: 'Open Portfolio',
      };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.dialogAria}
          data-testid="home-entry-choice-dialog"
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-6"
        >
          {/* Dimmed backdrop sitting above the NLE workspace and before the tutorial */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.22 }}
            className="fixed inset-0 bg-[#0b0d10]/90"
          />

          <motion.div
            ref={dialogCardRef}
            tabIndex={-1}
            initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: prefersReduced ? 0 : 0.24, ease: EASE_OUT }}
            className="relative z-10 my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[#323842] bg-[#181a1f] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.92)] outline-none"
          >
            {/* Subtle Gold Top Edge */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full bg-gradient-to-r from-[#ba956e]/90 via-[#ba956e]/40 to-transparent"
            />

            <div className="p-3.5 sm:p-6 md:p-7">
              {/* Top Identity Row + Language Switch */}
              <div className="flex items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                  <img
                    src={ENTRY_AVATAR_SRC}
                    alt="Ilyes Barbou"
                    referrerPolicy="no-referrer"
                    className="h-8 w-8 shrink-0 rounded-full object-contain ring-1 ring-[#ba956e]/40 sm:h-9 sm:w-9"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-[13px] font-semibold leading-tight text-white sm:text-sm">
                      Ilyes Barbou
                    </p>
                    <p className="truncate text-[10.5px] text-[#ba956e] sm:text-[11px]">{copy.role}</p>
                  </div>
                </div>

                <LanguageToggle compact />
              </div>

              {/* Heading */}
              <div className="mt-2.5 sm:mt-5">
                <h2 className="font-display text-lg font-bold leading-tight tracking-tight text-white sm:text-2xl md:text-[28px] [text-wrap:balance]">
                  {copy.heading}
                </h2>
                <p className="mt-0.5 text-[11.5px] leading-snug text-[#9da5b1] sm:mt-1 sm:text-sm sm:leading-relaxed">
                  {copy.subheading}
                </p>
              </div>

              {/* Two Clickable Preview Cards: Home vs Portfolio */}
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-4">
                {/* Choice 1: Home (NLE Studio Workspace) */}
                <motion.button
                  type="button"
                  onClick={() => onSelect('home')}
                  data-testid="home-entry-choice-home"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#2f343b] bg-[#141619] text-left transition-colors duration-200 hover:border-[#ba956e] focus-visible:border-[#ba956e] focus-visible:ring-1 focus-visible:ring-[#ba956e]/50 focus-visible:outline-none"
                >
                  {/* Mobile Live Preview: vertical stacked layout matching mobile Home */}
                  <div
                    aria-hidden="true"
                    data-testid="home-entry-mobile-preview"
                    className="relative flex h-[128px] w-full flex-col overflow-hidden border-b border-[#262b33] bg-[#0e1013] p-2 sm:hidden"
                  >
                    {/* Mobile Window Bar */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-1">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ba956e]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#444a54]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#444a54]" />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="rounded-[2px] bg-[#ba956e] px-1.5 py-[1px] text-[6.5px] font-bold text-[#121417]">
                          Contact
                        </span>
                        <span className="rounded-[2px] bg-white/10 px-1.5 py-[1px] text-[6.5px] text-white/60">
                          Reels
                        </span>
                      </div>
                    </div>

                    {/* Top Program Monitor */}
                    <div className="relative mt-1 flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded border border-dashed border-white/15 bg-[#15181d]">
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(ellipse at 35% 30%, rgba(186,149,110,0.22), transparent 65%)',
                        }}
                      />
                      <img
                        src={heroLogoSrc}
                        alt=""
                        loading="eager"
                        className="relative z-10 h-11 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
                      />
                    </div>

                    {/* Stacked Mobile Contact Row */}
                    <div className="mt-1 grid grid-cols-[1fr_1fr_auto] items-center gap-1">
                      <div className="h-3 rounded-[2px] border border-white/10 bg-[#212428]" />
                      <div className="h-3 rounded-[2px] border border-white/10 bg-[#212428]" />
                      <div className="h-3 w-10 rounded-[2px] bg-[#ba956e]/90" />
                    </div>

                    {/* Mobile Transport Strip */}
                    <div className="mt-1 flex items-center justify-between px-0.5">
                      <span className="h-1.5 w-3 rounded-[1px] bg-white/25" />
                      <span className="font-mono-tc text-[6.5px] font-semibold tracking-wider text-[#ba956e]">
                        01:00:00:00
                      </span>
                      <span className="h-1.5 w-4 rounded-[1px] bg-white/20" />
                    </div>

                    {/* Compact V1 + A1 Mobile Tracks */}
                    <div className="mt-0.5 space-y-[3px]">
                      <div className="relative h-2 w-full rounded-[2px] bg-[#1a1d22]">
                        {V1_MINI_CLIPS.map((clip, i) => (
                          <span
                            key={i}
                            className={`absolute top-[1.5px] bottom-[1.5px] rounded-[1px] ${
                              clip.active ? 'bg-[#ba956e]' : 'bg-[#2c323b]'
                            }`}
                            style={{ left: `${clip.left}%`, width: `${clip.width}%` }}
                          />
                        ))}
                        <span
                          className="absolute -top-0.5 bottom-0 w-[1.5px] bg-[#ba956e]"
                          style={{ left: '14%' }}
                        />
                      </div>
                      <div className="flex h-2.5 items-center justify-around rounded-[2px] border border-[#ba956e]/20 bg-[#121417] px-1">
                        {previewLogos.map((logo) => (
                          <img
                            key={logo.id}
                            src={sanitizeMediaUrl(logo.src) ?? undefined}
                            alt=""
                            loading="eager"
                            className="h-1.5 w-auto max-w-[18px] object-contain opacity-65 mix-blend-lighten"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Desktop Live Preview of the Home NLE Interface */}
                  <div
                    aria-hidden="true"
                    className="relative hidden aspect-[16/10] w-full flex-col overflow-hidden border-b border-[#262b33] bg-[#0e1013] p-2.5 sm:flex"
                  >
                    {/* Mini Software Window Bar */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ba956e]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#444a54]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#444a54]" />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="rounded-[2px] bg-[#ba956e] px-1.5 py-[1px] text-[7px] font-bold text-[#121417]">
                          {isFr ? 'Contact' : 'Contact'}
                        </span>
                        <span className="rounded-[2px] bg-white/10 px-1.5 py-[1px] text-[7px] text-white/60">
                          Reels
                        </span>
                      </div>
                    </div>

                    {/* Mini Split: Monitor + Contact Rail */}
                    <div className="mt-1.5 grid min-h-0 flex-1 grid-cols-[1.6fr_1fr] gap-1.5">
                      <div className="relative flex items-center justify-center overflow-hidden rounded border border-dashed border-white/15 bg-[#15181d]">
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              'radial-gradient(ellipse at 35% 30%, rgba(186,149,110,0.22), transparent 65%)',
                          }}
                        />
                        <img
                          src={heroLogoSrc}
                          alt=""
                          loading="eager"
                          className="relative z-10 h-16 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-col justify-between gap-1 rounded border border-white/10 bg-[#171a1f] p-1.5">
                        <div className="space-y-1">
                          <div className="h-3 rounded-[2px] border border-white/10 bg-[#212428]" />
                          <div className="h-3 rounded-[2px] border border-white/10 bg-[#212428]" />
                        </div>
                        <div className="h-3 rounded-[2px] bg-[#ba956e]/85" />
                      </div>
                    </div>

                    {/* Mini V1 + A1 Timeline */}
                    <div className="mt-1.5 space-y-1">
                      <div className="relative h-2.5 w-full rounded-[2px] bg-[#1a1d22]">
                        {V1_MINI_CLIPS.map((clip, i) => (
                          <span
                            key={i}
                            className={`absolute top-[2px] bottom-[2px] rounded-[1.5px] ${
                              clip.active ? 'bg-[#ba956e]' : 'bg-[#2c323b]'
                            }`}
                            style={{ left: `${clip.left}%`, width: `${clip.width}%` }}
                          />
                        ))}
                        <span
                          className="absolute -top-0.5 bottom-0 w-[1.5px] bg-[#ba956e]"
                          style={{ left: '14%' }}
                        />
                      </div>
                      <div className="flex h-3 items-center justify-around rounded-[2px] border border-[#ba956e]/20 bg-[#121417] px-1">
                        {previewLogos.map((logo) => (
                          <img
                            key={logo.id}
                            src={sanitizeMediaUrl(logo.src) ?? undefined}
                            alt=""
                            loading="eager"
                            className="h-2 w-auto max-w-[20px] object-contain opacity-65 mix-blend-lighten"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Text Body */}
                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                    <div>
                      <p className="font-mono-tc text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#ba956e] sm:text-[10px]">
                        {copy.homeEyebrow}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold text-white transition-colors group-hover:text-[#ba956e] sm:mt-1 sm:text-xl">
                        {copy.homeTitle}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-[#9da5b1] sm:mt-1 sm:text-xs sm:leading-relaxed">
                        {copy.homeSummary}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between border-t border-[#262b33] pt-2 text-xs font-semibold text-[#f4f5f6] transition-colors group-hover:text-[#ba956e] sm:mt-3 sm:pt-2.5">
                      <span>{copy.homeCta}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </motion.button>

                {/* Choice 2: Portfolio (Selected Films Grid) */}
                <motion.button
                  type="button"
                  onClick={() => onSelect('portfolio')}
                  data-testid="home-entry-choice-portfolio"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#2f343b] bg-[#141619] text-left transition-colors duration-200 hover:border-[#ba956e] focus-visible:border-[#ba956e] focus-visible:ring-1 focus-visible:ring-[#ba956e]/50 focus-visible:outline-none"
                >
                  {/* Mini Live Preview of the Portfolio 2x2 Grid */}
                  <div
                    aria-hidden="true"
                    className="relative grid h-[128px] w-full grid-cols-2 grid-rows-2 gap-1.5 overflow-hidden border-b border-[#262b33] bg-[#0e1013] p-2 sm:h-auto sm:aspect-[16/10] sm:p-2.5"
                  >
                    {previewFilms.map((film) => (
                      <div
                        key={film.id}
                        className="relative overflow-hidden rounded border border-white/10 bg-[#15181d]"
                      >
                        <img
                          src={sanitizeMediaUrl(film.image) ?? undefined}
                          alt=""
                          loading="eager"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                        <div className="absolute inset-x-1.5 bottom-1 flex items-center justify-between gap-1">
                          <span className="truncate text-[8px] font-semibold text-white/95">
                            {film.title}
                          </span>
                          <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-black/65 text-[#ba956e] ring-1 ring-white/25">
                            <Play className="h-2 w-2 translate-x-[0.5px] fill-current" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Card Text Body */}
                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                    <div>
                      <p className="font-mono-tc text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#ba956e] sm:text-[10px]">
                        {copy.portfolioEyebrow}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold text-white transition-colors group-hover:text-[#ba956e] sm:mt-1 sm:text-xl">
                        {copy.portfolioTitle}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-[#9da5b1] sm:mt-1 sm:text-xs sm:leading-relaxed">
                        {copy.portfolioSummary}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between border-t border-[#262b33] pt-2 text-xs font-semibold text-[#f4f5f6] transition-colors group-hover:text-[#ba956e] sm:mt-3 sm:pt-2.5">
                      <span>{copy.portfolioCta}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
