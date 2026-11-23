import React, { useState } from 'react';
import { Copy, Check, ArrowDown, Terminal } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import GradientASCII from '../ui/GradientASCII';
import SpecularButton from '../ui/SpecularButton';
import StickerPeel from '../ui/StickerPeel';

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
    <section className="pt-4 pb-10 px-4 sm:px-6 max-w-6xl mx-auto w-full">
      {/* Cinematic Browser Frame Container matching reference image */}
      <div className="relative w-full min-h-[560px] sm:min-h-[600px] lg:h-[640px] rounded-3xl overflow-hidden border border-neutral-800 bg-[#06080d] shadow-2xl flex flex-col justify-between select-none">
        {/* 1. Top Window Bar */}
        <div className="relative z-20 flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-[#090c13]/70 backdrop-blur-md">
          {/* macOS 3 Window Controls */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]/40 shadow-xs inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]/40 shadow-xs inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]/40 shadow-xs inline-block" />
          </div>

          {/* Center Address Pill */}
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-mono text-neutral-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>iconcraft.dev</span>
          </div>

          {/* Right Version Pill Badge */}
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-[11px] font-mono text-neutral-300">
              <span className="font-semibold text-white">v1.4.0</span>
              <span className="text-neutral-500">•</span>
              <span className="text-neutral-400">FREE</span>
              <span className="text-neutral-500">•</span>
              <span className="text-emerald-400 font-medium">MIT</span>
            </div>
          </div>
        </div>

        {/* 2. Interactive Background Canvas: GradientASCII from React Bits */}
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

        {/* 3. Subtle Vignette Overlays to ensure text legibility at bottom-left */}
        <div
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#06080d] via-[#06080d]/60 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#06080d]/85 via-[#06080d]/30 to-transparent max-w-3xl"
          aria-hidden="true"
        />

        {/* 4. Floating Interactive StickerPeel Logo (Top-Right / Playground area) */}
        <div className="absolute top-16 right-8 z-20 hidden md:block">
          <div className="relative w-36 h-36">
            <StickerPeel
              imageSrc="/iconcraft-sticker.svg"
              width={100}
              finish="holo"
              peelBackHoverPct={35}
              peelBackActivePct={50}
              curlRadius={14}
              lightingIntensity={0.65}
              draggable={true}
              swing={1.2}
              className="drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* 5. Bottom-Left Hero Content (exact layout from user's reference image) */}
        <div className="relative z-20 p-6 sm:p-10 lg:p-12 max-w-2xl text-left">
          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.08] mb-4 drop-shadow-sm">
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
