import React from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { Layers, BookOpen, CheckCircle2 } from 'lucide-react';
import type { ActiveTab } from '../../types';

interface MobileBottomNavProps {
  onTabChange?: (tab: ActiveTab) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onTabChange }) => {
  const { activeTab, setActiveTab } = useStudioStore();

  const selectTab = (tab: ActiveTab) => {
    if (onTabChange) onTabChange(tab);
    else setActiveTab(tab);
  };

  const tabs: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
    { id: 'icons', label: 'Icons', icon: Layers },
    { id: 'docs', label: 'Docs', icon: BookOpen },
    { id: 'releases', label: 'Releases', icon: CheckCircle2 },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-md border-t border-neutral-200/80 dark:border-neutral-800/80 px-4 flex items-center justify-around z-40 select-none transition-colors">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => selectTab(tab.id)}
            className={`flex flex-col items-center justify-center gap-1 w-16 py-1 transition-colors cursor-pointer ${
              isActive
                ? 'text-neutral-900 dark:text-white font-semibold'
                : 'text-neutral-400 dark:text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
            }`}
          >
            <Icon size={18} strokeWidth={isActive ? 2.2 : 1.75} />
            <span className="text-[11px] tracking-tight">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
