import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { Header } from './components/layout/Header';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Toast } from './components/canvas/Toast';
import { HeroSection } from './components/landing/HeroSection';
import { StatsCards } from './components/landing/StatsCards';
import { useStudioStore } from './store/useStudioStore';
import { useLenisSync } from './lib/motion';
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

const ROUTE_SEO: Record<ActiveTab, { title: string; description: string; path: string }> = {
  icons: {
    title: 'Iconcraft — SVG Icon Library & Customizer',
    description:
      'Browse 2,000+ MIT-licensed SVG icons on a uniform 24x24 grid. Customize stroke weight, size, and color live, then copy React TSX, Tailwind JSX, or clean SVG.',
    path: '/',
  },
  docs: {
    title: 'Documentation — Iconcraft',
    description:
      'Learn how to install iconcraft-icons, customize SVG props, tree-shake icons in React, Next.js, and Tailwind CSS, or build custom icons with createIcon.',
    path: '/docs',
  },
  releases: {
    title: 'Releases & Changelog — Iconcraft',
    description:
      'Explore Iconcraft release notes, version history, new icon additions, and studio performance updates.',
    path: '/releases',
  },
  faq: {
    title: 'FAQ — Iconcraft',
    description:
      'Answers to common questions about Iconcraft licensing, tree-shaking, React 19 & Next.js support, batch ZIP exports, and custom SVG normalization.',
    path: '/faq',
  },
  contribute: {
    title: 'Contribute — Iconcraft',
    description:
      'Read the Iconcraft contributor guide: 24x24 grid specifications, stroke rules, local setup, and pull request workflow.',
    path: '/contribute',
  },
};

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
}> = ({ fallback, children, rootMargin = '120px', forceLoadOnShortcut = false }) => {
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

  return <Suspense fallback={fallback}>{children}</Suspense>;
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
  const hasTrayIcons = useStudioStore((s) => s.trayIcons.length > 0);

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

  // Keep document title, description, and canonical tag synced per route
  useEffect(() => {
    const meta = ROUTE_SEO[activeTab];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      const origin =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
          ? 'https://iconcraft.example.com'
          : window.location.origin;
      canonicalEl.setAttribute('href', `${origin}${meta.path}`);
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
      {/* 1. Header */}
      <Header onTabChange={handleTabChange} />

      {/* 2. Main Content */}
      <main className="flex-1 flex flex-col pb-16 sm:pb-0">
        {activeTab === 'icons' && (
          <div className="flex flex-col">
            <HeroSection onTabChange={handleTabChange} />
            <StatsCards />
            <DeferredMount fallback={<CatalogPlaceholder />} forceLoadOnShortcut>
              <IconCatalogSection />
            </DeferredMount>
            <DeferredMount fallback={<div className="min-h-[520px]" />} rootMargin="200px">
              <FeatureBento />
            </DeferredMount>
            <DeferredMount fallback={<div className="min-h-[320px]" />} rootMargin="200px">
              <QuickIntegration />
            </DeferredMount>
          </div>
        )}

        {activeTab === 'docs' && (
          <Suspense fallback={<PageFallback />}>
            <DocsPage />
          </Suspense>
        )}
        {activeTab === 'releases' && (
          <Suspense fallback={<PageFallback />}>
            <ReleaseCatalogPage />
          </Suspense>
        )}
        {activeTab === 'faq' && (
          <Suspense fallback={<PageFallback />}>
            <FaqPage onTabChange={handleTabChange} />
          </Suspense>
        )}
        {activeTab === 'contribute' && (
          <Suspense fallback={<PageFallback />}>
            <ContributePage />
          </Suspense>
        )}
      </main>

      {/* 3. Footer */}
      <DeferredMount fallback={<div className="min-h-[320px]" />} rootMargin="200px">
        <Footer onTabChange={handleTabChange} />
      </DeferredMount>

      {/* 4. Mobile Bottom Navigation Dock */}
      <MobileBottomNav onTabChange={handleTabChange} />

      {/* 5. Floating Tray, Modals & Toast */}
      {hasTrayIcons && (
        <Suspense fallback={null}>
          <IconTray />
        </Suspense>
      )}
      <Toast />
      {isUploadModalOpen && (
        <Suspense fallback={null}>
          <CustomSvgModal />
        </Suspense>
      )}
      {inspectedIcon && (
        <Suspense fallback={null}>
          <IconDetailModal />
        </Suspense>
      )}
      <Analytics route={location.pathname} path={location.pathname} />
    </div>
  );
};

export default App;
