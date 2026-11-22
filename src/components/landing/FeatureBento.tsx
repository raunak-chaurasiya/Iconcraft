import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Zap, Wand2, Eye, Package, Code2 } from 'lucide-react';

export const FeatureBento: React.FC = () => {
  const features = [
    {
      icon: Layers,
      title: '2,089+ Vector Icons',
      desc: 'Uniform 24×24 grid across 10 functional categories with consistent stroke geometry.',
      tag: 'Vector Precision',
    },
    {
      icon: Zap,
      title: '100% Tree-Shakeable',
      desc: 'Dual ESM and CommonJS exports. Only the icons you import reach your production build.',
      tag: '0KB Waste',
    },
    {
      icon: Wand2,
      title: 'Live SVG Normalizer',
      desc: 'Drop raw Figma SVGs into the studio to automatically sanitize paths and normalize viewBox.',
      tag: 'Client-side',
    },
    {
      icon: Eye,
      title: 'Context Preview',
      desc: 'Live UI mockups to test icon weights inside active buttons, form inputs, and navbars.',
      tag: 'Real-world Test',
    },
    {
      icon: Package,
      title: 'Batch Tray & ZIP Export',
      desc: 'Select multiple icons into a floating dock and download a packaged ZIP or unified index.',
      tag: 'Productivity',
    },
    {
      icon: Code2,
      title: 'React 19 & Tailwind',
      desc: 'Native className support, Lucide-compatible props, and complete TypeScript typings.',
      tag: 'Developer First',
    },
  ];

  return (
    <section className="py-12 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 light:text-zinc-950">
          Engineered for developer workflows
        </h2>
        <p className="mt-2 text-sm text-zinc-400 light:text-zinc-600">
          Not just an icon directory. A complete vector workshop built to eliminate design handoff friction.
        </p>
      </div>

      {/* 6-Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2, delay: idx * 0.04 }}
              className="group p-5 rounded-xl bg-zinc-900/40 light:bg-zinc-50 border border-zinc-800/80 light:border-zinc-200 hover:border-zinc-700 light:hover:border-zinc-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-800/80 light:bg-white border border-zinc-700/60 light:border-zinc-200 text-zinc-300 light:text-zinc-700 flex items-center justify-center group-hover:text-emerald-400 light:group-hover:text-emerald-600 transition-colors shadow-xs">
                  <Icon size={16} strokeWidth={1.8} />
                </div>
                <span className="text-[10px] font-mono text-zinc-400 light:text-zinc-500 bg-zinc-800/40 light:bg-zinc-200/60 px-2 py-0.5 rounded border border-zinc-700/40 light:border-zinc-300">
                  {feat.tag}
                </span>
              </div>

              <h3 className="font-semibold text-sm text-zinc-100 light:text-zinc-900">
                {feat.title}
              </h3>
              <p className="mt-1.5 text-xs text-zinc-400 light:text-zinc-600 leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
