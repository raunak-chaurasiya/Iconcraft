import React, { useState } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { Menu, X, Sun, Moon, User } from 'lucide-react';
import type { ActiveTab } from '../../types';

export const Header: React.FC = () => {
  const { activeTab, setActiveTab, theme, toggleTheme } = useStudioStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: ActiveTab; label: string }[] = [
    { id: 'icons', label: 'Icons' },
    { id: 'docs', label: 'Docs' },
    { id: 'releases', label: 'Releases' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 dark:border-neutral-800/80 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md select-none transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        {/* 1. Left: Brand Mark & Name */}
        <button
          onClick={() => setActiveTab('icons')}
          className="flex items-center gap-2.5 cursor-pointer text-left group"
        >
          {/* 2x2 Square Grid Glyph */}
          <div className="w-6 h-6 grid grid-cols-2 gap-1 p-0.5">
            <div className="bg-black dark:bg-white rounded-xs" />
            <div className="bg-black dark:bg-white rounded-xs" />
            <div className="bg-black dark:bg-white rounded-xs" />
            <div className="bg-black dark:bg-white rounded-xs" />
          </div>
          <span className="font-bold text-lg tracking-tight text-neutral-900 dark:text-neutral-100">
            Iconcraft
          </span>
        </button>

        {/* 2. Center: Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActiveTab(link.id)}
              className={`text-xs font-medium transition-colors cursor-pointer ${
                activeTab === link.id
                  ? 'text-neutral-900 dark:text-neutral-100 font-semibold'
                  : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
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
            className="flex items-center gap-1.5 h-8 px-3 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200/80 dark:hover:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-medium transition-colors"
          >
            <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">&lt;&gt;</span>
            <span className="hidden sm:inline">GitHub</span>
            <span className="text-amber-500 text-[10px]">★</span>
            <span className="text-[11px] font-mono tabular-nums font-semibold">4.8k</span>
          </a>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={14} strokeWidth={1.75} /> : <Moon size={14} strokeWidth={1.75} />}
          </button>

          {/* User Profile Circle Pill */}
          <div className="w-8 h-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 flex items-center justify-center shadow-xs">
            <User size={14} strokeWidth={2} />
          </div>

          {/* Mobile Menu Hamburger (Visible on small screens) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                activeTab === link.id
                  ? 'bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 font-semibold'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900/60'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
