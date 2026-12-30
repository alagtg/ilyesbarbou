import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import {
  HOME_TUTORIAL_STEP_IDS,
  getHomeTutorialTargetTestIds,
  stepHomeTutorialIndex,
  type HomeTutorialStepId,
} from '../utils/timecode';

interface SpotlightRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

type TutorialPhase = 'welcome' | 'steps';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const TUTORIAL_STEP_AVATAR_SRC = '/assets/aistudio/SIGN_GMAIL_cae0fec5.webp';

function measureVisibleTargetRect(
  stepId: HomeTutorialStepId,
  isCompactViewport: boolean
): SpotlightRect | null {
  if (typeof document === 'undefined') return null;
  const candidateIds = getHomeTutorialTargetTestIds(stepId, isCompactViewport);
  for (const testId of candidateIds) {
    const el = document.querySelector(`[data-testid="${testId}"]`);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const pad = stepId === 'close' ? 6 : 4;
      return {
        left: Math.max(2, Math.round(rect.left - pad)),
        top: Math.max(2, Math.round(rect.top - pad)),
        width: Math.min(window.innerWidth - 4, Math.round(rect.width + pad * 2)),
        height: Math.min(window.innerHeight - 4, Math.round(rect.height + pad * 2)),
      };
    }
  }
  return null;
}

export function HomeTutorialModal({
  isOpen,
  isCompactViewport,
  onSkip,
  onComplete,
}: {
  isOpen: boolean;
  isCompactViewport: boolean;
  onSkip: () => void;
  onComplete: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const { copy } = useLanguage();
  const [phase, setPhase] = useState<TutorialPhase>('welcome');
  const [stepIndex, setStepIndex] = useState(0);
  const [spotlightRect, setSpotlightRect] = useState<SpotlightRect | null>(null);
  const [cardPosition, setCardPosition] = useState<{ left: number; top: number } | null>(
    null
  );
  const cardRef = useRef<HTMLDivElement | null>(null);
  const startBtnRef = useRef<HTMLButtonElement | null>(null);

  const activeStepId = HOME_TUTORIAL_STEP_IDS[stepIndex] ?? 'modes';
  const totalSteps = HOME_TUTORIAL_STEP_IDS.length;
  const isLastStep = stepIndex >= totalSteps - 1;

  useEffect(() => {
    if (!isOpen) return;
    setPhase('welcome');
    setStepIndex(0);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || phase !== 'welcome') return;
    const id = window.setTimeout(() => {
      startBtnRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(id);
  }, [isOpen, phase]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onSkip();
        return;
      }
      if (phase === 'steps') {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          if (isLastStep) {
            onComplete();
          } else {
            setStepIndex((prev) => stepHomeTutorialIndex(prev, 1, totalSteps));
          }
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setStepIndex((prev) => stepHomeTutorialIndex(prev, -1, totalSteps));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, phase, isLastStep, onSkip, onComplete, totalSteps]);

  useLayoutEffect(() => {
    if (!isOpen || phase !== 'steps') {
      setSpotlightRect(null);
      setCardPosition(null);
      return;
    }

    const updateLayout = () => {
      const rect = measureVisibleTargetRect(activeStepId, isCompactViewport);
      setSpotlightRect(rect);

      if (!rect || typeof window === 'undefined') {
        setCardPosition(null);
        return;
      }

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const margin = 16;
      const cardRect = cardRef.current?.getBoundingClientRect();
      const cardW =
        cardRect?.width && cardRect.width > 0
          ? cardRect.width
          : Math.min(380, vw - margin * 2);
      const cardH = cardRect?.height && cardRect.height > 0 ? cardRect.height : 232;
      const gap = 14;

      const preferBelow =
        activeStepId === 'modes' || activeStepId === 'monitor' || activeStepId === 'close';
      const fitsBelow = rect.top + rect.height + gap + cardH <= vh - margin;
      const fitsAbove = rect.top - gap - cardH >= margin;

      // On desktop when highlighting the large Program Monitor, anchor card cleanly to the right side so center artwork/CTA stays clear
      if (activeStepId === 'monitor' && !isCompactViewport && !fitsBelow) {
        const top = Math.max(margin, Math.round(rect.top + rect.height / 2 - cardH / 2));
        const left = Math.max(margin, vw - cardW - 24);
        setCardPosition({ left, top });
        return;
      }

      let top: number;
      if (preferBelow) {
        if (fitsBelow) {
          top = rect.top + rect.height + gap;
        } else if (fitsAbove) {
          top = rect.top - gap - cardH;
        } else {
          top = Math.max(margin, Math.round((vh - cardH) / 2));
        }
      } else {
        if (fitsAbove) {
          top = rect.top - gap - cardH;
        } else if (fitsBelow) {
          top = rect.top + rect.height + gap;
        } else {
          top = Math.max(margin, Math.round((vh - cardH) / 2));
        }
      }

      const idealLeft = rect.left + rect.width / 2 - cardW / 2;
      const left = Math.min(vw - cardW - margin, Math.max(margin, Math.round(idealLeft)));

      setCardPosition({ left, top: Math.round(top) });
    };

    updateLayout();
    const rafId = window.requestAnimationFrame(updateLayout);
    window.addEventListener('resize', updateLayout);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateLayout);
    };
  }, [isOpen, phase, activeStepId, isCompactViewport]);

  const activeCopy = copy.nleTutorial.steps[activeStepId];

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={copy.nleTutorial.dialogAria}
          data-testid="home-tutorial-dialog"
          className="fixed inset-0 z-[70] overflow-hidden"
        >
          {/* Dimmed backdrop for Welcome phase or crisp 4-quadrant spotlight cutout for Steps */}
          {phase === 'welcome' || !spotlightRect ? (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onSkip}
              className="fixed inset-0 bg-[#0b0d10]/80"
            />
          ) : (
            <>
              <div
                aria-hidden="true"
                onClick={onSkip}
                className="fixed inset-x-0 top-0 bg-[#0a0c10]/76"
                style={{ height: Math.max(0, spotlightRect.top) }}
              />
              <div
                aria-hidden="true"
                onClick={onSkip}
                className="fixed inset-x-0 bottom-0 bg-[#0a0c10]/76"
                style={{ top: spotlightRect.top + spotlightRect.height }}
              />
              <div
                aria-hidden="true"
                onClick={onSkip}
                className="fixed left-0 bg-[#0a0c10]/76"
                style={{
                  top: spotlightRect.top,
                  height: spotlightRect.height,
                  width: Math.max(0, spotlightRect.left),
                }}
              />
              <div
                aria-hidden="true"
                onClick={onSkip}
                className="fixed right-0 bg-[#0a0c10]/76"
                style={{
                  top: spotlightRect.top,
                  height: spotlightRect.height,
                  left: spotlightRect.left + spotlightRect.width,
                }}
              />
              <div
                aria-hidden="true"
                data-testid="home-tutorial-spotlight"
                className="pointer-events-none fixed rounded-lg border-2 border-[#ba956e] transition-all duration-200"
                style={{
                  left: spotlightRect.left,
                  top: spotlightRect.top,
                  width: spotlightRect.width,
                  height: spotlightRect.height,
                }}
              />
            </>
          )}

          {phase === 'welcome' ? (
            <div className="pointer-events-none fixed inset-0 flex items-center justify-center p-4">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                data-testid="home-tutorial-welcome-card"
                className="pointer-events-auto relative w-full max-w-md rounded-xl border border-[#323842] bg-[#181a1f] p-6 text-left shadow-2xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-xs font-medium text-[#ba956e]">
                    <img
                      src={TUTORIAL_STEP_AVATAR_SRC}
                      alt=""
                      aria-hidden="true"
                      data-testid="home-tutorial-welcome-avatar"
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 shrink-0 rounded-full object-contain"
                    />
                    <span>{copy.nleTutorial.welcomeKicker}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onSkip}
                    data-testid="home-tutorial-close-btn"
                    aria-label={copy.nleTutorial.closeAria}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#9da5b1] transition-colors hover:bg-[#252930] hover:text-white focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h2 className="mt-3 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {copy.nleTutorial.welcomeTitle}
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-[#c4cfde]">
                  {copy.nleTutorial.welcomeBody}
                </p>

                <div className="mt-5 space-y-1.5 border-t border-[#282d35] pt-4 text-xs text-[#9da5b1]">
                  {HOME_TUTORIAL_STEP_IDS.map((id, idx) => (
                    <div key={id} className="flex items-baseline gap-2">
                      <span className="font-mono-tc text-[11px] font-semibold text-[#ba956e] tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span className="text-[#c4cfde]">{copy.nleTutorial.steps[id].title}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onSkip}
                    data-testid="home-tutorial-skip-btn"
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-lg border border-[#353b45] bg-[#212429] px-4 py-2 text-sm font-medium text-[#e1e6ed] whitespace-nowrap transition-colors hover:border-[#ba956e]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                  >
                    {copy.nleTutorial.skipBtn}
                  </button>
                  <button
                    ref={startBtnRef}
                    type="button"
                    onClick={() => {
                      setStepIndex(0);
                      setPhase('steps');
                    }}
                    data-testid="home-tutorial-start-btn"
                    className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#ba956e] px-5 py-2 text-sm font-semibold text-[#121417] whitespace-nowrap transition-colors hover:bg-[#cca982] focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>{copy.nleTutorial.startBtn}</span>
                  </button>
                </div>
              </motion.div>
            </div>
          ) : (
            <motion.div
              ref={cardRef}
              key={activeStepId}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              data-testid="home-tutorial-step-card"
              data-step-id={activeStepId}
              className="fixed z-[75] w-[calc(100vw-2rem)] max-w-[380px] rounded-xl border border-[#323842] bg-[#181a1f] p-5 text-left shadow-2xl"
              style={
                cardPosition
                  ? { left: cardPosition.left, top: cardPosition.top }
                  : {
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)',
                    }
              }
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 font-mono-tc text-xs font-semibold text-[#ba956e] tabular-nums">
                  <img
                    src={TUTORIAL_STEP_AVATAR_SRC}
                    alt=""
                    aria-hidden="true"
                    data-testid="home-tutorial-step-avatar"
                    referrerPolicy="no-referrer"
                    className="h-7 w-7 shrink-0 rounded-full object-contain"
                  />
                  <span>
                    {copy.nleTutorial.stepLabel} {String(stepIndex + 1).padStart(2, '0')} /{' '}
                    {String(totalSteps).padStart(2, '0')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onSkip}
                  data-testid="home-tutorial-close-btn"
                  aria-label={copy.nleTutorial.closeAria}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#9da5b1] transition-colors hover:bg-[#252930] hover:text-white focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div
                className="mt-3 grid grid-cols-5 gap-1.5"
                role="group"
                aria-label={copy.nleTutorial.stepLabel}
              >
                {HOME_TUTORIAL_STEP_IDS.map((id, idx) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setStepIndex(idx)}
                    aria-label={`${copy.nleTutorial.stepLabel} ${idx + 1}: ${copy.nleTutorial.steps[id].title}`}
                    className={`h-1.5 rounded-sm transition-colors ${
                      idx <= stepIndex
                        ? 'bg-[#ba956e]'
                        : 'bg-[#2c313a] hover:bg-[#3d4450]'
                    }`}
                  />
                ))}
              </div>

              <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug text-white">
                {activeCopy.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#c4cfde]">
                {activeCopy.body}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#282d35] pt-3.5">
                <button
                  type="button"
                  onClick={onSkip}
                  data-testid="home-tutorial-skip-btn"
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-md px-2.5 py-1.5 text-xs font-medium text-[#9da5b1] whitespace-nowrap transition-colors hover:bg-[#252930] hover:text-white focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                >
                  {copy.nleTutorial.skipBtn}
                </button>

                <div className="flex items-center gap-2">
                  {stepIndex > 0 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setStepIndex((prev) => stepHomeTutorialIndex(prev, -1, totalSteps))
                      }
                      data-testid="home-tutorial-prev-btn"
                      className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#353b45] bg-[#212429] px-3.5 py-1.5 text-xs font-medium text-[#e1e6ed] whitespace-nowrap transition-colors hover:border-[#ba956e]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.nleTutorial.prevBtn}</span>
                    </button>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => {
                      if (isLastStep) {
                        onComplete();
                      } else {
                        setStepIndex((prev) => stepHomeTutorialIndex(prev, 1, totalSteps));
                      }
                    }}
                    data-testid="home-tutorial-next-btn"
                    className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#ba956e] px-4 py-1.5 text-xs font-semibold text-[#121417] whitespace-nowrap transition-colors hover:bg-[#cca982] focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span>
                      {isLastStep ? copy.nleTutorial.finishBtn : copy.nleTutorial.nextBtn}
                    </span>
                    {!isLastStep ? <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      ) : null}
    </AnimatePresence>
  );
}
