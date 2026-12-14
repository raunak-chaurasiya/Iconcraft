import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import { scrollToTop, smoothScrollToId } from '../../lib/motion';
import TechText from '../ui/TechText';
import { BrandLogo } from '../ui/BrandLogo';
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
    <footer className="relative isolate bg-background pb-8 overflow-hidden select-none transition-colors">
      {/* Top Half-Sphere Cradle: self-contained so the bottom arc always hugs the columns */}
      <div className="relative pt-14 sm:pt-16 pb-20 sm:pb-24 overflow-hidden">
        {/* Inverted Half-Sphere Bowl: h-[200%] keeps top arc above top-0 regardless of mobile wrap height */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-0 z-0 h-[200%] w-[220%] sm:w-[165%] lg:w-[138%] -translate-x-1/2 rounded-[100%] border-b border-foreground/15 footer-sphere"
        />

        {/* Faint Blueprint Grid Inside Cradle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-70 footer-grid"
        />

        {/* Soft Top Seam Blend */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-10 bg-gradient-to-b from-background via-background/70 to-transparent"
        />

        {/* Cradled Brand + Links */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Quick Install (5 cols) */}
          <div className="md:col-span-5 space-y-4 max-w-sm">
            <div className="flex items-center gap-2.5">
              <BrandLogo size={22} />
              <span className="font-medium text-base tracking-tight text-foreground">
                Iconcraft
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-border bg-foreground/[0.03] text-foreground/60">
                v1.0.4 · MIT
              </span>
            </div>

            <p className="text-xs text-foreground/60 leading-relaxed">
              Crafted, customizable SVG icons on a uniform 24×24 grid—tuned for React and Tailwind interfaces.
            </p>

            <button
              type="button"
              onClick={handleCopyInstall}
              title="Copy npm install command"
              className="inline-flex items-center gap-2.5 h-9 px-3.5 rounded-full border border-border bg-background/90 hover:border-foreground/35 font-mono text-[11px] text-foreground transition-colors cursor-pointer"
            >
              <span className="text-foreground/40">$</span>
              <span>{installCmd}</span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors ${copiedCmd
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-foreground/[0.06] text-foreground/70'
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
              <h4 className="text-xs text-foreground font-medium">
                Library
              </h4>
              <ul className="space-y-2.5 text-xs text-foreground/60">
                <li>
                  <Link
                    to="/#icon-catalog-section"
                    onClick={scrollToCatalog}
                    className="hover:text-foreground transition-colors cursor-pointer"
                  >
                    Icon Catalog
                  </Link>
                </li>
                <li>
                  <Link
                    to="/docs"
                    onClick={() => selectTab('docs')}
                    className="hover:text-foreground transition-colors cursor-pointer"
                  >
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link
                    to="/releases"
                    onClick={() => selectTab('releases')}
                    className="hover:text-foreground transition-colors cursor-pointer"
                  >
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs text-foreground font-medium">
                Resources
              </h4>
              <ul className="space-y-2.5 text-xs text-foreground/60">
                <li>
                  <Link
                    to="/faq"
                    onClick={() => selectTab('faq')}
                    className="hover:text-foreground transition-colors cursor-pointer"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contribute"
                    onClick={() => selectTab('contribute')}
                    className="hover:text-foreground transition-colors cursor-pointer"
                  >
                    Contribute
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/raunak-chaurasiya/Iconcraft/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    <span>Report Issue</span>
                    <ArrowUpRight size={11} />
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h4 className="text-xs text-foreground font-medium">
                Community
              </h4>
              <ul className="space-y-2.5 text-xs text-foreground/60">
                <li>
                  <a
                    href="https://github.com/raunak-chaurasiya/Iconcraft"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    <span>GitHub Repo</span>
                    <ArrowUpRight size={11} />
                  </a>
                </li>
                <li>
                  <span
                    aria-disabled="true"
                    className="inline-flex items-center gap-2 text-foreground/45 cursor-default"
                  >
                    <span>Discussions</span>
                    <span className="font-mono text-[9px] leading-none px-1.5 py-0.5 rounded-full border border-border bg-foreground/[0.03] text-foreground/55">
                      Coming soon
                    </span>
                  </span>
                </li>
                <li>
                  <span
                    aria-disabled="true"
                    className="inline-flex items-center gap-2 text-foreground/45 cursor-default"
                  >
                    <span>Figma Library</span>
                    <span className="font-mono text-[9px] leading-none px-1.5 py-0.5 rounded-full border border-border bg-foreground/[0.03] text-foreground/55">
                      Coming soon
                    </span>
                  </span>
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

        <div className="pt-5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-foreground/55">
          <div className="font-mono">© 2026 Iconcraft · Open-source MIT License</div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-foreground/45 hidden sm:inline">
              2,000+ vectors · 0KB CSS
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full border border-border bg-foreground/[0.03] hover:border-foreground/30 font-mono text-[11px] text-foreground/75 hover:text-foreground transition-colors cursor-pointer"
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
