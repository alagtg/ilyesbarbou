import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  ExternalLink,
  Film,
  Image as ImageIcon,
  LayoutGrid,
  MonitorPlay,
  MoreVertical,
  Play,
  Search,
  Tv,
  Video,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  buildFilmstripSlots,
  filterFilmographyByFormat,
  filterFilmographyByFormatAndQuery,
  formatFilmFrameCode,
  getEmptySearchStateVariants,
  getFilmographyFormats,
  resolveFilmographyExternalLink,
  resolveFilmographyLaurelImages,
  resolvePortfolioSearchCloseAction,
  shouldAutoScrollFilmstrip,
  sortFilmographyByDateDesc,
  sortFilmographyContactSheet,
  stepCyclicIndex,
  wrapFilmstripScrollOffset,
} from '../utils/timecode';
import { translateFilmographyFormat } from '../utils/i18n';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { SocialIcon } from './SocialIcons';
import { ExternalVideoPlayer } from './ExternalVideoPlayer';
import { FestivalLaurelBadge } from './FestivalLaurelBadge';
import { warmUpVideoOrigins } from '../hooks/useNetworkProfile';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { sanitizeSafeUrl } from '../utils/security';

const FRAME_SPROCKETS = [0, 1, 2, 3];

const FORMAT_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  All: LayoutGrid,
  'TV Series': Tv,
  Documentary: Video,
  'Short Documentary': Film,
  'Short Fiction': Clapperboard,
  'TV Show': MonitorPlay,
};

function FrameSprocketStrip({ edgeLabel }: { edgeLabel?: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-7 w-full items-center justify-between border-y border-[#272b32] bg-[#0b0d10] px-2.5 select-none"
    >
      {FRAME_SPROCKETS.map((hole) => (
        <span
          key={hole}
          className="h-3.5 w-2.5 shrink-0 rounded-[2px] border border-[#2f343b] bg-[#212428] shadow-inner"
        />
      ))}
      {edgeLabel && <span className="sr-only">{edgeLabel}</span>}
    </div>
  );
}

export function CinemaFilmographySection() {
  const prefersReduced = Boolean(useReducedMotion());
  const { language, copy } = useLanguage();
  const {
    content: { filmography: localizedItems },
    enContent: { filmography: englishItems },
  } = usePortfolioContent();
  const sortedLocalizedItems = useMemo(
    () => sortFilmographyByDateDesc(localizedItems),
    [localizedItems]
  );
  const formats = useMemo(() => getFilmographyFormats(englishItems), [englishItems]);
  const [selectedFormat, setSelectedFormat] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const debouncedSearchQuery = useDebouncedValue(searchQuery, 180);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAutocompleteOpen, setIsAutocompleteOpen] = useState(false);
  const [activeSuggestionIdx, setActiveSuggestionIdx] = useState(-1);
  const [activeId, setActiveId] = useState<string>(
    () => sortFilmographyContactSheet(sortedLocalizedItems)[0]?.id ?? localizedItems[0]?.id ?? ''
  );
  const [isScreeningVideo, setIsScreeningVideo] = useState<boolean>(false);
  const [activeHighlightIndex, setActiveHighlightIndex] = useState<number>(0);
  const [isKebabOpen, setIsKebabOpen] = useState<boolean>(false);
  const [isStripPaused, setIsStripPaused] = useState<boolean>(false);

  const frameRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const filmstripViewportRef = useRef<HTMLDivElement | null>(null);
  const screeningDeckRef = useRef<HTMLDivElement | null>(null);
  const kebabContainerRef = useRef<HTMLDivElement | null>(null);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const scrollAccumRef = useRef<number>(0);
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const isHoveredRef = useRef<boolean>(false);
  const isTouchingRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const isWheelingRef = useRef<boolean>(false);
  const isPausedRef = useRef<boolean>(false);
  const touchCooldownRef = useRef<number | null>(null);
  const wheelCooldownRef = useRef<number | null>(null);
  const suppressClickUntilRef = useRef<number>(0);

  const syncPausedState = useCallback(() => {
    const nextPaused =
      isHoveredRef.current ||
      isTouchingRef.current ||
      isDraggingRef.current ||
      isWheelingRef.current;
    if (nextPaused !== isPausedRef.current) {
      isPausedRef.current = nextPaused;
      setIsStripPaused(nextPaused);
    }
  }, []);

  useEffect(() => {
    if (!isKebabOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        kebabContainerRef.current &&
        !kebabContainerRef.current.contains(event.target as Node)
      ) {
        setIsKebabOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsKebabOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isKebabOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const focusTimer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 20);

    const handlePointerDown = (event: PointerEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        const action = resolvePortfolioSearchCloseAction(searchQuery, 'outside-pointer');
        if (action) {
          setSearchQuery(action.nextQuery);
          setIsSearchOpen(action.nextIsOpen);
        }
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isSearchOpen, searchQuery]);

  const visibleEntries = useMemo(() => {
    const localizedMatch = filterFilmographyByFormatAndQuery(
      sortedLocalizedItems,
      selectedFormat,
      debouncedSearchQuery
    );
    if (!debouncedSearchQuery.trim() || language === 'en') {
      return localizedMatch;
    }
    const matchedIds = new Set(localizedMatch.map((item) => item.id));
    for (const baseItem of filterFilmographyByFormatAndQuery(
      englishItems,
      selectedFormat,
      debouncedSearchQuery
    )) {
      matchedIds.add(baseItem.id);
    }
    return filterFilmographyByFormat(sortedLocalizedItems, selectedFormat).filter((item) =>
      matchedIds.has(item.id)
    );
  }, [sortedLocalizedItems, englishItems, selectedFormat, debouncedSearchQuery, language]);

  const searchSuggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [] as Array<{ label: string; meta: string }>;
    const seen = new Set<string>();
    const out: Array<{ label: string; meta: string }> = [];
    const push = (label: string | undefined, meta: string) => {
      const cleaned = label?.trim();
      if (!cleaned) return;
      const key = cleaned.toLowerCase();
      if (seen.has(key) || !key.includes(q)) return;
      seen.add(key);
      out.push({ label: cleaned, meta });
    };
    for (const item of sortedLocalizedItems) {
      push(item.title, item.year);
      push(item.director, translateFilmographyFormat(item.format, language));
      push(item.year, item.typeLabel);
      if (out.length >= 6) break;
    }
    return out.slice(0, 6);
  }, [searchQuery, sortedLocalizedItems, language]);

  const contactSheetEntries = useMemo(
    () => sortFilmographyContactSheet(visibleEntries),
    [visibleEntries]
  );

  const gridEntries = useMemo(
    () => sortFilmographyByDateDesc(visibleEntries),
    [visibleEntries]
  );

  const emptyStateVariants = useMemo(
    () => getEmptySearchStateVariants(prefersReduced),
    [prefersReduced]
  );

  const activeIndex = useMemo(() => {
    const idx = contactSheetEntries.findIndex((item) => item.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [contactSheetEntries, activeId]);

  const activeFilm = contactSheetEntries[activeIndex] ?? contactSheetEntries[0];
  const activeHighlights =
    activeFilm?.highlights && activeFilm.highlights.length > 0 ? activeFilm.highlights : null;
  const safeHighlightIndex =
    activeHighlights && activeHighlightIndex < activeHighlights.length ? activeHighlightIndex : 0;
  const currentHighlight = activeHighlights?.[safeHighlightIndex] ?? null;
  const activeEmbedUrl = currentHighlight?.embedUrl ?? activeFilm?.embedUrl;
  const activeVideoExternalUrl = currentHighlight?.url ?? activeFilm?.url;

  const activeExternalLink = activeHighlights
    ? null
    : resolveFilmographyExternalLink(activeVideoExternalUrl, Boolean(activeEmbedUrl), language);

  useEffect(() => {
    if (contactSheetEntries.length > 0 && !contactSheetEntries.some((item) => item.id === activeId)) {
      setActiveId(contactSheetEntries[0].id);
      setIsScreeningVideo(false);
      setActiveHighlightIndex(0);
    }
  }, [contactSheetEntries, activeId]);

  const selectFilm = (id: string, scrollDeck = false) => {
    setActiveId(id);
    setIsScreeningVideo(false);
    setActiveHighlightIndex(0);
    if (scrollDeck && screeningDeckRef.current) {
      screeningDeckRef.current.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }
  };

  const handleStep = (delta: number) => {
    if (contactSheetEntries.length === 0) return;
    const nextIdx = stepCyclicIndex(activeIndex, delta, contactSheetEntries.length);
    selectFilm(contactSheetEntries[nextIdx].id);
  };

  const halfStripSlots = useMemo(
    () => buildFilmstripSlots(visibleEntries),
    [visibleEntries]
  );

  const shouldAutoScroll = shouldAutoScrollFilmstrip(halfStripSlots.length);
  const stripDurationSec = Math.max(28, halfStripSlots.length * 4.2);
  const ActiveFormatIcon = FORMAT_ICONS[selectedFormat] ?? LayoutGrid;

  useEffect(() => {
    const viewport = filmstripViewportRef.current;
    if (!viewport) return;

    scrollAccumRef.current = 0;
    viewport.scrollLeft = 0;

    if (!shouldAutoScroll || prefersReduced) {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const halfWidth = viewport.scrollWidth / 2;
      if (!isPausedRef.current && halfWidth > 0 && viewport.scrollWidth > viewport.clientWidth) {
        const pxPerSec = halfWidth / stripDurationSec;
        const nextOffset = wrapFilmstripScrollOffset(
          scrollAccumRef.current + pxPerSec * dt,
          halfWidth
        );
        scrollAccumRef.current = nextOffset;
        isProgrammaticScrollRef.current = true;
        viewport.scrollLeft = nextOffset;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [shouldAutoScroll, prefersReduced, stripDurationSec, halfStripSlots.length]);

  useEffect(() => {
    return () => {
      if (touchCooldownRef.current !== null) {
        window.clearTimeout(touchCooldownRef.current);
      }
      if (wheelCooldownRef.current !== null) {
        window.clearTimeout(wheelCooldownRef.current);
      }
    };
  }, []);

  const handleViewportPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const viewport = filmstripViewportRef.current;
    if (!viewport) return;

    const startX = e.clientX;
    let baseScroll = viewport.scrollLeft;
    let hasMoved = false;

    const handleWindowPointerMove = (moveEvent: PointerEvent) => {
      const deltaX = moveEvent.clientX - startX;
      if (!hasMoved && Math.abs(deltaX) < 6) return;

      if (!hasMoved) {
        hasMoved = true;
        isDraggingRef.current = true;
        syncPausedState();
        baseScroll = viewport.scrollLeft;
      }

      const halfWidth = shouldAutoScroll ? viewport.scrollWidth / 2 : 0;
      const rawTarget = baseScroll - deltaX;
      const nextScroll =
        halfWidth > 0
          ? wrapFilmstripScrollOffset(rawTarget, halfWidth)
          : Math.max(0, Math.min(viewport.scrollWidth - viewport.clientWidth, rawTarget));

      isProgrammaticScrollRef.current = true;
      viewport.scrollLeft = nextScroll;
      scrollAccumRef.current = nextScroll;
    };

    const handleWindowPointerUp = () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);

      if (hasMoved) {
        suppressClickUntilRef.current = performance.now() + 140;
        isDraggingRef.current = false;
        syncPausedState();
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);
  };

  const handleViewportScroll = () => {
    const viewport = filmstripViewportRef.current;
    if (!viewport) return;

    if (isProgrammaticScrollRef.current) {
      isProgrammaticScrollRef.current = false;
      return;
    }

    const halfWidth = shouldAutoScroll ? viewport.scrollWidth / 2 : 0;
    if (halfWidth > 0 && viewport.scrollLeft >= halfWidth) {
      const wrapped = wrapFilmstripScrollOffset(viewport.scrollLeft, halfWidth);
      isProgrammaticScrollRef.current = true;
      viewport.scrollLeft = wrapped;
      scrollAccumRef.current = wrapped;
    } else {
      scrollAccumRef.current = viewport.scrollLeft;
    }
  };

  const handleSearchCloseTrigger = (trigger: 'close-button' | 'escape') => {
    const action = resolvePortfolioSearchCloseAction(searchQuery, trigger);
    if (!action) return;
    setSearchQuery(action.nextQuery);
    setIsSearchOpen(action.nextIsOpen);
    setIsAutocompleteOpen(false);
    setActiveSuggestionIdx(-1);
    if (action.nextIsOpen) {
      searchInputRef.current?.focus();
    }
  };

  const handleResetSearch = () => {
    const reset = resolvePortfolioSearchCloseAction(searchQuery, 'reset-all');
    if (reset) {
      setSearchQuery(reset.nextQuery);
      setIsSearchOpen(reset.nextIsOpen);
    }
    setSelectedFormat('All');
  };

  return (
    <section id="filmography" className="border-b border-[#2c3037] bg-[#212428] pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-14 md:pb-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        {/* Top Controls: Genre Filter (Mobile Kebab / Desktop Tabs) + Far-Right Collapsible Search */}
        <div className="flex flex-wrap items-center justify-between gap-2 lg:flex-nowrap lg:gap-2">
          {/* Mobile & Tablet Kebab Menu: Choose Project Genre */}
          <div ref={kebabContainerRef} className="relative min-w-0 flex-1 sm:w-72 sm:flex-none lg:hidden">
            <button
              type="button"
              onClick={() => setIsKebabOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={isKebabOpen}
              aria-controls="filmography-genre-kebab-menu"
              data-testid="filmography-kebab-trigger"
              className={`inline-flex min-h-[42px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#ba956e] ${
                isKebabOpen
                  ? 'border-[#ba956e] bg-[#1a1d21] text-white'
                  : 'border-[#2f343b] bg-[#1a1d21] text-[#f4f5f6] hover:border-[#ba956e]'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <ActiveFormatIcon className="h-4 w-4 shrink-0 text-[#ba956e]" aria-hidden={true} />
                <span className="truncate">Choose Project Genre</span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="text-[#ba956e]">{selectedFormat}</span>
                <MoreVertical className="h-4 w-4 text-[#9da5b1]" aria-hidden={true} />
              </span>
            </button>

            <AnimatePresence>
              {isKebabOpen && (
                <motion.div
                  id="filmography-genre-kebab-menu"
                  role="menu"
                  aria-label="Choose Project Genre"
                  data-testid="filmography-kebab-menu"
                  initial={prefersReduced ? false : { opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: prefersReduced ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 left-0 top-full z-30 mt-2 max-h-[65vh] overflow-y-auto rounded-xl border border-[#2f343b] bg-[#1a1d21] p-1.5 shadow-2xl"
                >
                  {formats.map((fmt) => {
                    const active = selectedFormat === fmt;
                    const Icon = FORMAT_ICONS[fmt] ?? LayoutGrid;
                    return (
                      <button
                        key={fmt}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        data-testid={`filmography-kebab-item-${fmt}`}
                        onClick={() => {
                          setSelectedFormat(fmt);
                          setIsKebabOpen(false);
                        }}
                        className={`flex min-h-[42px] w-full items-center justify-between rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#ba956e] text-[#121417]'
                            : 'text-[#c4cfde] hover:bg-[#2a2e35] hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 ${
                              active ? 'text-[#121417]' : 'text-[#ba956e]'
                            }`}
                            aria-hidden={true}
                          />
                          <span>{fmt}</span>
                        </span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop PC Genre Filter Tabs */}
          <div
            className="hidden min-w-0 flex-wrap items-center gap-2 lg:flex"
            role="tablist"
            aria-label="Filter filmography by genre"
          >
            {formats.map((fmt) => {
              const active = selectedFormat === fmt;
              const Icon = FORMAT_ICONS[fmt] ?? LayoutGrid;
              return (
                <button
                  key={fmt}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`filmography-format-${fmt}`}
                  onClick={() => setSelectedFormat(fmt)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#ba956e] text-[#121417]'
                      : 'border border-[#2f343b] bg-[#1a1d21] text-[#c4cfde] hover:border-[#ba956e] hover:text-white'
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#121417]' : 'text-[#ba956e]'}`}
                    aria-hidden={true}
                  />
                  <span>{fmt}</span>
                </button>
              );
            })}
          </div>

          {/* Far-Right Collapsible Search Control (Icon-only until clicked) */}
          <div
            ref={searchContainerRef}
            className={`relative ml-auto shrink-0 ${
              isSearchOpen ? 'w-full sm:w-56 lg:w-[200px] xl:w-[220px]' : ''
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {!isSearchOpen ? (
                <motion.button
                  key="filmography-search-collapsed"
                  type="button"
                  onClick={() => setIsSearchOpen(true)}
                  aria-expanded={false}
                  aria-label="Open filmography search"
                  data-testid="filmography-search-toggle"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                  transition={{ duration: prefersReduced ? 0 : 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-[#2f343b] bg-[#1a1d21] text-[#ba956e] transition-colors hover:border-[#ba956e] hover:bg-[#252930] hover:text-white focus-visible:outline-2 focus-visible:outline-[#ba956e] lg:h-[38px] lg:w-[38px]"
                >
                  <Search className="h-4 w-4" aria-hidden={true} />
                </motion.button>
              ) : (
                <motion.div
                  key="filmography-search-expanded"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.96, x: 8 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, x: 8 }}
                  transition={{ duration: prefersReduced ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex w-full items-center"
                >
                  <label htmlFor="filmography-search-input" className="sr-only">
                    Search films by title, director, or synopsis keyword
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#ba956e]"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    id="filmography-search-input"
                    data-testid="filmography-search-input"
                    type="search"
                    role="combobox"
                    aria-autocomplete="list"
                    aria-expanded={isAutocompleteOpen && searchSuggestions.length > 0}
                    aria-controls="filmography-search-autocomplete"
                    value={searchQuery}
                    onFocus={() => setIsAutocompleteOpen(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setIsAutocompleteOpen(true);
                      setActiveSuggestionIdx(-1);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown' && searchSuggestions.length > 0) {
                        e.preventDefault();
                        setIsAutocompleteOpen(true);
                        setActiveSuggestionIdx((prev) => (prev + 1) % searchSuggestions.length);
                        return;
                      }
                      if (e.key === 'ArrowUp' && searchSuggestions.length > 0) {
                        e.preventDefault();
                        setIsAutocompleteOpen(true);
                        setActiveSuggestionIdx((prev) =>
                          prev <= 0 ? searchSuggestions.length - 1 : prev - 1
                        );
                        return;
                      }
                      if (
                        e.key === 'Enter' &&
                        isAutocompleteOpen &&
                        activeSuggestionIdx >= 0 &&
                        searchSuggestions[activeSuggestionIdx]
                      ) {
                        e.preventDefault();
                        setSearchQuery(searchSuggestions[activeSuggestionIdx].label);
                        setIsAutocompleteOpen(false);
                        setActiveSuggestionIdx(-1);
                        return;
                      }
                      if (e.key === 'Escape') {
                        e.preventDefault();
                        if (isAutocompleteOpen && searchSuggestions.length > 0) {
                          setIsAutocompleteOpen(false);
                          setActiveSuggestionIdx(-1);
                          return;
                        }
                        handleSearchCloseTrigger('escape');
                      }
                    }}
                    placeholder={language === 'fr' ? 'Rechercher un film...' : 'Search films...'}
                    className="h-[42px] w-full rounded-lg border border-[#ba956e] bg-[#1a1d21] pr-8 pl-8.5 text-xs text-white placeholder-[#878e99] transition-colors focus:outline-none lg:h-[38px] [&::-webkit-search-cancel-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleSearchCloseTrigger('close-button')}
                    aria-label={searchQuery ? 'Clear search query' : 'Close search'}
                    data-testid="filmography-search-close"
                    className="absolute right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md text-[#9da5b1] transition-colors hover:bg-[#262a31] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden={true} />
                  </button>
                  {isAutocompleteOpen && searchSuggestions.length > 0 && (
                    <ul
                      id="filmography-search-autocomplete"
                      role="listbox"
                      data-testid="filmography-search-autocomplete"
                      className="absolute top-full right-0 z-40 mt-1.5 w-full min-w-[230px] overflow-hidden rounded-xl border border-[#343a43] bg-[#16191d] py-1 shadow-2xl"
                    >
                      {searchSuggestions.map((s, sIdx) => (
                        <li key={s.label} role="option" aria-selected={sIdx === activeSuggestionIdx}>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setSearchQuery(s.label);
                              setIsAutocompleteOpen(false);
                              setActiveSuggestionIdx(-1);
                            }}
                            className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs transition-colors ${
                              sIdx === activeSuggestionIdx
                                ? 'bg-[#ba956e]/20 text-white'
                                : 'text-[#c4cfde] hover:bg-white/5 hover:text-white'
                            }`}
                          >
                            <span className="truncate font-medium">{s.label}</span>
                            <span className="shrink-0 text-[10px] uppercase tracking-wider text-[#ba956e]">
                              {s.meta}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {visibleEntries.length === 0 ? (
            <motion.div
              key="filmography-empty-state"
              data-testid="filmography-empty-state"
              variants={emptyStateVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mt-5 rounded-2xl border border-[#2f343b] bg-[#1c1f23] p-6 text-center sm:mt-8 sm:p-10"
            >
              <p className="font-display text-lg font-bold text-white">
                No projects found
              </p>
              <p className="mt-2 text-sm text-[#9da5b1]">
                Try another keyword or reset your search filter.
              </p>
              <button
                type="button"
                onClick={handleResetSearch}
                data-testid="filmography-empty-reset"
                className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#ba956e] px-5 py-2 text-xs font-semibold text-[#121417] transition-colors hover:bg-[#cca982]"
              >
                Reset Search
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="filmography-results"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: prefersReduced ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* 35mm Celluloid Filmstrip ("La Pellicule") — continuous auto-scroll, pauses on hover/touch for manual scroll & drag */}
              <div
                data-testid="cinema-filmstrip"
                data-autoscroll={shouldAutoScroll && !prefersReduced ? 'true' : 'false'}
                data-paused={isStripPaused ? 'true' : 'false'}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') {
                    isHoveredRef.current = true;
                    syncPausedState();
                  }
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== 'touch') {
                    isHoveredRef.current = false;
                    syncPausedState();
                  }
                }}
                onTouchStart={() => {
                  if (touchCooldownRef.current !== null) {
                    window.clearTimeout(touchCooldownRef.current);
                    touchCooldownRef.current = null;
                  }
                  isTouchingRef.current = true;
                  syncPausedState();
                }}
                onTouchEnd={() => {
                  if (touchCooldownRef.current !== null) {
                    window.clearTimeout(touchCooldownRef.current);
                  }
                  touchCooldownRef.current = window.setTimeout(() => {
                    isTouchingRef.current = false;
                    syncPausedState();
                  }, 600);
                }}
                onTouchCancel={() => {
                  isTouchingRef.current = false;
                  syncPausedState();
                }}
                onWheel={(e) => {
                  if (Math.abs(e.deltaX) > 0 || e.shiftKey) {
                    isWheelingRef.current = true;
                    syncPausedState();
                    if (wheelCooldownRef.current !== null) {
                      window.clearTimeout(wheelCooldownRef.current);
                    }
                    wheelCooldownRef.current = window.setTimeout(() => {
                      isWheelingRef.current = false;
                      syncPausedState();
                    }, 700);
                  }
                }}
                className="relative mt-5 overflow-hidden rounded-2xl border border-[#2f343b] bg-[#0e1013] shadow-xl sm:mt-7"
              >
                {shouldAutoScroll && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#0e1013] to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#0e1013] to-transparent"
                    />
                  </>
                )}

                <div
                  ref={filmstripViewportRef}
                  data-testid="cinema-filmstrip-viewport"
                  onPointerDown={handleViewportPointerDown}
                  onScroll={handleViewportScroll}
                  onClickCapture={(e) => {
                    if (performance.now() < suppressClickUntilRef.current) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                  className={`overflow-x-auto no-scrollbar select-none ${
                    shouldAutoScroll ? 'cursor-grab active:cursor-grabbing' : ''
                  }`}
                >
                  <div
                    role="listbox"
                    aria-label={copy.filmography.filmstripAria}
                    data-testid="cinema-filmstrip-track"
                    className={
                      shouldAutoScroll
                        ? 'flex w-max items-stretch'
                        : 'mx-auto flex w-max min-w-full items-stretch justify-center'
                    }
                  >
                    {(shouldAutoScroll ? [0, 1] : [0]).map((pass) =>
                      halfStripSlots.map((slot, copyIdx) => {
                        const isAccessible = pass === 0;
                        const { item, frameCode } = slot;
                        const isSelected = activeFilm?.id === item.id;

                        return (
                          <div
                            key={`${pass}-${copyIdx}-${slot.key}`}
                            className="flex shrink-0 flex-col bg-[#0e1013]"
                          >
                      <FrameSprocketStrip edgeLabel="KODAK EASTMAN 5219 · 35MM" />

                      <div className="px-1.5 py-3.5">
                        <button
                          ref={
                            isAccessible
                              ? (el) => {
                                  frameRefs.current[item.id] = el;
                                }
                              : undefined
                          }
                          type="button"
                          role={isAccessible ? 'option' : undefined}
                          aria-selected={isAccessible ? isSelected : undefined}
                          aria-hidden={isAccessible ? undefined : true}
                          tabIndex={isAccessible ? 0 : -1}
                          data-testid={isAccessible ? `filmstrip-film-frame-${item.id}` : undefined}
                          onClick={() => selectFilm(item.id)}
                          className={`group relative flex w-[142px] flex-col overflow-hidden rounded-lg border p-2 text-left transition-all duration-200 sm:w-[158px] ${
                            isSelected
                              ? 'border-[#ba956e] bg-[#1e2127] ring-2 ring-[#ba956e]/60'
                              : 'border-[#272b33] bg-[#15181d] hover:border-[#ba956e]/60 hover:bg-[#1a1d23]'
                          }`}
                        >
                          {/* Top Celluloid Frame Edge Number */}
                          <div className="mb-1.5 flex items-center justify-between font-mono-tc text-[10px] font-semibold uppercase tracking-wider">
                            <span className={isSelected ? 'text-[#ba956e]' : 'text-[#878e99]'}>
                              {frameCode}
                            </span>
                            <span className="text-[#9da5b1]">{item.year}</span>
                          </div>

                          {/* Film Frame Cell */}
                          <div
                            className="relative w-full overflow-hidden rounded border border-[#2a2e36] bg-[#0b0d10]"
                            style={{ aspectRatio: '252 / 352' }}
                          >
                            <img
                              src={item.poster}
                              alt={isAccessible ? item.title : ''}
                              loading="lazy"
                              decoding="async"
                              className={`h-full w-full object-contain transition-transform duration-300 ${
                                isSelected
                                  ? 'scale-[1.02]'
                                  : 'opacity-85 group-hover:scale-[1.03] group-hover:opacity-100'
                              }`}
                            />
                          </div>

                          {/* Frame Title & Format */}
                          <div className="mt-2">
                            <p
                              className={`truncate font-display text-xs font-bold ${
                                isSelected ? 'text-[#ba956e]' : 'text-white'
                              }`}
                            >
                              {item.title}
                            </p>
                            <p className="mt-0.5 truncate text-[10px] text-[#878e99]">
                              {translateFilmographyFormat(item.format, language)}
                            </p>
                          </div>
                        </button>
                      </div>

                      <FrameSprocketStrip />
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Active Cinema Screening Frame */}
        {activeFilm && (
          <div
            ref={screeningDeckRef}
            data-testid="cinema-screening-frame"
            className="mt-5 overflow-hidden rounded-2xl border border-[#2f343b] bg-[#141619] shadow-2xl sm:mt-7"
          >
            <div className="flex items-center justify-between gap-2.5 border-b border-[#262a31] bg-[#101215] px-3.5 py-2.5 sm:gap-4 sm:px-5 sm:py-3">
              <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#ba956e] sm:gap-2.5 sm:text-xs sm:tracking-[0.16em]">
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono-tc">
                  {copy.filmography.framePrefix} {formatFilmFrameCode(activeIndex)}
                </span>
                <span aria-hidden="true" className="text-[#878e99]">
                  ·
                </span>
                <span className="text-[#c4cfde]">{activeFilm.typeLabel}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label={copy.filmography.prevFrameAria}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#2f343b] bg-[#1c1f23] text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label={copy.filmography.nextFrameAria}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#2f343b] bg-[#1c1f23] text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilm.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className={`grid grid-cols-1 gap-4 p-4 sm:gap-6 sm:p-5 md:p-7 ${
                  isScreeningVideo && activeEmbedUrl
                    ? 'lg:grid-cols-[minmax(480px,1.25fr)_1fr] lg:items-start'
                    : 'lg:grid-cols-[274px_1fr] lg:items-center'
                }`}
              >
                {/* Left: Poster Plate (252x352 uncropped) or Embedded Screening Monitor */}
                <div
                  className={`mx-auto w-full ${
                    isScreeningVideo && activeEmbedUrl ? 'max-w-[640px] lg:max-w-none' : 'max-w-[274px]'
                  }`}
                >
                  {isScreeningVideo && activeEmbedUrl ? (
                    <div className="overflow-hidden rounded-xl border border-[#ba956e]/50 bg-black shadow-lg">
                      <ExternalVideoPlayer
                        embedUrl={activeEmbedUrl}
                        title={
                          currentHighlight
                            ? `${activeFilm.title} — ${currentHighlight.label}`
                            : `${activeFilm.title} ${copy.filmography.screeningSuffix}`
                        }
                        posterUrl={activeFilm.poster}
                        externalUrl={activeVideoExternalUrl}
                        autoplay
                        testId="cinema-screening-video-player"
                      />
                      {activeHighlights && activeHighlights.length > 1 && (
                        <div
                          data-testid="cinema-screening-highlights-bar"
                          className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262a31] bg-[#101215] px-3.5 py-2.5"
                        >
                          <div
                            className="flex flex-wrap items-center gap-2"
                            role="tablist"
                            aria-label={activeFilm.watchLabel ?? copy.filmography.watch}
                          >
                            {activeHighlights.map((highlight, hlIdx) => {
                              const isActiveHl = hlIdx === safeHighlightIndex;
                              return (
                                <button
                                  key={highlight.embedUrl}
                                  type="button"
                                  role="tab"
                                  aria-selected={isActiveHl}
                                  data-testid={`screening-highlight-tab-${hlIdx}`}
                                  onClick={() => setActiveHighlightIndex(hlIdx)}
                                  onPointerEnter={() => warmUpVideoOrigins(highlight.embedUrl)}
                                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                    isActiveHl
                                      ? 'border-[#ba956e] bg-[#ba956e] text-[#121417]'
                                      : 'border-[#2f343b] bg-[#1a1d22] text-[#c4cfde] hover:border-[#ba956e] hover:text-white'
                                  }`}
                                >
                                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                                  <span>{highlight.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="relative overflow-hidden rounded-xl border border-[#2f343b] bg-[#0b0d10] p-2.5 shadow-lg">
                      <div
                        data-testid="cinema-screening-poster-frame"
                        className="relative mx-auto w-full max-w-[252px] overflow-hidden rounded-lg bg-[#0b0d10]"
                        style={{ aspectRatio: '252 / 352' }}
                      >
                        <img
                          src={activeFilm.poster}
                          alt={`${activeFilm.title} ${copy.filmography.posterSuffix}`}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: Director, Synopsis, Laurels & Screening Action */}
                <div className="flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
                      <span>{translateFilmographyFormat(activeFilm.format, language)}</span>
                      <span aria-hidden="true" className="text-[#878e99]">
                        ·
                      </span>
                      <span className="font-mono-tc text-[#c4cfde]">{activeFilm.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                      {activeFilm.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#c4cfde]">
                      {copy.filmography.directedBy} <span className="text-white">{activeFilm.director}</span>
                    </p>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9da5b1] md:text-base">
                      {activeFilm.synopsis}
                    </p>
                  </div>

                  {!isScreeningVideo && (() => {
                    const hasStructured = Boolean(activeFilm.laurels?.length);
                    const screeningImages = hasStructured
                      ? []
                      : resolveFilmographyLaurelImages(activeFilm.laurel);
                    const totalScreeningBadges =
                      screeningImages.length + (activeFilm.laurels?.length ?? 0);
                    if (totalScreeningBadges === 0) return null;
                    const screeningDensity =
                      totalScreeningBadges >= 7
                        ? 'tight'
                        : totalScreeningBadges >= 5
                          ? 'compact'
                          : 'default';
                    return (
                      <div className="border-t border-[#262a31] pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9da5b1]">
                          {copy.filmography.festivalAwardsHeading}
                        </p>
                        <div
                          data-testid="cinema-screening-laurels-grid"
                          className={`mt-2.5 flex flex-nowrap items-stretch overflow-x-auto pb-1 [scrollbar-width:thin] ${
                            totalScreeningBadges >= 6 ? 'gap-1.5' : 'gap-2.5'
                          }`}
                        >
                          {screeningImages.map((imgSrc, imgIdx) => (
                            <div
                              key={imgSrc}
                              className="flex min-h-[78px] w-[120px] shrink-0 items-center justify-center rounded-md px-1 py-1 sm:w-[132px]"
                            >
                              <img
                                src={imgSrc}
                                alt={`${activeFilm.title} ${copy.filmography.laurelSuffix}`}
                                data-testid={imgIdx === 0 ? 'cinema-screening-laurel-img' : undefined}
                                className="max-h-[64px] w-full max-w-[116px] object-contain brightness-105 contrast-105"
                              />
                            </div>
                          ))}
                          {activeFilm.laurels?.map((badge) => (
                            <FestivalLaurelBadge
                              key={badge.id}
                              laurel={badge}
                              variant="screening"
                              density={screeningDensity}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#262a31] pt-4">
                    {activeEmbedUrl ? (
                      <button
                        type="button"
                        data-testid="cinema-screening-watch-button"
                        onClick={() => setIsScreeningVideo((prev) => !prev)}
                        onPointerEnter={() => {
                          if (activeHighlights) {
                            activeHighlights.forEach((hl) => warmUpVideoOrigins(hl.embedUrl));
                          } else {
                            warmUpVideoOrigins(activeEmbedUrl);
                          }
                        }}
                        onFocus={() => warmUpVideoOrigins(activeEmbedUrl)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#ba956e] px-4 py-2 text-xs font-semibold text-[#121417] transition-colors hover:bg-[#cca982]"
                      >
                        {isScreeningVideo ? (
                          <>
                            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{copy.filmography.showPoster}</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                            <span>{activeFilm.watchLabel ?? copy.filmography.watch}</span>
                          </>
                        )}
                      </button>
                    ) : !activeExternalLink ? (
                      <span className="text-xs font-medium text-[#878e99]">
                        {copy.filmography.festivalArchiveNote}
                      </span>
                    ) : null}

                    {activeExternalLink && sanitizeSafeUrl(activeExternalLink.href) && (
                      <a
                        href={sanitizeSafeUrl(activeExternalLink.href)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="filmography-screening-external-link"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#ba956e]/55 bg-[#1a1d21] px-4 py-2 text-xs font-semibold text-[#f4f5f6] transition-colors hover:border-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
                      >
                        {activeExternalLink.kind === 'imdb' ? (
                          <SocialIcon id="imdb" className="h-4 w-5 shrink-0" />
                        ) : (
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{activeExternalLink.label}</span>
                        <ExternalLink className="h-3 w-3 shrink-0 opacity-75" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {isScreeningVideo && activeEmbedUrl && (() => {
                  const hasStructured = Boolean(activeFilm.laurels?.length);
                  const screeningImages = hasStructured
                    ? []
                    : resolveFilmographyLaurelImages(activeFilm.laurel);
                  const totalScreeningBadges =
                    screeningImages.length + (activeFilm.laurels?.length ?? 0);
                  if (totalScreeningBadges === 0) return null;
                  return (
                    <div className="border-t border-[#262a31] pt-4 lg:col-span-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9da5b1]">
                        {copy.filmography.festivalAwardsHeading}
                      </p>
                      <div
                        data-testid="cinema-screening-laurels-grid"
                        className="mt-2.5 flex flex-nowrap items-stretch gap-2.5 overflow-x-auto pb-1 [scrollbar-width:thin]"
                      >
                        {screeningImages.map((imgSrc, imgIdx) => (
                          <div
                            key={imgSrc}
                            className="flex min-h-[78px] w-[124px] shrink-0 items-center justify-center rounded-md px-1 py-1 sm:w-[136px]"
                          >
                            <img
                              src={imgSrc}
                              alt={`${activeFilm.title} ${copy.filmography.laurelSuffix}`}
                              data-testid={imgIdx === 0 ? 'cinema-screening-laurel-img' : undefined}
                              className="max-h-[64px] w-full max-w-[120px] object-contain brightness-105 contrast-105"
                            />
                          </div>
                        ))}
                        {activeFilm.laurels?.map((badge) => (
                          <FestivalLaurelBadge
                            key={badge.id}
                            laurel={badge}
                            variant="screening"
                            density="default"
                          />
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Grid of All Filtered Works */}
        <div className="mt-6 sm:mt-10">
          <div
            data-testid="cinema-contact-sheet-grid"
            className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-5"
          >
            {gridEntries.map((item) => {
              const isSelected = activeFilm?.id === item.id;
              return (
                <article
                  key={item.id}
                  data-testid={`filmography-grid-card-${item.id}`}
                  onClick={() => selectFilm(item.id, true)}
                  className={`flex h-full cursor-pointer flex-col overflow-hidden rounded-lg sm:rounded-xl border transition-colors ${
                    isSelected
                      ? 'border-[#ba956e] bg-[#1a1d22]'
                      : 'border-[#2d323a] bg-[#1c1f23] hover:border-[#ba956e]/50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectFilm(item.id, true);
                    }}
                    aria-label={`${copy.filmography.inspectPrefix} ${item.title} ${copy.filmography.inspectSuffix}`}
                    data-testid={`filmography-poster-frame-${item.id}`}
                    className="group relative w-full shrink-0 overflow-hidden bg-[#0e1013]"
                    style={{ aspectRatio: '252 / 352' }}
                  >
                    <img
                      src={item.poster}
                      alt={`${item.title} ${copy.filmography.posterSuffix}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex flex-1 flex-col p-2 sm:p-4 lg:p-5">
                    <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5 sm:gap-x-2 sm:gap-y-1 text-[8px] sm:text-[10px] lg:text-[11px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-[#ba956e]">
                      <span className="truncate">{item.typeLabel}</span>
                      <span aria-hidden="true" className="text-[#878e99]">
                        ·
                      </span>
                      <span className="font-mono-tc text-[#c4cfde]">{item.year}</span>
                    </div>

                    <h4 className="mt-1 sm:mt-1.5 font-display text-[11px] leading-tight sm:text-base lg:text-xl font-bold tracking-tight text-white">
                      {item.title}
                    </h4>

                    <p className="mt-0.5 sm:mt-1 text-[9px] leading-snug sm:text-xs font-medium text-[#c4cfde] line-clamp-2">
                      {copy.filmography.directedBy} {item.director}
                    </p>

                    <p className="mt-1.5 sm:mt-2.5 line-clamp-3 sm:line-clamp-4 text-[9px] leading-snug sm:text-xs lg:text-sm sm:leading-relaxed text-[#9da5b1]">
                      {item.synopsis}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
