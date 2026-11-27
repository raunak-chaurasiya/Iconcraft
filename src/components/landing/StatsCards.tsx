import React from 'react';
import { Layers, ShieldCheck, Zap, Heart } from 'lucide-react';
import BorderGlow from '../ui/BorderGlow';
import { useStudioStore } from '../../store/useStudioStore';

export const StatsCards: React.FC = () => {
  const { theme } = useStudioStore();
  const isDark = theme === 'dark';

  const glowColors = isDark
    ? ['#F5F5F5', '#F5F5F5', '#F5F5F5']
    : ['#000000', '#000000', '#000000'];

  const cards = [
    {
      icon: Layers,
      value: '2,000+',
      label: 'Pixel-perfect vectors across 24 categories.',
    },
    {
      icon: ShieldCheck,
      value: '100%',
      label: 'MIT licensed for personal and commercial builds.',
    },
    {
      icon: Zap,
      value: '< 1.2kb',
      label: 'Zero runtime baggage, clean tree-shaking.',
    },
    {
      icon: Heart,
      value: '513k',
      label: 'Active developer downloads every month.',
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
              glowIntensity={isDark ? 0.55 : 0.3}
              coneSpread={25}
              glowColor={isDark ? '0 0 96' : '0 0 0'}
              backgroundColor={isDark ? '#000000' : '#F5F5F5'}
              colors={glowColors}
              className="w-full h-full shadow-2xs hover:shadow-md transition-shadow"
            >
              <div className="p-5 sm:p-6 flex flex-col justify-between h-full min-h-[160px]">
                {/* Circular Icon Pill */}
                <div className="w-8 h-8 rounded-full bg-[#000000]/[0.06] dark:bg-[#F5F5F5]/[0.08] flex items-center justify-center text-[#000000] dark:text-[#F5F5F5] mb-4">
                  <Icon size={16} strokeWidth={1.75} />
                </div>

                <div>
                  {/* Figure */}
                  <div className="text-2xl sm:text-3xl font-medium tracking-tight text-[#000000] dark:text-[#F5F5F5] tabular-nums">
                    {card.value}
                  </div>
                  {/* Description */}
                  <p className="mt-2 text-[11px] sm:text-xs text-[#000000]/60 dark:text-[#F5F5F5]/60 leading-relaxed">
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
