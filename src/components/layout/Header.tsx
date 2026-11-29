import React, { useRef } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import EyeTracker from '../ui/EyeTracker';
import { AnimatedThemeToggler } from '../ui/animated-theme-toggler';
import { gsap, useGSAP } from '../../lib/motion';
import type { ActiveTab } from '../../types';

interface HeaderProps {
  onTabChange?: (tab: ActiveTab) => void;
}

const GitHubLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const Header: React.FC<HeaderProps> = ({ onTabChange }) => {
  const { activeTab, setActiveTab, showStudioView, setShowStudioView, theme, setTheme } =
    useStudioStore();
  const headerRef = useRef<HTMLElement>(null);
  const { contextSafe } = useGSAP({ scope: headerRef });

  const pulseButton = contextSafe((el: HTMLElement) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      el,
      { scale: 0.94 },
      { scale: 1, duration: 0.22, ease: 'back.out(2)', clearProps: 'transform' }
    );
  });

  const selectTab = (tab: ActiveTab, el?: HTMLElement) => {
    if (el) pulseButton(el);
    setShowStudioView(false);
    if (onTabChange) onTabChange(tab);
    else setActiveTab(tab);
  };

  const navLinks: { id: ActiveTab; label: string }[] = [
    { id: 'icons', label: 'Icons' },
    { id: 'docs', label: 'Docs' },
    { id: 'releases', label: 'Releases' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contribute', label: 'Contribute' },
  ];

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full border-b border-[#121212]/10 bg-[#F5F5F5]/80 backdrop-blur-xl select-none transition-colors dark:border-[#F5F5F5]/12 dark:bg-[#121212]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex sm:grid sm:grid-cols-[1fr_auto_1fr] items-center justify-between gap-4">
        {/* 1. Left: Brand Mark & Name with EyeTracker */}
        <div className="flex items-center gap-3 justify-self-start">
          <div className="logo-test relative flex items-center justify-center">
            <EyeTracker size={30} shape="Cube" eyes="Slant" within="body" />
          </div>
          <button
            type="button"
            onClick={() => selectTab('icons')}
            className="font-medium text-base tracking-tight text-[#121212] dark:text-[#F5F5F5] cursor-pointer hover:opacity-75 transition-opacity"
          >
            Iconcraft
          </button>
        </div>

        {/* 2. Center: Segmented Pill Navigation (Desktop & Tablet) */}
        <nav
          aria-label="Primary navigation"
          className="hidden sm:flex items-center gap-1 rounded-full border border-[#121212]/10 dark:border-[#F5F5F5]/12 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.05] p-1"
        >
          {navLinks.map((link) => {
            const isActive = activeTab === link.id && !showStudioView;
            return (
              <button
                key={link.id}
                type="button"
                onClick={(e) => selectTab(link.id, e.currentTarget)}
                className={`h-7 px-3.5 rounded-full text-xs transition-colors cursor-pointer ${isActive
                  ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] font-medium'
                  : 'text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5] font-normal'
                  }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* 3. Right: Studio Toggle, GitHub Repo Link & Theme Toggle */}
        <div className="flex items-center gap-2 justify-self-end">

          <a
            href="https://github.com/raunak-chaurasiya/Iconcraft"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Iconcraft on GitHub"
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] hover:bg-[#121212]/[0.09] dark:hover:bg-[#F5F5F5]/[0.12] border border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212] dark:text-[#F5F5F5] text-xs font-medium transition-colors"
          >
            <GitHubLogo className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <AnimatedThemeToggler
            theme={theme}
            onThemeChange={setTheme}
            duration={420}
            className="w-8 h-8 rounded-full border border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] text-[#121212]/75 dark:text-[#F5F5F5]/75 hover:text-[#121212] dark:hover:text-[#F5F5F5] hover:bg-[#121212]/[0.09] dark:hover:bg-[#F5F5F5]/[0.12] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          />
        </div>
      </div>
    </header>
  );
};
