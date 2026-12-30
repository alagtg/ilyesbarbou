import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  FileText,
  Scissors,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  getMilestoneProgressPct,
  type ProductionMilestone,
  type ProductionMilestonePhaseId,
} from '../utils/timecode';

interface ProductionMilestonesTimelineProps {
  projectId: string;
  projectTitle: string;
  projectMeta: string;
  milestones: ProductionMilestone[];
  accentColor?: string;
}

const PHASE_ICONS: Record<
  ProductionMilestonePhaseId,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  'pre-production': FileText,
  production: Clapperboard,
  assembly: Scissors,
  finishing: SlidersHorizontal,
  delivery: Send,
};

export function ProductionMilestonesTimeline({
  projectId,
  projectTitle,
  projectMeta,
  milestones,
  accentColor = '#ba956e',
}: ProductionMilestonesTimelineProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const stepButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    setActiveIndex(0);
  }, [projectId]);

  const safeIndex = Math.min(Math.max(0, activeIndex), Math.max(0, milestones.length - 1));
  const activeStep = milestones[safeIndex];
  const progressPct = getMilestoneProgressPct(safeIndex, milestones.length);

  const selectPhase = (index: number) => {
    const clamped = Math.min(Math.max(0, index), Math.max(0, milestones.length - 1));
    setActiveIndex(clamped);
    stepButtonRefs.current[clamped]?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  if (!activeStep || milestones.length === 0) {
    return null;
  }

  return (
    <div data-testid="production-milestones-view" className="space-y-6">
      {/* Editorial Section Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#2d323a] pb-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
            <span>Production Milestones</span>
            <span aria-hidden="true" className="text-[#878e99]">
              ·
            </span>
            <span className="text-[#9da5b1]">Pre-Production to Final Delivery</span>
          </div>
          <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white md:text-2xl">
            {projectTitle}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#9da5b1]">{projectMeta}</p>
        </div>

        <div className="flex items-center gap-2 font-mono-tc text-xs text-[#9da5b1] tabular-nums">
          <span>
            Phase {activeStep.stepNumber} / {String(milestones.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-[#878e99]">
            ·
          </span>
          <span style={{ color: accentColor }}>{progressPct}%</span>
        </div>
      </div>

      {/* Horizontal Timeline Track */}
      <div
        data-testid="production-milestones-timeline"
        className="overflow-x-auto pb-2"
      >
        <div className="relative min-w-[720px] pt-1 md:min-w-0">
          {/* Connecting Rail Centered Behind Nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[50px] right-[10%] left-[10%] h-[2px] bg-[#2f343b]"
          >
            <motion.div
              className="h-full w-full origin-left"
              style={{ backgroundColor: accentColor }}
              initial={false}
              animate={{ scaleX: progressPct / 100 }}
              transition={{ duration: prefersReduced ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* 5-Stage Horizontal Timeline Nodes */}
          <div
            role="tablist"
            aria-label="Production milestone phases"
            className="relative z-10 grid grid-cols-5 gap-2"
          >
            {milestones.map((step, idx) => {
              const Icon = PHASE_ICONS[step.id] ?? FileText;
              const isActive = idx === safeIndex;
              const isCompleted = idx < safeIndex;

              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    stepButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-testid={`milestone-phase-${step.id}`}
                  data-state={isActive ? 'active' : isCompleted ? 'completed' : 'upcoming'}
                  onClick={() => selectPhase(idx)}
                  className="group flex min-h-[44px] flex-col items-center px-1.5 py-1 text-center focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                >
                  <span
                    className={`font-mono-tc text-[11px] font-semibold tracking-wider tabular-nums transition-colors ${
                      isActive
                        ? 'text-white'
                        : isCompleted
                          ? 'text-[#ba956e]'
                          : 'text-[#878e99] group-hover:text-[#c4cfde]'
                    }`}
                  >
                    {step.stepNumber}
                  </span>

                  <span
                    className={`mt-2 inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 ${
                      isActive
                        ? 'text-[#121417] shadow-md'
                        : isCompleted
                          ? 'border-[#ba956e]/70 bg-[#212428] text-[#ba956e]'
                          : 'border-[#2f343b] bg-[#16181c] text-[#9da5b1] group-hover:border-[#ba956e]/60 group-hover:text-white'
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: accentColor,
                            borderColor: accentColor,
                            boxShadow: `0 0 0 4px ${accentColor}26`,
                          }
                        : undefined
                    }
                  >
                    <Icon className="h-4 w-4" aria-hidden={true} />
                  </span>

                  <span
                    className={`mt-3 whitespace-nowrap text-xs font-semibold leading-tight transition-colors ${
                      isActive
                        ? 'text-white'
                        : isCompleted
                          ? 'text-[#c4cfde]'
                          : 'text-[#9da5b1] group-hover:text-white'
                    }`}
                  >
                    {step.phaseLabel}
                  </span>

                  <span className="mt-1 line-clamp-1 font-mono-tc text-[10px] text-[#878e99]">
                    {step.timeframe}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Milestone Detail Card */}
      <div
        data-testid="milestone-detail-panel"
        className="overflow-hidden rounded-xl border border-[#2d323a] bg-[#141619]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#262a31] bg-[#101215] px-4 py-2.5 sm:gap-4 sm:px-5 sm:py-3">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em]">
            <span className="font-mono-tc tabular-nums" style={{ color: accentColor }}>
              Phase {activeStep.stepNumber}
            </span>
            <span aria-hidden="true" className="text-[#878e99]">
              ·
            </span>
            <span className="text-white">{activeStep.phaseLabel}</span>
            <span aria-hidden="true" className="hidden text-[#878e99] sm:inline">
              ·
            </span>
            <span className="hidden font-mono-tc text-[#9da5b1] sm:inline">
              {activeStep.timeframe}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => selectPhase(safeIndex - 1)}
              disabled={safeIndex === 0}
              aria-label="Previous production phase"
              data-testid="milestone-prev-phase"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#2f343b] bg-[#1c1f23] text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden={true} />
            </button>
            <button
              type="button"
              onClick={() => selectPhase(safeIndex + 1)}
              disabled={safeIndex === milestones.length - 1}
              aria-label="Next production phase"
              data-testid="milestone-next-phase"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#2f343b] bg-[#1c1f23] text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" aria-hidden={true} />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${projectId}-${activeStep.id}`}
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: prefersReduced ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="p-4 sm:p-5 md:p-6"
          >
            <h4 className="font-display text-lg font-bold tracking-tight text-white md:text-xl">
              {activeStep.title}
            </h4>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#c4cfde] md:text-base">
              {activeStep.summary}
            </p>

            <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-[#262a31] pt-4 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9da5b1]">
                  Key Deliverable
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">{activeStep.deliverable}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9da5b1]">
                  Craft Focus
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">{activeStep.leadCraft}</dd>
              </div>
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
