import React, { useRef } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { Layers, BookOpen, CheckCircle2, HelpCircle, GitPullRequest } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/motion';
import type { ActiveTab } from '../../types';

interface MobileBottomNavProps {
  onTabChange?: (tab: ActiveTab) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onTabChange }) => {
  const { activeTab, setActiveTab, showStudioView, setShowStudioView } = useStudioStore();
  const navRef = useRef<HTMLElement>(null);

  const { contextSafe } = useGSAP({ scope: navRef });

  const animateTabTap = contextSafe((button: HTMLButtonElement) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const icon = button.querySelector('[data-tab-icon]');
    if (!icon) return;
    gsap.fromTo(
      icon,
      { scale: 0.82 },
      { scale: 1, duration: 0.28, ease: 'back.out(2.2)', clearProps: 'transform' }
    );
  });

  const selectTab = (tab: ActiveTab, button?: HTMLButtonElement) => {
    if (button) animateTabTap(button);
    setShowStudioView(false);
    if (onTabChange) onTabChange(tab);
    else setActiveTab(tab);
  };

  const tabs: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
    { id: 'icons', label: 'Icons', icon: Layers },
    { id: 'docs', label: 'Docs', icon: BookOpen },
    { id: 'releases', label: 'Releases', icon: CheckCircle2 },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'contribute', label: 'Contribute', icon: GitPullRequest },
  ];

  return (
    <nav
      ref={navRef}
      aria-label="Mobile navigation"
      className="sm:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#F5F5F5]/90 dark:bg-[#121212]/90 backdrop-blur-md border-t border-[#121212]/12 dark:border-[#F5F5F5]/14 px-2 flex items-center justify-around z-40 select-none transition-colors"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id && !showStudioView;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={(e) => selectTab(tab.id, e.currentTarget)}
            aria-current={isActive ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-1 flex-1 min-w-0 py-1 transition-colors cursor-pointer ${
              isActive
                ? 'text-[#121212] dark:text-[#F5F5F5] font-medium'
                : 'text-[#121212]/45 dark:text-[#F5F5F5]/45 hover:text-[#121212] dark:hover:text-[#F5F5F5] font-normal'
            }`}
          >
            <span data-tab-icon className="inline-flex will-change-transform">
              <Icon size={18} strokeWidth={isActive ? 2.2 : 1.75} />
            </span>
            <span className="text-[11px] tracking-tight truncate">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
