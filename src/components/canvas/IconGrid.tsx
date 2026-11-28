import React, { useMemo, useState, useEffect } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { ALL_LUCIDE_ICONS } from '../../engine/catalog';
import { IconCard } from './IconCard';
import { SearchX, Sparkles, ChevronDown } from 'lucide-react';

const PAGE_SIZE = 120;

export const IconGrid: React.FC = () => {
  const { searchQuery, activeCategory, customIcons, setUploadModalOpen } = useStudioStore();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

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

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  return (
    <div id="icon-explorer" className="space-y-4 pt-4">
      {/* Count & filter header */}
      <div className="flex items-center justify-between text-xs text-[#121212]/55 dark:text-[#F5F5F5]/55 pb-2 border-b border-[#121212]/12 dark:border-[#F5F5F5]/14">
        <span className="font-mono tabular-nums">
          Showing {displayedIcons.length} of {filteredIcons.length} icons
        </span>
        {searchQuery && (
          <span className="font-mono text-[#121212] dark:text-[#F5F5F5]">
            "{searchQuery}"
          </span>
        )}
      </div>

      {/* Grid */}
      {displayedIcons.length > 0 ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2.5">
            {displayedIcons.map((icon) => (
              <IconCard key={icon.id} icon={icon} />
            ))}
          </div>

          {/* Load More */}
          {hasMore && (
            <div className="pt-8 pb-12 flex justify-center">
              <button
                onClick={handleLoadMore}
                className="h-9 px-4 rounded-md bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] border border-[#121212]/12 dark:border-[#F5F5F5]/14 text-xs font-medium text-[#121212] dark:text-[#F5F5F5] hover:bg-[#121212]/10 dark:hover:bg-[#F5F5F5]/15 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span className="tabular-nums">Load {filteredIcons.length - visibleCount} more</span>
                <ChevronDown size={13} strokeWidth={1.5} />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="py-20 flex flex-col items-center justify-center text-center p-6 border border-dashed border-[#121212]/15 dark:border-[#F5F5F5]/15 rounded-xl bg-[#F5F5F5] dark:bg-[#121212]">
          {activeCategory === 'custom' && customIcons.length === 0 ? (
            <>
              <div className="w-10 h-10 rounded-lg bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] border border-[#121212]/12 dark:border-[#F5F5F5]/14 flex items-center justify-center text-[#121212] dark:text-[#F5F5F5] mb-3">
                <Sparkles size={18} strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">No custom SVGs uploaded</h3>
              <p className="text-xs text-[#121212]/55 dark:text-[#F5F5F5]/55 max-w-sm mt-1">
                Drag and drop SVG files or paste code to normalize into React components.
              </p>
              <button
                onClick={() => setUploadModalOpen(true)}
                className="mt-4 h-8 px-3 rounded-md bg-[#121212] dark:bg-[#F5F5F5] text-xs font-medium text-[#F5F5F5] dark:text-[#121212] hover:opacity-85 transition-opacity cursor-pointer"
              >
                Import SVG
              </button>
            </>
          ) : (
            <>
              <SearchX size={28} strokeWidth={1.5} className="text-[#121212]/50 dark:text-[#F5F5F5]/50 mb-3" />
              <h3 className="text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">No icons found</h3>
              <p className="text-xs text-[#121212]/55 dark:text-[#F5F5F5]/55 mt-1">
                Try searching for alternate keywords or browse categories.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
};
