const SHELL_CACHE = 'ib-portfolio-shell-v2';
const ASSETS_CACHE = 'ib-portfolio-assets-v2';
const MAX_RUNTIME_ASSETS = 280;

const PRECACHE_URLS = ['/', '/index.html'];

const BYPASS_HOST_PATTERNS = [
  'firestore.googleapis.com',
  'firebase.googleapis.com',
  'firebaseinstallations.googleapis.com',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com',
  'accounts.google.com',
  'apis.google.com',
  'player.vimeo.com',
  'vimeo.com',
  'youtube.com',
  'youtube-nocookie.com',
];

function isAllowedCacheUrl(url) {
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;

  for (const host of BYPASS_HOST_PATTERNS) {
    if (url.hostname === host || url.hostname.endsWith(`.${host}`)) {
      return false;
    }
  }

  const isSameOrigin = url.origin === self.location.origin;
  const isGoogleFonts =
    url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  return isSameOrigin || isGoogleFonts;
}

function shouldBypassRequest(request, url) {
  if (request.method !== 'GET') return true;
  return !isAllowedCacheUrl(url);
}

function isMediaAssetUrl(url, destination = '') {
  const isGoogleFonts =
    url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  const pathname = url.pathname.toLowerCase();
  const hasMediaExt = /\.(?:png|jpe?g|webp|gif|svg|avif|ico|woff2?|ttf|otf|eot)$/i.test(pathname);
  const isHashedBundle =
    pathname.startsWith('/assets/') &&
    /\.(?:js|mjs|css)$/i.test(pathname) &&
    /-[A-Za-z0-9_-]{6,}\./.test(pathname);
  return (
    isGoogleFonts ||
    isHashedBundle ||
    destination === 'image' ||
    destination === 'font' ||
    hasMediaExt ||
    pathname.startsWith('/assets/aistudio/') ||
    pathname.startsWith('/assets/overviews/') ||
    pathname.startsWith('/assets/portfolio/') ||
    pathname.startsWith('/assets/cases/') ||
    pathname.startsWith('/assets/press/')
  );
}

async function trimAssetCache(cache) {
  try {
    const keys = await cache.keys();
    if (keys.length > MAX_RUNTIME_ASSETS) {
      const overflow = keys.length - MAX_RUNTIME_ASSETS;
      await Promise.all(keys.slice(0, overflow).map((req) => cache.delete(req)));
    }
  } catch {
    // Ignore quota trimming failures
  }
}

async function matchFromCache(cache, request, fallbackShellUrls = []) {
  const exact = await cache.match(request, { ignoreVary: true });
  if (exact) return exact;

  const byUrl = await cache.match(request.url, { ignoreVary: true });
  if (byUrl) return byUrl;

  const globalExact = await caches.match(request, { ignoreVary: true });
  if (globalExact) return globalExact;

  const globalByUrl = await caches.match(request.url, { ignoreVary: true });
  if (globalByUrl) return globalByUrl;

  const byIgnoreSearch = await cache.match(request, { ignoreVary: true, ignoreSearch: true });
  if (byIgnoreSearch) return byIgnoreSearch;

  const globalIgnoreSearch = await caches.match(request, { ignoreVary: true, ignoreSearch: true });
  if (globalIgnoreSearch) return globalIgnoreSearch;

  for (const url of fallbackShellUrls) {
    const fallback =
      (await cache.match(url, { ignoreVary: true })) ||
      (await caches.match(url, { ignoreVary: true }));
    if (fallback) return fallback;
  }

  return null;
}

async function networkFirst(request, cacheName, fallbackShellUrls = []) {
  const cache = await caches.open(cacheName);
  try {
    const networkResponse = await fetch(request);
    if (
      networkResponse &&
      ((networkResponse.ok && networkResponse.status !== 206) || networkResponse.type === 'opaque')
    ) {
      cache.put(request, networkResponse.clone()).catch(() => {});
    }
    return networkResponse;
  } catch {
    const cached = await matchFromCache(cache, request, fallbackShellUrls);
    if (cached) return cached;

    const reqUrl = new URL(request.url);
    if (reqUrl.pathname === '/@vite/client' || reqUrl.pathname.startsWith('/@react-refresh')) {
      return new Response('', {
        status: 200,
        headers: { 'Content-Type': 'application/javascript' },
      });
    }

    return new Response('', { status: 503, statusText: 'Offline' });
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await matchFromCache(cache, request);

  const networkPromise = fetch(request)
    .then(async (response) => {
      if (response && ((response.ok && response.status !== 206) || response.type === 'opaque')) {
        await cache.put(request, response.clone()).catch(() => {});
        await trimAssetCache(cache);
      }
      return response;
    })
    .catch(() => null);

  if (cached) {
    return cached;
  }

  const networkResponse = await networkPromise;
  if (networkResponse) {
    return networkResponse;
  }

  if (request.destination === 'image') {
    const svgFallback =
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><rect width="800" height="450" fill="#181b20"/><rect x="20" y="20" width="760" height="410" rx="10" fill="none" stroke="#2f343b" stroke-width="2"/><text x="400" y="230" text-anchor="middle" fill="#6f7782" font-family="system-ui,sans-serif" font-size="13" letter-spacing="2">OFFLINE CACHE</text></svg>';
    return new Response(svgFallback, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  return new Response('', { status: 503, statusText: 'Offline' });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      await Promise.all(
        PRECACHE_URLS.map(async (url) => {
          try {
            const response = await fetch(url, { cache: 'reload' });
            if (response.ok) {
              await cache.put(url, response);
            }
          } catch {
            // Skip missing optional URLs without failing install
          }
        })
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([SHELL_CACHE, ASSETS_CACHE]);
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('ib-portfolio-') && !keep.has(key))
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'WARM_SHELL_URLS' || !Array.isArray(data.urls)) {
    return;
  }

  event.waitUntil(
    (async () => {
      const [shellCache, assetsCache] = await Promise.all([
        caches.open(SHELL_CACHE),
        caches.open(ASSETS_CACHE),
      ]);
      const uniqueUrls = Array.from(new Set(data.urls)).slice(0, 260);

      await Promise.all(
        uniqueUrls.map(async (rawUrl) => {
          if (typeof rawUrl !== 'string') return;
          try {
            const parsed = new URL(rawUrl, self.location.origin);
            if (!isAllowedCacheUrl(parsed)) return;

            const isMedia = isMediaAssetUrl(parsed);
            const targetCache = isMedia ? assetsCache : shellCache;
            const existing = await targetCache.match(parsed.href, { ignoreVary: true });
            if (existing) return;

            let response;
            try {
              response = await fetch(parsed.href, {
                cache: parsed.origin === self.location.origin ? 'force-cache' : 'default',
                credentials: parsed.origin === self.location.origin ? 'same-origin' : 'omit',
              });
            } catch {
              response = await fetch(parsed.href, { mode: 'no-cors' });
            }

            if (
              response &&
              ((response.ok && response.status !== 206) || response.type === 'opaque')
            ) {
              await targetCache.put(parsed.href, response);
              if (isMedia) {
                await trimAssetCache(targetCache);
              }
            }
          } catch {
            // Ignore uncacheable individual URLs
          }
        })
      );
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (shouldBypassRequest(request, url)) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, SHELL_CACHE, ['/', '/index.html']));
    return;
  }

  if (isMediaAssetUrl(url, request.destination)) {
    event.respondWith(staleWhileRevalidate(request, ASSETS_CACHE));
    return;
  }

  event.respondWith(networkFirst(request, SHELL_CACHE));
});
