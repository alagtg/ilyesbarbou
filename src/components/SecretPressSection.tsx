import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Newspaper } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { PressArticle, SecretPressArchive } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';
import { sanitizeMediaUrl, sanitizeSafeUrl } from '../utils/security';

interface SecretPressSectionProps {
  archive: SecretPressArchive;
  onBackToPortfolio: () => void;
}

function PressArticleCard({
  article,
  index,
}: {
  article: PressArticle;
  index: number;
}) {
  const prefersReduced = useReducedMotion();
  const { language, copy } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  const dateLabel = language === 'fr' ? article.publishedDateFr : article.publishedDate;
  const excerptText = language === 'fr' ? article.excerptFr : article.excerpt;
  const safeHref = sanitizeSafeUrl(article.url) ?? '#';
  const safeThumb = sanitizeMediaUrl(article.thumbnail);

  return (
    <motion.a
      href={safeHref}
      target={safeHref === '#' ? undefined : '_blank'}
      rel={safeHref === '#' ? undefined : 'noopener noreferrer'}
      data-testid={`press-article-card-${article.id}`}
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReduced ? 0 : 0.28,
        delay: prefersReduced ? 0 : Math.min(index * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      className="group flex flex-col overflow-hidden rounded-xl border border-[#2d323a] bg-[#1c1f23] text-left transition-colors duration-200 hover:border-[#ba956e] focus-visible:outline-2 focus-visible:outline-[#ba956e]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121417]">
        {!imgFailed && safeThumb ? (
          <img
            src={safeThumb}
            alt={article.title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#16191e] p-6 text-center">
            <Newspaper className="h-8 w-8 text-[#ba956e]/70" aria-hidden="true" />
            <span className="font-mono-tc text-xs font-semibold uppercase tracking-[0.18em] text-[#9da5b1]">
              {article.outlet}
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
        />
        <div className="absolute right-3.5 bottom-3 left-3.5 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded bg-black/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ba956e] ring-1 ring-[#ba956e]/40 backdrop-blur-sm">
            {article.outlet}
          </span>
          <span className="font-mono-tc text-[11px] font-medium text-[#d4dae2]">
            {dateLabel}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <h2 className="font-display text-base font-bold leading-snug text-white transition-colors group-hover:text-[#ba956e] md:text-lg">
            {article.title}
          </h2>
          <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#9da5b1] md:text-[13px]">
            {excerptText}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#2a2e35] pt-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ba956e]/90 transition-colors group-hover:text-[#ba956e]">
          <span>{copy.secretPress.readArticle}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.a>
  );
}

export function SecretPressSection({
  archive,
  onBackToPortfolio,
}: SecretPressSectionProps) {
  const { language, copy } = useLanguage();
  const subtitle = language === 'fr' ? archive.subtitleFr : archive.subtitle;
  const intro = language === 'fr' ? archive.introFr : archive.intro;

  return (
    <div
      data-testid={`secret-press-page-${archive.slug}`}
      className="min-h-screen bg-[#212428] text-[#f4f5f6]"
    >
      {/* Top Unlisted Bar: Return to Portfolio + Language Toggle */}
      <header className="sticky top-0 z-40 border-b border-[#2f343b] bg-[#1a1d21]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 md:px-10">
          <button
            type="button"
            onClick={onBackToPortfolio}
            data-testid="secret-press-back"
            className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-[#323741] bg-[#212428] px-3.5 py-1.5 text-xs font-semibold text-[#f4f5f6] transition-colors hover:border-[#ba956e] hover:text-[#ba956e] focus-visible:outline-2 focus-visible:outline-[#ba956e]"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.secretPress.backToPortfolio}</span>
          </button>

          <LanguageToggle />
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 pt-6 pb-14 sm:px-6 sm:pt-10 sm:pb-20 md:px-10 md:pt-14 md:pb-24">
        {/* Editorial Archive Header */}
        <div className="border-b border-[#2c3037] pb-6 sm:pb-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#ba956e]">
            <Newspaper className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.secretPress.eyebrow}</span>
            <span aria-hidden="true" className="text-[#878e99]">
              ·
            </span>
            <span className="font-mono-tc text-[#9da5b1]">
              {String(archive.articles.length).padStart(2, '0')} {copy.secretPress.articlesCountSuffix}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            {archive.title}
          </h1>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[#ba956e]">
            {subtitle}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#c4cfde] md:text-[15px]">
            {intro}
          </p>
        </div>

        {/* Press Articles Grid */}
        <div
          data-testid="secret-press-articles-grid"
          className={`mt-6 grid gap-4 sm:mt-8 sm:gap-6 ${
            archive.articles.length === 1
              ? 'max-w-md grid-cols-1'
              : archive.articles.length === 2 || archive.articles.length === 4
                ? 'max-w-4xl grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {archive.articles.map((article, idx) => (
            <PressArticleCard key={article.id} article={article} index={idx} />
          ))}
        </div>
      </main>
    </div>
  );
}
