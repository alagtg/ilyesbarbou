import '../utils/vimeoSetup';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Player from '@vimeo/player';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Film,
  Pause,
  Play,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { usePortfolioContent } from '../context/PortfolioContentContext';
import { useNetworkProfile, warmUpVideoOrigins } from '../hooks/useNetworkProfile';
import { sanitizeSafeUrl } from '../utils/security';
import { LassPreloader } from './LassPreloader';
import {
  getNextReelIndex,
  normalizePlayableReels,
  normalizeReelVolume,
  resolveEffectiveVolume,
  resolveReelScrollUpdate,
  shuffleReels,
  type ProgrammaticReelScrollTarget,
} from '../utils/timecode';
import {
  getReelSlideMountStrategy,
  optimizeExternalVideoUrl,
  resolveVideoLoadPhase,
} from '../utils/videoPerformance';
import { parseVimeoErrorMessage } from '../utils/vimeoSetup';

export function ReelsPanel() {
  const { copy } = useLanguage();
  const {
    content: { reels: cmsReels },
  } = usePortfolioContent();
  const networkProfile = useNetworkProfile();
  const reels = useMemo(
    () => shuffleReels(normalizePlayableReels(cmsReels)),
    [cmsReels]
  );
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const iframeRefs = useRef<Array<HTMLIFrameElement | null>>([]);
  const playersRef = useRef<Map<number, Player>>(new Map());
  const programmaticScrollRef = useRef<ProgrammaticReelScrollTarget | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(true);
  const [loadedSlides, setLoadedSlides] = useState<Record<number, boolean>>({});
  const [erroredSlides, setErroredSlides] = useState<Record<number, boolean>>({});
  const [activeLoadElapsedMs, setActiveLoadElapsedMs] = useState(0);

  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const activeLoaded = Boolean(loadedSlides[activeIndex]);

  const markSlideLoaded = useCallback((idx: number) => {
    setLoadedSlides((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  }, []);

  const markSlideErrored = useCallback(
    (idx: number) => {
      setErroredSlides((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
      markSlideLoaded(idx);
    },
    [markSlideLoaded]
  );

  useEffect(() => {
    warmUpVideoOrigins('https://player.vimeo.com');
  }, []);

  useEffect(() => {
    const onWindowMessage = (event: MessageEvent) => {
      const parsedError = parseVimeoErrorMessage(event.data, event.origin);
      if (!parsedError) return;
      const matchedIdx = iframeRefs.current.findIndex(
        (frame) => frame && frame.contentWindow === event.source
      );
      if (matchedIdx !== -1) {
        markSlideErrored(matchedIdx);
      }
    };

    window.addEventListener('message', onWindowMessage);
    return () => window.removeEventListener('message', onWindowMessage);
  }, [markSlideErrored]);

  useEffect(() => {
    if (activeLoaded) {
      setActiveLoadElapsedMs(0);
      return;
    }
    const startedAt = Date.now();
    setActiveLoadElapsedMs(0);
    const interval = window.setInterval(() => {
      setActiveLoadElapsedMs(Date.now() - startedAt);
    }, 500);
    return () => window.clearInterval(interval);
  }, [activeIndex, activeLoaded]);

  const scrollToIndex = useCallback((index: number, autoStart = true) => {
    if (reels.length === 0) return;
    const clamped = Math.max(0, Math.min(reels.length - 1, index));
    const container = scrollerRef.current;
    const target = itemRefs.current[clamped];
    const targetTop = target?.offsetTop ?? clamped * (container?.clientHeight ?? 0);
    programmaticScrollRef.current = {
      targetIndex: clamped,
      targetTop,
      expiresAt: Date.now() + 750,
    };
    setActiveIndex(clamped);
    if (autoStart) {
      setIsPlaying(true);
    }
    if (container && target) {
      container.scrollTo({
        top: target.offsetTop,
        behavior: 'smooth',
      });
    }
  }, [reels.length]);

  // Track vertical scroll position to update the active Reel without bouncing mid-scroll
  useEffect(() => {
    const container = scrollerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { nextIndex, reachedTarget } = resolveReelScrollUpdate(
        container.scrollTop,
        container.clientHeight,
        reels.length,
        activeIndexRef.current,
        programmaticScrollRef.current
      );
      if (reachedTarget) {
        programmaticScrollRef.current = null;
      }
      if (nextIndex !== activeIndexRef.current) {
        setActiveIndex(nextIndex);
        setIsPlaying(true);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [reels.length]);

  // Attach/clean up @vimeo/player instances strictly for active (and optional 1 next preload) slides
  useEffect(() => {
    const activePlayers = playersRef.current;

    reels.forEach((_, idx) => {
      const mountMode = getReelSlideMountStrategy(
        idx,
        activeIndex,
        activeLoaded,
        networkProfile.tier,
        reels.length
      );
      const shouldMount = mountMode !== 'unmounted';
      const iframeEl = iframeRefs.current[idx];
      const existing = activePlayers.get(idx);

      if (shouldMount && iframeEl && !existing) {
        const player = new Player(iframeEl);
        activePlayers.set(idx, player);

        // Immediately attach a rejection handler so Vimeo PrivacyError on ready() never logs uncaught
        player.ready().catch(() => {
          markSlideErrored(idx);
        });

        player.on('loaded', () => {
          markSlideLoaded(idx);
        });
        player.on('error', () => {
          markSlideErrored(idx);
        });
        player.on('ended', () => {
          if (activeIndexRef.current !== idx) return;
          const nextIdx = getNextReelIndex(idx, reels.length);
          player.setCurrentTime(0).catch(() => {});
          scrollToIndex(nextIdx, true);
        });
      } else if ((!shouldMount || !iframeEl) && existing) {
        existing.destroy().catch(() => {});
        activePlayers.delete(idx);
      }
    });
  }, [activeIndex, activeLoaded, markSlideErrored, markSlideLoaded, networkProfile.tier, reels, scrollToIndex]);

  // Destroy all players on unmount
  useEffect(() => {
    const activePlayers = playersRef.current;
    return () => {
      activePlayers.forEach((player) => {
        player.destroy().catch(() => {});
      });
      activePlayers.clear();
    };
  }, []);

  // Sync play/pause, volume, and mute to the currently active Vimeo player
  useEffect(() => {
    let cancelled = false;
    const effectiveVol = resolveEffectiveVolume(volume, isMuted);

    playersRef.current.forEach((player, idx) => {
      if (idx !== activeIndex || erroredSlides[idx]) {
        player.pause().catch(() => {});
        return;
      }

      const syncActive = async () => {
        try {
          await player.ready();
          if (cancelled || activeIndexRef.current !== idx) return;
          markSlideLoaded(idx);
          if (networkProfile.maxVimeoQuality !== 'auto') {
            await player.setQuality(networkProfile.maxVimeoQuality).catch(() => {});
          }
          await player.setMuted(isMuted || effectiveVol === 0);
          await player.setVolume(effectiveVol);

          if (isPlaying) {
            try {
              await player.play();
            } catch {
              // If browser autoplay policy blocks unmuted playback, fall back to muted autoplay
              if (!cancelled && !isMuted) {
                await player.setMuted(true).catch(() => {});
                setIsMuted(true);
                await player.play().catch(() => {});
              }
            }
          } else {
            await player.pause();
          }
        } catch {
          // Ignore transient iframe ready errors if slide was unmounted/re-scrolled quickly
        }
      };

      void syncActive();
    });

    return () => {
      cancelled = true;
    };
  }, [activeIndex, erroredSlides, isPlaying, volume, isMuted, markSlideLoaded, networkProfile.maxVimeoQuality]);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      if (prev && volume === 0) {
        setVolume(0.75);
      }
      return !prev;
    });
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = normalizeReelVolume(Number(e.target.value) / 100);
    setVolume(nextVol);
    if (nextVol === 0) {
      setIsMuted(true);
    } else if (isMuted) {
      setIsMuted(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      scrollToIndex(activeIndex + 1, true);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      scrollToIndex(activeIndex - 1, true);
    } else if (e.key === ' ' || e.key === 'k' || e.key === 'K') {
      e.preventDefault();
      handleTogglePlay();
    } else if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      handleToggleMute();
    }
  };

  const displayVolumePct = isMuted ? 0 : Math.round(volume * 100);

  return (
    <div
      data-testid="reels-feed-panel"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label={copy.reels.feedAria}
      className="flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#1a1d21] focus:outline-none"
    >
      {/* Compact Reels Header Bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#2b2f37] px-3 py-2">
        <div className="flex items-center gap-2">
          <Film className="h-3.5 w-3.5 text-[#ba956e]" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ba956e]">
            {copy.reels.heading}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1, true)}
            disabled={activeIndex === 0}
            aria-label={copy.reels.previousReelAria}
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#2f343b] bg-[#212428] text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white disabled:opacity-35 disabled:pointer-events-none"
          >
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1, true)}
            disabled={activeIndex === reels.length - 1}
            aria-label={copy.reels.nextReelAria}
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#2f343b] bg-[#212428] text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white disabled:opacity-35 disabled:pointer-events-none"
          >
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable TikTok / Instagram Reels Vertical Snap Feed */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        <div
          ref={scrollerRef}
          data-testid="reels-scroll-container"
          className="no-scrollbar relative h-full min-h-0 flex-1 snap-y snap-mandatory overflow-y-auto scroll-smooth"
        >
          {reels.map((reel, idx) => {
            const mountMode = getReelSlideMountStrategy(
              idx,
              activeIndex,
              activeLoaded,
              networkProfile.tier,
              reels.length
            );
            const shouldMountIframe = mountMode !== 'unmounted';
            const isActiveSlide = idx === activeIndex;
            const isSlideErrored = Boolean(erroredSlides[idx]);
            const isSlideLoaded = Boolean(loadedSlides[idx]);
            const loadPhase = resolveVideoLoadPhase(
              isSlideLoaded,
              isActiveSlide ? activeLoadElapsedMs : 0,
              networkProfile.isSlowConnection
            );
            const optimizedSrc = optimizeExternalVideoUrl(reel.embedUrl, {
              profile: networkProfile,
            });

            return (
              <div
                key={reel.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-testid={`reel-slide-${idx}`}
                data-mount-mode={mountMode}
                className="flex h-full min-h-full w-full shrink-0 snap-start snap-always items-center justify-center px-0.5 py-1"
              >
                {/* Exact 9:16 Portrait Video Container flush left & right */}
                <div
                  className="flex h-full w-full items-center justify-center"
                  style={{ containerType: 'size' }}
                >
                  <div
                    data-testid={`reel-frame-${idx}`}
                    style={{
                      width: 'min(100cqw, calc(100cqh * 9 / 16))',
                      height: 'min(100cqh, calc(100cqw * 16 / 9))',
                    }}
                    className="relative flex flex-col overflow-hidden rounded-lg border border-[#323741] bg-[#111317] shadow-2xl"
                  >
                    {shouldMountIframe ? (
                      <>
                        {isActiveSlide && !isSlideLoaded && !isSlideErrored && (
                          <div
                            data-testid="reel-active-loading-badge"
                            className="pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-center gap-2 bg-[#111317]/90 px-3 text-center"
                          >
                            <LassPreloader
                              variant="inline"
                              label={
                                loadPhase === 'slow'
                                  ? copy.reels.slowNetworkBuffering
                                  : copy.reels.loadingReel
                              }
                            />
                            <span className="text-[11px] font-medium text-[#c4cfde]">
                              {loadPhase === 'slow'
                                ? copy.reels.slowNetworkBuffering
                                : copy.reels.loadingReel}
                            </span>
                          </div>
                        )}
                        <iframe
                          ref={(el) => {
                            iframeRefs.current[idx] = el;
                          }}
                          src={optimizedSrc}
                          title={reel.title}
                          loading={mountMode === 'active' ? 'eager' : 'lazy'}
                          onLoad={() => markSlideLoaded(idx)}
                          className={`h-full w-full border-0 transition-opacity duration-200 ${
                            isSlideLoaded && !isSlideErrored ? 'opacity-100' : 'opacity-0'
                          }`}
                          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#141619] p-4">
                        <Film className="h-6 w-6 text-[#ba956e]/70" aria-hidden="true" />
                      </div>
                    )}

                    {isSlideErrored ? (
                      <div
                        data-testid={`reel-embed-fallback-${idx}`}
                        className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-[#141619]/95 px-4 text-center"
                      >
                        <Film className="h-6 w-6 text-[#ba956e]" aria-hidden="true" />
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-[#f4f5f6]">{reel.title}</p>
                          <p className="text-[11px] leading-relaxed text-[#9da5b1]">
                            {copy.reels.embedRestricted}
                          </p>
                        </div>
                        <div className="flex flex-col items-stretch gap-2 w-full max-w-[190px]">
                          {sanitizeSafeUrl(reel.shareUrl) && (
                            <a
                              href={sanitizeSafeUrl(reel.shareUrl)!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#ba956e] px-3 py-1.5 text-[11px] font-semibold text-[#121417] transition-colors hover:bg-[#cca982]"
                            >
                              <span>{copy.reels.watchOnVimeo}</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                          {reels.length > 1 && (
                            <button
                              type="button"
                              onClick={() => scrollToIndex(getNextReelIndex(idx, reels.length), true)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#323741] bg-[#212428] px-3 py-1.5 text-[11px] font-medium text-[#c4cfde] transition-colors hover:border-[#ba956e] hover:text-white"
                            >
                              <span>{copy.reels.nextReelBtn}</span>
                              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Full-surface tap/click toggle (TikTok/Reels style) blocking Vimeo chrome */}
                        <button
                          type="button"
                          onClick={handleTogglePlay}
                          aria-label={
                            isPlaying && isActiveSlide
                              ? `${copy.reels.pauseNamedPrefix} ${reel.title}`
                              : `${copy.reels.playNamedPrefix} ${reel.title}`
                          }
                          className="touch-pan-y absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-transparent focus:outline-none"
                        >
                          {(!isPlaying && isActiveSlide) && (
                            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/65 text-[#ba956e] ring-1 ring-[#ba956e]/50 backdrop-blur-xs">
                              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                            </span>
                          )}
                        </button>

                        {/* Overlaid Playback & Volume Bar directly on the video: low opacity while playing, 100% when paused */}
                        {isActiveSlide && (
                          <div
                            data-testid="reels-control-bar"
                            onClick={(e) => e.stopPropagation()}
                            className={`absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-2.5 pb-2.5 pt-6 transition-opacity duration-200 ${
                              isPlaying
                                ? 'opacity-30 hover:opacity-100 focus-within:opacity-100'
                                : 'opacity-100'
                            }`}
                          >
                        <button
                          type="button"
                          onClick={handleTogglePlay}
                          aria-label={isPlaying ? copy.reels.pauseReelAria : copy.reels.playReelAria}
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/15 bg-black/60 text-[#f4f5f6] backdrop-blur-xs transition-colors hover:border-[#ba956e] hover:text-[#ba956e]"
                        >
                          {isPlaying ? (
                            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Play className="ml-0.5 h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>

                        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-white/10 bg-black/55 px-2 py-1 backdrop-blur-xs">
                          <button
                            type="button"
                            onClick={handleToggleMute}
                            aria-label={
                              isMuted || displayVolumePct === 0
                                ? copy.reels.unmuteReelAria
                                : copy.reels.muteReelAria
                            }
                            className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-[#c4cfde] transition-colors hover:text-[#ba956e]"
                          >
                            {isMuted || displayVolumePct === 0 ? (
                              <VolumeX className="h-3.5 w-3.5 text-[#9da5b1]" aria-hidden="true" />
                            ) : displayVolumePct < 50 ? (
                              <Volume1 className="h-3.5 w-3.5 text-[#ba956e]" aria-hidden="true" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5 text-[#ba956e]" aria-hidden="true" />
                            )}
                          </button>

                          <input
                            type="range"
                            min={0}
                            max={100}
                            step={5}
                            value={displayVolumePct}
                            onChange={handleVolumeChange}
                            aria-label={copy.reels.volumeAria}
                            className="h-1 w-full min-w-0 cursor-pointer accent-[#ba956e]"
                          />

                          <span
                            data-testid="reels-volume-pct"
                            className="w-7 shrink-0 text-right font-mono-tc text-[10px] font-medium text-[#c4cfde]"
                          >
                            {displayVolumePct}%
                          </span>
                        </div>
                      </div>
                      )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slim Vertical Reels Progress Dots Rail */}
        <div
          aria-label={copy.reels.indicatorsAria}
          className="no-scrollbar flex max-h-full shrink-0 flex-col items-center justify-center gap-1 overflow-y-auto border-l border-[#262a31] bg-[#16181c]/70 px-1 py-2"
        >
          {reels.map((reel, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => scrollToIndex(idx, true)}
                aria-label={`${copy.reels.jumpToReelPrefix} ${idx + 1}: ${reel.title}`}
                aria-current={isCurrent ? 'true' : undefined}
                className={`shrink-0 rounded-full transition-all ${
                  isCurrent
                    ? 'h-4 w-1.5 bg-[#ba956e]'
                    : 'h-1.5 w-1.5 bg-[#464d59] hover:bg-[#9da5b1]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
