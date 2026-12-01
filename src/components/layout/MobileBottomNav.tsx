import React from 'react';
import { Link } from 'react-router-dom';
import { useStudioStore } from '../../store/useStudioStore';
import { Layers, BookOpen, CheckCircle2, HelpCircle, GitPullRequest } from 'lucide-react';
import type { ActiveTab } from '../../types';

interface MobileBottomNavProps {
  onTabChange?: (tab: ActiveTab) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onTabChange }) => {
  const activeTab = useStudioStore((s) => s.activeTab);
  const setActiveTab = useStudioStore((s) => s.setActiveTab);

  const selectTab = (tab: ActiveTab) => {
    if (onTabChange) onTabChange(tab);
    else setActiveTab(tab);
  };

  const tabs: { id: ActiveTab; label: string; to: string; icon: React.ElementType }[] = [
    { id: 'icons', label: 'Icons', to: '/', icon: Layers },
    { id: 'docs', label: 'Docs', to: '/docs', icon: BookOpen },
    { id: 'releases', label: 'Releases', to: '/releases', icon: CheckCircle2 },
    { id: 'faq', label: 'FAQ', to: '/faq', icon: HelpCircle },
    { id: 'contribute', label: 'Contribute', to: '/contribute', icon: GitPullRequest },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="sm:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#F5F5F5]/90 dark:bg-[#121212]/90 backdrop-blur-md border-t border-[#121212]/12 dark:border-[#F5F5F5]/14 px-2 flex items-center justify-around z-40 select-none transition-colors"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <Link
            key={tab.id}
            to={tab.to}
            onClick={() => selectTab(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`group flex flex-col items-center justify-center gap-1 flex-1 min-w-0 py-1 transition-colors cursor-pointer ${
              isActive
                ? 'text-[#121212] dark:text-[#F5F5F5] font-medium'
                : 'text-[#121212]/45 dark:text-[#F5F5F5]/45 hover:text-[#121212] dark:hover:text-[#F5F5F5] font-normal'
            }`}
          >
            <span className="inline-flex transition-transform duration-150 group-active:scale-90">
              <Icon size={18} strokeWidth={isActive ? 2.2 : 1.75} />
            </span>
            <span className="text-[11px] tracking-tight truncate">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
