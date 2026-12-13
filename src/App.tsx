import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { ReactLenis, type LenisRef } from 'lenis/react';
import { Header } from './components/layout/Header';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { ConsentBanner } from './components/layout/ConsentBanner';
import { Toast } from './components/canvas/Toast';
import { HeroSection } from './components/landing/HeroSection';
import { StatsCards } from './components/landing/StatsCards';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import ClickSpark from './components/ui/ClickSpark';
import { useStudioStore } from './store/useStudioStore';
import { gsap, prefersReducedMotion, useLenisSync } from './lib/motion';
import { ROUTE_SEO } from './seo/routes';
import type { ActiveTab } from './types';

const IconCatalogSection = lazy(() =>
  import('./components/landing/IconCatalogSection').then((m) => ({
    default: m.IconCatalogSection,
  }))
);
const FeatureBento = lazy(() =>
  import('./components/landing/FeatureBento').then((m) => ({
    default: m.FeatureBento,
  }))
);
const QuickIntegration = lazy(() =>
  import('./components/landing/QuickIntegration').then((m) => ({
    default: m.QuickIntegration,
  }))
);
const Footer = lazy(() =>
  import('./components/layout/Footer').then((m) => ({
    default: m.Footer,
  }))
);
const DocsPage = lazy(() =>
  import('./components/pages/DocsPage').then((m) => ({ default: m.DocsPage }))
);
const ReleaseCatalogPage = lazy(() =>
  import('./components/pages/ReleaseCatalogPage').then((m) => ({
    default: m.ReleaseCatalogPage,
  }))
);
const FaqPage = lazy(() =>
  import('./components/pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const ContributePage = lazy(() =>
  import('./components/pages/ContributePage').then((m) => ({
    default: m.ContributePage,
  }))
);
const IconTray = lazy(() =>
  import('./components/tray/IconTray').then((m) => ({ default: m.IconTray }))
);
const CustomSvgModal = lazy(() =>
  import('./components/modal/CustomSvgModal').then((m) => ({
    default: m.CustomSvgModal,
  }))
);
const IconDetailModal = lazy(() =>
  import('./components/modal/IconDetailModal').then((m) => ({
    default: m.IconDetailModal,
  }))
);
const ShortcutsModal = lazy(() =>
  import('./components/modal/ShortcutsModal').then((m) => ({
    default: m.ShortcutsModal,
  }))
);

const CatalogPlaceholder: React.FC = () => (
  <section
    id="icon-catalog-section"
    className="py-10 px-4 sm:px-6 max-w-6xl mx-auto w-full min-h-[680px]"
    aria-label="Loading icon catalog"
  >
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
      <div className="space-y-2">
        <div className="h-7 w-40 rounded-lg bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08]" />
        <div className="h-4 w-64 rounded bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.05]" />
      </div>
      <div className="h-10 w-full sm:w-72 rounded-full bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06]" />
    </div>
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5 sm:gap-3 mt-6">
      {Array.from({ length: 16 }).map((_, idx) => (
        <div
          key={idx}
          className="aspect-square rounded-2xl sm:rounded-3xl border border-[#121212]/10 dark:border-[#F5F5F5]/12 bg-[#121212]/[0.02] dark:bg-[#F5F5F5]/[0.03]"
        />
      ))}
    </div>
  </section>
);

const DeferredMount: React.FC<{
  fallback: React.ReactNode;
  children: React.ReactNode;
  rootMargin?: string;
  forceLoadOnShortcut?: boolean;
  sectionName?: string;
}> = ({ fallback, children, rootMargin = '120px', forceLoadOnShortcut = false, sectionName }) => {
  const [shouldLoad, setShouldLoad] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldLoad) return;

    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);

    const onKeyDown = (e: KeyboardEvent) => {
      if (forceLoadOnShortcut && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        setShouldLoad(true);
      }
    };

    const onHashOrScrollTrigger = () => {
      if (window.location.hash === '#icon-catalog-section') {
        setShouldLoad(true);
      }
    };

    if (forceLoadOnShortcut) {
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('hashchange', onHashOrScrollTrigger);
      onHashOrScrollTrigger();
    }

    return () => {
      observer.disconnect();
      if (forceLoadOnShortcut) {
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('hashchange', onHashOrScrollTrigger);
      }
    };
  }, [shouldLoad, rootMargin, forceLoadOnShortcut]);

  if (!shouldLoad) {
    return <div ref={sentinelRef}>{fallback}</div>;
  }

  return (
    <ErrorBoundary sectionName={sectionName}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </ErrorBoundary>
  );
};

const PageFallback: React.FC = () => (
  <div className="max-w-5xl mx-auto w-full py-16 px-4 sm:px-6 min-h-[60vh]">
    <div className="h-8 w-56 rounded-lg bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] mb-4" />
    <div className="h-4 w-80 rounded bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.05]" />
  </div>
);

export const App: React.FC = () => {
  const theme = useStudioStore((s) => s.theme);
  const activeTab = useStudioStore((s) => s.activeTab);
  const setActiveTab = useStudioStore((s) => s.setActiveTab);
  const settings = useStudioStore((s) => s.settings);
  const inspectedIcon = useStudioStore((s) => s.inspectedIcon);
  const isUploadModalOpen = useStudioStore((s) => s.isUploadModalOpen);
  const isShortcutsOpen = useStudioStore((s) => s.isShortcutsOpen);
  const setShortcutsOpen = useStudioStore((s) => s.setShortcutsOpen);
  const analyticsConsent = useStudioStore((s) => s.analyticsConsent);
  const hasTrayIcons = useStudioStore((s) => s.trayIcons.length > 0);
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (!isEditing && e.key === '?' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setShortcutsOpen(!isShortcutsOpen);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isShortcutsOpen, setShortcutsOpen]);

  const lenisOptions = useMemo(
    () => ({
      autoRaf: false,
      lerp: 0.1,
      smoothWheel: !prefersReducedMotion(),
    }),
    []
  );

  // Drive Lenis via GSAP's ticker so future GSAP ScrollTrigger / text animations stay in sync
  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  useLenisSync({
    paused: Boolean(inspectedIcon || isUploadModalOpen),
    scrollKey: activeTab,
  });

  const location = useLocation();
  const navigate = useNavigate();

  // Sync React Router pathname with store activeTab
  useEffect(() => {
    const path = location.pathname.replace(/^\//, '').toLowerCase();
    if ((path === 'docs' || path.startsWith('docs/')) && activeTab !== 'docs') setActiveTab('docs');
    else if (path === 'releases' && activeTab !== 'releases') setActiveTab('releases');
    else if (path === 'faq' && activeTab !== 'faq') setActiveTab('faq');
    else if (path === 'contribute' && activeTab !== 'contribute') setActiveTab('contribute');
    else if ((path === '' || path === 'icons') && activeTab !== 'icons') setActiveTab('icons');
  }, [location.pathname, activeTab, setActiveTab]);

  // Keep document title, description, canonical, Open Graph, Twitter, and JSON-LD synced per route
  useEffect(() => {
    const meta = ROUTE_SEO[activeTab];
    document.title = meta.title;

    const configuredSiteUrl =
      typeof import.meta.env.VITE_SITE_URL === 'string'
        ? import.meta.env.VITE_SITE_URL.trim().replace(/\/+$/, '')
        : '';
    // Prefer the canonical origin baked in at build time so runtime meta matches prerendered HTML.
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    let buildOrigin = '';
    try {
      const canonicalHref = canonicalEl?.getAttribute('href') ?? '';
      buildOrigin = canonicalHref ? new URL(canonicalHref, window.location.href).origin : '';
    } catch {
      buildOrigin = '';
    }
    const origin = configuredSiteUrl || buildOrigin || window.location.origin;
    const pageUrl = `${origin}${meta.path}`;
    const imageUrl = `${origin}/favicon.svg`;

    const setMetaContent = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[property="og:url"]', pageUrl);
    setMetaContent('meta[property="og:image"]', imageUrl);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);
    setMetaContent('meta[name="twitter:image"]', imageUrl);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', pageUrl);
    }

    const ldJsonEl = document.querySelector('script[type="application/ld+json"]');
    if (ldJsonEl) {
      ldJsonEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Iconcraft',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        license: 'https://opensource.org/licenses/MIT',
        url: pageUrl,
        description: meta.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      });
    }
  }, [activeTab]);

  // Keep URL in sync when activeTab changes
  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    const targetPath = tab === 'icons' ? '/' : `/${tab}`;
    if (location.pathname !== targetPath) {
      navigate(targetPath);
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
      root.setAttribute('data-theme', 'dark');
    }
  }, [theme]);

  return (
    <ClickSpark
      sparkColor={theme === 'dark' ? '#F5F5F5' : '#121212'}
      shape="line"
      sparkCount={8}
      sparkSize={12}
      sparkRadius={26}
      duration={450}
    >
      <div
        className={`min-h-screen flex flex-col font-sans transition-colors duration-150 ${theme} bg-background text-foreground`}
        style={
          {
            '--icon-stroke': `${settings.strokeWidth}px`,
            '--icon-size': `${settings.size}px`,
            '--icon-color': settings.color,
          } as React.CSSProperties
        }
      >
      <ReactLenis root ref={lenisRef} options={lenisOptions} />
      {/* 1. Header */}
      <Header onTabChange={handleTabChange} />

      {/* 2. Main Content */}
      <main className="flex-1 flex flex-col pb-16 sm:pb-0">
        {activeTab === 'icons' && (
          <div className="flex flex-col">
            <HeroSection onTabChange={handleTabChange} />
            <StatsCards />
            <DeferredMount
              fallback={<CatalogPlaceholder />}
              forceLoadOnShortcut
              sectionName="Icon Catalog"
            >
              <IconCatalogSection />
            </DeferredMount>
            <DeferredMount
              fallback={<div className="min-h-[520px]" />}
              rootMargin="200px"
              sectionName="Feature Bento"
            >
              <FeatureBento />
            </DeferredMount>
            <DeferredMount
              fallback={<div className="min-h-[320px]" />}
              rootMargin="200px"
              sectionName="Quick Integration"
            >
              <QuickIntegration />
            </DeferredMount>
          </div>
        )}

        {activeTab === 'docs' && (
          <ErrorBoundary sectionName="Docs">
            <Suspense fallback={<PageFallback />}>
              <DocsPage />
            </Suspense>
          </ErrorBoundary>
        )}
        {activeTab === 'releases' && (
          <ErrorBoundary sectionName="Releases">
            <Suspense fallback={<PageFallback />}>
              <ReleaseCatalogPage />
            </Suspense>
          </ErrorBoundary>
        )}
        {activeTab === 'faq' && (
          <ErrorBoundary sectionName="FAQ">
            <Suspense fallback={<PageFallback />}>
              <FaqPage onTabChange={handleTabChange} />
            </Suspense>
          </ErrorBoundary>
        )}
        {activeTab === 'contribute' && (
          <ErrorBoundary sectionName="Contribute">
            <Suspense fallback={<PageFallback />}>
              <ContributePage />
            </Suspense>
          </ErrorBoundary>
        )}
      </main>

      {/* 3. Footer */}
      <DeferredMount
        fallback={<div className="min-h-[320px]" />}
        rootMargin="200px"
        sectionName="Footer"
      >
        <Footer onTabChange={handleTabChange} />
      </DeferredMount>

      {/* 4. Mobile Bottom Navigation Dock */}
      <MobileBottomNav onTabChange={handleTabChange} />

      {/* 5. Floating Tray, Modals, Consent & Toast */}
      {hasTrayIcons && (
        <ErrorBoundary sectionName="Tray">
          <Suspense fallback={null}>
            <IconTray />
          </Suspense>
        </ErrorBoundary>
      )}
      <Toast />
      <ConsentBanner />
      {isUploadModalOpen && (
        <ErrorBoundary sectionName="Upload Modal">
          <Suspense fallback={null}>
            <CustomSvgModal />
          </Suspense>
        </ErrorBoundary>
      )}
      {inspectedIcon && (
        <ErrorBoundary sectionName="Icon Detail Modal">
          <Suspense fallback={null}>
            <IconDetailModal />
          </Suspense>
        </ErrorBoundary>
      )}
      {isShortcutsOpen && (
        <ErrorBoundary sectionName="Shortcuts Modal">
          <Suspense fallback={null}>
            <ShortcutsModal />
          </Suspense>
        </ErrorBoundary>
      )}
      {analyticsConsent === 'granted' && (
        <Analytics route={location.pathname} path={location.pathname} />
      )}
      </div>
    </ClickSpark>
  );
};

export default App;
