import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ArrowRight, LayoutGrid, Terminal, Star } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import * as LucideIcons from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { setShowStudioView } = useStudioStore();
  const [activePm, setActivePm] = useState<'npm' | 'pnpm' | 'yarn' | 'bun'>('npm');
  const [copied, setCopied] = useState(false);

  const installCommands = {
    npm: 'npm i iconcraft-icons',
    pnpm: 'pnpm add iconcraft-icons',
    yarn: 'yarn add iconcraft-icons',
    bun: 'bun add iconcraft-icons',
  };

  const currentCmd = installCommands[activePm];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (e) {
      console.error(e);
    }
  };

  // 12 featured showcase icons
  const showcaseIcons = [
    'Layers', 'Sparkles', 'Code2', 'Cpu', 'Boxes', 'Flame',
    'ShieldCheck', 'Zap', 'Compass', 'Palette', 'Terminal', 'Wand2'
  ];

  return (
    <section className="relative pt-12 pb-16 px-4 sm:px-6 max-w-6xl mx-auto flex flex-col items-center text-center">
      {/* 1. Version Badge */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 text-xs font-mono text-zinc-400 light:text-zinc-600 mb-6 shadow-sm"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-medium text-zinc-200 light:text-zinc-900">iconcraft-icons v1.0.3</span>
        <span>•</span>
        <span>2,089+ Vectors</span>
      </motion.div>

      {/* 2. Headline & Subtitle */}
      <motion.h1
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.05 }}
        className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-100 light:text-zinc-950 max-w-4xl leading-[1.12]"
      >
        The open-source icon suite & studio for{' '}
        <span className="text-emerald-400 light:text-emerald-600">React developers</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.1 }}
        className="mt-5 text-base sm:text-lg text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed"
      >
        Over 2,000 clean, stroke-based SVG icons on a precise 24×24 grid. 
        Zero runtime overhead, 100% tree-shakeable, with an interactive SVG normalizer.
      </motion.p>

      {/* 3. Interactive Package Manager Terminal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, delay: 0.15 }}
        className="mt-8 w-full max-w-md bg-zinc-900/90 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 rounded-xl overflow-hidden shadow-xl"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-zinc-800/80 light:border-zinc-300 bg-zinc-950/60 light:bg-zinc-200/50">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400 light:text-zinc-600">
            <Terminal size={13} />
            <span className="font-mono text-[11px]">Install</span>
          </div>

          <div className="flex items-center gap-1">
            {(['npm', 'pnpm', 'yarn', 'bun'] as const).map((pm) => (
              <button
                key={pm}
                onClick={() => setActivePm(pm)}
                className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                  activePm === pm
                    ? 'bg-zinc-800 light:bg-white text-zinc-100 light:text-zinc-900 border border-zinc-700/60 light:border-zinc-300 shadow-xs'
                    : 'text-zinc-400 light:text-zinc-600 hover:text-zinc-200'
                }`}
              >
                {pm}
              </button>
            ))}
          </div>
        </div>

        {/* Command Body */}
        <div className="flex items-center justify-between px-4 py-3 font-mono text-xs sm:text-sm text-zinc-200 light:text-zinc-900">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-emerald-400 light:text-emerald-600 select-none">$</span>
            <span>{currentCmd}</span>
          </div>

          <button
            onClick={handleCopy}
            className="ml-3 p-1.5 rounded-lg bg-zinc-800 light:bg-white hover:bg-zinc-700 light:hover:bg-zinc-200 border border-zinc-700 light:border-zinc-300 text-zinc-300 light:text-zinc-800 transition-colors cursor-pointer shrink-0"
            title="Copy command"
            aria-label="Copy install command"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          </button>
        </div>
      </motion.div>

      {/* 4. Action CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.2 }}
        className="mt-6 flex flex-wrap items-center justify-center gap-3"
      >
        <button
          onClick={() => {
            const el = document.getElementById('icon-explorer');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="px-5 py-2.5 rounded-xl bg-zinc-100 light:bg-zinc-950 text-zinc-900 light:text-zinc-100 font-medium text-xs sm:text-sm hover:bg-white light:hover:bg-black transition-all shadow-md flex items-center gap-2 cursor-pointer"
        >
          <span>Explore 2,089+ Icons</span>
          <ArrowRight size={14} />
        </button>

        <button
          onClick={() => setShowStudioView(true)}
          className="px-5 py-2.5 rounded-xl bg-zinc-900 light:bg-zinc-100 hover:bg-zinc-800 light:hover:bg-zinc-200 border border-zinc-800 light:border-zinc-300 text-zinc-200 light:text-zinc-900 font-medium text-xs sm:text-sm transition-colors flex items-center gap-2 cursor-pointer"
        >
          <LayoutGrid size={14} />
          <span>Open Full Studio</span>
        </button>

        <a
          href="https://github.com/raunak-chaurasiya/Iconcraft"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-zinc-900/60 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 text-zinc-300 light:text-zinc-700 hover:text-zinc-100 light:hover:text-zinc-950 text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5"
        >
          <Star size={14} className="text-amber-400" />
          <span>Star on GitHub</span>
        </a>
      </motion.div>

      {/* 5. Clean Floating Micro-Icon Showcase */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.25 }}
        className="mt-12 flex flex-wrap items-center justify-center gap-3 p-3 rounded-2xl bg-zinc-900/30 light:bg-zinc-100/70 border border-zinc-800/60 light:border-zinc-200 max-w-2xl"
      >
        {showcaseIcons.map((name) => {
          const Comp = (LucideIcons[name] as React.ElementType) || LucideIcons.Smile;
          return (
            <motion.div
              key={name}
              whileHover={{ y: -3, scale: 1.08 }}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-900 light:bg-white border border-zinc-800 light:border-zinc-200 text-zinc-400 light:text-zinc-600 hover:text-emerald-400 light:hover:text-emerald-600 hover:border-emerald-500/40 transition-colors shadow-xs cursor-pointer"
              title={name}
            >
              <Comp size={18} strokeWidth={1.75} />
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};
