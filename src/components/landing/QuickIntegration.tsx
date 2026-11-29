import React, { useRef, useState } from 'react';
import { FileCode } from 'lucide-react';
import { HighlightedCodeBlock } from '../ui/code-block';
import { gsap, useGSAP } from '../../lib/motion';

export const QuickIntegration: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'React' | 'Script' | 'Tailwind' | 'SVG'>('React');
  const sectionRef = useRef<HTMLElement>(null);
  const codePanelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!codePanelRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          codePanelRef.current,
          { y: 6, autoAlpha: 0.7 },
          { y: 0, autoAlpha: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform,opacity,visibility' }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [activeTab] }
  );

  const snippets = {
    React: {
      filename: 'src/App.tsx',
      language: 'tsx',
      highlightLine: 4,
      code: `import { Sparkles, Terminal } from 'iconcraft-icons/react';

export default function App() {
  return (
    <button className="flex items-center gap-2">
      <Sparkles size={20} strokeWidth={1.75} />
      <span>Launch Project</span>
    </button>
  );
}`,
    },
    Script: {
      filename: 'public/index.html',
      language: 'html',
      highlightLine: 2,
      code: `<!-- Drop-in global SVG script -->
<script src="https://unpkg.com/iconcraft-icons/dist/index.global.js"></script>

<i data-iconcraft="sparkles" data-size="20"></i>
<i data-iconcraft="terminal" data-size="20"></i>`,
    },
    Tailwind: {
      filename: 'src/components/Button.tsx',
      language: 'tsx',
      highlightLine: 4,
      code: `import { Sparkles } from 'iconcraft-icons';

export default function Button() {
  return (
    <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full">
      <Sparkles className="w-5 h-5 text-emerald-400 hover:rotate-12 transition-transform" />
      <span>Launch Project</span>
    </button>
  );
}`,
    },
    SVG: {
      filename: 'assets/sparkles.svg',
      language: 'html',
      highlightLine: 1,
      code: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>
</svg>`,
    },
  };

  const current = snippets[activeTab];

  return (
    <section ref={sectionRef} className="py-12 px-4 sm:px-6 max-w-5xl mx-auto w-full">
      {/* Header & Framework Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-[#121212] dark:text-[#F5F5F5]">
            Quick Integration
          </h2>
          <p className="mt-1 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
            Drop into your stack with zero configuration
          </p>
        </div>

        {/* Framework Tabs */}
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.06] border border-[#121212]/12 dark:border-[#F5F5F5]/14 self-start sm:self-auto">
          {(['React', 'Script', 'Tailwind', 'SVG'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`h-7 px-3.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] shadow-xs'
                  : 'text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Official Shadcn UI CodeBlock with Shiki light & dark syntax highlighting */}
      <div ref={codePanelRef} className="will-change-transform">
        <HighlightedCodeBlock
          key={activeTab}
          code={current.code}
          language={current.language}
          filename={current.filename}
          icon={<FileCode className="size-4" />}
          lineNumbers={true}
          highlightLine={current.highlightLine}
          footerLeft={
            <span className="font-mono text-xs text-[#121212]/65 dark:text-[#F5F5F5]/65">
              {activeTab} Component
            </span>
          }
          footerRight={
            <span className="font-mono text-[11px] text-[#121212]/50 dark:text-[#F5F5F5]/50">
              100% Tree-Shakeable
            </span>
          }
        />
      </div>
    </section>
  );
};
