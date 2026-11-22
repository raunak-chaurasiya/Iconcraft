import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
import { SlidersHorizontal, Sparkles, LayoutGrid } from 'lucide-react';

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

  // Synchronize root HTML theme class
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
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
        theme === 'light'
          ? 'light bg-white text-zinc-900'
          : 'dark bg-zinc-950 text-zinc-100'
      }`}
      style={
        {
          '--icon-stroke': `${settings.strokeWidth}px`,
          '--icon-size': `${settings.size}px`,
          '--icon-color': settings.color,
        } as React.CSSProperties
      }
    >
      {/* 1. Universal Top Navigation Bar */}
      <Header />

      {/* 2. Main Body Content Switcher */}
      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {activeTab === 'icons' && (
            <motion.div
              key="tab-icons"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex-1 flex flex-col"
            >
              {showStudioView ? (
                /* Full 3-Pane Workbench View */
                <div className="flex-1 flex overflow-hidden">
                  <LeftSidebar />
                  <div className="flex-1 overflow-y-auto p-6 pb-28">
                    <div className="max-w-7xl mx-auto space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-zinc-800/80 light:border-zinc-200">
                        <span className="text-xs font-mono font-semibold text-zinc-400 light:text-zinc-600">
                          WORKBENCH MODE
                        </span>
                        <button
                          onClick={() => setShowStudioView(false)}
                          className="text-xs text-emerald-400 light:text-emerald-600 hover:underline cursor-pointer"
                        >
                          ← Switch to Landing View
                        </button>
                      </div>
                      <DropZone />
                      <IconGrid />
                    </div>
                  </div>
                  <RightSidebar />
                </div>
              ) : (
                /* Modern Landing Page & Integrated Explorer */
                <div className="flex flex-col">
                  {/* Hero */}
                  <HeroSection />

                  {/* Feature Bento Grid */}
                  <FeatureBento />

                  {/* Embedded Icon Studio & Catalog (Like Iconoir) */}
                  <section className="py-10 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-6">
                    {/* Control Bar & Category Pills */}
                    <div className="p-4 rounded-2xl bg-zinc-900/40 light:bg-zinc-50 border border-zinc-800/80 light:border-zinc-200 space-y-4">
                      {/* Top bar: live quick customizer */}
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-zinc-800/60 light:border-zinc-200">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 light:text-zinc-800">
                            <SlidersHorizontal size={14} className="text-emerald-400 light:text-emerald-600" />
                            <span>Quick Adjust</span>
                          </div>

                          {/* Stroke Slider */}
                          <div className="flex items-center gap-2 bg-zinc-900 light:bg-white border border-zinc-800 light:border-zinc-200 px-3 py-1 rounded-lg text-xs">
                            <span className="text-[11px] text-zinc-400 light:text-zinc-500">Stroke</span>
                            <input
                              type="range"
                              min="0.75"
                              max="3.0"
                              step="0.25"
                              value={settings.strokeWidth}
                              onChange={(e) => updateSettings({ strokeWidth: parseFloat(e.target.value) })}
                              className="w-16 accent-emerald-500 cursor-pointer"
                            />
                            <span className="font-mono text-[11px] text-zinc-200 light:text-zinc-800">
                              {settings.strokeWidth}px
                            </span>
                          </div>

                          {/* Size Selector */}
                          <div className="flex items-center gap-2 bg-zinc-900 light:bg-white border border-zinc-800 light:border-zinc-200 px-3 py-1 rounded-lg text-xs">
                            <span className="text-[11px] text-zinc-400 light:text-zinc-500">Size</span>
                            <div className="flex items-center gap-1 font-mono text-[11px]">
                              {[20, 24, 32].map((s) => (
                                <button
                                  key={s}
                                  onClick={() => updateSettings({ size: s })}
                                  className={`px-1.5 py-0.5 rounded cursor-pointer ${
                                    settings.size === s
                                      ? 'bg-zinc-800 light:bg-zinc-900 text-zinc-100'
                                      : 'text-zinc-400 light:text-zinc-600 hover:text-zinc-200'
                                  }`}
                                >
                                  {s}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Workbench button */}
                        <button
                          onClick={() => setShowStudioView(true)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800/80 light:bg-zinc-200 hover:bg-zinc-800 light:hover:bg-zinc-300 text-zinc-300 light:text-zinc-800 text-xs font-medium transition-colors cursor-pointer"
                        >
                          <LayoutGrid size={13} />
                          <span>Open Full Workbench & Mockups</span>
                        </button>
                      </div>

                      {/* Category Pills */}
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                        <button
                          onClick={() => setActiveCategory('all')}
                          className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer shrink-0 ${
                            activeCategory === 'all'
                              ? 'bg-zinc-100 light:bg-zinc-900 text-zinc-900 light:text-zinc-100 font-semibold shadow-xs'
                              : 'text-zinc-400 light:text-zinc-600 hover:text-zinc-200 light:hover:text-zinc-900 hover:bg-zinc-800/40 light:hover:bg-zinc-200/50'
                          }`}
                        >
                          All Icons
                        </button>
                        {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer shrink-0 ${
                              activeCategory === cat.id
                                ? 'bg-zinc-100 light:bg-zinc-900 text-zinc-900 light:text-zinc-100 font-semibold shadow-xs'
                                : 'text-zinc-400 light:text-zinc-600 hover:text-zinc-200 light:hover:text-zinc-900 hover:bg-zinc-800/40 light:hover:bg-zinc-200/50'
                            }`}
                          >
                            {cat.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Canvas & Icon Grid */}
                    <DropZone />
                    <IconGrid />
                  </section>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'docs' && <DocsPage key="tab-docs" />}
          {activeTab === 'faq' && <FaqPage key="tab-faq" />}
          {activeTab === 'contribute' && <ContributePage key="tab-contribute" />}
          {activeTab === 'releases' && <ReleaseCatalogPage key="tab-releases" />}
        </AnimatePresence>
      </main>

      {/* 3. Footer */}
      <Footer />

      {/* 4. Floating Batch Collection Tray */}
      <IconTray />

      {/* 5. Non-blocking Micro-Interaction Toast */}
      <Toast />

      {/* 6. Import Raw SVG Modal */}
      <CustomSvgModal />

      {/* 7. Detailed Icon Inspection Modal (Like Iconoir) */}
      <IconDetailModal />
    </div>
  );
};

export default App;
