import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  BookOpen,
  Camera,
  Check,
  Cloud,
  Coffee,
  Compass,
  Copy,
  Flower2,
  Heart,
  Leaf,
  Music2,
  Plane,
  Sparkles,
  Sun,
  Umbrella,
  Waves,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import { gsap, smoothScrollToId, useGSAP } from '../../lib/motion';
import type { ActiveTab } from '../../types';

interface HeroSectionProps {
  onTabChange?: (tab: ActiveTab) => void;
}

type FloatingIcon = {
  label: string;
  Icon: LucideIcon;
};

const FLOATING_ICON_OPTIONS: FloatingIcon[] = [
  { label: 'Cloud', Icon: Cloud },
  { label: 'Coffee', Icon: Coffee },
  { label: 'Compass', Icon: Compass },
  { label: 'Flower', Icon: Flower2 },
  { label: 'Heart', Icon: Heart },
  { label: 'Leaf', Icon: Leaf },
  { label: 'Music', Icon: Music2 },
  { label: 'Camera', Icon: Camera },
  { label: 'Plane', Icon: Plane },
  { label: 'Sparkles', Icon: Sparkles },
  { label: 'Sun', Icon: Sun },
  { label: 'Umbrella', Icon: Umbrella },
  { label: 'Waves', Icon: Waves },
  { label: 'Book', Icon: BookOpen },
  { label: 'Energy', Icon: Zap },
];

const CORNER_HANDLES = [
  '-left-1 -top-1',
  '-right-1 -top-1',
  '-bottom-1 -left-1',
  '-bottom-1 -right-1',
] as const;

const FRAME_PRESETS = [
  { depth: 0.9, rotation: -5, offsetY: 'translate-y-1.5' },
  { depth: -0.7, rotation: 0, offsetY: 'translate-y-0' },
  { depth: 0.9, rotation: 5, offsetY: 'translate-y-1.5' },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onTabChange }) => {
  const { setActiveTab } = useStudioStore();
  const [copied, setCopied] = useState(false);
  const [floatingIcons, setFloatingIcons] = useState<FloatingIcon[]>([
    FLOATING_ICON_OPTIONS[3],
    FLOATING_ICON_OPTIONS[2],
    FLOATING_ICON_OPTIONS[11],
  ]);

  const sectionRef = useRef<HTMLElement>(null);
  const installCmd = 'npm i iconcraft-icons';

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-hero-animate]', {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        });

        gsap.to('.hero-float-tile', {
          y: -6,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          stagger: 0.35,
          ease: 'sine.inOut',
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const pulseTap = contextSafe((el: HTMLElement | null) => {
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      el,
      { scale: 0.96 },
      { scale: 1, duration: 0.24, ease: 'back.out(2)', clearProps: 'transform' }
    );
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const intervalId = window.setInterval(() => {
      setFloatingIcons((current) => {
        const slot = Math.floor(Math.random() * current.length);
        const candidates = FLOATING_ICON_OPTIONS.filter(
          (icon) => icon.label !== current[slot].label,
        );
        const nextIcon = candidates[Math.floor(Math.random() * candidates.length)];
        return current.map((icon, index) => (index === slot ? nextIcon : icon));
      });
    }, 3200);

    return () => window.clearInterval(intervalId);
  }, []);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    pulseTap(e.currentTarget);
    try {
      await navigator.clipboard.writeText(installCmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error(err);
    }
  };

  const scrollToCatalog = (e: React.MouseEvent<HTMLButtonElement>) => {
    pulseTap(e.currentTarget);
    smoothScrollToId('icon-catalog-section', -72);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const horizontalPosition = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    event.currentTarget.querySelectorAll<HTMLElement>('[data-parallax]').forEach((icon) => {
      const depth = Number(icon.dataset.parallax ?? 0);
      const rotation = Number(icon.dataset.rotation ?? 0);
      icon.style.transform = `translate3d(${horizontalPosition * depth * 12}px, 0, 0) rotate(${rotation}deg)`;
    });
  };

  const resetPointerPosition = (event: React.PointerEvent<HTMLElement>) => {
    event.currentTarget.querySelectorAll<HTMLElement>('[data-parallax]').forEach((icon) => {
      const rotation = Number(icon.dataset.rotation ?? 0);
      icon.style.transform = `translate3d(0, 0, 0) rotate(${rotation}deg)`;
    });
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointerPosition}
      className="relative isolate w-full overflow-hidden bg-[linear-gradient(to_bottom,#F5F5F5,#F5F5F5_55%,rgba(18,18,18,0.07)_92%,#F5F5F5)] dark:bg-[linear-gradient(to_bottom,#121212,#121212_42%,rgba(245,245,245,0.12)_84%,#121212)] text-[#121212] dark:text-[#F5F5F5]"
    >
      {/* Hero-1 Radial-Masked Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-[620px] w-full opacity-80 bg-[linear-gradient(to_right,rgba(18,18,18,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(18,18,18,0.07)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(245,245,245,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,245,245,0.08)_1px,transparent_1px)] bg-[size:5rem_4rem] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_0%,#000_70%,transparent_110%)]"
      />

      {/* Hero-1 Curved Horizon Radial Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[calc(100%-78px)] sm:top-[calc(100%-96px)] lg:top-[calc(100%-120px)] z-0 h-[500px] w-[720px] md:h-[520px] md:w-[1120px] lg:h-[750px] lg:w-[140%] -translate-x-1/2 rounded-[100%] bg-[#F5F5F5] dark:bg-[#121212] bg-[radial-gradient(closest-side,#F5F5F5_82%,rgba(18,18,18,0.38))] dark:bg-[radial-gradient(closest-side,#121212_82%,rgba(245,245,245,0.75))]"
      />

      {/* Bottom Edge Blend into Page Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-14 bg-gradient-to-t from-[#F5F5F5] via-[#F5F5F5]/75 to-transparent dark:from-[#121212] dark:via-[#121212]/75"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 sm:px-6 pt-12 pb-32 sm:pt-16 sm:pb-40 lg:pb-44 text-center">
        {/* 3 Framed Vector Icon Nodes (Tightly Anchored Above Eyebrow) */}
        <div data-hero-animate className="mb-8 flex flex-col items-center">
          <div className="flex items-center justify-center gap-5 sm:gap-8">
            {floatingIcons.map(({ label, Icon }, index) => {
              const preset = FRAME_PRESETS[index];
              const isCenter = index === 1;
              return (
                <div
                  key={index}
                  data-parallax={preset.depth}
                  data-rotation={preset.rotation}
                  style={{ transform: `rotate(${preset.rotation}deg)` }}
                  className={`flex flex-col items-center gap-1.5 transition-transform duration-700 ease-out motion-reduce:transition-none ${preset.offsetY}`}
                >
                  <span className="font-mono text-[10px] tracking-tight text-[#121212]/50 dark:text-[#F5F5F5]/50">
                    {label}
                  </span>
                  <div
                    className={`hero-float-tile relative grid place-items-center border border-dashed border-[#121212]/28 bg-[#F5F5F5]/90 text-[#121212] dark:border-[#F5F5F5]/28 dark:bg-[#121212]/90 dark:text-[#F5F5F5] will-change-transform ${
                      isCenter ? 'h-20 w-20 sm:h-24 sm:w-24' : 'h-16 w-16 sm:h-20 sm:w-20'
                    }`}
                  >
                    <Icon size={isCenter ? 38 : 30} strokeWidth={1.75} />
                    {CORNER_HANDLES.map((pos) => (
                      <span
                        key={pos}
                        className={`absolute ${pos} h-2 w-2 rounded-full border border-[#121212]/35 bg-[#F5F5F5] dark:border-[#F5F5F5]/35 dark:bg-[#121212]`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <span className="mt-3 font-mono text-[10px] text-[#121212]/45 dark:text-[#F5F5F5]/45 tabular-nums">
            24×24 · 1.75px
          </span>
        </div>

        {/* Eyebrow Pill */}
        <div
          data-hero-animate
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#F5F5F5]/85 dark:bg-[#121212]/85 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#121212]/65 dark:text-[#F5F5F5]/65"
        >
          <span>v1.0.3</span>
          <span className="opacity-40">·</span>
          <span>Open source</span>
          <span className="opacity-40">·</span>
          <span>MIT</span>
        </div>

        {/* Headline */}
        <h1
          data-hero-animate
          className="max-w-4xl text-4xl font-normal leading-[1.04] tracking-[-0.055em] text-[#121212] dark:text-[#F5F5F5] sm:text-6xl lg:text-[72px]"
        >
          Stop hunting for icons.
          <span className="block">Tune, preview, and ship.</span>
        </h1>

        {/* Subtitle */}
        <p
          data-hero-animate
          className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#121212]/65 dark:text-[#F5F5F5]/65"
        >
          Browse 2,000+ MIT-licensed SVG icons on a uniform 24×24 grid. Adjust stroke weight, size, and UI context
          live—then copy production React TSX, Tailwind JSX, or clean SVG.
        </p>

        {/* Highlighted 3-Button CTA Row */}
        <div data-hero-animate className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={scrollToCatalog}
            className="group inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] text-sm font-medium shadow-sm hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Explore 2,000+ icons</span>
            <ArrowDown
              size={15}
              strokeWidth={1.9}
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </button>

          <button
            type="button"
            onClick={(e) => {
              pulseTap(e.currentTarget);
              if (onTabChange) onTabChange('docs');
              else setActiveTab('docs');
            }}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[#121212]/16 dark:border-[#F5F5F5]/18 bg-[#F5F5F5]/90 dark:bg-[#121212]/90 hover:bg-[#121212]/[0.07] dark:hover:bg-[#F5F5F5]/[0.09] hover:border-[#121212]/30 dark:hover:border-[#F5F5F5]/30 text-sm font-medium text-[#121212] dark:text-[#F5F5F5] transition-colors cursor-pointer"
          >
            <BookOpen size={14} strokeWidth={1.8} />
            <span>Documentation</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            title="Copy install command"
            className="inline-flex items-center gap-2.5 h-11 px-4 rounded-full border border-[#121212]/16 dark:border-[#F5F5F5]/18 bg-[#F5F5F5]/90 dark:bg-[#121212]/90 hover:border-[#121212]/35 dark:hover:border-[#F5F5F5]/35 hover:bg-[#121212]/[0.06] dark:hover:bg-[#F5F5F5]/[0.08] font-mono text-xs text-[#121212] dark:text-[#F5F5F5] transition-colors cursor-pointer"
          >
            <span className="text-[#121212]/40 dark:text-[#F5F5F5]/40 select-none">$</span>
            <span>{installCmd}</span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors ${
                copied
                  ? 'bg-[#121212] text-[#F5F5F5] dark:bg-[#F5F5F5] dark:text-[#121212]'
                  : 'bg-[#121212]/[0.07] dark:bg-[#F5F5F5]/[0.09] text-[#121212]/70 dark:text-[#F5F5F5]/70'
              }`}
            >
              {copied ? <Check size={11} strokeWidth={2} /> : <Copy size={11} strokeWidth={1.75} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
