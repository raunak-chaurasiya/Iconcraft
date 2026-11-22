import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, UploadCloud, Code2, Sun, Moon, LayoutGrid } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import type { ActiveTab } from '../../types';

export const Header: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    setUploadModalOpen,
    theme,
    toggleTheme,
    showStudioView,
    setShowStudioView,
  } = useStudioStore();
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Global Cmd+K or Ctrl+K shortcut to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setActiveTab('icons');
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setActiveTab]);

  const navTabs: { id: ActiveTab; label: string }[] = [
    { id: 'icons', label: 'Icons' },
    { id: 'docs', label: 'Docs' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contribute', label: 'Contribute' },
    { id: 'releases', label: 'Releases' },
  ];

  return (
    <header className="h-14 border-b border-zinc-800/80 light:border-zinc-200 bg-zinc-950/80 light:bg-white/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40 select-none transition-colors">
      {/* 1. Brand Logo & Name */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={() => setActiveTab('icons')}
          className="flex items-center gap-2.5 text-left cursor-pointer group"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 light:text-emerald-600 group-hover:scale-105 transition-transform">
            <Code2 size={18} />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-base tracking-tight text-zinc-100 light:text-zinc-900">
              IconCraft
            </span>
            <span className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 light:bg-zinc-100 text-zinc-400 light:text-zinc-600 border border-zinc-800 light:border-zinc-300">
              v1.0.3
            </span>
          </div>
        </button>
      </div>

      {/* 2. Page Navigation Tabs */}
      <nav className="hidden md:flex items-center gap-1 mx-4">
        {navTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'text-zinc-100 light:text-zinc-950 font-semibold'
                  : 'text-zinc-400 light:text-zinc-600 hover:text-zinc-200 light:hover:text-zinc-900'
              }`}
            >
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-2 right-2 h-0.5 bg-emerald-500 light:bg-emerald-600 rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* 3. Global Search Bar */}
      <div className="flex-1 max-w-xs mx-2">
        <div className="relative group">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-zinc-300 light:group-focus-within:text-zinc-700 transition-colors"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeTab !== 'icons') setActiveTab('icons');
            }}
            placeholder="Search icons... (⌘K)"
            className="w-full bg-zinc-900 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 rounded-lg pl-8 pr-12 py-1.5 text-xs text-zinc-200 light:text-zinc-900 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 light:focus:border-zinc-400 transition-all"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center text-[10px] font-mono text-zinc-500 bg-zinc-800/60 light:bg-zinc-200/60 border border-zinc-700/40 light:border-zinc-300 rounded px-1 py-0.5">
            ⌘K
          </div>
        </div>
      </div>

      {/* 4. Controls: Studio View, Import, Theme Toggle, GitHub */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Studio View toggle */}
        {activeTab === 'icons' && (
          <button
            onClick={() => setShowStudioView(!showStudioView)}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              showStudioView
                ? 'bg-emerald-500/10 text-emerald-400 light:text-emerald-600 border-emerald-500/30'
                : 'bg-zinc-900 light:bg-zinc-100 text-zinc-400 light:text-zinc-600 border-zinc-800 light:border-zinc-300 hover:text-zinc-200'
            }`}
            title="Toggle between Landing page and Full Studio Workbench"
          >
            <LayoutGrid size={13} />
            <span>{showStudioView ? 'Workbench' : 'Studio'}</span>
          </button>
        )}

        {/* Drop/Import button */}
        <button
          onClick={() => setUploadModalOpen(true)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-900 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 text-zinc-300 light:text-zinc-700 hover:text-zinc-100 light:hover:text-zinc-950 text-xs font-medium transition-colors cursor-pointer"
          title="Import or drag-and-drop custom SVG"
        >
          <UploadCloud size={14} />
          <span className="hidden xl:inline">Import SVG</span>
        </button>

        {/* Theme Toggle (Dark / Light) */}
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-lg bg-zinc-900 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 text-zinc-400 light:text-zinc-600 hover:text-zinc-100 light:hover:text-zinc-950 transition-colors cursor-pointer"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle color theme"
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {/* GitHub link */}
        <a
          href="https://github.com/raunak-chaurasiya/Iconcraft"
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 rounded-lg text-zinc-400 light:text-zinc-600 hover:text-zinc-100 light:hover:text-zinc-950 hover:bg-zinc-900 light:hover:bg-zinc-100 transition-colors"
          title="View on GitHub"
          aria-label="GitHub Repository"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        </a>
      </div>
    </header>
  );
};
