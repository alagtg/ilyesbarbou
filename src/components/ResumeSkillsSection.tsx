import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Clapperboard,
  Compass,
  GraduationCap,
  HeartHandshake,
  Layers,
  LayoutGrid,
  MoreVertical,
  Presentation,
  Sparkles,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ResumeTrack } from '../data/portfolioData';
import { buildChronologicalTimeline, filterTimelineEntries } from '../utils/timecode';
import {
  translateResumeTrackBadge,
  translateResumeTrackLabel,
} from '../utils/i18n';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { sanitizeSafeUrl } from '../utils/security';
import { SHARED_PILL_SPRING } from '../utils/motionPresets';

const TRACK_TABS: Array<{ id: 'all' | ResumeTrack; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'internship', label: 'Internships' },
  { id: 'certification', label: 'Certifications' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'volunteering', label: 'Volunteering' },
];

const TRACK_ICONS: Record<
  'all' | ResumeTrack,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  all: LayoutGrid,
  experience: Briefcase,
  education: GraduationCap,
  internship: Sparkles,
  certification: Award,
  teaching: Presentation,
  volunteering: HeartHandshake,
};

const TRACK_META: Record<
  ResumeTrack,
  { label: string; dotClass: string; badgeClass: string }
> = {
  experience: {
    label: 'Experience',
    dotClass: 'bg-[#ba956e] ring-[#ba956e]/30',
    badgeClass: 'border-[#ba956e]/40 bg-[#ba956e]/15 text-[#d4b18a]',
  },
  education: {
    label: 'Education',
    dotClass: 'bg-sky-400 ring-sky-400/30',
    badgeClass: 'border-sky-400/40 bg-sky-400/15 text-sky-300',
  },
  internship: {
    label: 'Internship',
    dotClass: 'bg-emerald-400 ring-emerald-400/30',
    badgeClass: 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300',
  },
  certification: {
    label: 'Certification',
    dotClass: 'bg-purple-300 ring-purple-300/30',
    badgeClass: 'border-purple-300/40 bg-purple-300/15 text-purple-200',
  },
  teaching: {
    label: 'Teaching',
    dotClass: 'bg-teal-300 ring-teal-300/30',
    badgeClass: 'border-teal-300/40 bg-teal-300/15 text-teal-200',
  },
  volunteering: {
    label: 'Volunteering',
    dotClass: 'bg-amber-300 ring-amber-300/30',
    badgeClass: 'border-amber-300/40 bg-amber-300/15 text-amber-200',
  },
};

function FeatureIcon({ id }: { id: string }) {
  switch (id) {
    case 'video-editing':
      return <Clapperboard className="h-6 w-6 text-[#ba956e]" aria-hidden="true" />;
    case 'graphic-design':
      return <Layers className="h-6 w-6 text-[#ba956e]" aria-hidden="true" />;
    case 'creative-direction':
      return <Compass className="h-6 w-6 text-[#ba956e]" aria-hidden="true" />;
    case 'community-management':
      return <Users className="h-6 w-6 text-[#ba956e]" aria-hidden="true" />;
    default:
      return null;
  }
}

export function ResumeSkillsSection({
  mode = 'all',
}: {
  mode?: 'all' | 'resume' | 'features';
}) {
  const prefersReduced = useReducedMotion();
  const { language, copy } = useLanguage();
  const {
    content: { resumeByTrack, features: localizedFeatures },
  } = usePortfolioContent();
  const [selectedTrack, setSelectedTrack] = useState<'all' | ResumeTrack>('all');
  const [isKebabOpen, setIsKebabOpen] = useState(false);
  const kebabContainerRef = useRef<HTMLDivElement | null>(null);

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

  const showResume = mode === 'all' || mode === 'resume';
  const showFeatures = mode === 'all' || mode === 'features';

  const allTimelineEntries = useMemo(
    () => buildChronologicalTimeline(resumeByTrack),
    [resumeByTrack]
  );

  const visibleEntries = useMemo(
    () => filterTimelineEntries(allTimelineEntries, selectedTrack),
    [allTimelineEntries, selectedTrack]
  );

  const activeTabLabel = translateResumeTrackLabel(selectedTrack, language);
  const ActiveTrackIcon = TRACK_ICONS[selectedTrack] ?? LayoutGrid;

  return (
    <>
      {/* Resume — Chronological Visual Timeline */}
      {showResume && (
        <section
          id="resume"
          className="border-b border-[#2c3037] bg-[#212428] pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-14 md:pb-24"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
            {/* Mobile & Tablet Kebab Menu: Select milestones */}
            <div ref={kebabContainerRef} className="relative w-full sm:w-72 lg:hidden">
              <button
                type="button"
                onClick={() => setIsKebabOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={isKebabOpen}
                aria-controls="resume-milestones-kebab-menu"
                data-testid="resume-kebab-trigger"
                className={`inline-flex min-h-[42px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#ba956e] ${
                  isKebabOpen
                    ? 'border-[#ba956e] bg-[#1a1d21] text-white'
                    : 'border-[#2f343b] bg-[#1a1d21] text-[#f4f5f6] hover:border-[#ba956e]'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <ActiveTrackIcon
                    className="h-4 w-4 shrink-0 text-[#ba956e]"
                    aria-hidden={true}
                  />
                  <span className="truncate">{copy.resume.selectMilestones}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="text-[#ba956e]">{activeTabLabel}</span>
                  <MoreVertical className="h-4 w-4 text-[#9da5b1]" aria-hidden={true} />
                </span>
              </button>

              {isKebabOpen && (
                <div
                  id="resume-milestones-kebab-menu"
                  role="menu"
                  aria-label={copy.resume.selectMilestones}
                  data-testid="resume-kebab-menu"
                  className="absolute top-full left-0 z-40 mt-2 w-full min-w-[240px] rounded-xl border border-[#343a43] bg-[#16191d] p-1.5 shadow-2xl"
                >
                  {TRACK_TABS.map((tab) => {
                    const active = selectedTrack === tab.id;
                    const TrackIcon = TRACK_ICONS[tab.id] ?? LayoutGrid;
                    const tabLabel = translateResumeTrackLabel(tab.id, language);
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => {
                          setSelectedTrack(tab.id);
                          setIsKebabOpen(false);
                        }}
                        className={`flex min-h-[38px] w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#ba956e]/15 text-[#ba956e]'
                            : 'text-[#c4cfde] hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <TrackIcon
                            className={`h-3.5 w-3.5 shrink-0 ${
                              active ? 'text-[#ba956e]' : 'text-[#9da5b1]'
                            }`}
                            aria-hidden={true}
                          />
                          <span>{tabLabel}</span>
                        </span>
                        {active && (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[#ba956e]"
                            aria-hidden={true}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Desktop Track Filter Tabs */}
            <div
              className="hidden flex-wrap items-center gap-2 lg:flex"
              role="tablist"
              aria-label={copy.resume.filterTrackAria}
            >
              {TRACK_TABS.map((tab) => {
                const active = selectedTrack === tab.id;
                const TrackIcon = TRACK_ICONS[tab.id] ?? LayoutGrid;
                const tabLabel = translateResumeTrackLabel(tab.id, language);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-testid={`resume-tab-${tab.id}`}
                    onClick={() => setSelectedTrack(tab.id)}
                    className={`relative inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active
                        ? 'text-[#121417]'
                        : 'border border-[#2f343b] bg-[#1a1d21] text-[#c4cfde] hover:border-[#ba956e] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="resume-track-active-pill"
                        transition={prefersReduced ? { duration: 0 } : SHARED_PILL_SPRING}
                        aria-hidden={true}
                        className="absolute inset-0 -z-0 rounded-lg bg-[#ba956e]"
                      />
                    )}
                    <TrackIcon
                      className={`relative z-10 h-3.5 w-3.5 shrink-0 ${active ? 'text-[#121417]' : 'text-[#ba956e]'}`}
                      aria-hidden={true}
                    />
                    <span className="relative z-10">{tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Vertical Chronological Timeline */}
            <div
              data-testid="resume-timeline"
              className="relative mt-6 ml-2.5 border-l-2 border-[#323741] pl-5 sm:mt-8 sm:ml-3 sm:pl-7 md:ml-4 md:pl-10 lg:mt-10"
            >
              <AnimatePresence mode="popLayout">
                {visibleEntries.map((entry, idx) => {
                  const meta = TRACK_META[entry.track];
                  return (
                    <motion.article
                      key={`${entry.track}-${entry.period}-${entry.role}-${idx}`}
                      layout={!prefersReduced}
                      initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, x: 12 }}
                      transition={{
                        duration: 0.3,
                        delay: Math.min(idx * 0.03, 0.3),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="relative pb-4 last:pb-0 sm:pb-6"
                    >
                      {/* Timeline Node Marker */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-4.5 -left-[27px] h-3.5 w-3.5 rounded-full ring-4 sm:top-5 sm:-left-[35px] md:-left-[47px] ${meta.dotClass}`}
                      />

                      <div className="rounded-xl border border-[#2d323a] bg-[#1c1f23] p-4 transition-colors hover:border-[#ba956e]/50 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-tc text-xs font-medium tracking-wider text-[#c4cfde]">
                            {entry.period}
                          </span>
                          <span
                            className={`rounded-md border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${meta.badgeClass}`}
                          >
                            {translateResumeTrackBadge(entry.track, language)}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-bold text-white md:text-2xl">
                          {entry.role}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#9da5b1]">{entry.org}</p>

                        {entry.description && (
                          <p className="mt-3 border-t border-[#282d35] pt-3 text-sm leading-relaxed text-[#b7c1ce]">
                            {entry.description}
                          </p>
                        )}

                        {entry.link && sanitizeSafeUrl(entry.link.url) && (
                          <div className="mt-3.5">
                            <a
                              href={sanitizeSafeUrl(entry.link.url)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#ba956e]/40 bg-[#ba956e]/10 px-3 py-1.5 text-xs font-semibold text-[#d4b18a] transition-colors hover:border-[#ba956e] hover:bg-[#ba956e] hover:text-[#121417]"
                            >
                              <span>{entry.link.label}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* Features — What I Do (Video Editing, Graphic Design, Creative Direction, Community Management) */}
      {showFeatures && (
        <section id="features" className="border-b border-[#2c3037] bg-[#212428] pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-14 md:pb-24">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
                {copy.resume.featuresEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
                {copy.resume.featuresHeading}
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 md:mt-10 md:grid-cols-2">
              {localizedFeatures.map((feat, idx) => (
                <motion.article
                  key={feat.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-between rounded-xl border border-[#2d323a] bg-[#1c1f23] p-4 transition-colors hover:border-[#ba956e]/60 sm:p-6 md:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#2f343b] bg-[#141619]">
                        <FeatureIcon id={feat.id} />
                      </div>
                      <span className="font-mono-tc text-xs font-semibold text-[#ba956e]">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#ba956e] sm:mt-5">
                      {feat.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                      {feat.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9da5b1] sm:mt-3">
                      {feat.description}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-[#2b2f36] pt-3.5 text-xs text-[#c4cfde] sm:mt-6 sm:pt-4">
                    {feat.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="text-[#ba956e]" aria-hidden="true">
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
