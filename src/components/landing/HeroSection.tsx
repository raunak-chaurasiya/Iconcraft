import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ArrowRight, LayoutGrid, Terminal } from 'lucide-react';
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
      setTimeout(() => setCopied(false), 1400);
    } catch (e) {
      console.error(e);
    }
  };

  const showcaseIcons = [
    'Layers', 'Sparkles', 'Code2', 'Cpu', 'Boxes', 'Flame',
    'ShieldCheck', 'Zap', 'Compass', 'Palette', 'Terminal', 'Wand2'
  ];

  return (
    <section className="relative pt-20 sm:pt-24 pb-16 px-4 sm:px-6 max-w-5xl mx-auto flex flex-col items-center text-center">
      {/* 1. News indicator */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] text-xs font-mono text-[#85858b] light:text-[#737373] mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        <span className="text-[#ededed] light:text-[#171717]">iconcraft-icons v1.0.3</span>
        <span>•</span>
        <span className="tabular-nums">2,089 icons</span>
      </div>

      {/* 2. Headline - Solid primary text, exact copy */}
      <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#ededed] light:text-[#171717] max-w-3xl leading-[1.08]">
        Vector icon suite and studio for React
      </h1>

      <p className="mt-4 text-base sm:text-lg text-[#a1a1a6] light:text-[#525252] max-w-xl leading-relaxed">
        Over 2,000 stroke-based SVG icons on a 24×24 grid. Zero runtime overhead, 
        tree-shakeable exports, and a live vector normalizer.
      </p>

      {/* 3. Package Terminal - Clean Graphite */}
      <div className="mt-8 w-full max-w-md bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] rounded-xl overflow-hidden shadow-xs">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-3 h-8 border-b border-white/[0.06] light:border-black/[0.06] bg-[#141415] light:bg-[#f4f4f5]">
          <div className="flex items-center gap-1.5 text-xs text-[#85858b] light:text-[#737373]">
            <Terminal size={12} strokeWidth={1.5} />
            <span className="font-mono text-[11px]">Install</span>
          </div>

          <div className="flex items-center gap-1">
            {(['npm', 'pnpm', 'yarn', 'bun'] as const).map((pm) => (
              <button
                key={pm}
                onClick={() => setActivePm(pm)}
                className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors cursor-pointer ${
                  activePm === pm
                    ? 'bg-[#232325] light:bg-[#ffffff] text-[#ededed] light:text-[#171717] border border-white/[0.08] light:border-black/[0.08]'
                    : 'text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717]'
                }`}
              >
                {pm}
              </button>
            ))}
          </div>
        </div>

        {/* Command Display */}
        <div className="flex items-center justify-between px-3.5 py-2.5 font-mono text-xs sm:text-sm text-[#ededed] light:text-[#171717]">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-[#85858b] light:text-[#737373] select-none">$</span>
            <span>{currentCmd}</span>
          </div>

          <button
            onClick={handleCopy}
            className="ml-3 p-1.5 rounded-lg bg-[#232325] light:bg-[#f4f4f5] hover:bg-[#2b2b2e] light:hover:bg-[#e4e4e7] border border-white/[0.08] light:border-black/[0.08] text-[#a1a1a6] light:text-[#525252] hover:text-[#ededed] light:hover:text-[#171717] transition-colors cursor-pointer shrink-0"
            title="Copy command"
            aria-label="Copy install command"
          >
            {copied ? <Check size={13} className="text-emerald-500" strokeWidth={2} /> : <Copy size={13} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* 4. Actions: Primary & Secondary */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => {
            const el = document.getElementById('icon-explorer');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="h-10 px-5 rounded-lg bg-[#ededed] light:bg-[#171717] text-[#141415] light:text-[#fafafa] font-medium text-xs sm:text-sm hover:bg-white light:hover:bg-black transition-colors flex items-center gap-2 cursor-pointer"
        >
          <span>Explore 2,089 icons</span>
          <ArrowRight size={13} strokeWidth={1.5} />
        </button>

        <button
          onClick={() => setShowStudioView(true)}
          className="h-10 px-5 rounded-lg bg-[#232325] light:bg-[#f4f4f5] hover:bg-[#2b2b2e] light:hover:bg-[#e4e4e7] border border-white/[0.08] light:border-black/[0.08] text-[#ededed] light:text-[#171717] font-medium text-xs sm:text-sm transition-colors flex items-center gap-2 cursor-pointer"
        >
          <LayoutGrid size={13} strokeWidth={1.5} />
          <span>Workbench mode</span>
        </button>
      </div>

      {/* 5. Product Preview Grid - Real vector geometry */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5 p-3 rounded-xl bg-[#19191b]/50 light:bg-[#ffffff]/80 border border-white/[0.08] light:border-black/[0.08] max-w-xl">
        {showcaseIcons.map((name) => {
          const Comp = (LucideIcons[name] as React.ElementType) || LucideIcons.Smile;
          return (
            <div
              key={name}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#141415] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06] text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717] transition-colors"
              title={name}
            >
              <Comp size={16} strokeWidth={1.5} />
            </div>
          );
        })}
      </div>
    </section>
  );
};
