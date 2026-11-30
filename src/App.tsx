import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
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
    inspectedIcon,
    isUploadModalOpen,
  } = useStudioStore();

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
          <div className="flex flex-col">
            <HeroSection onTabChange={handleTabChange} />
            <StatsCards />
            <IconCatalogSection />
            <FeatureBento />
            <QuickIntegration />
          </div>
        )}

        {activeTab === 'docs' && <DocsPage />}
        {activeTab === 'releases' && <ReleaseCatalogPage />}
        {activeTab === 'faq' && <FaqPage onTabChange={handleTabChange} />}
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
