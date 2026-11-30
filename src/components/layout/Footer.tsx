import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import { scrollToTop, smoothScrollToId } from '../../lib/motion';
import TechText from '../ui/TechText';
import type { ActiveTab } from '../../types';

interface FooterProps {
  onTabChange?: (tab: ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onTabChange }) => {
  const { setActiveTab, theme } = useStudioStore();
  const [copiedCmd, setCopiedCmd] = useState(false);
  const isDark = theme === 'dark';
  const installCmd = 'npm i iconcraft-icons';

  const selectTab = (tab: ActiveTab) => {
    if (onTabChange) onTabChange(tab);
    else setActiveTab(tab);
  };

  const scrollToCatalog = () => {
    selectTab('icons');
    setTimeout(() => {
      smoothScrollToId('icon-catalog-section', -72);
    }, 60);
  };

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText(installCmd);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <footer className="relative isolate bg-[#F5F5F5] dark:bg-[#121212] pb-8 overflow-hidden select-none transition-colors">
      {/* Top Half-Sphere Cradle: self-contained so the bottom arc always hugs the columns */}
      <div className="relative pt-14 sm:pt-16 pb-20 sm:pb-24 overflow-hidden">
        {/* Inverted Half-Sphere Bowl anchored to bottom-0 of the top section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-0 z-0 h-[560px] w-[780px] sm:h-[640px] sm:w-[1140px] lg:h-[760px] lg:w-[138%] -translate-x-1/2 rounded-[100%] border-b border-[#121212]/14 dark:border-[#F5F5F5]/18 bg-[#F5F5F5] dark:bg-[#121212] bg-[radial-gradient(closest-side,#F5F5F5_86%,rgba(18,18,18,0.12))] dark:bg-[radial-gradient(closest-side,#121212_86%,rgba(245,245,245,0.28))]"
        />

        {/* Faint Blueprint Grid Inside Cradle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-70 bg-[linear-gradient(to_right,rgba(18,18,18,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(18,18,18,0.055)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(245,245,245,0.065)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,245,245,0.065)_1px,transparent_1px)] bg-[size:4.5rem_4rem] [mask-image:radial-gradient(ellipse_78%_75%_at_50%_15%,#000_45%,transparent_100%)]"
        />

        {/* Soft Top Seam Blend */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-10 bg-gradient-to-b from-[#F5F5F5] via-[#F5F5F5]/70 to-transparent dark:from-[#121212] dark:via-[#121212]/70"
        />

        {/* Cradled Brand + Links */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Quick Install (5 cols) */}
          <div className="md:col-span-5 space-y-4 max-w-sm">
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 grid grid-cols-2 gap-0.5 p-0.5">
                <div className="bg-[#121212] dark:bg-[#F5F5F5] rounded-xs" />
                <div className="bg-[#121212] dark:bg-[#F5F5F5] rounded-xs" />
                <div className="bg-[#121212] dark:bg-[#F5F5F5] rounded-xs" />
                <div className="bg-[#121212] dark:bg-[#F5F5F5] rounded-xs" />
              </div>
              <span className="font-medium text-base tracking-tight text-[#121212] dark:text-[#F5F5F5]">
                Iconcraft
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.05] text-[#121212]/60 dark:text-[#F5F5F5]/60">
                v1.0.3 · MIT
              </span>
            </div>

            <p className="text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60 leading-relaxed">
              Crafted, customizable SVG icons on a uniform 24×24 grid—tuned for React and Tailwind interfaces.
            </p>

            <button
              type="button"
              onClick={handleCopyInstall}
              title="Copy npm install command"
              className="inline-flex items-center gap-2.5 h-9 px-3.5 rounded-full border border-[#121212]/14 dark:border-[#F5F5F5]/16 bg-[#F5F5F5]/90 dark:bg-[#121212]/90 hover:border-[#121212]/35 dark:hover:border-[#F5F5F5]/35 font-mono text-[11px] text-[#121212] dark:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              <span className="text-[#121212]/40 dark:text-[#F5F5F5]/40">$</span>
              <span>{installCmd}</span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors ${
                  copiedCmd
                    ? 'bg-[#121212] text-[#F5F5F5] dark:bg-[#F5F5F5] dark:text-[#121212]'
                    : 'bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] text-[#121212]/70 dark:text-[#F5F5F5]/70'
                }`}
              >
                {copiedCmd ? <Check size={10} strokeWidth={2} /> : <Copy size={10} strokeWidth={1.75} />}
                <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
              </span>
            </button>
          </div>

          {/* 3 Link Columns (7 cols) */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#121212] dark:text-[#F5F5F5] font-medium">
                Library
              </h4>
              <ul className="space-y-2.5 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
                <li>
                  <button
                    type="button"
                    onClick={scrollToCatalog}
                    className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Icon Catalog
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => selectTab('docs')}
                    className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Documentation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => selectTab('releases')}
                    className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Changelog
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#121212] dark:text-[#F5F5F5] font-medium">
                Resources
              </h4>
              <ul className="space-y-2.5 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
                <li>
                  <button
                    type="button"
                    onClick={() => selectTab('faq')}
                    className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => selectTab('contribute')}
                    className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Contribute
                  </button>
                </li>
                <li>
                  <a
                    href="https://github.com/raunak-chaurasiya/Iconcraft/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
                  >
                    <span>Report Issue</span>
                    <ArrowUpRight size={11} />
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#121212] dark:text-[#F5F5F5] font-medium">
                Community
              </h4>
              <ul className="space-y-2.5 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
                <li>
                  <a
                    href="https://github.com/raunak-chaurasiya/Iconcraft"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight size={11} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/raunak-chaurasiya/Iconcraft/discussions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
                  >
                    <span>Discussions</span>
                    <ArrowUpRight size={11} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.figma.com/@raunak"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
                  >
                    <span>Figma Library</span>
                    <ArrowUpRight size={11} />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Section: Interactive TechText Watermark + Clean Meta Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="w-full h-32 sm:h-48 relative mt-2 mb-4 overflow-hidden flex items-center justify-center">
          <TechText
            text="ICONCRAFT"
            fontFamily="InterVariable, Inter, sans-serif"
            fontSize={150}
            fontWeight={500}
            letterSpacing={-0.03}
            color={isDark ? 'rgba(245, 245, 245, 0.14)' : 'rgba(18, 18, 18, 0.09)'}
            accentColor={isDark ? '#F5F5F5' : '#121212'}
            reach={220}
            softness={0.7}
            dashLength={5}
            dashGap={3}
            strokeWidth={1.5}
            lineStyle="dashed"
            sweep={true}
            className="w-full h-full"
            style={undefined}
          />
        </div>

        <div className="pt-5 border-t border-[#121212]/10 dark:border-[#F5F5F5]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#121212]/55 dark:text-[#F5F5F5]/55">
          <div className="font-mono">© 2026 Iconcraft · Open-source MIT License</div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-[#121212]/45 dark:text-[#F5F5F5]/45 hidden sm:inline">
              2,000+ vectors · 0KB CSS
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full border border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.05] hover:border-[#121212]/30 dark:hover:border-[#F5F5F5]/30 font-mono text-[11px] text-[#121212]/75 dark:text-[#F5F5F5]/75 hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp size={11} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
