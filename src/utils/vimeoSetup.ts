export interface VimeoWindowFlags {
  VimeoCheckedUrlTimeParam?: boolean;
  VimeoSeoMetadataAppended?: boolean;
}

export interface VimeoEmbedErrorInfo {
  name: string;
  message: string;
  isPrivacyError: boolean;
}

/**
 * Prevents `@vimeo/player`'s global module-load message listeners
 * (`checkUrlTimeParam` and `initAppendVideoMetadata`) from executing unrequested
 * `getVideoId()` / `appendVideoMetadata` RPCs that trigger uncaught
 * `PrivacyError` console errors when a Vimeo video has domain embed restrictions.
 */
export function suppressVimeoAutoListeners(targetWindow?: VimeoWindowFlags): void {
  const win =
    targetWindow ??
    (typeof window !== 'undefined'
      ? (window as unknown as VimeoWindowFlags)
      : undefined);
  if (!win) return;
  win.VimeoCheckedUrlTimeParam = true;
  win.VimeoSeoMetadataAppended = true;
}

export function isVimeoOrigin(origin?: string | null): boolean {
  if (!origin) return false;
  try {
    const parsed = new URL(origin);
    const host = parsed.hostname.toLowerCase();
    return host === 'vimeo.com' || host.endsWith('.vimeo.com');
  } catch {
    return false;
  }
}

export function parseVimeoErrorMessage(
  rawData: unknown,
  origin?: string | null
): VimeoEmbedErrorInfo | null {
  if (origin !== undefined && !isVimeoOrigin(origin)) {
    return null;
  }

  let payload: unknown = rawData;
  if (typeof rawData === 'string') {
    const trimmed = rawData.trim();
    if (!trimmed.startsWith('{')) return null;
    try {
      payload = JSON.parse(trimmed);
    } catch {
      return null;
    }
  }

  if (!payload || typeof payload !== 'object') {
    return null;
  }

  const record = payload as {
    event?: unknown;
    data?: { name?: unknown; message?: unknown } | null;
  };
  if (record.event !== 'error') {
    return null;
  }

  const name =
    typeof record.data?.name === 'string' && record.data.name.trim()
      ? record.data.name.trim()
      : 'VimeoError';
  const message =
    typeof record.data?.message === 'string' ? record.data.message.trim() : '';

  return {
    name,
    message,
    isPrivacyError:
      name === 'PrivacyError' ||
      /privacy|confidentialit/i.test(`${name} ${message}`),
  };
}

export function deriveVimeoExternalUrl(
  embedOrShareUrl: string,
  fallbackExternalUrl?: string
): string {
  const explicit = (fallbackExternalUrl || '').trim();
  if (explicit) return explicit;

  const trimmed = (embedOrShareUrl || '').trim();
  if (!trimmed) return '';

  try {
    const parsed = new URL(trimmed);
    if (!parsed.hostname.toLowerCase().includes('vimeo.com')) {
      return trimmed;
    }
    const idMatch = parsed.pathname.match(/\/(?:video\/)?(\d+)/i);
    if (!idMatch) return trimmed;
    const videoId = idMatch[1];
    const hash = parsed.searchParams.get('h');
    return hash
      ? `https://vimeo.com/${videoId}/${hash}`
      : `https://vimeo.com/${videoId}`;
  } catch {
    return trimmed;
  }
}

suppressVimeoAutoListeners();
