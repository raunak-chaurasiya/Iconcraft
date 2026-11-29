import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Bookmark,
  Check,
  Cloud,
  Compass,
  Copy,
  Download,
  Folder,
  Heart,
  Layers,
  Lock,
  Search,
  Send,
  Shield,
  Sparkles,
  Star,
  Wand2,
  Zap,
} from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import { ALL_LUCIDE_ICONS } from '../../engine/catalog';
import { downloadIconsZip } from '../../engine/batchExport';
import BorderGlow from '../ui/BorderGlow';
import { gsap, useGSAP } from '../../lib/motion';

const ANATOMY_ICONS = [
  { name: 'Compass', Icon: Compass },
  { name: 'Sparkles', Icon: Sparkles },
  { name: 'Layers', Icon: Layers },
  { name: 'Shield', Icon: Shield },
] as const;

const CONTEXT_ICONS = [
  { name: 'Bell', Icon: Bell },
  { name: 'Zap', Icon: Zap },
  { name: 'Search', Icon: Search },
  { name: 'Folder', Icon: Folder },
] as const;

const TRAY_PREVIEW_NAMES = [
  'Heart',
  'Star',
  'Bell',
  'Lock',
  'Cloud',
  'Zap',
  'Send',
  'Bookmark',
] as const;

const TRAY_PREVIEW_ICONS = {
  Heart,
  Star,
  Bell,
  Lock,
  Cloud,
  Zap,
  Send,
  Bookmark,
};

const BUNDLE_STEPS = [
  { count: 1, size: '~1.1 kB', percent: 8 },
  { count: 3, size: '~1.8 kB', percent: 14 },
  { count: 8, size: '~3.2 kB', percent: 24 },
  { count: 24, size: '~6.4 kB', percent: 42 },
] as const;

const FRAMEWORK_SNIPPETS = {
  'React TSX': `import { Sparkles } from 'iconcraft-icons';\n<Sparkles size={20} strokeWidth={1.75} />`,
  Tailwind: `<Sparkles className="w-5 h-5 text-current" strokeWidth={1.75} />`,
  'Raw SVG': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">...</svg>`,
  'Next.js RSC': `// Zero client JS — works directly inside Server Components\nexport default function Nav() { return <Sparkles size={18} />; }`,
} as const;

const BentoCard: React.FC<{
  isDark: boolean;
  className?: string;
  children: React.ReactNode;
}> = ({ isDark, className = '', children }) => (
  <BorderGlow
    borderRadius={18}
    edgeSensitivity={30}
    glowRadius={36}
    glowIntensity={isDark ? 0.55 : 0.3}
    coneSpread={25}
    glowColor={isDark ? '0 0 96' : '0 0 0'}
    backgroundColor={isDark ? '#121212' : '#F5F5F5'}
    colors={isDark ? ['#F5F5F5', '#F5F5F5', '#F5F5F5'] : ['#121212', '#121212', '#121212']}
    className={`w-full h-full shadow-2xs hover:shadow-md transition-shadow ${className}`}
  >
    {children}
  </BorderGlow>
);

export const FeatureBento: React.FC = () => {
  const { settings, setUploadModalOpen, showToast, theme } = useStudioStore();
  const isDark = theme === 'dark';
  const sectionRef = useRef<HTMLElement>(null);
  const anatomyPreviewRef = useRef<HTMLDivElement>(null);

  // Card 1: Anatomy playground state
  const [anatomyIdx, setAnatomyIdx] = useState(0);

  useGSAP(
    () => {
      if (!anatomyPreviewRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          anatomyPreviewRef.current,
          { scale: 0.9, autoAlpha: 0.5 },
          { scale: 1, autoAlpha: 1, duration: 0.24, ease: 'back.out(1.8)', clearProps: 'transform,opacity,visibility' }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [anatomyIdx] }
  );
  const [anatomyStroke, setAnatomyStroke] = useState<number>(1.75);
  const [anatomyCap, setAnatomyCap] = useState<'round' | 'square'>('round');

  // Card 2: Normalizer toggle
  const [normalized, setNormalized] = useState(true);

  // Card 3: Context stack icon switcher
  const [contextIdx, setContextIdx] = useState(0);

  // Card 4: Tree-shaking step
  const [bundleStepIdx, setBundleStepIdx] = useState(0);

  // Card 5: Batch tray mini selector
  const [selectedNames, setSelectedNames] = useState<string[]>(['Heart', 'Star', 'Zap']);

  // Card 6: Framework snippet switcher
  const [activeFramework, setActiveFramework] =
    useState<keyof typeof FRAMEWORK_SNIPPETS>('React TSX');
  const [copiedFramework, setCopiedFramework] = useState(false);

  const ActiveAnatomyIcon = ANATOMY_ICONS[anatomyIdx].Icon;
  const ActiveContextIcon = CONTEXT_ICONS[contextIdx].Icon;
  const currentBundle = BUNDLE_STEPS[bundleStepIdx];

  const toggleMiniTray = (name: string) => {
    setSelectedNames((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleExportSampleZip = async () => {
    const items = ALL_LUCIDE_ICONS.filter((item) => selectedNames.includes(item.componentName));
    if (items.length === 0) return;
    await downloadIconsZip(items, settings);
    showToast('Downloaded ZIP', `Exported ${items.length} icons`);
  };

  const handleCopyFramework = async () => {
    const snippet = FRAMEWORK_SNIPPETS[activeFramework];
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedFramework(true);
      setTimeout(() => setCopiedFramework(false), 1400);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section ref={sectionRef} className="py-14 px-4 sm:px-6 max-w-6xl mx-auto w-full">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-[#121212]/55 dark:text-[#F5F5F5]/55 mb-2">
            Crafted for production
          </span>
          <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-[#121212] dark:text-[#F5F5F5]">
            Built like a studio, shipped like a library
          </h2>
        </div>
        <p className="text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60 max-w-sm">
          Interactive vector primitives, automatic SVG cleanup, and zero-runtime tree-shaking in one workflow.
        </p>
      </div>

      {/* 12-Column Interactive Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
        {/* Card 1: Live Anatomy & Stroke Playground (7 cols) */}
        <BentoCard isDark={isDark} className="md:col-span-7">
          <div className="p-5 flex flex-col justify-between gap-5 h-full">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
                24×24 pixel-snapped anatomy
              </h3>
              <p className="mt-1 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
                Test stroke weight and linecaps directly on the vector grid.
              </p>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full border border-[#121212]/12 dark:border-[#F5F5F5]/14 p-0.5 text-[11px] font-mono">
              {ANATOMY_ICONS.map((item, idx) => {
                const Icon = item.Icon;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setAnatomyIdx(idx)}
                    title={item.name}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                      anatomyIdx === idx
                        ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212]'
                        : 'text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
                    }`}
                  >
                    <Icon size={13} strokeWidth={1.75} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Blueprint Grid Canvas */}
          <div
            className="relative h-36 rounded-xl border border-[#121212]/10 dark:border-[#F5F5F5]/12 bg-[#121212]/[0.025] dark:bg-[#F5F5F5]/[0.03] flex items-center justify-center overflow-hidden"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(128,128,128,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,128,128,0.12) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            <div
              ref={anatomyPreviewRef}
              className="relative flex items-center justify-center p-4 border border-dashed border-[#121212]/25 dark:border-[#F5F5F5]/25 bg-[#F5F5F5]/80 dark:bg-[#121212]/80"
            >
              <ActiveAnatomyIcon
                size={52}
                strokeWidth={anatomyStroke}
                strokeLinecap={anatomyCap}
                className="text-[#121212] dark:text-[#F5F5F5] transition-all duration-150"
              />
              <span className="absolute -left-1 -top-1 w-2 h-2 border border-[#121212]/40 dark:border-[#F5F5F5]/40 bg-[#F5F5F5] dark:bg-[#121212]" />
              <span className="absolute -right-1 -top-1 w-2 h-2 border border-[#121212]/40 dark:border-[#F5F5F5]/40 bg-[#F5F5F5] dark:bg-[#121212]" />
              <span className="absolute -left-1 -bottom-1 w-2 h-2 border border-[#121212]/40 dark:border-[#F5F5F5]/40 bg-[#F5F5F5] dark:bg-[#121212]" />
              <span className="absolute -right-1 -bottom-1 w-2 h-2 border border-[#121212]/40 dark:border-[#F5F5F5]/40 bg-[#F5F5F5] dark:bg-[#121212]" />
            </div>
            <span className="absolute bottom-2 right-3 font-mono text-[10px] text-[#121212]/50 dark:text-[#F5F5F5]/50">
              viewBox="0 0 24 24"
            </span>
          </div>

          {/* Interactive Stroke & Cap Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5">
              {[1.25, 1.75, 2.25].map((weight) => (
                <button
                  key={weight}
                  type="button"
                  onClick={() => setAnatomyStroke(weight)}
                  className={`h-7 px-2.5 rounded-full font-mono text-[11px] border transition-colors cursor-pointer ${
                    anatomyStroke === weight
                      ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] border-[#121212] dark:border-[#F5F5F5]'
                      : 'border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212]/65 dark:text-[#F5F5F5]/65 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
                  }`}
                >
                  {weight}px
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 rounded-full border border-[#121212]/12 dark:border-[#F5F5F5]/14 p-0.5 text-[11px] font-mono">
              {(['round', 'square'] as const).map((cap) => (
                <button
                  key={cap}
                  type="button"
                  onClick={() => setAnatomyCap(cap)}
                  className={`h-6 px-2.5 rounded-full capitalize transition-colors cursor-pointer ${
                    anatomyCap === cap
                      ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212]'
                      : 'text-[#121212]/60 dark:text-[#F5F5F5]/60'
                  }`}
                >
                  {cap}
                </button>
              ))}
            </div>
          </div>
          </div>
        </BentoCard>

        {/* Card 2: Instant SVG Normalizer (5 cols) */}
        <BentoCard isDark={isDark} className="md:col-span-5">
          <div className="p-5 flex flex-col justify-between gap-4 h-full">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5 text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
                <Wand2 size={15} strokeWidth={1.75} />
                <h3>Instant SVG normalizer</h3>
              </div>
              <p className="mt-1 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
                Strips Figma bloat into clean `currentColor` React components.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.04] p-3.5 space-y-2.5 font-mono text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider text-[#121212]/50 dark:text-[#F5F5F5]/50">
                {normalized ? 'Normalized output' : 'Raw Figma paste'}
              </span>
              <button
                type="button"
                onClick={() => setNormalized((prev) => !prev)}
                className="h-6 px-2.5 rounded-full bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] text-[10px] font-medium cursor-pointer"
              >
                {normalized ? 'Show raw' : 'Normalize →'}
              </button>
            </div>

            <pre className="overflow-x-auto whitespace-pre-wrap leading-relaxed text-[#121212]/80 dark:text-[#F5F5F5]/80">
              {normalized
                ? `<svg viewBox="0 0 24 24"\n  fill="none" stroke="currentColor"\n  strokeWidth={2} strokeLinecap="round">\n  <path d="M12 3v18..." />\n</svg>`
                : `<svg width="512px" height="512px"\n  data-name="Layer 1" fill="#3B82F6"\n  xmlns:inkscape="...">\n  <path style="fill:#3B82F6" ... />\n</svg>`}
            </pre>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="font-mono text-[11px] text-[#121212]/50 dark:text-[#F5F5F5]/50">
              Client-side DOMParser
            </span>
            <button
              type="button"
              onClick={() => setUploadModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#121212] dark:text-[#F5F5F5] hover:opacity-75 transition-opacity cursor-pointer"
            >
              <span>Import custom SVG</span>
              <ArrowRight size={13} />
            </button>
          </div>
          </div>
        </BentoCard>

        {/* Card 3: Tall In-UI Context Stack (4 cols, 2 rows) */}
        <BentoCard isDark={isDark} className="md:col-span-4 md:row-span-2">
          <div className="p-5 flex flex-col justify-between gap-4 h-full">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
                In-UI context check
              </h3>
              <p className="mt-1 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
                Preview optical balance inside buttons, inputs, and nav rows.
              </p>
            </div>
          </div>

          {/* 4 Stacked Live Mockups */}
          <div className="space-y-2.5 my-auto">
            <button
              type="button"
              className="w-full h-9 px-3.5 rounded-lg bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] text-xs font-medium flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <ActiveContextIcon size={14} strokeWidth={1.75} />
                <span>Primary Action</span>
              </span>
              <span className="font-mono text-[10px] opacity-70">14px</span>
            </button>

            <div className="h-9 px-3 rounded-lg border border-[#121212]/14 dark:border-[#F5F5F5]/16 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.04] flex items-center justify-between text-xs text-[#121212]/65 dark:text-[#F5F5F5]/65">
              <span className="flex items-center gap-2">
                <ActiveContextIcon size={14} strokeWidth={1.75} />
                <span>Filter components...</span>
              </span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-[#121212]/12 dark:border-[#F5F5F5]/14">
                ⌘K
              </kbd>
            </div>

            <div className="h-9 px-3 rounded-lg border border-[#121212]/12 dark:border-[#F5F5F5]/14 flex items-center justify-between text-xs text-[#121212] dark:text-[#F5F5F5]">
              <span className="flex items-center gap-2 font-medium">
                <ActiveContextIcon size={14} strokeWidth={1.75} />
                <span>Notifications</span>
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#121212]/[0.07] dark:bg-[#F5F5F5]/[0.1]">
                12
              </span>
            </div>

            <div className="p-2.5 rounded-lg border border-dashed border-[#121212]/15 dark:border-[#F5F5F5]/15 flex items-center gap-2.5 text-[11px] text-[#121212]/70 dark:text-[#F5F5F5]/70">
              <ActiveContextIcon size={14} strokeWidth={1.75} className="shrink-0" />
              <span>Vector crisp on 1x and Retina displays.</span>
            </div>
          </div>

          {/* Icon Switcher */}
          <div className="flex items-center justify-between pt-2 border-t border-[#121212]/10 dark:border-[#F5F5F5]/10">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#121212]/50 dark:text-[#F5F5F5]/50">
              Swap glyph
            </span>
            <div className="flex items-center gap-1">
              {CONTEXT_ICONS.map((item, idx) => {
                const Icon = item.Icon;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setContextIdx(idx)}
                    title={item.name}
                    className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                      contextIdx === idx
                        ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212]'
                        : 'bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.07] text-[#121212]/60 dark:text-[#F5F5F5]/60'
                    }`}
                  >
                    <Icon size={13} strokeWidth={1.75} />
                  </button>
                );
              })}
            </div>
          </div>
          </div>
        </BentoCard>

        {/* Card 4: Tree-Shaking Meter (4 cols) */}
        <BentoCard isDark={isDark} className="md:col-span-4">
          <div className="p-5 flex flex-col justify-between gap-4 h-full">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
              Tree-shaking meter
            </h3>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212]/65 dark:text-[#F5F5F5]/65">
              ESM + CJS
            </span>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-medium tracking-tight tabular-nums text-[#121212] dark:text-[#F5F5F5]">
                {currentBundle.size}
              </span>
              <span className="font-mono text-[11px] text-[#121212]/55 dark:text-[#F5F5F5]/55 tabular-nums">
                {currentBundle.count} / 2,089 icons
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-[#121212]/[0.08] dark:bg-[#F5F5F5]/[0.1] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#121212] dark:bg-[#F5F5F5] transition-all duration-200"
                style={{ width: `${currentBundle.percent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-1 pt-1">
            {BUNDLE_STEPS.map((step, idx) => (
              <button
                key={step.count}
                type="button"
                onClick={() => setBundleStepIdx(idx)}
                className={`flex-1 h-7 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
                  bundleStepIdx === idx
                    ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] border-[#121212] dark:border-[#F5F5F5]'
                    : 'border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
                }`}
              >
                {step.count}x
              </button>
            ))}
          </div>
          </div>
        </BentoCard>

        {/* Card 5: Batch Tray & ZIP Export (4 cols) */}
        <BentoCard isDark={isDark} className="md:col-span-4">
          <div className="p-5 flex flex-col justify-between gap-4 h-full">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
              Batch tray & ZIP
            </h3>
            <span className="font-mono text-[11px] text-[#121212]/60 dark:text-[#F5F5F5]/60 tabular-nums">
              {selectedNames.length} selected
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {TRAY_PREVIEW_NAMES.map((name) => {
              const Icon = TRAY_PREVIEW_ICONS[name];
              const active = selectedNames.includes(name);
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggleMiniTray(name)}
                  title={name}
                  className={`h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] border-[#121212] dark:border-[#F5F5F5]'
                      : 'border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.04] text-[#121212]/65 dark:text-[#F5F5F5]/65 hover:border-[#121212]/35 dark:hover:border-[#F5F5F5]/35'
                  }`}
                >
                  <Icon size={15} strokeWidth={1.75} />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleExportSampleZip}
            disabled={selectedNames.length === 0}
            className="w-full h-8 rounded-lg border border-[#121212]/15 dark:border-[#F5F5F5]/15 bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] hover:bg-[#121212] hover:text-[#F5F5F5] dark:hover:bg-[#F5F5F5] dark:hover:text-[#121212] disabled:opacity-40 text-xs font-medium text-[#121212] dark:text-[#F5F5F5] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download size={13} strokeWidth={1.75} />
            <span>Download .zip bundle</span>
          </button>
          </div>
        </BentoCard>

        {/* Card 6: Framework Strip (8 cols) */}
        <BentoCard isDark={isDark} className="md:col-span-8">
          <div className="p-5 flex flex-col justify-between gap-3.5 h-full">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
                Drop-in framework exports
              </h3>
              <p className="mt-0.5 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
                Ready for React 19, Tailwind CSS, Server Components, and raw SVG.
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#121212]/12 dark:border-[#F5F5F5]/14 p-0.5 text-[11px]">
              {(Object.keys(FRAMEWORK_SNIPPETS) as Array<keyof typeof FRAMEWORK_SNIPPETS>).map(
                (fw) => (
                  <button
                    key={fw}
                    type="button"
                    onClick={() => setActiveFramework(fw)}
                    className={`h-7 px-3 rounded-full font-medium transition-colors cursor-pointer ${
                      activeFramework === fw
                        ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212]'
                        : 'text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
                    }`}
                  >
                    {fw}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.04] px-3.5 py-2.5">
            <pre className="font-mono text-[11px] text-[#121212]/80 dark:text-[#F5F5F5]/80 overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {FRAMEWORK_SNIPPETS[activeFramework]}
            </pre>
            <button
              type="button"
              onClick={handleCopyFramework}
              className="shrink-0 h-7 px-2.5 rounded-md border border-[#121212]/15 dark:border-[#F5F5F5]/15 bg-[#F5F5F5] dark:bg-[#121212] text-[11px] font-medium text-[#121212] dark:text-[#F5F5F5] flex items-center gap-1.5 cursor-pointer"
            >
              {copiedFramework ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedFramework ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          </div>
        </BentoCard>
      </div>
    </section>
  );
};
