import React, { useState } from 'react';
import { Copy, Check, ArrowDown } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import GradientASCII from '../ui/GradientASCII';
import SpecularButton from '../ui/SpecularButton';

export const HeroSection: React.FC = () => {
  const { setActiveTab } = useStudioStore();
  const [copied, setCopied] = useState(false);
  const installCmd = 'npm i iconcraft-icons';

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
    <section className="relative w-full min-h-[500px] sm:min-h-[540px] lg:h-[580px] overflow-hidden flex flex-col justify-end select-none">
      {/* 1. Animated GradientASCII Background (Free-flowing, no Apple desktop window box) */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-auto">
        <GradientASCII
          colors={['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          glyphOpacity={0.85}
          gradientOpacity={0.9}
          glow={0.25}
          flicker={0.2}
          softness={0.5}
          speed={1}
          grain={0.08}
          mouseInteraction={true}
          clickEffect="wave"
          intro={true}
          lightMode={false}
          className="w-full h-full"
        />
      </div>

      {/* 2. Soft Gradient Masks for Perfect Readability */}
      <div
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-neutral-950/90 via-neutral-950/40 to-transparent max-w-4xl"
        aria-hidden="true"
      />

      {/* 3. Top Version & License Badge */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 w-full pt-10 pb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/[0.12] text-[11px] font-mono text-neutral-300 backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-white">v1.4.0</span>
          <span className="text-neutral-500">•</span>
          <span className="text-neutral-300">FREE</span>
          <span className="text-neutral-500">•</span>
          <span className="text-emerald-400 font-medium">MIT</span>
        </div>
      </div>

      {/* 4. Bottom-Left Hero Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 w-full pb-14 text-left">
        <div className="max-w-2xl">
          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-white leading-[1.08] mb-4 drop-shadow-sm">
            Say hello to your new crafted icon library
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-normal mb-8 max-w-xl">
            A high-performance collection of clean, scalable SVG icons designed for modern developers and designers. Available in React, Vue, Svelte, and Tailwind CSS.
          </p>

          {/* Action Buttons: Explore 2,000+ Icons & NPM Direct Copy Button */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Specular Primary Button: Explore Icons */}
            <SpecularButton
              size="lg"
              radius={9999}
              tint="#ffffff"
              tintOpacity={0.08}
              textColor="#ffffff"
              lineColor="#ffffff"
              baseColor="#525252"
              intensity={1.2}
              idleIntensity={0.35}
              shineSize={12}
              shineFade={36}
              thickness={1.3}
              glow={1.1}
              followMouse={true}
              proximity={240}
              onClick={scrollToCatalog}
              className="h-12 px-7 font-semibold text-xs tracking-tight shadow-md flex items-center gap-2 cursor-pointer bg-neutral-900/80 border border-white/10"
            >
              <span>Explore 2,000+ Icons</span>
              <ArrowDown size={14} strokeWidth={2} />
            </SpecularButton>

            {/* Direct NPM Copy Button Box */}
            <div className="flex items-center gap-2 h-12 px-4 rounded-full bg-neutral-900/80 border border-white/15 text-xs font-mono text-neutral-200 shadow-md backdrop-blur-sm">
              <span className="text-neutral-500 select-none">$</span>
              <span>npm i iconcraft-icons</span>
              <button
                onClick={handleCopy}
                className="ml-2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-sans font-medium text-white transition-colors cursor-pointer"
                title="Copy install command"
              >
                {copied ? (
                  <>
                    <Check size={12} className="text-emerald-400" />
                    <span className="text-emerald-400 font-semibold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} strokeWidth={1.75} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Docs Button */}
            <button
              onClick={() => setActiveTab('docs')}
              className="h-12 px-5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white font-medium text-xs transition-colors cursor-pointer"
            >
              Docs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
