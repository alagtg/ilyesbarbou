import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Film } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNetworkProfile, warmUpVideoOrigins } from '../hooks/useNetworkProfile';
import {
  optimizeExternalVideoUrl,
  resolveVideoAspectLayout,
  resolveVideoLoadPhase,
  type VideoAspectRatio,
} from '../utils/videoPerformance';
import {
  deriveVimeoExternalUrl,
  parseVimeoErrorMessage,
  type VimeoEmbedErrorInfo,
} from '../utils/vimeoSetup';
import { LazyImage } from './LazyImage';
import { LassPreloader } from './LassPreloader';
import { sanitizeMediaUrl, sanitizeSafeUrl } from '../utils/security';

interface ExternalVideoPlayerProps {
  embedUrl: string;
  title: string;
  posterUrl?: string;
  externalUrl?: string;
  autoplay?: boolean;
  aspectRatio?: VideoAspectRatio;
  className?: string;
  allow?: string;
  testId?: string;
}

export function ExternalVideoPlayer({
  embedUrl,
  title,
  posterUrl,
  externalUrl,
  autoplay = false,
  aspectRatio = '16:9',
  className = '',
  allow = 'autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share',
  testId = 'external-video-player',
}: ExternalVideoPlayerProps) {
  const { copy } = useLanguage();
  const networkProfile = useNetworkProfile();
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const optimizedSrc = useMemo(
    () =>
      optimizeExternalVideoUrl(embedUrl, {
        profile: networkProfile,
        autoplay,
      }),
    [embedUrl, networkProfile, autoplay]
  );

  const [isLoaded, setIsLoaded] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [embedError, setEmbedError] = useState<VimeoEmbedErrorInfo | null>(null);

  useEffect(() => {
    setIsLoaded(false);
    setElapsedMs(0);
    setEmbedError(null);
    warmUpVideoOrigins(optimizedSrc);

    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      setElapsedMs(Date.now() - startedAt);
    }, 500);

    return () => {
      window.clearInterval(timer);
    };
  }, [optimizedSrc]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!iframeRef.current || event.source !== iframeRef.current.contentWindow) {
        return;
      }
      const parsed = parseVimeoErrorMessage(event.data, event.origin);
      if (parsed) {
        setEmbedError(parsed);
        setIsLoaded(true);
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const phase = resolveVideoLoadPhase(isLoaded, elapsedMs, networkProfile.isSlowConnection);
  const aspectLayout = resolveVideoAspectLayout(aspectRatio);
  const safeEmbedSrc = sanitizeMediaUrl(optimizedSrc);
  const watchExternalHref = sanitizeSafeUrl(deriveVimeoExternalUrl(embedUrl, externalUrl));

  return (
    <div
      data-testid={testId}
      data-load-phase={phase}
      data-aspect-ratio={aspectLayout.aspectRatio}
      className={`relative ${aspectLayout.playerAspectClass} w-full overflow-hidden bg-[#0f1114] ${className}`}
    >
      {posterUrl && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            isLoaded && !embedError ? 'opacity-20' : 'opacity-40'
          }`}
        >
          <LazyImage
            src={posterUrl}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover blur-[2px]"
          />
        </div>
      )}

      {!isLoaded && !embedError && (
        <div
          data-testid="external-video-loading-overlay"
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-2.5 bg-black/45 px-4 text-center backdrop-blur-[2px]"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ba956e]/40 bg-[#14171c]/90 px-3.5 py-1.5 text-xs font-medium text-[#f4f5f6] shadow-lg">
            <LassPreloader variant="compact" />
            <span>
              {phase === 'slow'
                ? copy.videoPlayer.slowConnection
                : copy.videoPlayer.loadingVideo}
            </span>
          </div>

          {watchExternalHref && elapsedMs >= 4500 && (
            <a
              href={watchExternalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/75 px-3 py-1.5 text-[11px] font-semibold text-[#ba956e] transition-colors hover:border-[#ba956e] hover:text-white"
            >
              <span>{copy.videoPlayer.openExternalLink}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {embedError && (
        <div
          data-testid="external-video-error-fallback"
          className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 bg-[#111317]/88 px-6 text-center backdrop-blur-xs"
        >
          <Film className="h-7 w-7 text-[#ba956e]" aria-hidden="true" />
          <div className="max-w-md space-y-1">
            <p className="text-sm font-semibold text-[#f4f5f6]">{title}</p>
            <p className="text-xs leading-relaxed text-[#9da5b1]">
              {copy.videoPlayer.embedRestricted}
            </p>
          </div>
          {watchExternalHref && (
            <a
              href={watchExternalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#ba956e] px-4 py-2 text-xs font-semibold text-[#121417] transition-colors hover:bg-[#cca982]"
            >
              <span>{copy.videoPlayer.watchOnVimeo}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {safeEmbedSrc && (
        <iframe
          ref={iframeRef}
          key={safeEmbedSrc}
          src={safeEmbedSrc}
          title={title}
          loading="eager"
          onLoad={() => setIsLoaded(true)}
          className={`relative z-20 h-full w-full border-0 transition-opacity duration-300 ${
            isLoaded && !embedError ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          allow={allow}
          referrerPolicy="strict-origin-when-cross-origin"
        />
      )}
    </div>
  );
}
