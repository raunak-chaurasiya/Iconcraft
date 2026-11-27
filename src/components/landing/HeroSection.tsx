import React, { useEffect, useState } from 'react';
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

export const HeroSection: React.FC = () => {
  const { setActiveTab } = useStudioStore();
  const [copied, setCopied] = useState(false);
  const [floatingIcons, setFloatingIcons] = useState<FloatingIcon[]>([
    FLOATING_ICON_OPTIONS[3],
    FLOATING_ICON_OPTIONS[2],
    FLOATING_ICON_OPTIONS[11],
  ]);
  const installCmd = 'npm i iconcraft-icons';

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
      icon.style.transform = `translate3d(${horizontalPosition * depth * 14}px, 0, 0) rotate(${rotation}deg)`;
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
      className="relative flex min-h-[680px] w-full flex-col items-center overflow-hidden bg-[#F5F5F5] px-4 text-[#000000] dark:bg-[#000000] dark:text-[#F5F5F5] sm:min-h-[720px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointerPosition}
    >
      <div className="pointer-events-none absolute inset-x-0 top-14 h-52" aria-hidden="true">
        {floatingIcons.map(({ label, Icon }, index) => {
          const positions = [
            { left: 'calc(50% - 158px)', top: '48px', depth: 1.1, rotation: -6 },
            { left: 'calc(50% - 42px)', top: '12px', depth: -0.75, rotation: 4 },
            { left: 'calc(50% + 74px)', top: '58px', depth: 0.9, rotation: -3 },
          ];
          const position = positions[index];

          return (
            <div
              key={index}
              data-parallax={position.depth}
              data-rotation={position.rotation}
              className="hero-parallax-icon absolute flex flex-col items-center gap-2 text-[#000000]/50 transition-transform duration-700 ease-out dark:text-[#F5F5F5]/50 motion-reduce:transition-none"
              style={{ left: position.left, top: position.top, transform: `rotate(${position.rotation}deg)` }}
            >
              <span className="text-xs font-medium">{label}</span>
              <span className="relative grid h-16 w-16 place-items-center border border-[#000000]/20 bg-[#F5F5F5]/80 text-[#000000] dark:border-[#F5F5F5]/20 dark:bg-[#000000]/80 dark:text-[#F5F5F5] sm:h-20 sm:w-20">
                <Icon size={34} strokeWidth={1.8} />
                <span className="absolute -left-1 -top-1 h-2 w-2 rounded-full border border-[#000000]/25 bg-[#F5F5F5] dark:border-[#F5F5F5]/25 dark:bg-[#000000]" />
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full border border-[#000000]/25 bg-[#F5F5F5] dark:border-[#F5F5F5]/25 dark:bg-[#000000]" />
                <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full border border-[#000000]/25 bg-[#F5F5F5] dark:border-[#F5F5F5]/25 dark:bg-[#000000]" />
                <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full border border-[#000000]/25 bg-[#F5F5F5] dark:border-[#F5F5F5]/25 dark:bg-[#000000]" />
              </span>
            </div>
          );
        })}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center pb-20 pt-[270px] text-center">
        <p className="mb-6 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#000000]/55 dark:text-[#F5F5F5]/55">
          Free <span className="mx-1.5">·</span> Open source <span className="mx-1.5">·</span> MIT
        </p>

        <h1 className="max-w-5xl text-4xl font-normal leading-[1.04] tracking-[-0.055em] text-[#000000] dark:text-[#F5F5F5] sm:text-6xl lg:text-[76px]">
          Say hello to your new
          <span className="block">crafted icon library</span>
        </h1>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#000000]/60 dark:text-[#F5F5F5]/60 sm:text-lg">
          A high-performance collection of clean, scalable SVG icons designed for modern developers and designers.
          Available in React, Vue, Svelte, and Tailwind CSS.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          <button
            onClick={scrollToCatalog}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#000000] transition-colors hover:text-[#000000]/60 dark:text-[#F5F5F5] dark:hover:text-[#F5F5F5]/60"
          >
            Explore 2,000+ icons <ArrowDown size={15} strokeWidth={1.8} />
          </button>
          <button
            onClick={() => setActiveTab('docs')}
            className="text-sm text-[#000000]/60 transition-colors hover:text-[#000000] dark:text-[#F5F5F5]/60 dark:hover:text-[#F5F5F5]"
          >
            Documentation
          </button>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 font-mono text-xs text-[#000000]/60 transition-colors hover:text-[#000000] dark:text-[#F5F5F5]/60 dark:hover:text-[#F5F5F5]"
            title="Copy install command"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? 'Copied' : installCmd}
          </button>
        </div>
      </div>
    </section>
  );
};
