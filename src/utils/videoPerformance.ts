export type NetworkSpeedTier = 'slow' | 'medium' | 'fast';

export interface NetworkConnectionSnapshot {
  effectiveType?: string | null;
  saveData?: boolean | null;
  downlink?: number | null;
}

export interface NetworkProfile {
  tier: NetworkSpeedTier;
  isSlowConnection: boolean;
  saveData: boolean;
  effectiveType: string;
  downlink: number | null;
  maxVimeoQuality: '360p' | '540p' | '720p' | 'auto';
}

export interface OptimizeVideoUrlOptions {
  profile?: Pick<NetworkProfile, 'tier' | 'maxVimeoQuality' | 'saveData' | 'effectiveType'>;
  autoplay?: boolean;
}

export type ReelMountMode = 'active' | 'preload' | 'unmounted';

const SLOW_EFFECTIVE_TYPES = new Set(['slow-2g', '2g', '3g']);
const ULTRA_SLOW_EFFECTIVE_TYPES = new Set(['slow-2g', '2g']);

/**
 * Classifies browser Network Information API telemetry into a conservative
 * speed tier so video embeds avoid saturating slow connections.
 */
export function classifyNetworkConnection(
  snapshot?: NetworkConnectionSnapshot | null
): NetworkProfile {
  const effectiveType = (snapshot?.effectiveType || '').trim().toLowerCase();
  const saveData = Boolean(snapshot?.saveData);
  const rawDownlink = snapshot?.downlink;
  const downlink =
    typeof rawDownlink === 'number' && Number.isFinite(rawDownlink) && rawDownlink > 0
      ? rawDownlink
      : null;

  if (saveData || ULTRA_SLOW_EFFECTIVE_TYPES.has(effectiveType)) {
    return {
      tier: 'slow',
      isSlowConnection: true,
      saveData,
      effectiveType: effectiveType || '2g',
      downlink,
      maxVimeoQuality: '360p',
    };
  }

  if (
    SLOW_EFFECTIVE_TYPES.has(effectiveType) ||
    (downlink !== null && downlink < 2.2)
  ) {
    return {
      tier: 'slow',
      isSlowConnection: true,
      saveData: false,
      effectiveType: effectiveType || '3g',
      downlink,
      maxVimeoQuality: '540p',
    };
  }

  if (downlink !== null && downlink < 5) {
    return {
      tier: 'medium',
      isSlowConnection: false,
      saveData: false,
      effectiveType: effectiveType || '4g',
      downlink,
      maxVimeoQuality: '720p',
    };
  }

  return {
    tier: 'fast',
    isSlowConnection: false,
    saveData: false,
    effectiveType: effectiveType || '4g',
    downlink,
    maxVimeoQuality: 'auto',
  };
}

/**
 * Determines whether each Reels slide should mount an iframe right now.
 * Prevents 3-5 simultaneous Vimeo iframes from starving limited bandwidth.
 */
export function getReelSlideMountStrategy(
  slideIndex: number,
  activeIndex: number,
  activeLoaded: boolean,
  tier: NetworkSpeedTier,
  totalSlides: number
): ReelMountMode {
  if (!Number.isInteger(totalSlides) || totalSlides <= 1) {
    return slideIndex === activeIndex ? 'active' : 'unmounted';
  }
  if (slideIndex === activeIndex) {
    return 'active';
  }
  if (tier === 'slow' || !activeLoaded) {
    return 'unmounted';
  }
  const nextIndex = (activeIndex + 1) % totalSlides;
  return slideIndex === nextIndex ? 'preload' : 'unmounted';
}

/**
 * Optimizes an external video embed URL (Vimeo / YouTube / Facebook) for faster startup
 * and reduced third-party tracker overhead, capping Vimeo initial quality on slower links.
 */
export function optimizeExternalVideoUrl(
  rawUrl: string,
  options: OptimizeVideoUrlOptions = {}
): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return trimmed;
  }

  const host = parsed.hostname.toLowerCase();
  const profile = options.profile;

  // 1. YouTube -> switch to cookie-free lightweight domain + trim tracking + clean params
  if (
    host === 'www.youtube.com' ||
    host === 'youtube.com' ||
    host === 'www.youtube-nocookie.com' ||
    host === 'youtube-nocookie.com'
  ) {
    parsed.protocol = 'https:';
    parsed.hostname = 'www.youtube-nocookie.com';
    parsed.searchParams.delete('si');
    if (!parsed.searchParams.has('rel')) parsed.searchParams.set('rel', '0');
    if (!parsed.searchParams.has('modestbranding')) parsed.searchParams.set('modestbranding', '1');
    if (!parsed.searchParams.has('playsinline')) parsed.searchParams.set('playsinline', '1');
    if (!parsed.searchParams.has('iv_load_policy')) parsed.searchParams.set('iv_load_policy', '3');
    if (options.autoplay) {
      parsed.searchParams.set('autoplay', '1');
    }
    return parsed.toString();
  }

  // 2. Vimeo Player -> preserve unlisted hash `h`, enforce DNT, adaptive ABR + maxquality cap
  if (host === 'player.vimeo.com') {
    parsed.protocol = 'https:';
    if (!parsed.searchParams.has('dnt')) parsed.searchParams.set('dnt', '1');
    if (!parsed.searchParams.has('playsinline')) parsed.searchParams.set('playsinline', '1');
    if (!parsed.searchParams.has('title')) parsed.searchParams.set('title', '0');
    if (!parsed.searchParams.has('byline')) parsed.searchParams.set('byline', '0');
    if (!parsed.searchParams.has('portrait')) parsed.searchParams.set('portrait', '0');
    if (!parsed.searchParams.has('badge')) parsed.searchParams.set('badge', '0');

    const maxQ = profile?.maxVimeoQuality;
    if (maxQ && maxQ !== 'auto') {
      parsed.searchParams.set('maxquality', maxQ);
      if (!parsed.searchParams.has('quality')) {
        parsed.searchParams.set('quality', 'auto');
      }
    } else if (!parsed.searchParams.has('quality')) {
      parsed.searchParams.set('quality', 'auto');
    }

    if (options.autoplay) {
      parsed.searchParams.set('autoplay', '1');
    }
    return parsed.toString();
  }

  return parsed.toString();
}

/**
 * Returns CDN origins worth preconnecting to before the user clicks a video card.
 */
export function extractExternalVideoWarmupOrigins(rawUrl?: string | null): string[] {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return [];

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();

    if (host.includes('vimeo.com')) {
      return [
        'https://player.vimeo.com',
        'https://i.vimeocdn.com',
        'https://f.vimeocdn.com',
      ];
    }

    if (host.includes('youtube.com') || host.includes('youtube-nocookie.com') || host === 'youtu.be') {
      return [
        'https://www.youtube-nocookie.com',
        'https://i.ytimg.com',
      ];
    }

    if (host.includes('facebook.com')) {
      return ['https://www.facebook.com'];
    }

    return [parsed.origin];
  } catch {
    return [];
  }
}

export type VideoLoadPhase = 'loading' | 'slow' | 'ready';

export function resolveVideoLoadPhase(
  isLoaded: boolean,
  elapsedMs: number,
  isSlowConnection: boolean
): VideoLoadPhase {
  if (isLoaded) return 'ready';
  if (isSlowConnection || elapsedMs >= 2500) return 'slow';
  return 'loading';
}

export type VideoAspectRatio = '16:9' | '9:16';

export interface VideoAspectLayoutConfig {
  aspectRatio: VideoAspectRatio;
  playerAspectClass: string;
  modalDialogWidthClass: string;
  modalGridClass: string;
  modalMediaWrapperClass: string;
}

export function resolveVideoAspectLayout(
  aspectRatio?: VideoAspectRatio | null
): VideoAspectLayoutConfig {
  if (aspectRatio === '9:16') {
    return {
      aspectRatio: '9:16',
      playerAspectClass: 'aspect-[9/16]',
      modalDialogWidthClass: 'max-w-[960px]',
      modalGridClass:
        'grid grid-cols-1 gap-6 p-5 md:p-8 lg:grid-cols-[minmax(280px,360px)_1fr] lg:items-center',
      modalMediaWrapperClass:
        'mx-auto w-[min(100%,calc(68dvh*9/16))] overflow-hidden rounded-xl border border-[#2f343b] bg-[#0f1114] shadow-inner',
    };
  }

  return {
    aspectRatio: '16:9',
    playerAspectClass: 'aspect-video',
    modalDialogWidthClass: 'max-w-[1080px]',
    modalGridClass: 'grid grid-cols-1 gap-6 p-5 md:p-8 lg:grid-cols-[1.35fr_1fr] lg:items-start',
    modalMediaWrapperClass:
      'w-full overflow-hidden rounded-xl border border-[#2f343b] bg-[#0f1114] shadow-inner',
  };
}

