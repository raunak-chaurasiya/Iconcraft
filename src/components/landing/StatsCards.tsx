import React from 'react';
import { Layers, ShieldCheck, Zap, Heart } from 'lucide-react';

export const StatsCards: React.FC = () => {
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
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800/80 flex flex-col justify-between shadow-2xs hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors"
            >
              {/* Circular Icon Pill */}
              <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300 mb-4">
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
          );
        })}
      </div>
    </section>
  );
};
