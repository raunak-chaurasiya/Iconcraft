import React, { useEffect } from 'react';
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
import { QuickIntegration } from './components/landing/QuickIntegration';
import { DocsPage } from './components/pages/DocsPage';
import { FaqPage } from './components/pages/FaqPage';
import { ContributePage } from './components/pages/ContributePage';
import { ReleaseCatalogPage } from './components/pages/ReleaseCatalogPage';
import { useStudioStore } from './store/useStudioStore';

export const App: React.FC = () => {
  const {
    theme,
    activeTab,
    settings,
    showStudioView,
    setShowStudioView,
  } = useStudioStore();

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
          ? 'light bg-[#fafafb] text-neutral-900'
          : 'dark bg-neutral-950 text-neutral-100'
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
      <Header />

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
                    <div className="flex items-center justify-between pb-2 border-b border-neutral-200 dark:border-neutral-800">
                      <span className="text-xs font-mono text-neutral-500">
                        Workbench Mode
                      </span>
                      <button
                        onClick={() => setShowStudioView(false)}
                        className="text-xs text-black dark:text-white font-medium hover:underline cursor-pointer"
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
              /* Landing Page Matching User's Design Reference */
              <div className="flex flex-col">
                {/* Hero Section */}
                <HeroSection />

                {/* 4 Stats Cards */}
                <StatsCards />

                {/* Icon Catalog Section */}
                <IconCatalogSection />

                {/* Quick Integration Terminal */}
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
      <Footer />

      {/* 4. Mobile Bottom Navigation Dock */}
      <MobileBottomNav />

      {/* 5. Floating Tray, Modals & Toast */}
      <IconTray />
      <Toast />
      <CustomSvgModal />
      <IconDetailModal />
    </div>
  );
};

export default App;
