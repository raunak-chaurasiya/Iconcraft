import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export const QuickIntegration: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'React' | 'Script' | 'Tailwind' | 'SVG'>('React');
  const [copied, setCopied] = useState(false);

  const snippets: Record<string, { filename: string; code: string }> = {
    React: {
      filename: 'App.jsx',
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
      filename: 'index.html',
      code: `<!-- Drop-in global SVG script -->
<script src="https://unpkg.com/iconcraft-icons/dist/index.global.js"></script>

<i data-iconcraft="sparkles" data-size="20"></i>
<i data-iconcraft="terminal" data-size="20"></i>`,
    },
    Tailwind: {
      filename: 'Button.jsx',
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
      filename: 'icon.svg',
      code: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>
</svg>`,
    },
  };

  const current = snippets[activeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 max-w-6xl mx-auto w-full">
      {/* Header & Framework Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Quick Integration
          </h2>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            Drop into your stack with zero configuration
          </p>
        </div>

        {/* Framework Tabs */}
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 self-start sm:self-auto">
          {(['React', 'Script', 'Tailwind', 'SVG'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`h-7 px-3.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-black dark:bg-white text-white dark:text-black shadow-xs font-semibold'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Dark Code Window */}
      <div className="rounded-3xl bg-[#090d16] border border-neutral-800/80 shadow-xl overflow-hidden text-neutral-200">
        {/* Window Bar */}
        <div className="flex items-center justify-between px-5 h-11 border-b border-neutral-800/80 bg-[#070a12]">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-700/80" />
            </div>
            <span className="ml-2 text-xs font-mono text-neutral-400">
              {current.filename}
            </span>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy size={12} strokeWidth={1.75} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code Content */}
        <div className="p-6 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <pre className="text-neutral-300">
            <code>{current.code}</code>
          </pre>
        </div>
      </div>
    </section>
  );
};
