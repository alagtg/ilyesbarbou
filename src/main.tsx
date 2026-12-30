import './utils/vimeoSetup';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ErrorBoundary} from './components/ErrorBoundary.tsx';
import {LanguageProvider} from './context/LanguageContext.tsx';
import {PortfolioContentProvider} from './context/PortfolioContentContext.tsx';
import './index.css';

function collectLoadedShellUrls(): string[] {
  const urls = new Set<string>(['/', '/index.html']);
  if (typeof window === 'undefined') {
    return Array.from(urls);
  }

  const isCacheableHref = (rawUrl: string) =>
    rawUrl.startsWith(window.location.origin) ||
    rawUrl.startsWith('https://fonts.googleapis.com') ||
    rawUrl.startsWith('https://fonts.gstatic.com');

  try {
    document
      .querySelectorAll<HTMLScriptElement | HTMLLinkElement>('script[src], link[href]')
      .forEach((el) => {
        const raw = el instanceof HTMLScriptElement ? el.src : el.href;
        if (raw && isCacheableHref(raw)) {
          urls.add(raw);
        }
      });

    if (typeof performance !== 'undefined') {
      const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      for (const entry of entries) {
        if (
          (entry.initiatorType === 'script' ||
            entry.initiatorType === 'link' ||
            entry.initiatorType === 'css' ||
            entry.initiatorType === 'font' ||
            entry.initiatorType === 'img' ||
            entry.initiatorType === 'other') &&
          isCacheableHref(entry.name)
        ) {
          urls.add(entry.name);
        }
      }
    }
  } catch {
    // Ignore performance/DOM access errors
  }
  return Array.from(urls);
}

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  void (async () => {
    try {
      const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
      const activeReg = await navigator.serviceWorker.ready;
      const warmShell = () => {
        const worker = navigator.serviceWorker.controller ?? activeReg.active ?? reg.active;
        worker?.postMessage({
          type: 'WARM_SHELL_URLS',
          urls: collectLoadedShellUrls(),
        });
      };
      warmShell();
      window.addEventListener('load', warmShell, { once: true });
      window.setTimeout(warmShell, 1200);
    } catch {
      // Ignore service worker registration errors in restricted contexts
    }
  })();
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <LanguageProvider>
      <PortfolioContentProvider>
        <App />
      </PortfolioContentProvider>
    </LanguageProvider>
  </ErrorBoundary>
);
