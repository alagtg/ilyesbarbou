import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clapperboard,
  Cpu,
  Landmark,
  LayoutGrid,
  MonitorPlay,
  MoreVertical,
  Music,
  Palette,
  Play,
  Search,
  Shirt,
  Trophy,
  Tv,
  X,
} from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { SHARED_PILL_SPRING } from '../utils/motionPresets';
import {
  filterFilmsByCategory,
  filterFilmsByCategoryAndQuery,
  formatPortfolioCardProductionClient,
  getEmptySearchStateVariants,
  getFilmCategories,
  getPortfolioCardVariants,
  getPortfolioCategoryIconKey,
  getPortfolioGridVariants,
  getPortfolioThumbnailHoverMotion,
  resolvePortfolioSearchCloseAction,
  sortFilmsByDateDesc,
  stepCyclicIndex,
  type PortfolioCategoryIconKey,
} from '../utils/timecode';
import { translateFilmCategory } from '../utils/i18n';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { PortfolioModal } from './PortfolioModal';
import { LazyImage } from './LazyImage';
import { warmUpVideoOrigins } from '../hooks/useNetworkProfile';
import { useDebouncedValue } from '../hooks/useDebouncedValue';

interface FilmographySectionProps {
  onOpenContact?: () => void;
  onOpenProjectOverview?: (caseStudyId: string) => void;
  onOpenPressMedia?: (slug: string) => void;
}

const CATEGORY_ICONS: Record<
  PortfolioCategoryIconKey,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  all: LayoutGrid,
  'tv-series': Tv,
  art: Palette,
  culture: Landmark,
  cinema: Clapperboard,
  'tv-show': MonitorPlay,
  sports: Trophy,
  tech: Cpu,
  fashion: Shirt,
  music: Music,
  default: LayoutGrid,
};

export function FilmographySection({
  onOpenContact,
  onOpenProjectOverview,
  onOpenPressMedia,
}: FilmographySectionProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const { language, copy } = useLanguage();
  const {
    content: { films: localizedFilms },
    enContent: { films: englishFilms },
  } = usePortfolioContent();
  const categories = useMemo(() => getFilmCategories(englishFilms), [englishFilms]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const debouncedSearchQuery = useDebouncedValue(searchQuery, 180);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAutocompleteOpen, setIsAutocompleteOpen] = useState(false);
  const [activeSuggestionIdx, setActiveSuggestionIdx] = useState(-1);
  const [selectedFilmId, setSelectedFilmId] = useState<string | null>(null);
  const [isKebabOpen, setIsKebabOpen] = useState(false);
  const kebabContainerRef = useRef<HTMLDivElement | null>(null);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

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

  const sortedLocalizedFilms = useMemo(
    () => sortFilmsByDateDesc(localizedFilms),
    [localizedFilms]
  );

  const visibleFilms = useMemo(() => {
    const localizedMatch = filterFilmsByCategoryAndQuery(
      sortedLocalizedFilms,
      selectedCategory,
      debouncedSearchQuery
    );
    if (!debouncedSearchQuery.trim() || language === 'en') {
      return localizedMatch;
    }
    const matchedIds = new Set(localizedMatch.map((film) => film.id));
    for (const baseFilm of filterFilmsByCategoryAndQuery(
      englishFilms,
      selectedCategory,
      debouncedSearchQuery
    )) {
      matchedIds.add(baseFilm.id);
    }
    return filterFilmsByCategory(sortedLocalizedFilms, selectedCategory).filter((film) =>
      matchedIds.has(film.id)
    );
  }, [sortedLocalizedFilms, englishFilms, selectedCategory, debouncedSearchQuery, language]);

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
    for (const film of sortedLocalizedFilms) {
      push(film.title, film.typeLabel);
      push(film.clientName, copy.portfolio.clientHeading);
      push(film.production, copy.portfolio.productionHeading);
      if (out.length >= 6) break;
    }
    return out.slice(0, 6);
  }, [searchQuery, sortedLocalizedFilms, copy.portfolio.clientHeading, copy.portfolio.productionHeading]);

  const selectedIndex = useMemo(
    () => visibleFilms.findIndex((f) => f.id === selectedFilmId),
    [visibleFilms, selectedFilmId]
  );

  const selectedFilm = selectedIndex >= 0 ? visibleFilms[selectedIndex] : null;
  const ActiveCategoryIcon = CATEGORY_ICONS[getPortfolioCategoryIconKey(selectedCategory)];
  const gridVariants = useMemo(() => getPortfolioGridVariants(prefersReduced), [prefersReduced]);
  const cardVariants = useMemo(() => getPortfolioCardVariants(prefersReduced), [prefersReduced]);
  const emptyStateVariants = useMemo(
    () => getEmptySearchStateVariants(prefersReduced),
    [prefersReduced]
  );

  const handlePrev = () => {
    if (visibleFilms.length === 0 || selectedIndex < 0) return;
    const prevIdx = stepCyclicIndex(selectedIndex, -1, visibleFilms.length);
    setSelectedFilmId(visibleFilms[prevIdx].id);
  };

  const handleNext = () => {
    if (visibleFilms.length === 0 || selectedIndex < 0) return;
    const nextIdx = stepCyclicIndex(selectedIndex, 1, visibleFilms.length);
    setSelectedFilmId(visibleFilms[nextIdx].id);
  };

  const handleContactClick = () => {
    if (onOpenContact) {
      onOpenContact();
      return;
    }
    window.location.hash = '#contact';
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

  return (
    <section id="portfolio" className="border-b border-[#2c3037] bg-[#212428] pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-14 md:pb-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        {/* Top Controls: Category Filter Tabs (Desktop) / Choose Project Type (Mobile & Tablet) + Far-Right Collapsible Search */}
        <div className="flex flex-wrap items-center justify-between gap-2 lg:flex-nowrap lg:gap-2">
          {/* Mobile & Tablet Kebab Menu: Choose Project Type */}
          <div ref={kebabContainerRef} className="relative min-w-0 flex-1 sm:w-72 sm:flex-none lg:hidden">
            <button
              type="button"
              onClick={() => setIsKebabOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={isKebabOpen}
              aria-controls="portfolio-category-kebab-menu"
              data-testid="portfolio-kebab-trigger"
              className={`inline-flex min-h-[42px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#ba956e] ${
                isKebabOpen
                  ? 'border-[#ba956e] bg-[#1a1d21] text-white'
                  : 'border-[#2f343b] bg-[#1a1d21] text-[#f4f5f6] hover:border-[#ba956e]'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <ActiveCategoryIcon className="h-4 w-4 shrink-0 text-[#ba956e]" aria-hidden={true} />
                <span className="truncate">{copy.portfolio.chooseProjectType}</span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <span className="text-[#ba956e]">{translateFilmCategory(selectedCategory, language)}</span>
                <MoreVertical className="h-4 w-4 text-[#9da5b1]" aria-hidden={true} />
              </span>
            </button>

            <AnimatePresence>
              {isKebabOpen && (
                <motion.div
                  id="portfolio-category-kebab-menu"
                  role="menu"
                  aria-label={copy.portfolio.chooseProjectType}
                  data-testid="portfolio-kebab-menu"
                  initial={prefersReduced ? false : { opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: prefersReduced ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 left-0 top-full z-30 mt-2 max-h-[65vh] overflow-y-auto rounded-xl border border-[#2f343b] bg-[#1a1d21] p-1.5 shadow-2xl"
                >
                  {categories.map((cat) => {
                    const active = selectedCategory === cat;
                    const Icon = CATEGORY_ICONS[getPortfolioCategoryIconKey(cat)];
                    const catLabel = translateFilmCategory(cat, language);
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        data-testid={`portfolio-kebab-item-${cat}`}
                        onClick={() => {
                          setSelectedCategory(cat);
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
                          <span>{catLabel}</span>
                        </span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden={true} />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop PC Category Filter Tabs */}
          <div
            className="hidden min-w-0 flex-wrap items-center gap-1.5 lg:flex"
            role="tablist"
            aria-label={copy.portfolio.filterCategoryAria}
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              const Icon = CATEGORY_ICONS[getPortfolioCategoryIconKey(cat)];
              const catLabel = translateFilmCategory(cat, language);
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`portfolio-cat-${cat}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 xl:px-3 ${
                    active
                      ? 'text-[#121417]'
                      : 'border border-[#2f343b] bg-[#1a1d21] text-[#c4cfde] hover:border-[#ba956e] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-category-active-pill"
                      transition={prefersReduced ? { duration: 0 } : SHARED_PILL_SPRING}
                      aria-hidden={true}
                      className="absolute inset-0 -z-0 rounded-lg bg-[#ba956e]"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-3.5 w-3.5 shrink-0 ${active ? 'text-[#121417]' : 'text-[#ba956e]'}`}
                    aria-hidden={true}
                  />
                  <span className="relative z-10">{catLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Far-Right Collapsible Search Control (Icon-only until clicked) */}
          <div
            ref={searchContainerRef}
            className={`relative ml-auto shrink-0 ${
              isSearchOpen ? 'w-full sm:w-56 lg:w-[168px] xl:w-[180px]' : ''
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {!isSearchOpen ? (
                <motion.button
                  key="portfolio-search-collapsed"
                  type="button"
                  onClick={() => setIsSearchOpen(true)}
                  aria-expanded={false}
                  aria-label="Open project search"
                  data-testid="portfolio-search-toggle"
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
                  key="portfolio-search-expanded"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.96, x: 8 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, x: 8 }}
                  transition={{ duration: prefersReduced ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex w-full items-center"
                >
                  <label htmlFor="portfolio-search-input" className="sr-only">
                    Search projects by title or description keyword
                  </label>
                  <Search
                    className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#ba956e]"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    id="portfolio-search-input"
                    data-testid="portfolio-search-input"
                    type="search"
                    role="combobox"
                    aria-autocomplete="list"
                    aria-expanded={isAutocompleteOpen && searchSuggestions.length > 0}
                    aria-controls="portfolio-search-autocomplete"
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
                    placeholder={language === 'fr' ? 'Rechercher un projet...' : 'Search projects...'}
                    className="h-[42px] w-full rounded-lg border border-[#ba956e] bg-[#1a1d21] pr-8 pl-8.5 text-xs text-white placeholder-[#878e99] transition-colors focus:outline-none lg:h-[38px] [&::-webkit-search-cancel-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleSearchCloseTrigger('close-button')}
                    aria-label={searchQuery ? 'Clear search query' : 'Close search'}
                    data-testid="portfolio-search-close"
                    className="absolute right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-md text-[#9da5b1] transition-colors hover:bg-[#262a31] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden={true} />
                  </button>
                  {isAutocompleteOpen && searchSuggestions.length > 0 && (
                    <ul
                      id="portfolio-search-autocomplete"
                      role="listbox"
                      data-testid="portfolio-search-autocomplete"
                      className="absolute top-full right-0 z-40 mt-1.5 w-full min-w-[220px] overflow-hidden rounded-xl border border-[#343a43] bg-[#16191d] py-1 shadow-2xl"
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

        {/* Portfolio Grid (Opens Embedded Video & Project Fiche Modal) */}
        <AnimatePresence mode="wait">
          {visibleFilms.length === 0 ? (
            <motion.div
              key="empty-portfolio-search-state"
              data-testid="portfolio-empty-state"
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
                onClick={() => {
                  const reset = resolvePortfolioSearchCloseAction(searchQuery, 'reset-all');
                  if (reset) {
                    setSearchQuery(reset.nextQuery);
                    setIsSearchOpen(reset.nextIsOpen);
                  }
                  setSelectedCategory('All');
                }}
                data-testid="portfolio-empty-reset"
                className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-[#ba956e] px-5 py-2 text-xs font-semibold text-[#121417] transition-colors hover:bg-[#cca982]"
              >
                Reset Search
              </button>
            </motion.div>
          ) : (
            <LayoutGroup id="portfolio-films-grid">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCategory}
                  data-testid="portfolio-films-grid"
                  variants={gridVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4"
                >
                  <AnimatePresence mode="popLayout">
                    {visibleFilms.map((film, idx) => {
                      const hoverMotion = getPortfolioThumbnailHoverMotion(prefersReduced);
                      return (
                      <motion.button
                        key={film.id}
                        type="button"
                        custom={idx}
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        layout={prefersReduced ? false : 'position'}
                        whileHover={
                          prefersReduced
                            ? undefined
                            : {
                                y: hoverMotion.cardLiftY,
                                transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] },
                              }
                        }
                        onClick={() => setSelectedFilmId(film.id)}
                        onPointerEnter={() => warmUpVideoOrigins(film.embedUrl)}
                        onFocus={() => warmUpVideoOrigins(film.embedUrl)}
                        aria-label={`${copy.portfolio.watchPrefix} ${film.title} (${film.typeLabel})`}
                        data-testid={`portfolio-card-${film.id}`}
                        className="group relative flex flex-col overflow-hidden rounded-xl border border-[#2d323a] bg-[#1c1f23] text-left transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#ba956e] focus-visible:border-[#ba956e] focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                      >
                        <div
                          data-testid={`portfolio-thumb-${film.id}`}
                          className="relative flex aspect-[4/3] w-full items-end justify-between gap-1.5 overflow-hidden border-b border-[#2d323a]/80 bg-[#101216] p-2 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#ba956e]/70 group-focus-visible:border-[#ba956e]/70 sm:p-4"
                          style={{
                            aspectRatio: '800 / 600',
                            background: `linear-gradient(135deg, hsl(${film.hue}, 32%, 18%), hsl(${
                              (film.hue + 40) % 360
                            }, 34%, 10%))`,
                          }}
                        >
                          <div
                            data-testid={`portfolio-thumb-media-${film.id}`}
                            className="pointer-events-none absolute inset-0 origin-center transform-gpu transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.06] group-focus-visible:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
                          >
                            <LazyImage
                              src={film.image}
                              alt={film.title}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                          />
                          <div
                            aria-hidden="true"
                            data-testid={`portfolio-thumb-highlight-${film.id}`}
                            className="pointer-events-none absolute inset-0 z-10 rounded-t-[11px] opacity-0 ring-1 ring-inset ring-[#ba956e]/85 shadow-[inset_0_0_24px_rgba(186,149,110,0.18)] transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                          >
                            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#ba956e] to-transparent" />
                          </div>
                          <span className="relative z-10 line-clamp-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#f4f5f6] drop-shadow-sm sm:text-[11px] sm:tracking-[0.14em]">
                            {film.typeLabel}
                          </span>
                          <span
                            aria-hidden="true"
                            className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-black/55 text-white ring-1 ring-white/25 backdrop-blur-sm transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:bg-[#ba956e] group-hover:text-[#121417] group-hover:ring-[#ba956e] group-focus-visible:scale-110 group-focus-visible:bg-[#ba956e] group-focus-visible:text-[#121417] group-focus-visible:ring-[#ba956e] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-10 sm:w-10"
                          >
                            <Play className="h-3 w-3 translate-x-0.5 fill-current sm:h-4 sm:w-4" />
                          </span>
                        </div>

                        <div className="flex w-full flex-1 flex-col justify-between p-3 sm:p-4">
                          <div>
                            <h3 className="font-display text-[13px] font-bold leading-snug text-white transition-colors group-hover:text-[#ba956e] sm:text-lg">
                              {film.title}
                            </h3>
                            <p
                              data-testid={`portfolio-card-meta-${film.id}`}
                              className="mt-1 text-[10px] leading-snug text-[#9da5b1] sm:mt-1.5 sm:text-xs sm:leading-relaxed"
                            >
                              {formatPortfolioCardProductionClient(film.production, film.clientName)}
                            </p>
                          </div>
                          <p className="mt-2.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#ba956e]/90 transition-colors group-hover:text-[#ba956e] sm:mt-3 sm:text-[11px] sm:tracking-[0.14em]">
                            {copy.portfolio.watchAndSheet}
                          </p>
                        </div>
                      </motion.button>
                      );
                    })}
                  </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </LayoutGroup>
          )}
        </AnimatePresence>

        {/* Bottom Contact Call-to-Action */}
        <div className="mt-10 flex justify-center border-t border-[#2c3037] pt-8 sm:mt-14 sm:pt-10">
          <button
            type="button"
            onClick={handleContactClick}
            data-testid="portfolio-contact-cta"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#ba956e] px-6 py-2.5 text-sm font-semibold text-[#121417] whitespace-nowrap shrink-0 transition-colors hover:bg-[#cca982] focus-visible:outline-2 focus-visible:outline-[#ba956e]"
          >
            <span>{copy.portfolio.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      <PortfolioModal
        film={selectedFilm}
        currentIndex={selectedIndex}
        totalCount={visibleFilms.length}
        onClose={() => setSelectedFilmId(null)}
        onPrev={visibleFilms.length > 1 ? handlePrev : undefined}
        onNext={visibleFilms.length > 1 ? handleNext : undefined}
        onOpenProjectOverview={
          onOpenProjectOverview
            ? (caseStudyId) => {
                setSelectedFilmId(null);
                onOpenProjectOverview(caseStudyId);
              }
            : undefined
        }
        onOpenPressMedia={
          onOpenPressMedia
            ? (slug) => {
                setSelectedFilmId(null);
                onOpenPressMedia(slug);
              }
            : undefined
        }
      />
    </section>
  );
}

