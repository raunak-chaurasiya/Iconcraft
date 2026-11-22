import React, { useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { LeftSidebar } from './components/layout/LeftSidebar';
import { RightSidebar } from './components/layout/RightSidebar';
import { DropZone } from './components/canvas/DropZone';
import { IconGrid } from './components/canvas/IconGrid';
import { Toast } from './components/canvas/Toast';
import { IconTray } from './components/tray/IconTray';
import { CustomSvgModal } from './components/modal/CustomSvgModal';
import { IconDetailModal } from './components/modal/IconDetailModal';
import { HeroSection } from './components/landing/HeroSection';
import { FeatureBento } from './components/landing/FeatureBento';
import { DocsPage } from './components/pages/DocsPage';
import { FaqPage } from './components/pages/FaqPage';
import { ContributePage } from './components/pages/ContributePage';
import { ReleaseCatalogPage } from './components/pages/ReleaseCatalogPage';
import { useStudioStore } from './store/useStudioStore';
import { CATEGORIES } from './engine/catalog';
import { SlidersHorizontal, LayoutGrid } from 'lucide-react';

export const App: React.FC = () => {
  const {
    theme,
    activeTab,
    settings,
    updateSettings,
    showStudioView,
    setShowStudioView,
    activeCategory,
    setActiveCategory,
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
          ? 'light bg-[#fafafa] text-[#171717]'
          : 'dark bg-[#141415] text-[#ededed]'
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
      <main className="flex-1 flex flex-col">
        {activeTab === 'icons' && (
          <div className="flex-1 flex flex-col">
            {showStudioView ? (
              /* Workbench 3-Pane View */
              <div className="flex-1 flex overflow-hidden">
                <LeftSidebar />
                <div className="flex-1 overflow-y-auto p-6 pb-28">
                  <div className="max-w-6xl mx-auto space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-white/[0.08] light:border-black/[0.08]">
                      <span className="text-xs font-mono text-[#85858b] light:text-[#737373]">
                        Workbench
                      </span>
                      <button
                        onClick={() => setShowStudioView(false)}
                        className="text-xs text-emerald-500 hover:underline cursor-pointer"
                      >
                        Switch to landing view
                      </button>
                    </div>
                    <DropZone />
                    <IconGrid />
                  </div>
                </div>
                <RightSidebar />
              </div>
            ) : (
              /* Modern Landing View */
              <div className="flex flex-col">
                <HeroSection />
                <FeatureBento />

                {/* Integrated Icon Studio */}
                <section className="py-12 px-4 sm:px-6 max-w-5xl mx-auto w-full space-y-4">
                  {/* Quick Controls Bar */}
                  <div className="p-3.5 rounded-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-white/[0.06] light:border-black/[0.06]">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 text-xs text-[#85858b] light:text-[#737373]">
                          <SlidersHorizontal size={13} strokeWidth={1.5} />
                          <span>Controls</span>
                        </div>

                        {/* Stroke */}
                        <div className="flex items-center gap-2 bg-[#141415] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06] px-2.5 h-7 rounded text-xs">
                          <span className="text-[11px] text-[#85858b] light:text-[#737373]">Stroke</span>
                          <input
                            type="range"
                            min="0.75"
                            max="3.0"
                            step="0.25"
                            value={settings.strokeWidth}
                            onChange={(e) => updateSettings({ strokeWidth: parseFloat(e.target.value) })}
                            className="w-14 accent-emerald-500 cursor-pointer"
                          />
                          <span className="font-mono text-[11px] text-[#ededed] light:text-[#171717] tabular-nums">
                            {settings.strokeWidth}px
                          </span>
                        </div>

                        {/* Size */}
                        <div className="flex items-center gap-1 bg-[#141415] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06] px-1.5 h-7 rounded text-xs">
                          <span className="text-[11px] text-[#85858b] light:text-[#737373] px-1">Size</span>
                          {[20, 24, 32].map((s) => (
                            <button
                              key={s}
                              onClick={() => updateSettings({ size: s })}
                              className={`h-5 px-1.5 rounded font-mono text-[10px] tabular-nums transition-colors cursor-pointer ${
                                settings.size === s
                                  ? 'bg-[#232325] light:bg-[#ffffff] text-[#ededed] light:text-[#171717] border border-white/[0.08] light:border-black/[0.08]'
                                  : 'text-[#85858b] light:text-[#737373] hover:text-[#ededed]'
                              }`}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => setShowStudioView(true)}
                        className="h-7 px-2.5 rounded bg-[#232325] light:bg-[#f4f4f5] hover:bg-[#2b2b2e] light:hover:bg-[#e4e4e7] border border-white/[0.06] light:border-black/[0.06] text-xs font-medium text-[#ededed] light:text-[#171717] transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <LayoutGrid size={12} strokeWidth={1.5} />
                        <span>Full workbench</span>
                      </button>
                    </div>

                    {/* Category Pills */}
                    <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs">
                      <button
                        onClick={() => setActiveCategory('all')}
                        className={`h-7 px-2.5 rounded text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                          activeCategory === 'all'
                            ? 'bg-[#232325] light:bg-[#f4f4f5] text-[#ededed] light:text-[#171717] border border-white/[0.08] light:border-black/[0.08]'
                            : 'text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717]'
                        }`}
                      >
                        All
                      </button>
                      {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setActiveCategory(cat.id)}
                          className={`h-7 px-2.5 rounded text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                            activeCategory === cat.id
                              ? 'bg-[#232325] light:bg-[#f4f4f5] text-[#ededed] light:text-[#171717] border border-white/[0.08] light:border-black/[0.08]'
                              : 'text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717]'
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <DropZone />
                  <IconGrid />
                </section>
              </div>
            )}
          </div>
        )}

        {activeTab === 'docs' && <DocsPage />}
        {activeTab === 'faq' && <FaqPage />}
        {activeTab === 'contribute' && <ContributePage />}
        {activeTab === 'releases' && <ReleaseCatalogPage />}
      </main>

      {/* 3. Footer */}
      <Footer />

      {/* 4. Tray & Modals */}
      <IconTray />
      <Toast />
      <CustomSvgModal />
      <IconDetailModal />
    </div>
  );
};

export default App;
