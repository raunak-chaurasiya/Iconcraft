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
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#F5F5F5]/90 dark:bg-[#000000]/90 backdrop-blur-md border-t border-[#000000]/12 dark:border-[#F5F5F5]/14 px-4 flex items-center justify-around z-40 select-none transition-colors">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => selectTab(tab.id)}
            className={`flex flex-col items-center justify-center gap-1 w-16 py-1 transition-colors cursor-pointer ${
              isActive
                ? 'text-[#000000] dark:text-[#F5F5F5] font-medium'
                : 'text-[#000000]/45 dark:text-[#F5F5F5]/45 hover:text-[#000000] dark:hover:text-[#F5F5F5] font-normal'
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
