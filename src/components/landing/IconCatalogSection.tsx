import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { useStudioStore } from '../../store/useStudioStore';
import {
  CATEGORIES,
  LUCIDE_CATEGORY_IDS,
  TOTAL_LUCIDE_ICON_COUNT,
  getLoadedCatalogIcons,
  getLoadedCategoryIcons,
  loadAllCatalogIcons,
  loadCategories,
  loadCategoryIcons,
} from '../../engine/catalog';
import { IconCard } from '../canvas/IconCard';
import {
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import type { IconItem } from '../../types';

const INITIAL_ALL_CATEGORIES = ['navigation', 'arrows'] as const;

const getInitialPageSize = () =>
  typeof window !== 'undefined' && window.innerWidth < 640 ? 48 : 96;

function getGridLayout(viewportWidth: number): { cols: number; gap: number } {
  if (viewportWidth < 640) return { cols: 4, gap: 10 };
  if (viewportWidth < 768) return { cols: 6, gap: 12 };
  return { cols: 8, gap: 12 };
}

export const IconCatalogSection: React.FC = () => {
  const searchQuery = useStudioStore((s) => s.searchQuery);
  const setSearchQuery = useStudioStore((s) => s.setSearchQuery);
  const activeCategory = useStudioStore((s) => s.activeCategory);
  const setActiveCategory = useStudioStore((s) => s.setActiveCategory);
  const customIcons = useStudioStore((s) => s.customIcons);

  const [visibleCount, setVisibleCount] = useState(getInitialPageSize);
  const [catalogRevision, setCatalogRevision] = useState(0);
  const [isLoadingCategory, setIsLoadingCategory] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [gridWidth, setGridWidth] = useState(0);
  const [scrollMargin, setScrollMargin] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  const searchInputRef = useRef<HTMLInputElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setVisibleCount(getInitialPageSize());
  };

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    setVisibleCount(getInitialPageSize());
  };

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

  // Lazy-load only the category JSON chunks needed for the active filter & page size
  useEffect(() => {
    let cancelled = false;

    const loadNeeded = async () => {
      if (activeCategory === 'custom') {
        setIsLoadingCategory(false);
        return;
      }

      setIsLoadingCategory(true);
      try {
        if (searchQuery.trim()) {
          if (activeCategory === 'all') {
            await loadAllCatalogIcons();
          } else {
            await loadCategoryIcons(activeCategory);
          }
        } else if (activeCategory === 'all') {
          const loaded = getLoadedCatalogIcons();
          if (loaded.length === 0) {
            await loadCategories(INITIAL_ALL_CATEGORIES);
          } else if (visibleCount > loaded.length && loaded.length < TOTAL_LUCIDE_ICON_COUNT) {
            const unloaded = LUCIDE_CATEGORY_IDS.filter(
              (catId) => getLoadedCategoryIcons(catId).length === 0
            );
            if (unloaded.length > 0) {
              const nextBatch = unloaded.filter((id) => id !== 'general');
              await loadCategories(nextBatch.length > 0 ? nextBatch : ['general']);
            }
          }
        } else {
          await loadCategoryIcons(activeCategory);
        }

        if (!cancelled) {
          setCatalogRevision((prev) => prev + 1);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingCategory(false);
        }
      }
    };

    void loadNeeded();
    return () => {
      cancelled = true;
    };
  }, [activeCategory, searchQuery, visibleCount]);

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

  const filteredIcons: IconItem[] = useMemo(() => {
    void catalogRevision;
    let pool: IconItem[];

    if (activeCategory === 'custom') {
      pool = customIcons;
    } else if (activeCategory === 'all') {
      pool = [...customIcons, ...getLoadedCatalogIcons()];
    } else {
      pool = getLoadedCategoryIcons(activeCategory);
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
  }, [searchQuery, activeCategory, customIcons, catalogRevision]);

  const displayedIcons = useMemo(() => {
    return filteredIcons.slice(0, visibleCount);
  }, [filteredIcons, visibleCount]);

  const totalCatalogPoolCount =
    activeCategory === 'all' && !searchQuery.trim()
      ? customIcons.length + TOTAL_LUCIDE_ICON_COUNT
      : filteredIcons.length;

  const hasMore = displayedIcons.length < totalCatalogPoolCount;
  const remainingCount = Math.max(0, totalCatalogPoolCount - displayedIcons.length);

  const { cols, gap } = getGridLayout(viewportWidth);
  const totalRows = Math.ceil(displayedIcons.length / cols);
  const cardSize = gridWidth > 0 ? Math.max(48, (gridWidth - gap * (cols - 1)) / cols) : 112;
  const rowHeight = cardSize + gap;

  useEffect(() => {
    const container = gridContainerRef.current;
    if (!container) return;

    const measure = () => {
      setGridWidth(container.clientWidth);
      setViewportWidth(window.innerWidth);
      setScrollMargin(container.offsetTop);
    };

    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [displayedIcons.length]);

  const rowVirtualizer = useWindowVirtualizer({
    count: gridWidth > 0 ? totalRows : 0,
    estimateSize: () => rowHeight,
    overscan: 3,
    scrollMargin,
  });

  const virtualRows = rowVirtualizer.getVirtualItems();

  return (
    <section id="icon-catalog-section" className="py-10 px-4 sm:px-6 max-w-6xl mx-auto w-full">
      {/* 1. Section Header & Search Input */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-foreground">
              Icon Catalog
            </h2>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-foreground/[0.05] border border-border text-foreground/70 font-medium uppercase">
              MIT
            </span>
          </div>
          <p className="mt-1 text-xs text-foreground/60">
            Click any icon to edit size, stroke, color, or copy code
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-72">
          <Search
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/45"
          />
          <input
            ref={searchInputRef}
            type="text"
            aria-label="Search icons"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search 2,000+ icons..."
            className="w-full h-10 bg-foreground/[0.04] border border-border rounded-full pl-9 pr-12 text-xs text-foreground placeholder-foreground/40 focus:outline-none focus:border-foreground/40 transition-colors"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono text-foreground/50 bg-background border border-border rounded shadow-2xs">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* 2. Category Filter Pills */}
      <div className="relative">
        <div
          ref={categoryScrollRef}
          onScroll={updateCategoryScroll}
          role="group"
          aria-label="Icon categories"
          className="flex items-center gap-2 overflow-x-auto pb-4 pt-1 pr-1 text-xs scrollbar-none"
        >
          <button
            type="button"
            aria-pressed={activeCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`h-8 px-4 rounded-full font-medium transition-colors cursor-pointer shrink-0 ${
              activeCategory === 'all'
                ? 'bg-primary text-primary-foreground shadow-xs'
                : 'bg-foreground/[0.04] text-foreground/65 hover:text-foreground border border-border'
            }`}
          >
            All
          </button>
          {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={activeCategory === cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`h-8 px-4 rounded-full font-medium transition-colors cursor-pointer shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-primary text-primary-foreground shadow-xs'
                  : 'bg-foreground/[0.04] text-foreground/65 hover:text-foreground border border-border'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
        {canScrollLeft && (
          <div className="absolute inset-y-0 left-0 z-10 flex items-start bg-gradient-to-r from-background via-background/90 to-transparent pt-1">
            <button
              type="button"
              onClick={() =>
                categoryScrollRef.current?.scrollBy({ left: -240, behavior: 'smooth' })
              }
              aria-label="Scroll categories left"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm"
            >
              <ChevronLeft size={15} />
            </button>
          </div>
        )}
        {canScrollRight && (
          <div className="absolute inset-y-0 right-0 z-10 flex items-start bg-gradient-to-l from-background via-background/90 to-transparent pt-1">
            <button
              type="button"
              onClick={() =>
                categoryScrollRef.current?.scrollBy({ left: 240, behavior: 'smooth' })
              }
              aria-label="Scroll categories right"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>

      {/* 3. Virtualized Icon Grid (@tanstack/react-virtual) */}
      {displayedIcons.length > 0 ? (
        <div className="mt-2">
          {gridWidth > 0 ? (
            <div
              ref={gridContainerRef}
              className="relative w-full"
              style={{ height: `${Math.max(0, rowVirtualizer.getTotalSize() - gap)}px` }}
            >
              {virtualRows.map((virtualRow) => {
                const start = virtualRow.index * cols;
                const rowIcons = displayedIcons.slice(start, start + cols);
                return (
                  <div
                    key={virtualRow.key}
                    className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5 sm:gap-3 absolute top-0 left-0 w-full"
                    style={{
                      transform: `translateY(${virtualRow.start - scrollMargin}px)`,
                    }}
                  >
                    {rowIcons.map((icon) => (
                      <IconCard key={icon.id} icon={icon} />
                    ))}
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              ref={gridContainerRef}
              className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5 sm:gap-3"
            >
              {displayedIcons.map((icon) => (
                <IconCard key={icon.id} icon={icon} />
              ))}
            </div>
          )}

          {/* Load More Button */}
          {hasMore && (
            <div className="pt-8 pb-4 flex justify-center">
              <button
                type="button"
                disabled={isLoadingCategory}
                onClick={() => setVisibleCount((prev) => prev + getInitialPageSize())}
                className="h-10 px-6 rounded-full bg-foreground/[0.05] hover:bg-foreground/10 disabled:opacity-50 border border-border text-xs font-medium text-foreground transition-colors flex items-center gap-2 cursor-pointer shadow-2xs"
              >
                <span className="tabular-nums">
                  {isLoadingCategory
                    ? 'Loading icons...'
                    : `Load more (${remainingCount} remaining)`}
                </span>
                <ChevronDown size={14} />
              </button>
            </div>
          )}
        </div>
      ) : isLoadingCategory ? (
        <div className="mt-2 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5 sm:gap-3">
          {Array.from({ length: 16 }).map((_, idx) => (
            <div
              key={idx}
              className="aspect-square rounded-2xl sm:rounded-3xl border border-border bg-foreground/[0.03] animate-pulse"
            />
          ))}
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
            <div className="py-16 flex flex-col items-center justify-center text-center p-6 border border-dashed border-foreground/15 rounded-3xl bg-foreground/[0.02]">
              <Sparkles size={24} className="text-foreground/45 mb-2" />
              <h3 className="text-sm font-medium text-foreground">
                No icons found{trimmedQuery ? ` for "${trimmedQuery}"` : ''}
              </h3>
              <p className="text-xs text-foreground/55 mt-1 max-w-sm">
                Couldn&apos;t find what you need? Request this icon on GitHub or reset your filters.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={requestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 px-4 rounded-full bg-primary hover:opacity-85 text-primary-foreground text-xs font-medium transition-opacity inline-flex items-center gap-1.5"
                >
                  <span>Request on GitHub</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </a>
                {(trimmedQuery || activeCategory !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      handleSearchChange('');
                      handleCategoryChange('all');
                    }}
                    className="h-9 px-4 rounded-full bg-foreground/[0.05] hover:bg-foreground/10 border border-border text-xs font-medium text-foreground transition-colors cursor-pointer"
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
