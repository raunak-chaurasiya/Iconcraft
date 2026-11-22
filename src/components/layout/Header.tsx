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
    <header className="h-14 border-b border-white/[0.08] light:border-black/[0.08] bg-[#0f0f10]/90 light:bg-[#fafafa]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40 select-none">
      {/* 1. Brand Mark & Title */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={() => setActiveTab('icons')}
          className="flex items-center gap-2.5 text-left cursor-pointer"
        >
          <div className="flex items-center justify-center w-7 h-7 rounded-md bg-[#232325] light:bg-[#f4f4f5] border border-white/[0.08] light:border-black/[0.08] text-[#ededed] light:text-[#171717]">
            <Code2 size={16} strokeWidth={1.5} />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-sm tracking-tight text-[#ededed] light:text-[#171717]">
              IconCraft
            </span>
            <span className="text-[11px] font-mono text-[#85858b] light:text-[#737373]">
              v1.0.3
            </span>
          </div>
        </button>
      </div>

      {/* 2. Navigation Tabs */}
      <nav className="hidden md:flex items-center gap-1 mx-4">
        {navTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative h-8 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#ededed] light:text-[#171717]'
                  : 'text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717]'
              }`}
            >
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-2 right-2 h-0.5 bg-emerald-500 light:bg-emerald-600 rounded-full"
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* 3. Global Search Input */}
      <div className="flex-1 max-w-xs mx-2">
        <div className="relative">
          <Search
            size={14}
            strokeWidth={1.5}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#85858b] light:text-[#737373]"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (activeTab !== 'icons') setActiveTab('icons');
            }}
            placeholder="Search"
            className="w-full h-8 bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] rounded-md pl-8 pr-12 text-xs text-[#ededed] light:text-[#171717] placeholder-[#85858b] light:placeholder-[#737373] focus:outline-none focus:border-white/20 light:focus:border-black/20 transition-colors"
          />
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-[#85858b] light:text-[#737373] bg-[#232325] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06] rounded">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* 4. Chrome Actions */}
      <div className="flex items-center gap-1.5 shrink-0">
        {activeTab === 'icons' && (
          <button
            onClick={() => setShowStudioView(!showStudioView)}
            className={`hidden sm:flex items-center gap-1.5 h-8 px-2.5 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
              showStudioView
                ? 'bg-[#232325] light:bg-[#f4f4f5] text-[#ededed] light:text-[#171717] border-white/20 light:border-black/20'
                : 'bg-transparent text-[#a1a1a6] light:text-[#525252] border-white/[0.08] light:border-black/[0.08] hover:text-[#ededed] light:hover:text-[#171717]'
            }`}
          >
            <LayoutGrid size={13} strokeWidth={1.5} />
            <span>{showStudioView ? 'Workbench' : 'Studio'}</span>
          </button>
        )}

        <button
          onClick={() => setUploadModalOpen(true)}
          className="flex items-center gap-1.5 h-8 px-2.5 rounded-md bg-[#232325] light:bg-[#f4f4f5] border border-white/[0.08] light:border-black/[0.08] text-[#a1a1a6] light:text-[#525252] hover:text-[#ededed] light:hover:text-[#171717] text-xs font-medium transition-colors cursor-pointer"
        >
          <UploadCloud size={14} strokeWidth={1.5} />
          <span className="hidden xl:inline">Import SVG</span>
        </button>

        <button
          onClick={toggleTheme}
          className="h-8 w-8 flex items-center justify-center rounded-md border border-white/[0.08] light:border-black/[0.08] text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717] transition-colors cursor-pointer"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={14} strokeWidth={1.5} /> : <Moon size={14} strokeWidth={1.5} />}
        </button>

        <a
          href="https://github.com/raunak-chaurasiya/Iconcraft"
          target="_blank"
          rel="noopener noreferrer"
          className="h-8 w-8 flex items-center justify-center rounded-md border border-white/[0.08] light:border-black/[0.08] text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717] transition-colors"
          aria-label="GitHub"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        </a>
      </div>
    </header>
  );
};
