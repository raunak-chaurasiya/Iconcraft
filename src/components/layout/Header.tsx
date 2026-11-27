import React from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { Sun, Moon } from 'lucide-react';
import EyeTracker from '../ui/EyeTracker';
import type { ActiveTab } from '../../types';

interface HeaderProps {
  onTabChange?: (tab: ActiveTab) => void;
}

export const Header: React.FC<HeaderProps> = ({ onTabChange }) => {
  const { activeTab, setActiveTab, theme, toggleTheme } = useStudioStore();

  const selectTab = (tab: ActiveTab) => {
    if (onTabChange) onTabChange(tab);
    else setActiveTab(tab);
  };

  const navLinks: { id: ActiveTab; label: string }[] = [
    { id: 'icons', label: 'Icons' },
    { id: 'docs', label: 'Docs' },
    { id: 'releases', label: 'Releases' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#000000]/10 bg-[#F5F5F5]/75 backdrop-blur-xl select-none transition-colors dark:border-[#F5F5F5]/12 dark:bg-[#000000]/75">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        {/* 1. Left: Brand Mark & Name with EyeTracker */}
        <div className="flex items-center gap-3">
          <div className="logo-test relative flex items-center justify-center">
            <EyeTracker
              size={32}
              shape="Cube"
              eyes="Slant"
              within="body"
            />
          </div>
          <button
            onClick={() => selectTab('icons')}
            className="font-medium text-lg tracking-tight text-[#000000] dark:text-[#F5F5F5] cursor-pointer hover:opacity-80 transition-opacity"
          >
            Iconcraft
          </button>
        </div>

        {/* 2. Center: Navigation Links (Desktop & Tablet) */}
        <nav className="hidden sm:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => selectTab(link.id)}
              className={`text-xs transition-colors cursor-pointer ${activeTab === link.id
                ? 'text-[#000000] dark:text-[#F5F5F5] font-medium'
                : 'text-[#000000]/55 dark:text-[#F5F5F5]/55 hover:text-[#000000] dark:hover:text-[#F5F5F5] font-normal'
                }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* 3. Right: GitHub Badge, Avatar / Theme Toggle, Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5">
          {/* GitHub Star Pill Button */}
          <a
            href="https://github.com/raunak-chaurasiya/Iconcraft"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#000000]/[0.05] dark:bg-[#F5F5F5]/[0.08] hover:bg-[#000000]/10 dark:hover:bg-[#F5F5F5]/15 border border-[#000000]/12 dark:border-[#F5F5F5]/14 text-[#000000] dark:text-[#F5F5F5] text-xs font-medium transition-colors"
          >
            <span className="font-mono text-[11px] text-[#000000]/55 dark:text-[#F5F5F5]/55">&lt;&gt;</span>
            <span className="hidden sm:inline">GitHub</span>
            <span className="text-[#000000] dark:text-[#F5F5F5] text-[10px]">★</span>
            <span className="text-[11px] font-mono tabular-nums font-medium">4.8k</span>
          </a>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full border border-[#000000]/12 dark:border-[#F5F5F5]/14 bg-[#000000]/[0.05] dark:bg-[#F5F5F5]/[0.08] text-[#000000]/75 dark:text-[#F5F5F5]/75 hover:text-[#000000] dark:hover:text-[#F5F5F5] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={14} strokeWidth={1.75} /> : <Moon size={14} strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </header>
  );
};
