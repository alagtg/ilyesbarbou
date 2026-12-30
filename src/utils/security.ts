const SAFE_LINK_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:']);
const SAFE_MEDIA_PROTOCOLS = new Set(['https:', 'http:']);
const CONTROL_CHAR_REGEX = /[\u0000-\u001F\u007F]/g;

function normalizeRawUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(CONTROL_CHAR_REGEX, '').trim();
}

function isRelativeSafePath(value: string): boolean {
  if (value.startsWith('//')) return false;
  return (
    value.startsWith('/') ||
    value.startsWith('./') ||
    value.startsWith('../') ||
    value.startsWith('#') ||
    value.startsWith('?')
  );
}

/**
 * Validates href destinations to prevent javascript:, vbscript:, data:, or
 * protocol-relative injection attacks across static and CMS-driven links.
 */
export function sanitizeSafeUrl(raw: unknown): string | null {
  const cleaned = normalizeRawUrl(raw);
  if (!cleaned) return null;

  if (isRelativeSafePath(cleaned)) {
    return cleaned;
  }

  try {
    const parsed = new URL(cleaned);
    if (!SAFE_LINK_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Validates image/video/iframe src URLs. Allows same-origin relative paths,
 * http(s) URLs, and strictly limited base64 raster data URIs (for inline LQIP placeholders).
 */
export function sanitizeMediaUrl(
  raw: unknown,
  options?: { allowDataImage?: boolean }
): string | null {
  const cleaned = normalizeRawUrl(raw);
  if (!cleaned) return null;

  if (isRelativeSafePath(cleaned)) {
    return cleaned;
  }

  if (
    options?.allowDataImage &&
    /^data:image\/(?:webp|png|jpeg|jpg|gif);base64,[A-Za-z0-9+/=]+$/i.test(cleaned)
  ) {
    return cleaned;
  }

  try {
    const parsed = new URL(cleaned);
    if (!SAFE_MEDIA_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

/**
 * Strips any unexpected HTML markup from plain-text labels and CMS snippets.
 */
export function stripUnsafeMarkup(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(CONTROL_CHAR_REGEX, '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '')
    .replace(/on[a-z]+\s*=/gi, '')
    .trim();
}
