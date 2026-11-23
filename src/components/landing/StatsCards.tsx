import React from 'react';
import { Layers, ShieldCheck, Zap, Heart } from 'lucide-react';
import BorderGlow from '../ui/BorderGlow';
import { useStudioStore } from '../../store/useStudioStore';

export const StatsCards: React.FC = () => {
  const { theme } = useStudioStore();
  const isDark = theme === 'dark';

  const cards = [
    {
      icon: Layers,
      value: '2,000+',
      label: 'Pixel-perfect vectors across 24 categories.',
      glowColors: isDark ? ['#38bdf8', '#818cf8', '#c084fc'] : ['#0284c7', '#4f46e5', '#9333ea'],
    },
    {
      icon: ShieldCheck,
      value: '100%',
      label: 'MIT licensed for personal and commercial builds.',
      glowColors: isDark ? ['#10b981', '#34d399', '#38bdf8'] : ['#059669', '#10b981', '#0284c7'],
    },
    {
      icon: Zap,
      value: '< 1.2kb',
      label: 'Zero runtime baggage, clean tree-shaking.',
      glowColors: isDark ? ['#f59e0b', '#fbbf24', '#f43f5e'] : ['#d97706', '#f59e0b', '#e11d48'],
    },
    {
      icon: Heart,
      value: '513k',
      label: 'Active developer downloads every month.',
      glowColors: isDark ? ['#f43f5e', '#ec4899', '#a855f7'] : ['#e11d48', '#db2777', '#9333ea'],
    },
  ];

  return (
    <section className="py-6 px-4 sm:px-6 max-w-6xl mx-auto w-full">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <BorderGlow
              key={idx}
              borderRadius={24}
              edgeSensitivity={30}
              glowRadius={36}
              glowIntensity={isDark ? 1.0 : 0.6}
              coneSpread={25}
              glowColor="160 80 80"
              backgroundColor={isDark ? '#141416' : '#ffffff'}
              colors={card.glowColors}
              className="w-full h-full shadow-2xs hover:shadow-md transition-shadow"
            >
              <div className="p-5 sm:p-6 flex flex-col justify-between h-full min-h-[160px]">
                {/* Circular Icon Pill */}
                <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-800 dark:text-neutral-200 mb-4 shadow-2xs">
                  <Icon size={16} strokeWidth={1.75} />
                </div>

                <div>
                  {/* Figure */}
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-white tabular-nums">
                    {card.value}
                  </div>
                  {/* Description */}
                  <p className="mt-2 text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {card.label}
                  </p>
                </div>
              </div>
            </BorderGlow>
          );
        })}
      </div>
    </section>
  );
};
