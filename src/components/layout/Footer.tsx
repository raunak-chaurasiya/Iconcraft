import React from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import TechText from '../ui/TechText';

interface FooterProps {
  onTabChange?: (tab: import('../../types').ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onTabChange }) => {
  const { setActiveTab, theme } = useStudioStore();
  const isDark = theme === 'dark';

  const selectTab = (tab: import('../../types').ActiveTab) => {
    if (onTabChange) onTabChange(tab);
    else setActiveTab(tab);
  };

  const scrollToCatalog = () => {
    selectTab('icons');
    setTimeout(() => {
      document.getElementById('icon-catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <footer className="relative bg-white dark:bg-neutral-950 border-t border-neutral-200/80 dark:border-neutral-800/80 pt-16 pb-8 overflow-hidden select-none transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12">
          {/* Brand Info (Spans 3 cols on desktop) */}
          <div className="md:col-span-3 space-y-4 max-w-sm">
            <div className="flex items-center gap-2.5">
              {/* 2x2 Square Glyph */}
              <div className="w-5 h-5 grid grid-cols-2 gap-0.5 p-0.5">
                <div className="bg-black dark:bg-white rounded-xs" />
                <div className="bg-black dark:bg-white rounded-xs" />
                <div className="bg-black dark:bg-white rounded-xs" />
                <div className="bg-black dark:bg-white rounded-xs" />
              </div>
              <span className="font-bold text-base tracking-tight text-neutral-900 dark:text-white">
                Iconcraft
              </span>
            </div>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Distilled, high-utility open-source icon suite crafted for modern product engineering.
            </p>

            <div className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500 pt-2">
              © 2026 Iconcraft Open Source. MIT License.
            </div>
          </div>

          {/* Resources Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-neutral-900 dark:text-neutral-100 font-semibold">
              Resources
            </h4>
            <ul className="space-y-2 text-xs text-neutral-500 dark:text-neutral-400">
              <li>
                <button
                  onClick={() => selectTab('docs')}
                  className="hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                >
                  Documentation
                </button>
              </li>
              <li>
                <button
                  onClick={scrollToCatalog}
                  className="hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                >
                  Icon Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => selectTab('releases')}
                  className="hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                >
                  Changelog
                </button>
              </li>
            </ul>
          </div>

          {/* Community Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-neutral-900 dark:text-neutral-100 font-semibold">
              Community
            </h4>
            <ul className="space-y-2 text-xs text-neutral-500 dark:text-neutral-400">
              <li>
                <a
                  href="https://github.com/raunak-chaurasiya/Iconcraft"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  GitHub Repo
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/raunak-chaurasiya/Iconcraft/discussions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Discord Server
                </a>
              </li>
              <li>
                <a
                  href="https://www.figma.com/@raunak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black dark:hover:text-white transition-colors"
                >
                  Figma Library
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive TechText Watermark Canvas */}
        <div className="w-full h-40 sm:h-56 relative my-2 overflow-hidden flex items-center justify-center">
          <TechText
            text="ICONCRAFT"
            fontSize={150}
            fontWeight={900}
            letterSpacing={-0.03}
            color={isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)'}
            accentColor={isDark ? '#10b981' : '#059669'}
            reach={220}
            softness={0.7}
            dashLength={5}
            dashGap={3}
            strokeWidth={1.5}
            lineStyle="dashed"
            scanline={true}
            glow={1}
            className="w-full h-full"
          />
        </div>

        {/* Bottom Sub-bar */}
        <div className="pt-6 border-t border-neutral-100 dark:border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-400 dark:text-neutral-500">
          <div>
            © 2026 Iconcraft. Open-source MIT License.
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => selectTab('icons')}
              className="hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            >
              Icons
            </button>
            <button
              onClick={() => selectTab('docs')}
              className="hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            >
              Docs
            </button>
            <button
              onClick={() => selectTab('releases')}
              className="hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            >
              Releases
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
