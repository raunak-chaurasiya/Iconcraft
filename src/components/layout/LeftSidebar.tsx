import React, { useMemo } from 'react';
import { CATEGORIES, ALL_LUCIDE_ICONS } from '../../engine/catalog';
import { useStudioStore } from '../../store/useStudioStore';
import * as LucideIcons from 'lucide-react';
import { Sparkles, Trash2 } from 'lucide-react';

export const LeftSidebar: React.FC = () => {
  const { activeCategory, setActiveCategory, customIcons, clearCustomIcons } = useStudioStore();

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: ALL_LUCIDE_ICONS.length + customIcons.length,
      custom: customIcons.length,
    };
    ALL_LUCIDE_ICONS.forEach((icon) => {
      counts[icon.category] = (counts[icon.category] || 0) + 1;
    });
    return counts;
  }, [customIcons]);

  return (
    <aside className="w-64 border-r border-[#000000]/12 dark:border-[#F5F5F5]/14 bg-[#F5F5F5] dark:bg-[#000000] flex flex-col h-[calc(100vh-3.5rem)] select-none shrink-0 overflow-y-auto transition-colors">
      {/* Custom Uploads Pinned Header */}
      <div className="p-3">
        <div
          onClick={() => setActiveCategory('custom')}
          className={`flex items-center justify-between p-2.5 rounded-lg border transition-all cursor-pointer ${activeCategory === 'custom'
              ? 'bg-[#000000] dark:bg-[#F5F5F5] border-[#000000] dark:border-[#F5F5F5] text-[#F5F5F5] dark:text-[#000000]'
              : 'bg-[#000000]/[0.04] dark:bg-[#F5F5F5]/[0.06] border-[#000000]/12 dark:border-[#F5F5F5]/14 text-[#000000]/80 dark:text-[#F5F5F5]/80 hover:border-[#000000]/30 dark:hover:border-[#F5F5F5]/30'
            }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles size={16} />
            <span className="text-xs font-medium">My Custom SVGs</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] font-mono font-medium px-1.5 py-0.5 rounded-full ${activeCategory === 'custom' ? 'bg-[#F5F5F5]/20 dark:bg-[#000000]/15' : 'bg-[#000000]/10 dark:bg-[#F5F5F5]/12 text-[#000000]/75 dark:text-[#F5F5F5]/75'}`}>
              {customIcons.length}
            </span>
            {customIcons.length > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm('Clear all uploaded custom SVGs?')) {
                    clearCustomIcons();
                  }
                }}
                title="Clear all"
                className="p-1 opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Trash2 size={12} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="px-3 pb-2 pt-1">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[#000000]/50 dark:text-[#F5F5F5]/50 px-2 py-1 font-medium">
          Categories ({ALL_LUCIDE_ICONS.length} Icons)
        </div>
        <div className="space-y-0.5 mt-1">
          {CATEGORIES.filter((c) => c.id !== 'custom').map((category) => {
            const IconComponent =
              (LucideIcons[category.iconName] as React.ElementType) || LucideIcons.Folder;

            const isActive = activeCategory === category.id;
            const count = categoryCounts[category.id] || 0;

            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${isActive
                    ? 'bg-[#000000]/[0.08] dark:bg-[#F5F5F5]/[0.1] text-[#000000] dark:text-[#F5F5F5] font-medium'
                    : 'text-[#000000]/65 dark:text-[#F5F5F5]/65 hover:text-[#000000] dark:hover:text-[#F5F5F5] hover:bg-[#000000]/[0.04] dark:hover:bg-[#F5F5F5]/[0.05] font-normal'
                  }`}
              >
                <div className="flex items-center gap-2.5 truncate pr-1">
                  <IconComponent size={15} className={isActive ? 'text-[#000000] dark:text-[#F5F5F5]' : 'text-[#000000]/50 dark:text-[#F5F5F5]/50'} />
                  <span className="truncate">{category.name}</span>
                </div>
                <span className="text-[10px] font-mono text-[#000000]/50 dark:text-[#F5F5F5]/50 shrink-0">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-auto p-3 border-t border-[#000000]/12 dark:border-[#F5F5F5]/14 text-[11px] text-[#000000]/60 dark:text-[#F5F5F5]/60">
        <div className="flex items-center justify-between">
          <span>Active Library</span>
          <span className="font-mono text-[#000000] dark:text-[#F5F5F5] font-medium">2,089 Icons</span>
        </div>
      </div>
    </aside>
  );
};
