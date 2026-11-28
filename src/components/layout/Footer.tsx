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
    <footer className="relative bg-[#F5F5F5] dark:bg-[#121212] border-t border-[#121212]/12 dark:border-[#F5F5F5]/14 pt-16 pb-8 overflow-hidden select-none transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12">
          {/* Brand Info (Spans 3 cols on desktop) */}
          <div className="md:col-span-3 space-y-4 max-w-sm">
            <div className="flex items-center gap-2.5">
              {/* 2x2 Square Glyph */}
              <div className="w-5 h-5 grid grid-cols-2 gap-0.5 p-0.5">
                <div className="bg-[#121212] dark:bg-[#F5F5F5] rounded-xs" />
                <div className="bg-[#121212] dark:bg-[#F5F5F5] rounded-xs" />
                <div className="bg-[#121212] dark:bg-[#F5F5F5] rounded-xs" />
                <div className="bg-[#121212] dark:bg-[#F5F5F5] rounded-xs" />
              </div>
              <span className="font-medium text-base tracking-tight text-[#121212] dark:text-[#F5F5F5]">
                Iconcraft
              </span>
            </div>

            <p className="text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60 leading-relaxed">
              Distilled, high-utility open-source icon suite crafted for modern product engineering.
            </p>

            <div className="text-[11px] font-mono text-[#121212]/50 dark:text-[#F5F5F5]/50 pt-2">
              © 2026 Iconcraft Open Source. MIT License.
            </div>
          </div>

          {/* Resources Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#121212] dark:text-[#F5F5F5] font-medium">
              Resources
            </h4>
            <ul className="space-y-2 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
              <li>
                <button
                  onClick={() => selectTab('docs')}
                  className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  Documentation
                </button>
              </li>
              <li>
                <button
                  onClick={scrollToCatalog}
                  className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  Icon Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => selectTab('releases')}
                  className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                >
                  Changelog
                </button>
              </li>
            </ul>
          </div>

          {/* Community Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#121212] dark:text-[#F5F5F5] font-medium">
              Community
            </h4>
            <ul className="space-y-2 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
              <li>
                <a
                  href="https://github.com/raunak-chaurasiya/Iconcraft"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
                >
                  GitHub Repo
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/raunak-chaurasiya/Iconcraft/discussions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
                >
                  Discord Server
                </a>
              </li>
              <li>
                <a
                  href="https://www.figma.com/@raunak"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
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
            fontFamily="InterVariable, Inter, sans-serif"
            fontSize={150}
            fontWeight={600}
            letterSpacing={-0.03}
            color={isDark ? 'rgba(245, 245, 245, 0.14)' : 'rgba(18, 18, 18, 0.09)'}
            accentColor={isDark ? '#F5F5F5' : '#121212'}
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
        <div className="pt-6 border-t border-[#121212]/10 dark:border-[#F5F5F5]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#121212]/50 dark:text-[#F5F5F5]/50">
          <div>
            © 2026 Iconcraft. Open-source MIT License.
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => selectTab('icons')}
              className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              Icons
            </button>
            <button
              onClick={() => selectTab('docs')}
              className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              Docs
            </button>
            <button
              onClick={() => selectTab('releases')}
              className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              Releases
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
