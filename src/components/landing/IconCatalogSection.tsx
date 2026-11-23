import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { ALL_LUCIDE_ICONS, CATEGORIES } from '../../engine/catalog';
import { IconCard } from '../canvas/IconCard';
import { Search, ChevronDown, Sparkles } from 'lucide-react';

const PAGE_SIZE = 96;

export const IconCatalogSection: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    customIcons,
    setUploadModalOpen,
  } = useStudioStore();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, activeCategory]);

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
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
              Icon Catalog
            </h2>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 font-semibold uppercase">
              MIT
            </span>
          </div>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            Tap any glyph to grab SVG snippet
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-72">
          <Search
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500"
          />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 2,000+ icons..."
            className="w-full h-10 bg-neutral-100/90 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 rounded-full pl-9 pr-12 text-xs text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-600 transition-colors"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-neutral-400 dark:text-neutral-500 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded shadow-2xs">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* 2. Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 pt-1 text-xs scrollbar-none">
        <button
          onClick={() => setActiveCategory('all')}
          className={`h-8 px-4 rounded-full font-medium transition-colors cursor-pointer shrink-0 ${
            activeCategory === 'all'
              ? 'bg-black dark:bg-white text-white dark:text-black shadow-xs'
              : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white border border-neutral-200/80 dark:border-neutral-800'
          }`}
        >
          All
        </button>
        {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`h-8 px-4 rounded-full font-medium transition-colors cursor-pointer shrink-0 ${
              activeCategory === cat.id
                ? 'bg-black dark:bg-white text-white dark:text-black shadow-xs'
                : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white border border-neutral-200/80 dark:border-neutral-800'
            }`}
          >
            {cat.name}
          </button>
        ))}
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
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="h-10 px-6 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200/80 dark:hover:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-800 text-xs font-medium text-neutral-800 dark:text-neutral-200 transition-colors flex items-center gap-2 cursor-pointer shadow-2xs"
              >
                <span className="tabular-nums">Load more ({filteredIcons.length - visibleCount} remaining)</span>
                <ChevronDown size={14} />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="py-16 flex flex-col items-center justify-center text-center p-6 border border-dashed border-neutral-200 dark:border-neutral-800 rounded-3xl bg-neutral-50 dark:bg-neutral-900/50">
          <Sparkles size={24} className="text-neutral-400 mb-2" />
          <h3 className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
            No icons found
          </h3>
          <p className="text-xs text-neutral-500 mt-1">
            Try a different keyword or select another category.
          </p>
        </div>
      )}
    </section>
  );
};
