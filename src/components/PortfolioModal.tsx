import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, FolderOpen, Newspaper, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { FilmItem } from '../data/portfolioData';
import { ScrollProgressBar, useContainerScrollProgress } from './ScrollProgressBar';
import { ExternalVideoPlayer } from './ExternalVideoPlayer';
import { useLanguage } from '../context/LanguageContext';
import { resolveVideoAspectLayout } from '../utils/videoPerformance';
import { sanitizeSafeUrl } from '../utils/security';

interface PortfolioModalProps {
  film: FilmItem | null;
  currentIndex?: number;
  totalCount?: number;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onOpenProjectOverview?: (caseStudyId: string) => void;
  onOpenPressMedia?: (slug: string) => void;
}

export function PortfolioModal({
  film,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
  onOpenProjectOverview,
  onOpenPressMedia,
}: PortfolioModalProps) {
  const prefersReduced = useReducedMotion();
  const { copy } = useLanguage();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const videoLayout = resolveVideoAspectLayout(film?.videoAspectRatio);

  const scrollProgress = useContainerScrollProgress(
    scrollContainerRef,
    contentRef,
    Boolean(film),
    film?.id ?? 'none'
  );

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [film?.id]);

  useEffect(() => {
    if (!film) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && onPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [film, onClose, onPrev, onNext]);

  const modalTree = (
    <AnimatePresence>
      {film && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/85 p-3 backdrop-blur-sm md:p-8"
        >
          <motion.div
            ref={scrollContainerRef}
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className={`my-auto max-h-[92dvh] w-full ${videoLayout.modalDialogWidthClass} overflow-y-auto rounded-2xl border border-[#2f343b] bg-[#1a1d21] text-[#f4f5f6] shadow-2xl`}
          >
            {/* Modal Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[#2d323a] bg-[#16181c]/95 px-5 py-3 backdrop-blur-md md:px-7">
              <ScrollProgressBar
                ratio={scrollProgress.ratio}
                percentage={scrollProgress.percentage}
                visible={scrollProgress.isScrollable}
                placement="absolute-top"
                ariaLabel={copy.portfolio.modalScrollProgressAria}
                testId="portfolio-modal-scroll-progress"
              />
              <div className="flex min-w-0 flex-1 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
                <span className="truncate">{film.typeLabel}</span>
                {film.year && (
                  <>
                    <span aria-hidden="true" className="shrink-0 text-[#878e99]">
                      ·
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-mono-tc text-[#c4cfde]">{film.year}</span>
                  </>
                )}
                {typeof currentIndex === 'number' && typeof totalCount === 'number' && totalCount > 0 && (
                  <>
                    <span aria-hidden="true" className="shrink-0 text-[#878e99]">
                      ·
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-mono-tc text-[#9da5b1]">
                      {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
                    </span>
                  </>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {onPrev && (
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label={copy.portfolio.prevProjectAria}
                    data-testid="portfolio-modal-prev"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#323741] bg-[#212428] text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                {onNext && (
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label={copy.portfolio.nextProjectAria}
                    data-testid="portfolio-modal-next"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#323741] bg-[#212428] text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={copy.portfolio.closeSheetAria}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#3a404a] bg-[#212428] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#ba956e] hover:text-[#ba956e]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.portfolio.closeButton}</span>
                </button>
              </div>
            </div>

            {/* Modal Content: Project Sheet */}
            <div
              ref={contentRef}
              className={videoLayout.modalGridClass}
            >
                {/* Embedded Video Player */}
                <div className={videoLayout.modalMediaWrapperClass}>
                  <ExternalVideoPlayer
                    embedUrl={film.embedUrl}
                    title={film.title}
                    posterUrl={film.image}
                    externalUrl={film.watchUrl ?? film.url}
                    aspectRatio={videoLayout.aspectRatio}
                    testId="portfolio-modal-video-player"
                  />
                </div>

                {/* Project Fiche Details: Type, Title, Backstory, Prod, Client */}
                <div className="flex flex-col justify-between space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
                      {film.typeLabel}
                    </p>
                    <h2
                      id="portfolio-modal-title"
                      className="mt-1.5 font-display text-2xl font-bold leading-tight tracking-tight text-white md:text-3xl"
                    >
                      {film.title}
                    </h2>

                    {film.credits && (
                      <p className="mt-1.5 text-xs font-medium text-[#9da5b1]">{film.credits}</p>
                    )}

                    <div className="mt-5">
                      <h3
                        data-testid="portfolio-modal-backstory-heading"
                        className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ba956e]"
                      >
                        {film.backstoryHeading ?? copy.portfolio.backstoryHeading}
                      </h3>
                      <div className="mt-2 space-y-3 text-sm leading-relaxed text-[#c4cfde]">
                        {film.backstory
                          .split(/\n\s*\n/)
                          .filter(Boolean)
                          .map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                      </div>
                    </div>
                  </div>

                  {/* Production & Client Metadata Grid */}
                  <dl className="grid grid-cols-1 gap-4 border-t border-[#2d323a] pt-5 sm:grid-cols-2">
                    <div>
                      <dt
                        data-testid="portfolio-modal-production-heading"
                        className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9da5b1]"
                      >
                        {film.productionHeading ?? copy.portfolio.productionHeading}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-white">{film.production}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9da5b1]">
                        {copy.portfolio.clientHeading}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-white">{film.clientName}</dd>
                    </div>
                  </dl>

                  {(film.url ||
                    (film.projectOverviewId && onOpenProjectOverview) ||
                    (film.pressMediaSlug && onOpenPressMedia)) && (
                    <div className="flex flex-wrap items-center gap-3 border-t border-[#2d323a] pt-4">
                      {film.url && sanitizeSafeUrl(film.url) && (
                        <a
                          href={sanitizeSafeUrl(film.url)!}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="portfolio-modal-source-link"
                          className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#3a404a] bg-[#212428] px-4 py-2 text-xs font-semibold text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-[#ba956e]"
                        >
                          <span>{film.sourceLabel ?? copy.portfolio.viewSource}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {film.projectOverviewId && onOpenProjectOverview && (
                        <button
                          type="button"
                          onClick={() => onOpenProjectOverview(film.projectOverviewId!)}
                          data-testid="portfolio-modal-overview-link"
                          className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#ba956e]/50 bg-[#ba956e]/12 px-4 py-2 text-xs font-semibold text-[#ba956e] transition-colors hover:border-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417] focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                        >
                          <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{film.projectOverviewLabel ?? copy.portfolio.projectOverview}</span>
                        </button>
                      )}
                      {film.pressMediaSlug && onOpenPressMedia && (
                        <button
                          type="button"
                          onClick={() => onOpenPressMedia(film.pressMediaSlug!)}
                          data-testid="portfolio-modal-press-media"
                          className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#ba956e]/50 bg-[#ba956e]/12 px-4 py-2 text-xs font-semibold text-[#ba956e] transition-colors hover:border-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417] focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                        >
                          <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{film.pressMediaLabel ?? copy.portfolio.pressMedia}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') {
    return modalTree;
  }

  return createPortal(modalTree, document.body);
}
