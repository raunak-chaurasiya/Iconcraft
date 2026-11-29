import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { LeftSidebar } from './components/layout/LeftSidebar';
import { RightSidebar } from './components/layout/RightSidebar';
import { DropZone } from './components/canvas/DropZone';
import { IconGrid } from './components/canvas/IconGrid';
import { Toast } from './components/canvas/Toast';
import { IconTray } from './components/tray/IconTray';
import { CustomSvgModal } from './components/modal/CustomSvgModal';
import { IconDetailModal } from './components/modal/IconDetailModal';
import { HeroSection } from './components/landing/HeroSection';
import { StatsCards } from './components/landing/StatsCards';
import { IconCatalogSection } from './components/landing/IconCatalogSection';
import { FeatureBento } from './components/landing/FeatureBento';
import { QuickIntegration } from './components/landing/QuickIntegration';
import { DocsPage } from './components/pages/DocsPage';
import { FaqPage } from './components/pages/FaqPage';
import { ContributePage } from './components/pages/ContributePage';
import { ReleaseCatalogPage } from './components/pages/ReleaseCatalogPage';
import { useStudioStore } from './store/useStudioStore';
import { useLenisSync } from './lib/motion';
import type { ActiveTab } from './types';

export const App: React.FC = () => {
  const {
    theme,
    activeTab,
    setActiveTab,
    settings,
    showStudioView,
    setShowStudioView,
    inspectedIcon,
    isUploadModalOpen,
  } = useStudioStore();

  useLenisSync({
    paused: Boolean(inspectedIcon || isUploadModalOpen),
    scrollKey: `${activeTab}-${showStudioView}`,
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
  }, [location.pathname]);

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
      className={`min-h-screen flex flex-col font-sans transition-colors duration-150 ${
        theme === 'light'
          ? 'light bg-[#F5F5F5] text-[#121212]'
          : 'dark bg-[#121212] text-[#F5F5F5]'
      }`}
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
          <div className="flex-1 flex flex-col">
            {showStudioView ? (
              /* Workbench 3-Pane View */
              <div className="flex-1 flex overflow-hidden">
                <LeftSidebar />
                <div className="flex-1 overflow-y-auto p-6 pb-28">
                  <div className="max-w-6xl mx-auto space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-[#121212]/10 dark:border-[#F5F5F5]/15">
                      <span className="text-xs font-mono text-[#121212]/60 dark:text-[#F5F5F5]/60">
                        Workbench Mode
                      </span>
                      <button
                        onClick={() => setShowStudioView(false)}
                        className="text-xs text-[#121212] dark:text-[#F5F5F5] font-medium hover:underline cursor-pointer"
                      >
                        ← Back to Landing Page
                      </button>
                    </div>
                    <DropZone />
                    <IconGrid />
                  </div>
                </div>
                <RightSidebar />
              </div>
            ) : (
              /* Landing Page */
              <div className="flex flex-col">
                {/* Hero Section with free-flowing GradientASCII and bottom-left content */}
                <HeroSection />

                {/* 4 Stats Cards with BorderGlow */}
                <StatsCards />

                {/* Icon Catalog Section */}
                <IconCatalogSection />

                {/* Interactive Feature Bento Grid */}
                <FeatureBento />

                {/* Quick Integration Terminal with shadcn CodeBlock */}
                <QuickIntegration />
              </div>
            )}
          </div>
        )}

        {activeTab === 'docs' && <DocsPage />}
        {activeTab === 'releases' && <ReleaseCatalogPage />}
        {activeTab === 'faq' && <FaqPage />}
        {activeTab === 'contribute' && <ContributePage />}
      </main>

      {/* 3. Footer */}
      <Footer onTabChange={handleTabChange} />

      {/* 4. Mobile Bottom Navigation Dock */}
      <MobileBottomNav onTabChange={handleTabChange} />

      {/* 5. Floating Tray, Modals & Toast */}
      <IconTray />
      <Toast />
      <CustomSvgModal />
      <IconDetailModal />
    </div>
  );
};

export default App;
