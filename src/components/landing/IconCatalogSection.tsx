import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { ALL_LUCIDE_ICONS, CATEGORIES } from '../../engine/catalog';
import { IconCard } from '../canvas/IconCard';
import { Search, ChevronDown, ChevronLeft, ChevronRight, Sparkles, ArrowUpRight } from 'lucide-react';

const getInitialPageSize = () =>
  typeof window !== 'undefined' && window.innerWidth < 640 ? 48 : 96;

export const IconCatalogSection: React.FC = () => {
  const searchQuery = useStudioStore((s) => s.searchQuery);
  const setSearchQuery = useStudioStore((s) => s.setSearchQuery);
  const activeCategory = useStudioStore((s) => s.activeCategory);
  const setActiveCategory = useStudioStore((s) => s.setActiveCategory);
  const customIcons = useStudioStore((s) => s.customIcons);
  const [visibleCount, setVisibleCount] = useState(getInitialPageSize);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const updateCategoryScroll = () => {
    const element = categoryScrollRef.current;
    if (!element) return;
    setCanScrollLeft(element.scrollLeft > 0);
    setCanScrollRight(element.scrollLeft + element.clientWidth < element.scrollWidth - 1);
  };

  useEffect(() => {
    const frame = requestAnimationFrame(updateCategoryScroll);
    window.addEventListener('resize', updateCategoryScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', updateCategoryScroll);
    };
  }, []);

  useEffect(() => {
    setVisibleCount(getInitialPageSize());
  }, [searchQuery, activeCategory]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredIcons = useMemo(() => {
    let pool = [...customIcons, ...ALL_LUCIDE_ICONS];

    if (activeCategory === 'custom') {
      pool = customIcons;
    } else if (activeCategory !== 'all') {
      pool = ALL_LUCIDE_ICONS.filter((icon) => icon.category === activeCategory);
    }

    if (!searchQuery.trim()) {
      return pool;
    }

    const query = searchQuery.toLowerCase().trim();
    return pool.filter(
      (icon) =>
        icon.name.toLowerCase().includes(query) ||
        icon.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }, [searchQuery, activeCategory, customIcons]);

  const displayedIcons = useMemo(() => {
    return filteredIcons.slice(0, visibleCount);
  }, [filteredIcons, visibleCount]);

  const hasMore = visibleCount < filteredIcons.length;

  return (
    <section id="icon-catalog-section" className="py-10 px-4 sm:px-6 max-w-6xl mx-auto w-full">
      {/* 1. Section Header & Search Input */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-[#121212] dark:text-[#F5F5F5]">
              Icon Catalog
            </h2>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] border border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212]/70 dark:text-[#F5F5F5]/70 font-medium uppercase">
              MIT
            </span>
          </div>
          <p className="mt-1 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
            Click any icon to edit size, stroke, color, or copy code
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-72">
          <Search
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#121212]/45 dark:text-[#F5F5F5]/45"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 2,000+ icons..."
            className="w-full h-10 bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#121212]/12 dark:border-[#F5F5F5]/14 rounded-full pl-9 pr-12 text-xs text-[#121212] dark:text-[#F5F5F5] placeholder-[#121212]/40 dark:placeholder-[#F5F5F5]/40 focus:outline-none focus:border-[#121212]/40 dark:focus:border-[#F5F5F5]/40 transition-colors"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-[#121212]/50 dark:text-[#F5F5F5]/50 bg-[#F5F5F5] dark:bg-[#121212] border border-[#121212]/12 dark:border-[#F5F5F5]/14 rounded shadow-2xs">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* 2. Category Filter Pills */}
      <div className="relative">
        <div
          ref={categoryScrollRef}
          onScroll={updateCategoryScroll}
          className="flex items-center gap-2 overflow-x-auto pb-4 pt-1 pr-1 text-xs scrollbar-none"
        >
          <button
            onClick={() => setActiveCategory('all')}
            className={`h-8 px-4 rounded-full font-medium transition-colors cursor-pointer shrink-0 ${activeCategory === 'all'
              ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] shadow-xs'
              : 'bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] text-[#121212]/65 dark:text-[#F5F5F5]/65 hover:text-[#121212] dark:hover:text-[#F5F5F5] border border-[#121212]/12 dark:border-[#F5F5F5]/14'
              }`}
          >
            All
          </button>
          {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`h-8 px-4 rounded-full font-medium transition-colors cursor-pointer shrink-0 ${activeCategory === cat.id
                ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] shadow-xs'
                : 'bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] text-[#121212]/65 dark:text-[#F5F5F5]/65 hover:text-[#121212] dark:hover:text-[#F5F5F5] border border-[#121212]/12 dark:border-[#F5F5F5]/14'
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
        {canScrollLeft && (
          <div className="absolute inset-y-0 left-0 z-10 flex items-start bg-gradient-to-r from-[#F5F5F5] via-[#F5F5F5]/90 to-transparent pt-1 dark:from-[#121212] dark:via-[#121212]/90">
            <button
              type="button"
              onClick={() => categoryScrollRef.current?.scrollBy({ left: -240, behavior: 'smooth' })}
              aria-label="Scroll categories left"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#121212]/15 bg-[#F5F5F5]/90 text-[#121212] shadow-sm dark:border-[#F5F5F5]/15 dark:bg-[#121212]/90 dark:text-[#F5F5F5]"
            >
              <ChevronLeft size={15} />
            </button>
          </div>
        )}
        {canScrollRight && (
          <div className="absolute inset-y-0 right-0 z-10 flex items-start bg-gradient-to-l from-[#F5F5F5] via-[#F5F5F5]/90 to-transparent pt-1 dark:from-[#121212] dark:via-[#121212]/90">
            <button
              type="button"
              onClick={() => categoryScrollRef.current?.scrollBy({ left: 240, behavior: 'smooth' })}
              aria-label="Scroll categories right"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#121212]/15 bg-[#F5F5F5]/90 text-[#121212] shadow-sm dark:border-[#F5F5F5]/15 dark:bg-[#121212]/90 dark:text-[#F5F5F5]"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>

      {/* 3. Icon Grid (4 cols on mobile, 8 on desktop) */}
      {displayedIcons.length > 0 ? (
        <div className="mt-2">
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5 sm:gap-3">
            {displayedIcons.map((icon) => (
              <IconCard key={icon.id} icon={icon} />
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="pt-8 pb-4 flex justify-center">
              <button
                onClick={() => setVisibleCount((prev) => prev + 64)}
                className="h-10 px-6 rounded-full bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] hover:bg-[#121212]/10 dark:hover:bg-[#F5F5F5]/15 border border-[#121212]/12 dark:border-[#F5F5F5]/14 text-xs font-medium text-[#121212] dark:text-[#F5F5F5] transition-colors flex items-center gap-2 cursor-pointer shadow-2xs"
              >
                <span className="tabular-nums">Load more ({filteredIcons.length - visibleCount} remaining)</span>
                <ChevronDown size={14} />
              </button>
            </div>
          )}
        </div>
      ) : (
        (() => {
          const trimmedQuery = searchQuery.trim();
          const issueParams = new URLSearchParams({
            title: trimmedQuery ? `Icon request: ${trimmedQuery}` : 'Icon request',
            body: trimmedQuery
              ? `**Requested icon:** ${trimmedQuery}\n\n**Use case:**\n`
              : '**Requested icon:**\n\n**Use case:**\n',
          });
          const requestUrl = `https://github.com/raunak-chaurasiya/Iconcraft/issues/new?${issueParams.toString()}`;

          return (
            <div className="py-16 flex flex-col items-center justify-center text-center p-6 border border-dashed border-[#121212]/15 dark:border-[#F5F5F5]/15 rounded-3xl bg-[#121212]/[0.02] dark:bg-[#F5F5F5]/[0.03]">
              <Sparkles size={24} className="text-[#121212]/45 dark:text-[#F5F5F5]/45 mb-2" />
              <h3 className="text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
                No icons found{trimmedQuery ? ` for "${trimmedQuery}"` : ''}
              </h3>
              <p className="text-xs text-[#121212]/55 dark:text-[#F5F5F5]/55 mt-1 max-w-sm">
                Couldn&apos;t find what you need? Request this icon on GitHub or reset your filters.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={requestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-4 rounded-full bg-[#121212] dark:bg-[#F5F5F5] hover:opacity-85 text-[#F5F5F5] dark:text-[#121212] text-xs font-medium transition-opacity inline-flex items-center gap-1.5"
                >
                  <span>Request on GitHub</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </a>
                {(trimmedQuery || activeCategory !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                    className="h-9 px-4 rounded-full bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] hover:bg-[#121212]/10 dark:hover:bg-[#F5F5F5]/15 border border-[#121212]/12 dark:border-[#F5F5F5]/14 text-xs font-medium text-[#121212] dark:text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          );
        })()
      )}
    </section>
  );
};
