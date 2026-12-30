import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Clock, FolderOpen } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import type { CaseStudy } from '../data/portfolioData';
import {
  calculateFolderTilt,
  estimateCaseStudyReadingTime,
  formatFolderIndex,
  getCaseStudyClientText,
} from '../utils/timecode';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { sanitizeMediaUrl } from '../utils/security';
import { getStaggerContainerVariants, getStaggerItemVariants } from '../utils/motionPresets';

interface CaseFilesSectionProps {
  onOpenCase: (caseId: string) => void;
}

interface DossierFolderCardProps {
  study: CaseStudy;
  index: number;
  prefersReduced: boolean;
  onOpenCase: (caseId: string) => void;
}

const TILT_SPRING = { stiffness: 260, damping: 24, mass: 0.55 };

const DossierFolderCard = React.memo(function DossierFolderCard({
  study: cs,
  index: idx,
  prefersReduced,
  onOpenCase,
}: DossierFolderCardProps) {
  const { language, copy } = useLanguage();
  const cardRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawScale = useMotionValue(1);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);
  const scale = useSpring(rawScale, { stiffness: 300, damping: 26, mass: 0.5 });
  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(186, 149, 110, 0.14), rgba(255, 255, 255, 0.03) 42%, transparent 72%)`;

  const dossierLabel = formatFolderIndex(idx, language);
  const highlightStats = cs.cardStats ?? cs.tiles?.slice(0, 2) ?? [];
  const clientLine = cs.cardSubtitle ?? getCaseStudyClientText(cs);
  const readingTime = useMemo(
    () => estimateCaseStudyReadingTime(cs, 200, language),
    [cs, language]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    const tilt = calculateFolderTilt(e.clientX, e.clientY, el.getBoundingClientRect(), 7);
    rawRotateX.set(tilt.rotateX);
    rawRotateY.set(tilt.rotateY);
    rawScale.set(1.015);
    glareX.set(tilt.glareX);
    glareY.set(tilt.glareY);
    if (!isHovered) setIsHovered(true);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    setIsHovered(true);
    rawScale.set(1.015);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawScale.set(1);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <button
      ref={cardRef}
      type="button"
      data-testid={`project-folder-${cs.id}`}
      data-hovered={isHovered ? 'true' : 'false'}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onBlur={handlePointerLeave}
      onClick={() => onOpenCase(cs.id)}
      style={{ perspective: '1100px' }}
      className="group relative flex flex-1 flex-col pt-5 sm:pt-7 text-left focus-visible:outline-2 focus-visible:outline-[#ba956e]"
    >
      <motion.div
        data-testid={`project-folder-tilt-${cs.id}`}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                scale,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative flex flex-1 flex-col will-change-transform"
      >
        {/* Folder Back Plate & Top-Left Index Tab */}
        <div
          className="pointer-events-none absolute inset-x-0 -top-5 sm:-top-7 bottom-2"
          style={prefersReduced ? undefined : { transform: 'translateZ(0px)' }}
        >
          {/* Protruding Folder Tab */}
          <div className="relative z-10 inline-flex h-5 sm:h-7 items-center">
            <div className="flex h-full items-center gap-1.5 sm:gap-2 rounded-tl-lg border-t border-l border-[#343a44] bg-[#171a1e] pl-2 pr-1.5 sm:pl-3 sm:pr-2.5 transition-colors duration-200 group-hover:border-[#ba956e]/70">
              <span className="font-mono-tc text-[8.5px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.15em] text-[#ba956e] whitespace-nowrap">
                {dossierLabel}
              </span>
            </div>
            <svg
              width="22"
              height="28"
              viewBox="0 0 22 28"
              fill="none"
              aria-hidden="true"
              className="-ml-[1px] h-full w-[16px] sm:w-[22px] shrink-0"
            >
              <path
                d="M0 0.5H6C8.8 0.5 11.4 2 12.8 4.4L21.5 27.5H0V0.5Z"
                fill="#171a1e"
              />
              <path
                d="M0 0.5H6C8.8 0.5 11.4 2 12.8 4.4L21.5 27.5"
                stroke="#343a44"
                strokeWidth="1"
                className="transition-colors duration-200 group-hover:stroke-[#ba956e]/70"
              />
            </svg>
          </div>

          {/* Back Folder Leaf */}
          <div className="absolute inset-x-0 top-4 sm:top-6 bottom-0 rounded-tr-xl rounded-b-xl border border-[#343a44] bg-[#15181c] transition-colors duration-200 group-hover:border-[#ba956e]/70" />

          {/* Peeking Folder Document Sheets Inside Folder */}
          <div
            aria-hidden="true"
            style={prefersReduced ? undefined : { transform: 'translateZ(8px)' }}
            className="absolute inset-x-4 top-3.5 h-10 origin-bottom -rotate-1 rounded-t-md border border-[#3a404c] bg-[#262a31] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-2"
          />
          <div
            aria-hidden="true"
            style={prefersReduced ? undefined : { transform: 'translateZ(12px)' }}
            className="absolute inset-x-3 top-4.5 h-10 origin-bottom rotate-1 rounded-t-md border border-[#ba956e]/25 bg-[#2a2f37] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-1"
          />
        </div>

        {/* Front Folder Flap Body */}
        <div
          style={prefersReduced ? undefined : { transform: 'translateZ(18px)' }}
          className="relative z-20 flex flex-1 flex-col overflow-hidden rounded-tr-xl rounded-tl-md rounded-b-xl border border-[#343a44] bg-[#1c1f23] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.75)] transition-[border-color,box-shadow] duration-200 group-hover:border-[#ba956e] group-hover:shadow-[0_26px_46px_-16px_rgba(0,0,0,0.88)]"
        >
          {/* Subtle Dynamic Specular Sheen Following Cursor */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ background: glareBackground }}
              className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}

          {/* Folder Spine Crease Highlight */}
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-gradient-to-r from-[#ba956e]/65 via-[#ba956e]/20 to-transparent"
          />

          {/* Folder Cover Sleeve Window */}
          <div className="p-2 sm:p-2.5 pb-0">
            <div
              data-testid={`project-folder-thumb-${cs.id}`}
              className="relative flex aspect-[4/3] w-full items-end justify-between gap-1 overflow-hidden rounded-md sm:rounded-lg border border-white/10 bg-[#101216] p-2 sm:p-3"
              style={{
                aspectRatio: '800 / 600',
                background: `linear-gradient(135deg, ${cs.accent}33, #101216 85%)`,
              }}
            >
              <img
                src={sanitizeMediaUrl(cs.image) ?? undefined}
                alt={cs.name}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
              />
              <span className="relative z-10 truncate text-[8px] sm:text-[10px] font-semibold uppercase tracking-[0.06em] sm:tracking-[0.14em] text-white/95 drop-shadow-sm">
                {cs.kicker.split(' · ')[0]}
              </span>
              <span
                aria-hidden="true"
                className="relative z-10 grid h-6 w-6 sm:h-8 sm:w-8 shrink-0 place-items-center rounded-full bg-black/60 text-white ring-1 ring-white/25 backdrop-blur-sm transition-colors duration-200 group-hover:bg-[#ba956e] group-hover:text-[#121417] group-hover:ring-[#ba956e]"
              >
                <FolderOpen className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>
            </div>
          </div>

          {/* Folder Front Label & Key Metrics */}
          <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
            <div>
              <h3 className="font-display text-xs sm:text-lg font-bold leading-snug text-white line-clamp-2 sm:line-clamp-none md:text-xl">
                {cs.name}
              </h3>
              <p className="mt-0.5 sm:mt-1 line-clamp-1 text-[9.5px] sm:text-[11px] font-medium text-[#ba956e]">
                {clientLine}
              </p>
              <p className="mt-1.5 hidden text-xs leading-relaxed text-[#9da5b1] sm:block">
                <span className="line-clamp-2">{cs.tagline}</span>
              </p>
            </div>

            <div className="mt-3 sm:mt-4 border-t border-[#2b2f37] pt-2.5 sm:pt-3">
              {highlightStats.length > 0 && (
                <div className="mb-1.5 sm:mb-2.5 flex flex-wrap items-center gap-x-1 sm:gap-x-2 gap-y-0.5 sm:gap-y-1 font-mono-tc text-[9px] sm:text-[11px] text-[#c4cfde]">
                  {highlightStats.map(([val, lbl], sIdx) => (
                    <React.Fragment key={lbl}>
                      {sIdx > 0 && (
                        <span aria-hidden="true" className="text-[#878e99]">
                          ·
                        </span>
                      )}
                      <span>
                        <strong className="font-semibold text-white">{val}</strong>{' '}
                        <span className="text-[#9da5b1]">{lbl}</span>
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                <div className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-semibold text-[#ba956e] transition-transform group-hover:translate-x-1">
                  <span>{copy.overviews.openFolder}</span>
                  <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                </div>
                <span
                  data-testid={`project-folder-readtime-${cs.id}`}
                  className="hidden sm:inline-flex shrink-0 items-center gap-1 font-mono-tc text-[11px] text-[#9da5b1] whitespace-nowrap tabular-nums"
                >
                  <Clock className="h-3 w-3 text-[#ba956e]" aria-hidden="true" />
                  <span>{readingTime.label}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </button>
  );
});

export function CaseFilesSection({ onOpenCase }: CaseFilesSectionProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const {
    content: { caseStudies: localizedCases },
  } = usePortfolioContent();

  return (
    <section id="overviews" className="border-b border-[#2c3037] bg-[#212428] pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-14 md:pb-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
        <motion.div
          data-testid="project-folders-grid"
          variants={getStaggerContainerVariants(prefersReduced, 0.065)}
          initial={prefersReduced ? false : 'hidden'}
          animate="visible"
          className="relative grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-6 lg:grid-cols-3"
        >
          {localizedCases.map((cs: CaseStudy, idx: number) => (
            <motion.div
              key={cs.id}
              variants={getStaggerItemVariants(prefersReduced)}
              className="flex flex-col"
            >
              <DossierFolderCard
                study={cs}
                index={idx}
                prefersReduced={prefersReduced}
                onOpenCase={onOpenCase}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
