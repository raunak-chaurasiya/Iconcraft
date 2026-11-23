import React, { useState } from 'react';
import { Copy, Check, ArrowDown } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import SpecularButton from '../ui/SpecularButton';

export const HeroSection: React.FC = () => {
  const { setActiveTab, theme } = useStudioStore();
  const [copied, setCopied] = useState(false);
  const installCmd = 'npm i iconcraft-icons';
  const isDark = theme === 'dark';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error(e);
    }
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('icon-catalog-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="pt-16 pb-12 sm:pt-20 sm:pb-16 px-4 sm:px-6 max-w-4xl mx-auto flex flex-col items-center text-center">
      {/* 1. Top Version & License Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 text-[11px] font-mono text-neutral-600 dark:text-neutral-400 mb-6 shadow-2xs">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="font-semibold text-neutral-900 dark:text-neutral-200">v1.4.0</span>
        <span className="text-neutral-300 dark:text-neutral-700">•</span>
        <span className="font-medium tracking-wide">FREE</span>
        <span className="text-neutral-300 dark:text-neutral-700">•</span>
        <span className="font-medium tracking-wide">MIT</span>
      </div>

      {/* 2. Main Title */}
      <h1 className="text-4xl sm:text-6xl md:text-[64px] font-extrabold tracking-tight text-neutral-900 dark:text-neutral-50 max-w-3xl leading-[1.08] sm:leading-[1.05]">
        Say hello to your new crafted icon library
      </h1>

      {/* 3. Subtitle */}
      <p className="mt-5 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed font-normal">
        A distilled collection of 2,000+ clean, scalable SVG vector icons engineered for modern product design. Tree-shakeable, zero runtime bloat, and plug-and-play for React, Next.js, and Tailwind CSS.
      </p>

      {/* 4. Desktop Action Group (SpecularButton + Docs + Code Snippet) */}
      <div className="mt-8 hidden sm:flex items-center justify-center gap-3 w-full">
        <SpecularButton
          size="md"
          radius={9999}
          tint={isDark ? '#ffffff' : '#171717'}
          tintOpacity={isDark ? 0.08 : 0.96}
          textColor="#ffffff"
          lineColor="#ffffff"
          baseColor={isDark ? '#525252' : '#262626'}
          intensity={1.2}
          idleIntensity={0.35}
          shineSize={12}
          shineFade={36}
          thickness={1.3}
          glow={1.1}
          followMouse={true}
          proximity={240}
          onClick={scrollToCatalog}
          className="h-11 px-6 font-semibold text-xs tracking-tight shadow-sm flex items-center gap-2 cursor-pointer"
        >
          <span>Explore 2,000+ Icons</span>
          <ArrowDown size={14} strokeWidth={2} />
        </SpecularButton>

        <button
          onClick={() => setActiveTab('docs')}
          className="h-11 px-6 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200/80 dark:hover:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 font-medium text-xs transition-colors cursor-pointer"
        >
          Docs
        </button>

        {/* Code Snippet Box */}
        <div className="flex items-center gap-2 h-11 px-4 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 text-xs font-mono text-neutral-700 dark:text-neutral-300 shadow-2xs">
          <span className="text-neutral-400 select-none">$</span>
          <span>npm i iconcraft-icons</span>
          <button
            onClick={handleCopy}
            className="ml-2 flex items-center gap-1 text-[11px] font-sans font-medium text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            title="Copy command"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} strokeWidth={1.75} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 5. Mobile Action Group */}
      <div className="mt-7 flex sm:hidden flex-col gap-3 w-full max-w-sm">
        {/* Code Box on Mobile */}
        <div className="flex items-center justify-between h-11 px-4 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 text-xs font-mono text-neutral-700 dark:text-neutral-300">
          <div className="flex items-center gap-2">
            <span className="text-neutral-400 select-none">$</span>
            <span className="truncate">npm i iconcraft-icons</span>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 text-[11px] font-sans font-medium text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer shrink-0 ml-2"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} strokeWidth={1.75} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Explore Button on Mobile */}
        <SpecularButton
          size="md"
          radius={9999}
          tint={isDark ? '#ffffff' : '#171717'}
          tintOpacity={isDark ? 0.08 : 0.96}
          textColor="#ffffff"
          lineColor="#ffffff"
          baseColor={isDark ? '#525252' : '#262626'}
          intensity={1.2}
          idleIntensity={0.35}
          thickness={1.3}
          glow={1.1}
          followMouse={true}
          proximity={240}
          onClick={scrollToCatalog}
          className="w-full h-12 rounded-full font-semibold text-xs tracking-tight shadow-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Explore 2,000+ Icons</span>
          <ArrowDown size={14} strokeWidth={2} />
        </SpecularButton>

        {/* Docs Button on Mobile */}
        <button
          onClick={() => setActiveTab('docs')}
          className="w-full h-11 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200/80 dark:hover:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 font-medium text-xs transition-colors cursor-pointer"
        >
          Docs
        </button>
      </div>
    </section>
  );
};
