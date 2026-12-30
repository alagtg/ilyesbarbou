/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  CirclePlay,
  FileText,
  Film,
  FolderOpen,
  Handshake,
  Home,
  Layers,
  Mail,
  Shirt,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BackButtonWithProgressRing } from './components/BackButtonWithProgressRing';
import { CaseFileModal } from './components/CaseFileModal';
import { CustomCursor } from './components/CustomCursor';
import { LanguageToggle } from './components/LanguageToggle';
import { NavSectionPreview } from './components/NavSectionPreview';
import { NleTimelineSection } from './components/NleTimelineSection';
import { ScrollProgressBar, useWindowScrollProgress } from './components/ScrollProgressBar';
import {
  SectionLoadingSpinner,
  SectionPendingSignal,
  useDelayedSectionSpinner,
} from './components/SectionLoadingSpinner';
import { SectionSkeletonFallback } from './components/SkeletonLoaders';
import { DesktopLegalFooter, LegalDocumentModal } from './components/LegalFooterModal';
import { useLanguage } from './context/LanguageContext';
import { usePortfolioContent } from './context/PortfolioContentContext';

const CaseFilesSection = lazy(() =>
  import('./components/CaseFilesSection').then((m) => ({ default: m.CaseFilesSection }))
);
const CinemaFilmographySection = lazy(() =>
  import('./components/CinemaFilmographySection').then((m) => ({
    default: m.CinemaFilmographySection,
  }))
);
const ClosedDesktopView = lazy(() =>
  import('./components/ClosedDesktopView').then((m) => ({ default: m.ClosedDesktopView }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const FilmographySection = lazy(() =>
  import('./components/FilmographySection').then((m) => ({ default: m.FilmographySection }))
);
const MerchClientsSection = lazy(() =>
  import('./components/MerchClientsSection').then((m) => ({ default: m.MerchClientsSection }))
);
const MobilePhotographySection = lazy(() =>
  import('./components/MobilePhotographySection').then((m) => ({
    default: m.MobilePhotographySection,
  }))
);
const ResumeSkillsSection = lazy(() =>
  import('./components/ResumeSkillsSection').then((m) => ({ default: m.ResumeSkillsSection }))
);
const SecretAdminSection = lazy(() =>
  import('./components/SecretAdminSection').then((m) => ({ default: m.SecretAdminSection }))
);
const SecretPressSection = lazy(() =>
  import('./components/SecretPressSection').then((m) => ({ default: m.SecretPressSection }))
);
import { translateSectionLabel } from './utils/i18n';
import {
  findSecretPressArchiveByHash,
  getNavPreviewAlignment,
  getPageTransitionVariants,
  getSectionNavigationDirection,
  resolveSecretAdminRoute,
  shouldBlockImageContextMenu,
  shouldBlockImageDrag,
  shouldInsertNavSeparator,
  shouldPreventPhotoDownloadShortcut,
  type LegalDocumentId,
  type NavTabGroup,
  type PageTransitionDirection,
  type PortfolioSection,
} from './utils/timecode';
import {
  buildCanonicalUrl,
  buildSectionPath,
  getRouteSeoMeta,
  isKnownSpaRoute,
  normalizeCleanPathname,
  resolvePressSlugFromPath,
  resolveSectionFromLocation,
} from './utils/routing';
import { MOBILE_NAV_SPRING, SHARED_PILL_SPRING } from './utils/motionPresets';

const SECTION_TABS: Array<{
  id: Exclude<PortfolioSection, 'home'>;
  label: string;
  group: NavTabGroup;
}> = [
  { id: 'portfolio', label: 'Portfolio', group: 'work' },
  { id: 'filmography', label: 'Filmography', group: 'work' },
  { id: 'overviews', label: 'Projects Overviews', group: 'work' },
  { id: 'resume', label: 'Resume', group: 'profile' },
  { id: 'mobile-photography', label: 'Mobile photography', group: 'profile' },
  { id: 'lass-se', label: 'Lass SE', group: 'profile' },
  { id: 'features', label: 'Features', group: 'profile' },
  { id: 'clients', label: 'Clients', group: 'profile' },
  { id: 'contact', label: 'Contact', group: 'contact' },
];

const SECTION_ICONS: Record<
  Exclude<PortfolioSection, 'home'>,
  React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
> = {
  portfolio: CirclePlay,
  filmography: Film,
  overviews: FolderOpen,
  resume: FileText,
  'mobile-photography': Camera,
  'lass-se': Shirt,
  features: Layers,
  clients: Handshake,
  contact: Mail,
};

const SECTION_TAB_GROUPS: NavTabGroup[] = SECTION_TABS.map((t) => t.group);

function TopBufferProgressBar() {
  const prefersReduced = useReducedMotion();
  const [done, setDone] = useState(false);

  return (
    <div
      aria-hidden="true"
      data-testid="top-load-progress"
      className={`pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] overflow-hidden transition-opacity duration-500 ${
        done ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <motion.div
        initial={{ scaleX: prefersReduced ? 1 : 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: prefersReduced ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] }}
        onAnimationComplete={() => setDone(true)}
        style={{ transformOrigin: 'left center' }}
        className="h-full w-full bg-[#ba956e]"
      />
    </div>
  );
}

export default function App() {
  const prefersReduced = Boolean(useReducedMotion());
  const { language, copy } = useLanguage();
  const {
    content: { caseStudies, pressArchives },
  } = usePortfolioContent();
  const pressArchivesRef = useRef(pressArchives);
  pressArchivesRef.current = pressArchives;

  const [isSecretAdmin, setIsSecretAdmin] = useState<boolean>(() =>
    resolveSecretAdminRoute(window.location)
  );
  const [activeSection, setActiveSection] = useState<PortfolioSection>(() =>
    resolveSectionFromLocation(window.location)
  );
  const [activeSecretPressSlug, setActiveSecretPressSlug] = useState<string | null>(() => {
    if (resolveSecretAdminRoute(window.location)) return null;
    return (
      resolvePressSlugFromPath(window.location.pathname) ??
      findSecretPressArchiveByHash(window.location.hash, pressArchives)?.slug ??
      null
    );
  });
  const prevSectionRef = useRef<PortfolioSection>(activeSection);
  const wasSecretPressRef = useRef<boolean>(Boolean(activeSecretPressSlug));
  const [navDirection, setNavDirection] = useState<PageTransitionDirection>(1);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocumentId | null>(null);
  const [isWorkspaceClosed, setIsWorkspaceClosed] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<Exclude<PortfolioSection, 'home'> | null>(null);
  const [sectionPending, setSectionPending] = useState(false);
  const showSectionSpinner = useDelayedSectionSpinner(
    sectionPending,
    `${isSecretAdmin ? 'admin' : activeSecretPressSlug ?? activeSection}`
  );
  const hoverTimerRef = useRef<number | null>(null);

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const scheduleTabPreview = useCallback(
    (tabId: Exclude<PortfolioSection, 'home'>) => {
      clearHoverTimer();
      hoverTimerRef.current = window.setTimeout(() => {
        setHoveredTab(tabId);
      }, 60);
    },
    [clearHoverTimer]
  );

  const dismissTabPreview = useCallback(() => {
    clearHoverTimer();
    setHoveredTab(null);
  }, [clearHoverTimer]);

  useEffect(() => clearHoverTimer, [clearHoverTimer]);

  const applySectionTransition = useCallback((nextSection: PortfolioSection) => {
    const prevSection = prevSectionRef.current;
    if (wasSecretPressRef.current) {
      wasSecretPressRef.current = false;
      setNavDirection(-1);
      prevSectionRef.current = nextSection;
    } else if (prevSection !== nextSection) {
      setNavDirection(getSectionNavigationDirection(prevSection, nextSection));
      prevSectionRef.current = nextSection;
    }
    setActiveSection(nextSection);
  }, []);

  const navigateTo = useCallback(
    (section: PortfolioSection) => {
      dismissTabPreview();
      setIsWorkspaceClosed(false);
      setIsSecretAdmin(false);
      setActiveSecretPressSlug(null);
      applySectionTransition(section);
      setActiveCaseId(null);
      setActiveLegalDoc(null);
      const nextPath = buildSectionPath(section);
      const targetUrl = `${nextPath}${window.location.search}`;
      if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [applySectionTransition, dismissTabPreview]
  );

  const openProjectOverview = useCallback(
    (caseStudyId: string) => {
      if (!caseStudies.some((cs) => cs.id === caseStudyId)) return;
      dismissTabPreview();
      setIsWorkspaceClosed(false);
      setIsSecretAdmin(false);
      setActiveSecretPressSlug(null);
      applySectionTransition('overviews');
      setActiveLegalDoc(null);
      setActiveCaseId(caseStudyId);
      const targetUrl = `/overviews${window.location.search}`;
      if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [applySectionTransition, caseStudies, dismissTabPreview]
  );

  const openSecretPress = useCallback(
    (slug: string) => {
      const archive = pressArchives[slug];
      if (!archive) return;
      dismissTabPreview();
      setIsWorkspaceClosed(false);
      setIsSecretAdmin(false);
      setActiveCaseId(null);
      setActiveLegalDoc(null);
      setNavDirection(1);
      wasSecretPressRef.current = true;
      setActiveSecretPressSlug(slug);
      const nextPath = `/${slug}-press`;
      if (`${window.location.pathname}${window.location.hash}` !== nextPath) {
        window.history.pushState(null, '', `${nextPath}${window.location.search}`);
      }
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    },
    [dismissTabPreview, prefersReduced, pressArchives]
  );

  // Upgrade legacy #hash links to clean URLs and redirect unknown paths to "/"
  useEffect(() => {
    if (resolveSecretAdminRoute(window.location)) {
      if (window.location.hash) {
        window.history.replaceState(null, '', `/il_lass_admin${window.location.search}`);
      }
      return;
    }

    const fromPressPath = resolvePressSlugFromPath(window.location.pathname);
    const fromPressHash = findSecretPressArchiveByHash(window.location.hash, pressArchivesRef.current);
    if (fromPressHash && !fromPressPath) {
      window.history.replaceState(null, '', `/${fromPressHash.slug}-press${window.location.search}`);
      return;
    }

    if (window.location.hash) {
      const resolved = resolveSectionFromLocation(window.location);
      const cleanUrl = `${buildSectionPath(resolved)}${window.location.search}`;
      window.history.replaceState(null, '', cleanUrl);
      return;
    }

    const cleanPath = normalizeCleanPathname(window.location.pathname);
    if (!isKnownSpaRoute(cleanPath)) {
      window.history.replaceState(null, '', `/${window.location.search}`);
      setActiveSection('home');
    }
  }, []);

  // Dynamically keep <title>, <link rel="canonical">, and OpenGraph URL/metadata synced per clean route
  useEffect(() => {
    if (isSecretAdmin) {
      document.title = 'Studio Content Control | Ilyes Barbou';
      return;
    }
    const currentPath = activeSecretPressSlug
      ? `/${activeSecretPressSlug}-press`
      : buildSectionPath(activeSection);
    const meta = getRouteSeoMeta(currentPath);
    const canonicalUrl = buildCanonicalUrl(currentPath);
    document.title = meta.title;

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
  }, [activeSection, activeSecretPressSlug, isSecretAdmin]);

  useEffect(() => {
    const syncSectionFromLocation = () => {
      dismissTabPreview();
      setIsWorkspaceClosed(false);
      if (resolveSecretAdminRoute(window.location)) {
        setIsSecretAdmin(true);
        setActiveSecretPressSlug(null);
        setActiveCaseId(null);
        setActiveLegalDoc(null);
        return;
      }

      setIsSecretAdmin(false);
      const pressSlug =
        resolvePressSlugFromPath(window.location.pathname) ??
        findSecretPressArchiveByHash(window.location.hash, pressArchivesRef.current)?.slug ??
        null;
      if (pressSlug && pressArchivesRef.current[pressSlug]) {
        setNavDirection(1);
        wasSecretPressRef.current = true;
        setActiveSecretPressSlug(pressSlug);
      } else {
        setActiveSecretPressSlug(null);
        const cleanPath = normalizeCleanPathname(window.location.pathname);
        if (!window.location.hash && !isKnownSpaRoute(cleanPath)) {
          window.history.replaceState(null, '', `/${window.location.search}`);
          applySectionTransition('home');
        } else {
          applySectionTransition(resolveSectionFromLocation(window.location));
        }
      }
      setActiveCaseId(null);
      setActiveLegalDoc(null);
    };
    window.addEventListener('hashchange', syncSectionFromLocation);
    window.addEventListener('popstate', syncSectionFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncSectionFromLocation);
      window.removeEventListener('popstate', syncSectionFromLocation);
    };
  }, [applySectionTransition, dismissTabPreview]);

  useEffect(() => {
    const PROTECTED_MEDIA_SELECTOR =
      '[data-protected-photo], [data-photo-shield], [data-testid="photo-lightbox"], [data-testid="photography-album-list"], [data-testid="photography-gallery-grid"], [data-cursor="media"], img, picture';

    const inspectTarget = (
      target: EventTarget | null,
      clientX?: number,
      clientY?: number
    ) => {
      const element = target instanceof Element ? target : null;
      const isProtectedContainer = Boolean(element?.closest(PROTECTED_MEDIA_SELECTOR));
      let hasUnderlyingImage = false;
      if (
        typeof clientX === 'number' &&
        typeof clientY === 'number' &&
        typeof document.elementsFromPoint === 'function'
      ) {
        hasUnderlyingImage = document
          .elementsFromPoint(clientX, clientY)
          .some(
            (node) =>
              node.tagName === 'IMG' ||
              node.tagName === 'PICTURE' ||
              node.hasAttribute('data-protected-photo') ||
              node.hasAttribute('data-photo-shield')
          );
      }
      return {
        targetTagName: element?.tagName ?? null,
        isProtectedContainer,
        hasUnderlyingImage,
      };
    };

    const handleContextMenu = (event: MouseEvent) => {
      if (
        shouldBlockImageContextMenu(
          inspectTarget(event.target, event.clientX, event.clientY)
        )
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    const handleDragStart = (event: DragEvent) => {
      if (
        shouldBlockImageDrag(
          inspectTarget(event.target, event.clientX, event.clientY)
        )
      ) {
        event.preventDefault();
      }
    };

    const handleSelectStart = (event: Event) => {
      const target =
        event.target instanceof Element
          ? event.target
          : event.target instanceof Node
            ? event.target.parentElement
            : null;
      if (target?.closest(PROTECTED_MEDIA_SELECTOR)) {
        event.preventDefault();
      }
    };

    const handleCopy = (event: ClipboardEvent) => {
      const selection = window.getSelection();
      const anchorEl =
        selection?.anchorNode instanceof Element
          ? selection.anchorNode
          : selection?.anchorNode?.parentElement ?? null;
      const targetEl = event.target instanceof Element ? event.target : null;
      if (
        targetEl?.closest(PROTECTED_MEDIA_SELECTOR) ||
        anchorEl?.closest(PROTECTED_MEDIA_SELECTOR)
      ) {
        event.preventDefault();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const activeEl = document.activeElement instanceof Element ? document.activeElement : null;
      const isEditableTarget = Boolean(
        activeEl &&
          (activeEl.tagName === 'INPUT' ||
            activeEl.tagName === 'TEXTAREA' ||
            activeEl.tagName === 'SELECT' ||
            (activeEl as HTMLElement).isContentEditable)
      );
      const selection = window.getSelection();
      const anchorEl =
        selection?.anchorNode instanceof Element
          ? selection.anchorNode
          : selection?.anchorNode?.parentElement ?? null;
      const isProtectedSelection = Boolean(
        activeEl?.closest(PROTECTED_MEDIA_SELECTOR) ||
          anchorEl?.closest(PROTECTED_MEDIA_SELECTOR) ||
          document.querySelector('[data-testid="photo-lightbox"]')
      );

      if (
        shouldPreventPhotoDownloadShortcut({
          key: event.key,
          ctrlKey: event.ctrlKey,
          metaKey: event.metaKey,
          shiftKey: event.shiftKey,
          altKey: event.altKey,
          isEditableTarget,
          isProtectedSelection,
        })
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu, { capture: true });
    document.addEventListener('dragstart', handleDragStart, { capture: true });
    document.addEventListener('selectstart', handleSelectStart, { capture: true });
    document.addEventListener('copy', handleCopy, { capture: true });
    document.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, { capture: true });
      document.removeEventListener('dragstart', handleDragStart, { capture: true });
      document.removeEventListener('selectstart', handleSelectStart, { capture: true });
      document.removeEventListener('copy', handleCopy, { capture: true });
      document.removeEventListener('keydown', handleKeyDown, { capture: true });
    };
  }, []);

  const activeCase = useMemo(
    () => caseStudies.find((cs) => cs.id === activeCaseId) ?? null,
    [caseStudies, activeCaseId]
  );

  const sectionScrollProgress = useWindowScrollProgress(
    !isSecretAdmin && activeSection !== 'home' && !activeCase,
    activeSection
  );

  const pageTransitionVariants = useMemo(
    () => getPageTransitionVariants(prefersReduced),
    [prefersReduced]
  );

  const scrollTopOnExitComplete = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div
      className={`min-h-[100dvh] overflow-x-clip text-[#f4f5f6] ${
        activeSection === 'home' && isWorkspaceClosed ? 'bg-black' : 'bg-[#212428]'
      }`}
    >
      <AnimatePresence
        mode="wait"
        initial={false}
        custom={navDirection}
        onExitComplete={scrollTopOnExitComplete}
      >
        {isSecretAdmin ? (
          <motion.div
            key="section-shell-secret-admin"
            data-testid="page-transition-secret-admin"
            custom={navDirection}
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="min-h-screen bg-[#121417]"
          >
            <Suspense fallback={<SectionPendingSignal onPendingChange={setSectionPending} />}>
              <SecretAdminSection onExitAdmin={() => navigateTo('home')} />
            </Suspense>
          </motion.div>
        ) : activeSecretPressSlug && pressArchives[activeSecretPressSlug] ? (
          <motion.div
            key={`section-shell-press-${activeSecretPressSlug}`}
            data-testid="page-transition-secret-press"
            custom={navDirection}
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex min-h-screen flex-col bg-[#212428]"
          >
            <Suspense fallback={<SectionPendingSignal onPendingChange={setSectionPending} />}>
              <SecretPressSection
                archive={pressArchives[activeSecretPressSlug]}
                onBackToPortfolio={() => navigateTo('portfolio')}
              />
            </Suspense>
            <DesktopLegalFooter onOpenLegal={setActiveLegalDoc} />
          </motion.div>
        ) : activeSection === 'home' ? (
          <motion.div
            key="section-shell-home"
            data-testid="page-transition-home"
            custom={navDirection}
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="min-h-[100dvh]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isWorkspaceClosed ? (
                <Suspense
                  key="closed-desktop"
                  fallback={<SectionPendingSignal onPendingChange={setSectionPending} />}
                >
                  <ClosedDesktopView
                    onOpenSection={navigateTo}
                    onOpenPortfolio={() => setIsWorkspaceClosed(false)}
                  />
                </Suspense>
              ) : (
                <motion.div
                  key="open-nle-workspace"
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="min-h-[100dvh] bg-[#212428]"
                >
                  <TopBufferProgressBar />
                  <main>
                    <NleTimelineSection
                      onNavigate={navigateTo}
                      onCloseWorkspace={() => setIsWorkspaceClosed(true)}
                    />
                  </main>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="section-shell-pages"
            custom={navDirection}
            variants={pageTransitionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex min-h-screen flex-col bg-[#212428]"
          >
            <ScrollProgressBar
              ratio={sectionScrollProgress.ratio}
              percentage={sectionScrollProgress.percentage}
              visible={sectionScrollProgress.isScrollable}
              placement="fixed-top"
              ariaLabel={copy.header.scrollProgressAria}
              testId="section-scroll-progress"
            />
            <header
              data-testid="mobile-top-header"
              className="sticky top-0 z-40 flex items-center justify-between gap-2 border-b border-[#2f343b] bg-[#1a1d21]/95 px-4 py-2 backdrop-blur-md sm:px-6 lg:hidden"
            >
              <BackButtonWithProgressRing
                loadKey={activeSection}
                onClick={() => navigateTo('home')}
              />
              <div className="flex items-center gap-1.5">
                <LanguageToggle compact />
              </div>
            </header>
            <div
              data-testid="desktop-top-header"
              className="hidden sticky top-0 z-40 border-b border-[#2f343b] bg-[#1a1d21]/95 backdrop-blur-md lg:block"
            >
              <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-3 py-3 xl:gap-3 xl:px-8">
                <BackButtonWithProgressRing
                  loadKey={activeSection}
                  onClick={() => navigateTo('home')}
                />

                {/* Desktop PC horizontal navigation tabs */}
                <nav
                  aria-label={copy.nav.desktopNavAria}
                  onPointerLeave={dismissTabPreview}
                  className="hidden min-w-0 flex-nowrap items-center gap-0.5 xl:gap-1 lg:flex"
                >
                  {SECTION_TABS.map((tab, idx) => {
                    const isCurrent = activeSection === tab.id;
                    const isPreviewVisible = hoveredTab === tab.id;
                    const alignment = getNavPreviewAlignment(idx, SECTION_TABS.length);
                    const showSeparator = shouldInsertNavSeparator(SECTION_TAB_GROUPS, idx);
                    const tabLabel = translateSectionLabel(tab.id, language);
                    return (
                      <React.Fragment key={tab.id}>
                        {showSeparator && (
                          <span
                            aria-hidden="true"
                            data-testid="nav-group-separator"
                            className="mx-px hidden h-3.5 w-px shrink-0 bg-[#323842] xl:mx-1 xl:h-4 sm:inline-block"
                          />
                        )}
                        <div
                          className="relative shrink-0"
                          onPointerEnter={(e) => {
                            if (e.pointerType !== 'touch') scheduleTabPreview(tab.id);
                          }}
                          onPointerLeave={dismissTabPreview}
                        >
                          <button
                            type="button"
                            onClick={() => navigateTo(tab.id)}
                            onFocus={(e) => {
                              if (e.currentTarget.matches(':focus-visible')) {
                                setHoveredTab(tab.id);
                              }
                            }}
                            onBlur={dismissTabPreview}
                            aria-current={isCurrent ? 'page' : undefined}
                            className={`relative rounded-md px-1.5 py-1.5 text-[10.5px] font-semibold whitespace-nowrap shrink-0 transition-colors xl:px-2.5 xl:text-xs ${
                              isCurrent
                                ? 'text-[#121417]'
                                : 'text-[#c4cfde] hover:bg-[#2a2e35] hover:text-white'
                            }`}
                          >
                            {isCurrent && (
                              <motion.span
                                layoutId="desktop-top-nav-active-pill"
                                transition={prefersReduced ? { duration: 0 } : SHARED_PILL_SPRING}
                                aria-hidden={true}
                                className="absolute inset-0 -z-10 rounded-md bg-[#ba956e]"
                              />
                            )}
                            {tabLabel}
                          </button>

                          <AnimatePresence>
                            {isPreviewVisible && (
                              <NavSectionPreview
                                section={tab.id}
                                alignment={alignment}
                                prefersReduced={prefersReduced}
                              />
                            )}
                          </AnimatePresence>
                        </div>
                      </React.Fragment>
                    );
                  })}
                </nav>

                <div className="flex shrink-0 items-center gap-1.5 xl:gap-2">
                  <LanguageToggle />
                </div>
              </div>
            </div>

            <main
              data-testid="section-content-container"
              data-nav-direction={navDirection > 0 ? 'forward' : 'backward'}
              className="relative flex-1 overflow-x-clip"
            >
              <SectionLoadingSpinner visible={showSectionSpinner} />
              <AnimatePresence
                mode="popLayout"
                initial={false}
                custom={navDirection}
              >
                <motion.div
                  key={activeSection}
                  data-testid={`page-transition-${activeSection}`}
                  custom={navDirection}
                  variants={pageTransitionVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="w-full"
                >
                  <Suspense
                    fallback={
                      <SectionSkeletonFallback
                        section={activeSection}
                        onPendingChange={setSectionPending}
                      />
                    }
                  >
                    {activeSection === 'portfolio' && (
                      <FilmographySection
                        onOpenContact={() => navigateTo('contact')}
                        onOpenProjectOverview={openProjectOverview}
                        onOpenPressMedia={openSecretPress}
                      />
                    )}
                    {activeSection === 'filmography' && <CinemaFilmographySection />}
                    {activeSection === 'overviews' && (
                      <CaseFilesSection onOpenCase={setActiveCaseId} />
                    )}
                    {activeSection === 'resume' && <ResumeSkillsSection mode="resume" />}
                    {activeSection === 'mobile-photography' && <MobilePhotographySection />}
                    {activeSection === 'lass-se' && <MerchClientsSection mode="lass-se" />}
                    {activeSection === 'features' && <ResumeSkillsSection mode="features" />}
                    {activeSection === 'clients' && <MerchClientsSection mode="clients" />}
                    {activeSection === 'contact' && <ContactSection />}
                  </Suspense>
                </motion.div>
              </AnimatePresence>
            </main>

            <DesktopLegalFooter onOpenLegal={setActiveLegalDoc} />

            {/* Mobile & Tablet persistent bottom icon navigation (Home + 9 sections) */}
            <motion.nav
              aria-label={copy.nav.mobileNavAria}
              data-testid="mobile-bottom-nav"
              initial={prefersReduced ? false : { y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={prefersReduced ? { duration: 0 } : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#2f343b] bg-[#16191d]/95 backdrop-blur-md lg:hidden"
            >
              <div className="mx-auto grid max-w-[680px] grid-cols-10 items-center gap-0.5 px-1.5 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] sm:gap-1 sm:px-2">
                <motion.button
                  type="button"
                  whileTap={prefersReduced ? undefined : { scale: 0.9 }}
                  onClick={() => navigateTo('home')}
                  aria-label={copy.nav.homeLabel}
                  title={copy.nav.homeLabel}
                  data-testid="mobile-bottom-nav-home"
                  className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-[#2f343b] bg-[#1c1f23] text-[#ba956e] transition-colors hover:border-[#ba956e] hover:bg-[#ba956e]/15 focus-visible:outline-2 focus-visible:outline-[#ba956e]"
                >
                  <Home className="h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5" aria-hidden={true} />
                </motion.button>
                {SECTION_TABS.map((tab) => {
                  const isCurrent = activeSection === tab.id;
                  const Icon = SECTION_ICONS[tab.id];
                  const tabLabel = translateSectionLabel(tab.id, language);
                  return (
                    <motion.button
                      key={tab.id}
                      type="button"
                      whileTap={prefersReduced ? undefined : { scale: 0.9 }}
                      onClick={() => navigateTo(tab.id)}
                      aria-label={tabLabel}
                      title={tabLabel}
                      aria-current={isCurrent ? 'page' : undefined}
                      data-testid={`mobile-bottom-nav-${tab.id}`}
                      className={`relative inline-flex h-11 w-full items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#ba956e] ${
                        isCurrent
                          ? 'text-[#121417]'
                          : 'text-[#9da5b1] hover:bg-[#2a2e35] hover:text-white'
                      }`}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId="mobile-bottom-nav-active-pill"
                          transition={prefersReduced ? { duration: 0 } : MOBILE_NAV_SPRING}
                          aria-hidden={true}
                          className="absolute inset-0 rounded-lg bg-[#ba956e] shadow-[0_4px_14px_-4px_rgba(186,149,110,0.65)]"
                        />
                      )}
                      <motion.span
                        animate={
                          prefersReduced
                            ? undefined
                            : isCurrent
                              ? { y: -1, scale: 1.08 }
                              : { y: 0, scale: 1 }
                        }
                        transition={prefersReduced ? { duration: 0 } : MOBILE_NAV_SPRING}
                        className="relative z-10 inline-flex items-center justify-center"
                      >
                        <Icon className="h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5" aria-hidden={true} />
                      </motion.span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      <CaseFileModal caseStudy={activeCase} onClose={() => setActiveCaseId(null)} />
      <LegalDocumentModal docId={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />
      <CustomCursor />
    </div>
  );
}

