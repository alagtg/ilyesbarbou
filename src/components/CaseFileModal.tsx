import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Clock, FileText, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { CaseEpisode, CaseStudy } from '../data/portfolioData';
import { estimateCaseStudyReadingTime } from '../utils/timecode';
import { ScrollProgressBar, useContainerScrollProgress } from './ScrollProgressBar';
import { useLanguage } from '../context/LanguageContext';
import { sanitizeMediaUrl, sanitizeSafeUrl, stripUnsafeMarkup } from '../utils/security';

interface CaseFileModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

function renderRichText(input: string, accentColor: string): React.ReactNode {
  const safeInput = stripUnsafeMarkup(input);
  const parts = safeInput.split(/(<strong>[\s\S]*?<\/strong>|<em>[\s\S]*?<\/em>|<code>[\s\S]*?<\/code>|<br\s*\/?>)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('<strong>') && part.endsWith('</strong>')) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {renderRichText(part.slice(8, -9), accentColor)}
        </strong>
      );
    }
    if (part.startsWith('<em>') && part.endsWith('</em>')) {
      return (
        <em key={idx} className="italic" style={{ color: accentColor }}>
          {renderRichText(part.slice(4, -5), accentColor)}
        </em>
      );
    }
    if (part.startsWith('<code>') && part.endsWith('</code>')) {
      return (
        <code
          key={idx}
          className="rounded border border-[#2d323a] bg-[#141619] px-1.5 py-0.5 font-mono-tc text-[0.88em] text-[#e2e8f0]"
        >
          {part.slice(6, -7)}
        </code>
      );
    }
    if (part.startsWith('<br')) {
      return <br key={idx} />;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function EpisodeContent({
  episode,
  accent,
  watchFilmLabel,
}: {
  episode: CaseEpisode;
  accent: string;
  watchFilmLabel: string;
}) {
  const safeEpisodeImage = sanitizeMediaUrl(episode.image);
  const safeEpisodeUrl = sanitizeSafeUrl(episode.url);

  return (
    <div className="space-y-6">
      <div
        className={`grid gap-5 ${
          episode.stats
            ? episode.layout === 'portrait'
              ? 'grid-cols-1 sm:grid-cols-[200px_1fr]'
              : 'grid-cols-1 md:grid-cols-[1.15fr_1fr]'
            : 'grid-cols-1'
        }`}
      >
        {episode.layout === 'portrait' && safeEpisodeImage ? (
          <div
            className="mx-auto w-full max-w-[210px] overflow-hidden rounded-xl border border-[#2d323a] bg-[#141619] sm:mx-0"
            style={{ background: episode.gradient }}
          >
            <div
              className={`w-full overflow-hidden ${
                episode.hideOverlayTitle ? 'aspect-[9/16]' : 'aspect-[398/586]'
              }`}
            >
              <img
                src={safeEpisodeImage}
                alt={episode.titleMain}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover ${
                  episode.hideOverlayTitle ? 'object-center' : 'object-top'
                }`}
              />
            </div>
            {episode.footerLabel && (
              <div className="border-t border-[#2d323a] bg-[#16181c] px-3 py-2 text-center font-mono-tc text-[10px] font-semibold tracking-[0.16em] text-[#ba956e]">
                {episode.footerLabel}
              </div>
            )}
          </div>
        ) : episode.hideOverlayTitle && safeEpisodeImage ? (
          <div
            className="flex flex-col overflow-hidden rounded-xl border border-[#2d323a] bg-[#141619]"
            style={{ background: episode.gradient }}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={safeEpisodeImage}
                alt={episode.titleMain}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            {episode.footerLabel && (
              <div className="border-t border-[#2d323a] bg-[#16181c] px-4 py-2 text-center font-mono-tc text-[10px] font-semibold tracking-[0.16em] text-[#ba956e]">
                {episode.footerLabel}
              </div>
            )}
          </div>
        ) : (
          <div
            className="relative flex min-h-[220px] flex-col items-center justify-center overflow-hidden rounded-xl p-6 text-center text-white"
            style={{ background: episode.gradient }}
          >
            {safeEpisodeImage && (
              <>
                <img
                  src={safeEpisodeImage}
                  alt={episode.titleMain}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-50"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/30"
                />
              </>
            )}
            <div className="relative z-10 flex flex-col items-center">
              {episode.titleTop && (
                <span className="font-display text-2xl font-medium leading-none">{episode.titleTop}</span>
              )}
              <span className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                {episode.titleMain}
              </span>
              {episode.tag && (
                <span
                  className="mt-2 rounded px-3 py-0.5 font-display text-xs font-bold tracking-wider text-[#121417]"
                  style={{ backgroundColor: accent }}
                >
                  {episode.tag}
                </span>
              )}
              {episode.footerLabel && (
                <span className="mt-4 text-[11px] font-medium tracking-[0.2em] text-white/80">
                  {episode.footerLabel}
                </span>
              )}
            </div>
          </div>
        )}

        {episode.stats && (
          <div className="grid grid-cols-2 gap-3 self-center">
            {episode.stats.map(([label, val]) => (
              <div
                key={label}
                className="rounded-xl border border-[#2d323a] bg-[#212428] p-4"
              >
                <div className="font-mono-tc text-2xl font-semibold text-white">{val}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-[#9da5b1]">
                  {label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 border-y border-[#2d323a] py-5 sm:grid-cols-3">
        {episode.meta.map(([label, val]) => (
          <div key={label}>
            <div className="text-[11px] font-medium uppercase tracking-widest text-[#9da5b1]">
              {label}
            </div>
            <div className="mt-1 text-sm font-semibold text-white">{val}</div>
          </div>
        ))}
      </div>

      <div className="space-y-3 text-sm leading-relaxed text-[#c4cfde] md:text-base">
        {episode.paragraphs.map((p, idx) => (
          <p key={idx}>{renderRichText(p, accent)}</p>
        ))}
      </div>

      {episode.quote && (
        <div
          className="rounded-xl border border-[#2d323a] p-6 md:p-8"
          style={{
            background: `linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.45)), radial-gradient(circle at 75% 20%, ${accent}33, #181a1e 75%)`,
          }}
        >
          <div className="text-xs font-medium uppercase tracking-widest text-[#9da5b1]">
            {episode.quote[0]}
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-white md:text-4xl">
            {episode.quote[1]}
          </div>
        </div>
      )}

      {safeEpisodeUrl && (
        <div>
          <a
            href={safeEpisodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#ba956e]/50 bg-[#212428] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
          >
            <span>{episode.watchLabel ?? watchFilmLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}

export function CaseFileModal({ caseStudy, onClose }: CaseFileModalProps) {
  const prefersReduced = useReducedMotion();
  const { language, copy } = useLanguage();
  const [activeEpisodeIdx, setActiveEpisodeIdx] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const modalCardRef = useRef<HTMLDivElement | null>(null);
  const readingTime = useMemo(
    () => (caseStudy ? estimateCaseStudyReadingTime(caseStudy, 200, language) : null),
    [caseStudy, language]
  );

  const scrollProgress = useContainerScrollProgress(
    scrollContainerRef,
    modalCardRef,
    Boolean(caseStudy),
    `${caseStudy?.id ?? 'none'}-${activeEpisodeIdx}`
  );

  useEffect(() => {
    setActiveEpisodeIdx(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [caseStudy?.id]);

  useEffect(() => {
    if (!caseStudy) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [caseStudy, onClose]);

  return (
    <AnimatePresence>
      {caseStudy && (
        <motion.div
          ref={scrollContainerRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/85 p-3 backdrop-blur-sm md:p-8"
        >
          <ScrollProgressBar
            ratio={scrollProgress.ratio}
            percentage={scrollProgress.percentage}
            visible={scrollProgress.isScrollable}
            accentColor={caseStudy.accent}
            placement="fixed-top"
            ariaLabel={copy.overviews.modalScrollProgressAria}
            testId="case-modal-scroll-progress"
          />
          <motion.div
            ref={modalCardRef}
            initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-[1040px] rounded-2xl border border-[#2f343b] bg-[#1a1d21] text-[#f4f5f6] shadow-2xl"
            style={{ borderTop: `5px solid ${caseStudy.accent}` }}
          >
            {/* Modal Header (stays at top of dossier, does not follow scroll) */}
            <div
              data-testid="case-modal-header"
              className="flex items-center justify-between gap-4 rounded-t-2xl border-b border-[#2d323a] bg-[#1a1d21] px-6 py-4"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="truncate text-xs font-semibold uppercase tracking-[0.16em]"
                  style={{ color: caseStudy.accent }}
                >
                  {caseStudy.kicker}
                </span>
                {readingTime && (
                  <>
                    <span aria-hidden="true" className="hidden text-[#878e99] sm:inline">
                      ·
                    </span>
                    <span
                      data-testid="case-modal-readtime"
                      className="hidden shrink-0 items-center gap-1.5 font-mono-tc text-xs text-[#9da5b1] whitespace-nowrap tabular-nums sm:inline-flex"
                    >
                      <Clock className="h-3.5 w-3.5 text-[#ba956e]" aria-hidden="true" />
                      <span>{readingTime.label}</span>
                    </span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={copy.overviews.closeOverviewAria}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#3a404a] bg-[#212428] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#ba956e] hover:text-[#ba956e]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>{copy.overviews.closeButton}</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-8 p-6 md:p-10">
              <div>
                <h2
                  id="case-modal-title"
                  className={`font-display font-bold tracking-tight text-white ${
                    caseStudy.compactHeadline
                      ? 'text-2xl leading-[1.12] sm:text-3xl md:text-4xl'
                      : 'text-4xl leading-[1.05] md:text-6xl'
                  }`}
                >
                  {renderRichText(caseStudy.headlineHtml, caseStudy.accent)}
                </h2>
                <p className="mt-4 text-base font-medium text-[#c4cfde] md:text-lg">
                  {caseStudy.tagline}
                </p>
              </div>

              {!caseStudy.chapters && sanitizeMediaUrl(caseStudy.heroImage ?? caseStudy.image) && (
                <div className="overflow-hidden rounded-xl border border-[#2d323a] bg-[#101216]">
                  <img
                    src={sanitizeMediaUrl(caseStudy.heroImage ?? caseStudy.image) ?? undefined}
                    alt={caseStudy.name}
                    decoding="async"
                    className="mx-auto max-h-[520px] w-full object-contain"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 border-y border-[#2d323a] py-5 md:grid-cols-3">
                {caseStudy.meta.map(([label, val]) => (
                  <div key={label}>
                    <div className="text-[11px] font-medium uppercase tracking-widest text-[#9da5b1]">
                      {label}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white">{val}</div>
                  </div>
                ))}
              </div>

              <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-[#c4cfde] md:text-base">
                {caseStudy.intro.map((p, idx) => (
                  <p key={idx}>{renderRichText(p, caseStudy.accent)}</p>
                ))}
              </div>

              {caseStudy.tiles && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {caseStudy.tiles.map(([val, label]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-[#2d323a] bg-[#212428] p-4"
                    >
                      <div className="font-mono-tc text-3xl font-semibold text-white">
                        {val}
                      </div>
                      <div className="mt-1 text-xs uppercase tracking-wider text-[#9da5b1]">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {caseStudy.quote && (
                <div
                  className="rounded-xl border border-[#2d323a] p-6 md:p-9"
                  style={{
                    background: `linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.45)), radial-gradient(circle at 75% 20%, ${caseStudy.accent}33, #181a1e 75%)`,
                  }}
                >
                  <div className="text-xs font-medium uppercase tracking-widest text-[#9da5b1]">
                    {caseStudy.quote[0]}
                  </div>
                  <div className="mt-2 font-display text-2xl font-bold text-white md:text-4xl">
                    {caseStudy.quote[1]}
                  </div>
                </div>
              )}

              {caseStudy.chapters && (
                <div className="space-y-5 pt-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                      {caseStudy.chapters.heading}
                    </h3>
                    {caseStudy.chapters.lead && (
                      <p className="mt-2 max-w-3xl text-sm text-[#c4cfde] md:text-base">
                        {renderRichText(caseStudy.chapters.lead, caseStudy.accent)}
                      </p>
                    )}
                  </div>

                  {caseStudy.chapters.episodes.length > 1 && (
                    <div
                      className="flex flex-wrap gap-2"
                      role="tablist"
                      aria-label={copy.overviews.chaptersAria}
                    >
                      {caseStudy.chapters.episodes.map((ep, idx) => {
                        const active = idx === activeEpisodeIdx;
                        return (
                          <button
                            key={ep.tab}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveEpisodeIdx(idx)}
                            className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                              active
                                ? 'text-[#121417]'
                                : 'border border-[#2f343b] bg-[#212428] text-[#c4cfde] hover:border-[#ba956e] hover:text-white'
                            }`}
                            style={active ? { backgroundColor: caseStudy.accent } : undefined}
                          >
                            {ep.tab}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <EpisodeContent
                    episode={caseStudy.chapters.episodes[activeEpisodeIdx]}
                    accent={caseStudy.accent}
                    watchFilmLabel={copy.overviews.watchFilm}
                  />
                </div>
              )}

              {caseStudy.sections?.map((sec) => (
                <div key={sec.heading} className="space-y-4 border-t border-[#2d323a] pt-8">
                  <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                    {sec.heading}
                  </h3>
                  {sec.lead && (
                    <p className="max-w-3xl text-sm text-[#c4cfde] md:text-base">
                      {renderRichText(sec.lead, caseStudy.accent)}
                    </p>
                  )}

                  {sec.type === 'cards' && (
                    <div
                      className={`grid grid-cols-1 gap-4 ${
                        (sec.items as [string, string, string?][]).length === 2 ||
                        (sec.items as [string, string, string?][]).length === 4
                          ? 'md:grid-cols-2'
                          : 'md:grid-cols-3'
                      }`}
                    >
                      {(sec.items as [string, string, string?][]).map(
                        ([title, body, kicker], idx) => {
                          const isHighlight = sec.highlightFirst && idx === 0;
                          return (
                            <div
                              key={title}
                              className="rounded-xl border border-[#2d323a] p-5"
                              style={
                                isHighlight
                                  ? { backgroundColor: caseStudy.accent }
                                  : { backgroundColor: '#212428' }
                              }
                            >
                              {kicker && (
                                <div
                                  className={`mb-2 text-[11px] font-semibold uppercase tracking-widest ${
                                    isHighlight ? 'text-[#121417]/80' : 'text-[#ba956e]'
                                  }`}
                                >
                                  {kicker}
                                </div>
                              )}
                              <div
                                className={`font-display text-lg font-bold ${
                                  isHighlight ? 'text-[#121417]' : 'text-white'
                                }`}
                              >
                                {title}
                              </div>
                              <p
                                className={`mt-2 text-sm leading-relaxed ${
                                  isHighlight ? 'text-[#121417]/90' : 'text-[#9da5b1]'
                                }`}
                              >
                                {body}
                              </p>
                            </div>
                          );
                        }
                      )}
                    </div>
                  )}

                  {sec.type === 'list' && (
                    <div className="divide-y divide-[#2d323a] border-y border-[#2d323a]">
                      {(sec.items as [string, string][]).map(([title, body], idx) => (
                        <div
                          key={title}
                          className="grid grid-cols-[52px_1fr] items-baseline gap-4 py-4"
                        >
                          <span
                            className="font-mono-tc text-2xl font-semibold"
                            style={{ color: caseStudy.accent }}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div>
                            <div className="text-sm font-bold uppercase tracking-wide text-white">
                              {title}
                            </div>
                            <p className="mt-1 text-sm text-[#9da5b1]">{body}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.type === 'bars' && (
                    <div
                      className={`grid grid-cols-1 gap-4 ${
                        (sec.items as [string, number[], string[]][]).length === 1
                          ? 'md:grid-cols-1'
                          : 'md:grid-cols-3'
                      }`}
                    >
                      {(sec.items as [string, number[], string[]][]).map(
                        ([metricName, vals, labels]) => {
                          const maxVal = Math.max(...vals);
                          const hasCustomRowLabels = Boolean(sec.rowLabels?.length);
                          return (
                            <div
                              key={metricName}
                              className="rounded-xl border border-[#2d323a] bg-[#212428] p-5"
                            >
                              <div className="text-xs font-semibold uppercase tracking-wider text-white">
                                {metricName}
                              </div>
                              <div className="mt-3 space-y-2.5">
                                {vals.map((v, i) => (
                                  <div
                                    key={i}
                                    className={`grid items-center gap-2 text-xs ${
                                      hasCustomRowLabels
                                        ? 'grid-cols-[84px_1fr_58px]'
                                        : 'grid-cols-[44px_1fr_56px]'
                                    }`}
                                  >
                                    <span className="truncate font-mono-tc text-[#9da5b1]">
                                      {sec.rowLabels?.[i] ?? `EP.${i + 1}`}
                                    </span>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#16181c]">
                                      <div
                                        className="h-full rounded-full"
                                        style={{
                                          width: `${(v / maxVal) * 100}%`,
                                          backgroundColor: caseStudy.accent,
                                        }}
                                      />
                                    </div>
                                    <span className="text-right font-mono-tc text-white">
                                      {labels[i]}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        }
                      )}
                    </div>
                  )}

                  {sec.type === 'prose' && (
                    <div className="max-w-3xl space-y-4">
                      {(sec.items as string[]).length > 0 && (
                        <div className="space-y-3.5 text-sm leading-relaxed text-[#c4cfde] md:text-base">
                          {(sec.items as string[]).map((paragraph, pIdx) => (
                            <p key={pIdx}>{renderRichText(paragraph, caseStudy.accent)}</p>
                          ))}
                        </div>
                      )}

                      {sec.bullets && sec.bullets.length > 0 && (
                        <ul className="space-y-2.5 pl-5 text-sm leading-relaxed text-[#c4cfde] list-disc marker:text-[#ba956e] md:text-base">
                          {sec.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{renderRichText(bullet, caseStudy.accent)}</li>
                          ))}
                        </ul>
                      )}

                      {sec.afterParagraphs && sec.afterParagraphs.length > 0 && (
                        <div className="space-y-3.5 pt-1 text-sm leading-relaxed text-[#c4cfde] md:text-base">
                          {sec.afterParagraphs.map((paragraph, aIdx) => (
                            <p key={aIdx}>{renderRichText(paragraph, caseStudy.accent)}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {sec.images && sec.images.length > 0 && (
                    <div
                      className={`grid grid-cols-1 gap-4 pt-2 ${
                        sec.imageLayout === 'stack' || sec.images.length === 1
                          ? ''
                          : 'md:grid-cols-2'
                      }`}
                    >
                      {sec.images.map((img) => {
                        const safeImgSrc = sanitizeMediaUrl(img.src);
                        if (!safeImgSrc) return null;
                        return (
                        <figure
                          key={img.src}
                          className="overflow-hidden rounded-xl border border-[#2d323a] bg-[#141619]"
                        >
                          <img
                            src={safeImgSrc}
                            alt={img.alt}
                            loading="lazy"
                            decoding="async"
                            className={`w-full object-contain ${
                              sec.images!.length === 1 && sec.imageLayout !== 'stack'
                                ? 'mx-auto max-h-[520px]'
                                : 'h-auto'
                            }`}
                          />
                          {img.caption && (
                            <figcaption className="border-t border-[#2d323a] bg-[#16181c] px-4 py-2.5 text-center font-mono-tc text-[10px] font-medium tracking-[0.12em] text-[#9da5b1] uppercase">
                              {img.caption}
                            </figcaption>
                          )}
                        </figure>
                        );
                      })}
                    </div>
                  )}

                  {sec.afterNote && (
                    <p className="text-sm text-[#c4cfde] md:text-base">
                      {renderRichText(sec.afterNote, caseStudy.accent)}
                    </p>
                  )}
                </div>
              ))}

              {sanitizeSafeUrl(caseStudy.url) && (
                <div className="pt-2">
                  <a
                    href={sanitizeSafeUrl(caseStudy.url)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="case-study-external-link"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#ba956e] px-6 py-3 text-sm font-semibold text-[#121417] transition-colors hover:bg-[#cca982]"
                  >
                    {caseStudy.url!.toLowerCase().endsWith('.pdf') && (
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{caseStudy.urlLabel ?? copy.overviews.watchProject}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
