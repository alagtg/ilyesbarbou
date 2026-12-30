import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownRight,
  Camera,
  CirclePlay,
  FileText,
  Film,
  FolderOpen,
  Handshake,
  HelpCircle,
  Layers,
  Mail,
  Maximize2,
  MessageCircle,
  Pause,
  Play,
  Shirt,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  CV_URL,
  LASS_LOGO_SRC,
  TIMELINE_CLIPS,
  TIMELINE_DURATION_SEC,
} from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { sanitizeSafeUrl } from '../utils/security';
import {
  localizeTimelineClips,
  translateWorkspaceMode,
} from '../utils/i18n';
import {
  formatSmpteTimecode,
  getActiveClipAtTime,
  getNlePlaybackRate,
  getV1ClipIconKey,
  getWorkspaceModes,
  persistHomeTutorialDismissed,
  resolveSectionFromHash,
  resolveWorkspaceModeForViewport,
  scrubPositionToSeconds,
  shouldShowHomeTutorialOnMount,
  type NleWorkspaceMode,
  type PortfolioSection,
  type V1ClipIconKey,
} from '../utils/timecode';
import {
  persistHomeEntryChosen,
  resolveAfterEntryChoice,
  shouldShowHomeEntryOnMount,
  type HomeEntryDestination,
} from '../utils/homeEntry';
import { CaseFileModal } from './CaseFileModal';
import { HomeEntryChoiceModal } from './HomeEntryChoiceModal';
import { HomeTutorialModal } from './HomeTutorialModal';
import { LanguageToggle } from './LanguageToggle';
import { SocialIcon } from './SocialIcons';
import { ReelsPanel } from './ReelsPanel';
import { warmUpVideoOrigins } from '../hooks/useNetworkProfile';

const V1_CLIP_ICONS: Record<
  V1ClipIconKey,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  portfolio: CirclePlay,
  filmography: Film,
  overviews: FolderOpen,
  resume: FileText,
  'mobile-photography': Camera,
  'lass-se': Shirt,
  features: Layers,
  clients: Handshake,
  contact: Mail,
  default: CirclePlay,
};

const RULER_MARKS = [0, 1, 2, 3, 4, 5, 6];
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const TRACKS_CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.09,
    },
  },
};

const TRACK_ROW_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: EASE_OUT },
  },
};

const getIsCompactViewport = () =>
  typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches;

export function NleTimelineSection({
  onNavigate,
  onCloseWorkspace,
}: {
  onNavigate?: (section: PortfolioSection) => void;
  onCloseWorkspace?: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const { language, copy } = useLanguage();
  const {
    content: { clientLogos, biography: localizedBio, siteSettings },
  } = usePortfolioContent();
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [isCompactViewport, setIsCompactViewport] = useState<boolean>(getIsCompactViewport);
  const [workspaceMode, setWorkspaceMode] = useState<NleWorkspaceMode>('Contact');
  const [activeClipId, setActiveClipId] = useState<string>('v1-portfolio');
  const [bioOpen, setBioOpen] = useState(false);
  const [entryOpen, setEntryOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? shouldShowHomeEntryOnMount(window.sessionStorage) : false
  );
  const [tutorialOpen, setTutorialOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    // Show the Home/Portfolio choice gateway BEFORE opening the tutorial
    if (shouldShowHomeEntryOnMount(window.sessionStorage)) return false;
    return shouldShowHomeTutorialOnMount(window.sessionStorage);
  });

  const handleEntrySelect = (destination: HomeEntryDestination) => {
    const tutorialPending =
      typeof window !== 'undefined' ? shouldShowHomeTutorialOnMount(window.sessionStorage) : false;
    if (typeof window !== 'undefined') {
      persistHomeEntryChosen(window.sessionStorage);
    }
    const next = resolveAfterEntryChoice(destination, tutorialPending);
    if (next.closeEntry) {
      setEntryOpen(false);
    }
    if (next.navigateTo === 'portfolio') {
      onNavigate?.('portfolio');
      return;
    }
    if (next.openTutorial) {
      setTutorialOpen(true);
    }
  };

  const closeTutorialPermanently = () => {
    setTutorialOpen(false);
    if (typeof window !== 'undefined') {
      persistHomeTutorialDismissed(window.sessionStorage);
    }
  };

  const localizedClips = useMemo(
    () => localizeTimelineClips(TIMELINE_CLIPS, language),
    [language]
  );

  const timeRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(performance.now());
  const playheadElRef = useRef<HTMLDivElement | null>(null);
  const desktopTimecodeElRef = useRef<HTMLSpanElement | null>(null);
  const mobileTimecodeElRef = useRef<HTMLSpanElement | null>(null);
  const timelineElRef = useRef<HTMLDivElement | null>(null);
  const activeClipIdRef = useRef<string>(activeClipId);

  const syncDomToTime = (sec: number) => {
    const ratio = (sec % TIMELINE_DURATION_SEC) / TIMELINE_DURATION_SEC;
    if (playheadElRef.current) {
      playheadElRef.current.style.left = `calc(44px + (100% - 54px) * ${ratio})`;
    }
    const formatted = formatSmpteTimecode(sec);
    if (desktopTimecodeElRef.current) {
      desktopTimecodeElRef.current.textContent = formatted;
    }
    if (mobileTimecodeElRef.current) {
      mobileTimecodeElRef.current.textContent = formatted;
    }
    const found = getActiveClipAtTime(sec, TIMELINE_DURATION_SEC, TIMELINE_CLIPS);
    if (found && found.id !== activeClipIdRef.current) {
      activeClipIdRef.current = found.id;
      setActiveClipId(found.id);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 1023px)');
    const onChange = () => {
      const compact = mq.matches;
      setIsCompactViewport(compact);
      setWorkspaceMode((prev) => resolveWorkspaceModeForViewport(prev, compact));
    };
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    syncDomToTime(timeRef.current);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    lastFrameRef.current = performance.now();
    const playbackRate = getNlePlaybackRate(isCompactViewport);

    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;
      timeRef.current = (timeRef.current + dt * playbackRate) % TIMELINE_DURATION_SEC;
      syncDomToTime(timeRef.current);
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, isCompactViewport]);

  const handleScrub = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('a,button')) return;
    if (!timelineElRef.current) return;
    const rect = timelineElRef.current.getBoundingClientRect();
    const nextSec = scrubPositionToSeconds(
      e.clientX,
      rect.left,
      rect.width,
      TIMELINE_DURATION_SEC,
      44,
      10
    );
    timeRef.current = nextSec;
    syncDomToTime(nextSec);
  };

  const v1Clips = useMemo(
    () => localizedClips.filter((c) => c.track === 'V1'),
    [localizedClips]
  );
  const activeClip = v1Clips.find((c) => c.id === activeClipId) ?? v1Clips[0];
  const repeatedLogos = [...clientLogos, ...clientLogos];
  const heroPhone = siteSettings.phone || '+21629799413';
  const heroEmail = siteSettings.email || 'ilyesbarbou@gmail.com';
  const whatsappNumber = heroPhone.replace(/[^\d]/g, '') || '21629799413';
  const cvUrl = siteSettings.cvUrl || CV_URL;
  const heroLogoSrc = siteSettings.heroLogoUrl || LASS_LOGO_SRC;
  const socialLinks = siteSettings.socialLinks;

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, href?: string) => {
    if (!onNavigate || !href) return;
    e.preventDefault();
    onNavigate(resolveSectionFromHash(href));
  };

  const workspaceModes = getWorkspaceModes(isCompactViewport);

  return (
    <section
      id="top"
      className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#212428]"
    >
      <div className="flex min-h-0 w-full flex-1 flex-col">
        {/* Animated NLE Software Interface */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10, scale: 0.994 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="flex min-h-0 flex-1 flex-col overflow-hidden border border-[#2f343b] bg-[#1e2024] shadow-2xl"
        >
          {/* Top Software Window Bar */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#2f343b] bg-[#181a1e] px-2.5 py-1.5 text-xs text-[#9da5b1] sm:gap-3 sm:px-4 lg:py-2">
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={onCloseWorkspace}
                data-testid="nle-close-button"
                aria-label={copy.nle.closeWorkspaceAria}
                title={copy.nle.closeTitle}
                className="group relative -mx-[7px] -my-[7px] inline-flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#ba956e]"
              >
                <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#ba956e] transition-transform duration-150 group-hover:scale-125 group-hover:bg-[#d1ab83]">
                  <X
                    className="h-2 w-2 text-[#121417] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                    strokeWidth={2.75}
                    aria-hidden="true"
                  />
                </span>
              </button>
              <span className="h-2.5 w-2.5 rounded-full bg-[#444a54]" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#444a54]" aria-hidden="true" />
            </div>

            <span className="min-w-0 font-display font-semibold tracking-tight text-[#f4f5f6] truncate">
              Ilyes_Barbou_Portfolio
            </span>

            <div
              className="flex shrink-0 items-center gap-1.5"
              data-testid="home-workspace-modes"
            >
              <div
                className="flex items-center gap-1 rounded-md bg-[#121417] p-0.5"
                role="tablist"
                aria-label={copy.nle.workspaceModeAria}
              >
                {workspaceModes.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={workspaceMode === mode}
                    onClick={() => setWorkspaceMode(mode)}
                    onPointerEnter={() => {
                      if (mode === 'Reels') {
                        warmUpVideoOrigins('https://player.vimeo.com');
                      }
                    }}
                    onFocus={() => {
                      if (mode === 'Reels') {
                        warmUpVideoOrigins('https://player.vimeo.com');
                      }
                    }}
                    className={`rounded px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 sm:px-2.5 ${
                      workspaceMode === mode
                        ? 'bg-[#ba956e] text-[#121417]'
                        : 'text-[#9da5b1] hover:text-white'
                    }`}
                  >
                    {translateWorkspaceMode(mode, language)}
                  </button>
                ))}
              </div>
              <LanguageToggle compact />
            </div>
          </div>

          {/* Compact Middle Split: Program Monitor + Contact / Links / Reels Panel */}
          <div
            className={`flex min-h-0 flex-1 flex-col lg:grid lg:grid-rows-[minmax(0,1fr)] transition-[grid-template-columns] duration-300 ${
              workspaceMode === 'Reels'
                ? 'lg:grid-cols-[1fr_clamp(240px,calc((100dvh-302px)*0.5625+18px),346px)]'
                : 'lg:grid-cols-[1fr_276px] xl:grid-cols-[1fr_296px]'
            }`}
          >
            {/* Program Monitor (hidden on mobile & tablet when Reels tab is active) */}
            <div
              data-testid="program-monitor-pane"
              className={`${
                workspaceMode === 'Reels' ? 'hidden lg:flex' : 'flex min-h-0 flex-1'
              } flex-col border-b border-[#2f343b] lg:border-r lg:border-b-0`}
            >
              <div
                data-testid="program-monitor-screen"
                className="relative m-1.5 flex min-h-[140px] flex-1 flex-col items-center justify-center overflow-hidden rounded-lg border border-[#2f343b] bg-[#141619] px-4 py-2 text-center sm:px-7 sm:py-5 lg:m-2 lg:min-h-[228px] lg:py-6"
              >

                {/* Animated safe-area frame */}
                <motion.div
                  aria-hidden="true"
                  initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
                  className="pointer-events-none absolute inset-1.5 z-10 rounded border border-dashed border-white/15 sm:inset-2.5 lg:inset-3"
                />

                {/* Mode-reactive ambient spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
                  style={{
                    background:
                      workspaceMode === 'Color'
                        ? 'radial-gradient(ellipse at 30% 25%, rgba(186,149,110,0.26), transparent 62%), radial-gradient(ellipse at 78% 78%, rgba(196,207,222,0.14), transparent 60%)'
                        : workspaceMode === 'Reels'
                          ? 'radial-gradient(ellipse at 50% 60%, rgba(186,149,110,0.20), transparent 65%)'
                          : 'radial-gradient(ellipse at 30% 22%, rgba(186,149,110,0.16), transparent 60%)',
                  }}
                />

                {/* Animated Hero Identity inside the Software Screen */}
                <div className="relative z-10 w-full max-w-2xl px-2 drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)] sm:px-2">
                  <motion.h1
                    initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
                    className="relative mx-auto flex h-[50px] items-center justify-center overflow-visible sm:h-[54px] lg:h-[60px]"
                  >
                    <span className="sr-only">Ilyes Barbou — Lass</span>
                    <img
                      src={heroLogoSrc}
                      alt={copy.nle.logoAlt}
                      data-testid="hero-lass-logo"
                      className="pointer-events-none h-[104px] w-auto max-w-none -translate-y-1 select-none object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:h-[112px] sm:-translate-y-1.5 lg:h-[138px] lg:-translate-y-2.5"
                    />
                  </motion.h1>

                  <motion.p
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT }}
                    className="mt-1.5 font-display text-[19px] leading-tight font-medium text-[#ba956e] sm:text-xl lg:mt-1.5 lg:text-2xl"
                  >
                    {siteSettings.role || copy.nle.role}
                  </motion.p>

                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.26 }}
                    className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#c4cfde] lg:mt-2 lg:gap-x-2.5"
                  >
                    <span>{siteSettings.basedIn || copy.nle.basedIn}</span>
                    <span aria-hidden="true">·</span>
                    <span>{siteSettings.availableWorldwide || copy.nle.availableWorldwide}</span>
                  </motion.div>

                  {/* Playhead-synced animated section jump */}
                  <div className="mt-3 flex min-h-[40px] items-center justify-center lg:mt-3.5 lg:min-h-[38px]">
                    <AnimatePresence mode="wait">
                      <motion.a
                        key={activeClip.id}
                        href={activeClip.href || '#portfolio'}
                        onClick={(e) => handleSectionLink(e, activeClip.href || '#portfolio')}
                        initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.12, ease: EASE_OUT }}
                        className="group inline-flex min-h-[40px] max-w-full items-center gap-2 rounded-lg border border-[#ba956e]/40 bg-[#212428]/90 px-5 py-2 text-[13px] font-semibold text-white whitespace-nowrap backdrop-blur-sm transition-colors hover:border-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417] sm:min-h-[38px] sm:px-4 lg:min-h-[38px] lg:gap-2 lg:px-4 lg:py-1.5 lg:text-xs"
                      >
                        <span className="hidden font-normal text-[#c4cfde] transition-colors group-hover:text-[#121417] sm:inline">
                          {activeClip.subtitle}
                        </span>
                        <span aria-hidden="true" className="hidden opacity-60 sm:inline">
                          ·
                        </span>
                        <span className="truncate">
                          {copy.nle.openSectionPrefix} {activeClip.label}
                        </span>
                        <ArrowDownRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </motion.a>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Desktop Transport Controls (hidden on mobile & tablet, where bar sits directly above timeline) */}
              <div
                data-testid="desktop-transport-bar"
                className="hidden grid-cols-[1fr_auto_1fr] items-center gap-4 px-3.5 pb-2 pt-0.5 lg:grid"
              >
                <div className="flex items-center gap-2 justify-self-start">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    data-testid="nle-play-pause-desktop"
                    aria-label={isPlaying ? copy.nle.pauseSequenceAria : copy.nle.playSequenceAria}
                    className="inline-flex h-8 w-9 items-center justify-center rounded-md border border-[#323741] bg-[#23272b] text-[#f4f5f6] transition-colors hover:border-[#ba956e] hover:text-[#ba956e]"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setTutorialOpen(true)}
                    data-testid="nle-tutorial-trigger-desktop"
                    aria-label={copy.nleTutorial.reopenAria}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#9da5b1] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2a2e34] hover:text-[#ba956e]"
                  >
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.nleTutorial.reopenLabel}</span>
                  </button>
                </div>

                <span
                  ref={desktopTimecodeElRef}
                  data-testid="nle-timecode"
                  className="justify-self-center font-mono-tc text-base font-semibold tracking-wider text-[#ba956e]"
                >
                  01:00:00:00
                </span>

                <div className="flex items-center gap-2 justify-self-end">
                  <button
                    type="button"
                    onClick={() => setBioOpen(true)}
                    data-testid="nle-bio-trigger-desktop"
                    aria-label={copy.nle.openBioAria}
                    className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-[#9da5b1] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2a2e34] hover:text-white"
                  >
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>{siteSettings.bioButtonLabel || copy.nle.bioButton}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right / Secondary Panel: Contact, Links & CV, OR 9:16 Reels Feed */}
            <aside
              className={`flex flex-col bg-[#1a1d21] lg:h-full lg:overflow-hidden ${
                workspaceMode === 'Reels' ? 'min-h-0 flex-1' : 'shrink-0'
              }`}
            >
              {workspaceMode === 'Reels' ? (
                <ReelsPanel />
              ) : workspaceMode === 'Contact' ? (
                <div
                  data-testid="home-contact-panel"
                  className="flex flex-1 flex-col justify-between gap-2.5 p-3 lg:gap-4 lg:p-4"
                >
                  <div className="space-y-2 lg:space-y-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ba956e] lg:text-[11px]">
                        {copy.nle.contactHeading}
                      </p>
                      <p className="mt-0.5 font-display text-[13px] font-semibold leading-snug text-[#f4f5f6] lg:mt-1 lg:text-base">
                        {siteSettings.contactPrompt || copy.nle.contactPrompt}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2 lg:gap-2.5">
                      <a
                        href={sanitizeSafeUrl(`https://wa.me/${whatsappNumber.replace(/[^\d]/g, '')}`) ?? undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="home-contact-whatsapp"
                        className="flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#2d323a] bg-[#212428] px-3 py-1.5 text-left transition-colors hover:border-[#ba956e] lg:min-h-[54px] lg:px-3.5 lg:py-2.5"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0 text-[#ba956e]" aria-hidden="true" />
                        <div className="min-w-0">
                          <span className="block text-[9px] font-semibold uppercase tracking-wider text-[#9da5b1] lg:text-[10px]">
                            {copy.nle.whatsappLabel}
                          </span>
                          <span className="block truncate font-mono-tc text-xs font-semibold text-white lg:text-[13px]">
                            {heroPhone}
                          </span>
                        </div>
                      </a>

                      <a
                        href={sanitizeSafeUrl(`mailto:${heroEmail}`) ?? undefined}
                        data-testid="home-contact-email"
                        className="flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#2d323a] bg-[#212428] px-3 py-1.5 text-left transition-colors hover:border-[#ba956e] lg:min-h-[54px] lg:px-3.5 lg:py-2.5"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-[#ba956e]" aria-hidden="true" />
                        <div className="min-w-0">
                          <span className="block text-[9px] font-semibold uppercase tracking-wider text-[#9da5b1] lg:text-[10px]">
                            {copy.nle.emailLabel}
                          </span>
                          <span className="block truncate text-xs font-semibold text-white lg:text-[13px]">
                            {heroEmail}
                          </span>
                        </div>
                      </a>
                    </div>
                  </div>

                  <a
                    href="#portfolio"
                    onClick={(e) => handleSectionLink(e, '#portfolio')}
                    data-testid="home-take-a-look-btn"
                    className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-lg bg-[#ba956e] px-4 py-1.5 text-center text-xs font-semibold text-[#121417] transition-colors hover:bg-[#cca982] lg:min-h-[42px] lg:py-2 lg:text-sm"
                  >
                    <span>{copy.nle.takeALookBtn}</span>
                    <ArrowDownRight className="h-3.5 w-3.5 shrink-0 lg:h-4 lg:w-4" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <div className="flex flex-1 flex-col justify-start gap-2 p-2.5 lg:justify-between lg:gap-2.5 lg:p-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ba956e] lg:text-[11px]">
                      {copy.nle.linksHeading}
                    </p>
                    <div
                      data-testid="home-social-links"
                      className="mt-1.5 grid grid-cols-6 gap-1 sm:gap-1.5 lg:mt-2 lg:flex lg:flex-col lg:gap-1"
                    >
                      {socialLinks.map((soc) => {
                        const safeUrl = sanitizeSafeUrl(soc.url);
                        if (!safeUrl) return null;
                        return (
                        <a
                          key={soc.id}
                          href={safeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={soc.name}
                          title={soc.name}
                          data-testid={`home-social-link-${soc.id}`}
                          className="flex min-h-[38px] min-w-0 items-center justify-center gap-2.5 rounded-lg border border-[#2d323a] bg-[#212428] px-1 py-1 text-sm font-medium text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white sm:px-2 lg:min-h-[32px] lg:justify-start lg:px-3"
                        >
                          <SocialIcon id={soc.id} className="h-4 w-4 shrink-0 text-[#ba956e]" />
                          <span className="hidden lg:inline">{soc.name}</span>
                        </a>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 lg:flex lg:flex-col">
                    <a
                      href="#contact"
                      onClick={(e) => handleSectionLink(e, '#contact')}
                      className="inline-flex min-h-[34px] items-center justify-center rounded-lg border border-[#353a43] bg-[#212428] px-3 py-1 text-center text-xs font-medium text-[#f4f5f6] transition-colors hover:border-[#ba956e] hover:text-[#ba956e] lg:min-h-[36px] lg:px-4 lg:py-1.5 lg:text-sm"
                    >
                      {copy.nle.contactHeading}
                    </a>
                    <a
                      href={sanitizeSafeUrl(cvUrl) ?? undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[34px] items-center justify-center rounded-lg bg-[#ba956e] px-3 py-1 text-center text-xs font-semibold text-[#121417] transition-colors hover:bg-[#cca982] lg:min-h-[40px] lg:px-4 lg:py-2 lg:text-sm"
                    >
                      {copy.nle.downloadCvBtn}
                    </a>
                  </div>
                </div>
              )}
            </aside>
          </div>

          {/* Mobile & Tablet Transport Controls directly above the Timeline */}
          <div
            data-testid="mobile-transport-bar"
            className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2 border-t border-[#2f343b] bg-[#1a1d21] px-3 py-1 lg:hidden"
          >
            <div className="flex items-center gap-1.5 justify-self-start">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                data-testid="nle-play-pause-mobile"
                aria-label={isPlaying ? copy.nle.pauseSequenceAria : copy.nle.playSequenceAria}
                className="inline-flex h-7 w-8 items-center justify-center rounded-md border border-[#323741] bg-[#23272b] text-[#f4f5f6] transition-colors hover:border-[#ba956e] hover:text-[#ba956e]"
              >
                {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              </button>

              <button
                type="button"
                onClick={() => setTutorialOpen(true)}
                data-testid="nle-tutorial-trigger-mobile"
                aria-label={copy.nleTutorial.reopenAria}
                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium text-[#9da5b1] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2a2e34] hover:text-[#ba956e]"
              >
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{copy.nleTutorial.reopenLabel}</span>
              </button>
            </div>

            <span
              ref={mobileTimecodeElRef}
              data-testid="nle-timecode-mobile"
              className="justify-self-center font-mono-tc text-sm font-semibold tracking-wider text-[#ba956e]"
            >
              01:00:00:00
            </span>

            <div className="flex items-center gap-1.5 justify-self-end">
              <button
                type="button"
                onClick={() => setBioOpen(true)}
                data-testid="nle-bio-trigger-mobile"
                aria-label={copy.nle.openBioAria}
                className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium text-[#9da5b1] whitespace-nowrap shrink-0 transition-colors hover:bg-[#2a2e34] hover:text-white"
              >
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>{siteSettings.bioButtonLabel || copy.nle.bioButton}</span>
              </button>
            </div>
          </div>

          {/* Expanded Bottom Timeline: V1 Menu Clips + A1 Client Logos Roll (No A2) */}
          <div className="shrink-0 overflow-x-auto border-t border-[#2f343b] bg-[#16181c]">
            <motion.div
              ref={timelineElRef}
              onPointerDown={handleScrub}
              data-testid="nle-timeline"
              variants={TRACKS_CONTAINER_VARIANTS}
              initial={prefersReduced ? false : 'hidden'}
              animate="visible"
              className="relative min-w-full cursor-ew-resize select-none py-1.5 pr-2 md:min-w-[820px] lg:py-3 lg:pr-2.5"
            >
              {/* Time Ruler */}
              <motion.div
                variants={TRACK_ROW_VARIANTS}
                className="grid grid-cols-[44px_1fr] items-center"
              >
                <span className="text-center font-mono-tc text-[10px] text-[#878e99]" />
                <div className="relative h-4 border-b border-[#2c3037] lg:h-5">
                  {RULER_MARKS.map((mark) => (
                    <span
                      key={mark}
                      className="absolute top-0 font-mono-tc text-[9px] text-[#878e99] md:text-[10px]"
                      style={{
                        left: `${(mark / 6) * 100}%`,
                        transform: mark === 6 ? 'translateX(-100%)' : 'translateX(2px)',
                      }}
                    >
                      00:{String(mark * 4).padStart(2, '0')}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Track V1: Icon-only clips on mobile, full text labels on tablet & desktop */}
              <motion.div
                variants={TRACK_ROW_VARIANTS}
                data-testid="timeline-track-v1"
                className="mt-1 grid h-11 grid-cols-[44px_1fr] items-center md:mt-2 md:h-16 lg:h-20"
              >
                <span className="text-center font-mono-tc text-xs font-semibold text-[#c4cfde]">
                  V1
                </span>
                <div className="relative h-full rounded-md bg-[#1e2024] ring-1 ring-[#2a2e35]">
                  {v1Clips.map((clip, idx) => {
                    const isActive = activeClip.id === clip.id;
                    const ClipIcon = V1_CLIP_ICONS[getV1ClipIconKey(clip.id)];
                    return (
                      <motion.a
                        key={clip.id}
                        href={clip.href}
                        onClick={(e) => handleSectionLink(e, clip.href)}
                        aria-label={clip.label}
                        title={clip.label}
                        data-testid={`timeline-v1-clip-${clip.id}`}
                        initial={prefersReduced ? false : { opacity: 0, scaleX: 0.94 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{
                          duration: 0.36,
                          delay: prefersReduced ? 0 : 0.28 + idx * 0.04,
                          ease: EASE_OUT,
                        }}
                        className={`absolute top-1 bottom-1 flex items-center justify-center rounded px-1 text-xs font-semibold whitespace-nowrap transition-colors md:top-2 md:bottom-2 md:px-2.5 md:text-sm ${
                          isActive
                            ? 'bg-[#ba956e] text-[#121417] ring-1 ring-[#f4f5f6]/50'
                            : 'bg-[#2a2f37] text-[#f4f5f6] ring-1 ring-white/10 hover:bg-[#ba956e] hover:text-[#121417]'
                        }`}
                        style={{
                          left: `${clip.startPct}%`,
                          width: `${clip.widthPct}%`,
                          transformOrigin: 'left center',
                        }}
                      >
                        <ClipIcon className="h-4 w-4 shrink-0 md:hidden" aria-hidden={true} />
                        <span className="hidden md:inline truncate">{clip.label}</span>
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>

              {/* Track A1: Client Logos Marquee ("bande roll" — compact on mobile, full on desktop) */}
              <motion.div
                variants={TRACK_ROW_VARIANTS}
                data-testid="timeline-track-a1"
                className="mt-1 grid h-8 grid-cols-[44px_1fr] items-center md:mt-2 md:h-14 lg:mt-2.5 lg:h-24"
              >
                <span className="text-center font-mono-tc text-[10px] font-semibold text-[#ba956e] lg:text-xs">
                  A1
                </span>
                <div
                  data-testid="a1-logo-marquee"
                  className="relative flex h-full items-center overflow-hidden rounded-md border border-[#ba956e]/25 bg-[#121417]"
                >
                  <div className="animate-marquee-slow flex items-center gap-6 px-2.5 md:gap-10 md:px-3.5 lg:gap-12 lg:px-4">
                    {repeatedLogos.map((logo, idx) => (
                      <div
                        key={`${logo.id}-${idx}`}
                        className="flex h-6 shrink-0 items-center justify-center px-0.5 md:h-10 lg:h-14 lg:px-1"
                        title={logo.name}
                      >
                        <img
                          src={logo.src}
                          alt={logo.name}
                          loading="lazy"
                          className="h-5 w-auto max-w-[68px] object-contain opacity-85 mix-blend-lighten transition-opacity hover:opacity-100 md:h-8 md:max-w-[100px] lg:h-12 lg:max-w-[125px]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Playhead */}
              <motion.div
                ref={playheadElRef}
                aria-hidden="true"
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.5, ease: EASE_OUT }}
                className="pointer-events-none absolute top-2 bottom-2 z-20 w-0.5 bg-[#ba956e]"
                style={{ left: '44px' }}
              >
                <div className="absolute -top-0.5 -left-[5px] h-0 w-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-[#ba956e]" />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <CaseFileModal
        caseStudy={bioOpen ? localizedBio : null}
        onClose={() => setBioOpen(false)}
      />

      <HomeEntryChoiceModal
        isOpen={entryOpen}
        onSelect={handleEntrySelect}
      />

      <HomeTutorialModal
        isOpen={!entryOpen && tutorialOpen}
        isCompactViewport={isCompactViewport}
        onSkip={closeTutorialPermanently}
        onComplete={closeTutorialPermanently}
      />
    </section>
  );
}
