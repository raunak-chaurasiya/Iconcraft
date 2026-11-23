import React, { useState } from 'react';
import { BookOpen, Terminal, Sparkles, Code2, ShieldCheck, Cpu, Layers } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';
import {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockFooter,
} from '../ui/code-block';

export const DocsPage: React.FC = () => {
  const [activePkgManager, setActivePkgManager] = useState<'npm' | 'pnpm' | 'yarn' | 'bun'>('npm');

  const installCommands = {
    npm: 'npm install iconcraft-icons',
    pnpm: 'pnpm add iconcraft-icons',
    yarn: 'yarn add iconcraft-icons',
    bun: 'bun add iconcraft-icons',
  };

  const reactBasicCode = `import { Heart, Sparkles, Compass } from 'iconcraft-icons';

export default function App() {
  return (
    <div className="flex items-center gap-4">
      {/* 1. Default 24px icon */}
      <Heart />

      {/* 2. Custom size, color & line thickness */}
      <Sparkles size={28} strokeWidth={1.5} color="#10b981" />

      {/* 3. Full Tailwind CSS integration */}
      <Compass className="w-6 h-6 text-blue-500 hover:rotate-45 transition-transform" />
    </div>
  );
}`;

  const nextjsCode = `import { ShieldCheck, Zap, ArrowRight } from 'iconcraft-icons';

export default async function DashboardPage() {
  return (
    <main className="p-8 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <ShieldCheck size={20} className="text-emerald-500" />
        <span className="font-semibold text-sm">Enterprise Security Enabled</span>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-xs">
        <span>Upgrade Plan</span>
        <ArrowRight size={14} />
      </button>
    </main>
  );
}`;

  const createIconCode = `import { createIcon } from 'iconcraft-icons';

// Convert raw SVG paths from Figma into a first-class, typed React component:
export const BrandMark = createIcon('BrandMark', [
  ['polygon', { points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2', key: 'star-path' }]
]);

// Usage:
// <BrandMark size={24} color="#f59e0b" className="hover:scale-110" />`;

  const propsData = [
    { name: 'size', type: 'number | string', default: '24', desc: 'Width and height of the icon in pixels (e.g. 16, 24, "1.5rem")' },
    { name: 'color', type: 'string', default: "'currentColor'", desc: 'Stroke or fill color. Inherits parent CSS text color by default' },
    { name: 'strokeWidth', type: 'number | string', default: '2', desc: 'Line thickness in px. Supports fractional values (e.g. 1.25, 1.5, 2)' },
    { name: 'strokeLinecap', type: "'round' | 'square'", default: "'round'", desc: 'End stroke cap style across path endpoints' },
    { name: 'strokeLinejoin', type: "'round' | 'miter' | 'bevel'", default: "'round'", desc: 'Corner joint geometry for interconnected paths' },
    { name: 'className', type: 'string', default: "''", desc: 'Utility classes passed to SVG (e.g. Tailwind "w-6 h-6 text-emerald-500 hover:scale-110")' },
    { name: 'aria-hidden', type: 'boolean', default: 'true', desc: 'Hides decorative icon from screen readers for accessible UI' },
    { name: 'aria-label', type: 'string', default: 'undefined', desc: 'Accessible label when icon functions as an interactive button/link' },
  ];

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6">
      {/* 1. Shadcn Breadcrumb Navigation */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink to="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink to="/docs">Documentation</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Getting Started</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* 2. Header Banner */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 pb-8 mb-10">
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-3">
          <BookOpen size={14} strokeWidth={1.75} />
          <span>Documentation / Quickstart</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-neutral-100">
          Getting Started with Iconcraft
        </h1>
        <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
          Everything you need to install, configure, and optimize <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono text-xs text-neutral-900 dark:text-neutral-200">iconcraft-icons</code> in React 18, React 19, Next.js, Vite, and Tailwind CSS applications.
        </p>
      </div>

      {/* 3. Installation Section with Shadcn CodeBlock */}
      <section className="space-y-4 mb-12">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
            <Terminal size={18} className="text-neutral-600 dark:text-neutral-400" />
            <span>1. Installation</span>
          </h2>

          {/* Package Manager Selector Pills */}
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-mono">
            {(['npm', 'pnpm', 'yarn', 'bun'] as const).map((pkg) => (
              <button
                key={pkg}
                onClick={() => setActivePkgManager(pkg)}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  activePkgManager === pkg
                    ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 font-semibold shadow-2xs'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200'
                }`}
              >
                {pkg}
              </button>
            ))}
          </div>
        </div>

        {/* Shadcn CodeBlock for Terminal */}
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>
              <span>Terminal ({activePkgManager})</span>
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={installCommands[activePkgManager]} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent>
            {installCommands[activePkgManager]}
          </CodeBlockContent>
        </CodeBlock>
      </section>

      {/* 4. Basic React Usage with Shadcn CodeBlock */}
      <section className="space-y-4 mb-12">
        <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
          <Code2 size={18} className="text-neutral-600 dark:text-neutral-400" />
          <span>2. Basic React & Vite Usage</span>
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Import individual icons directly by name. Every icon accepts granular vector properties:
        </p>

        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>App.tsx</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={reactBasicCode} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent>
            {reactBasicCode}
          </CodeBlockContent>
          <CodeBlockFooter>
            <span>React Component</span>
            <span>TypeScript</span>
          </CodeBlockFooter>
        </CodeBlock>
      </section>

      {/* 5. Next.js App Router with Shadcn CodeBlock */}
      <section className="space-y-4 mb-12">
        <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
          <Sparkles size={18} className="text-neutral-600 dark:text-neutral-400" />
          <span>3. Next.js 14 / 15 App Router Support</span>
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Iconcraft icons are pure SVG components with zero client state, making them 100% compatible with React Server Components (RSC) out of the box:
        </p>

        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>app/dashboard/page.tsx (Server Component)</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={nextjsCode} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent>
            {nextjsCode}
          </CodeBlockContent>
          <CodeBlockFooter>
            <span>RSC</span>
            <span>React Server Component</span>
          </CodeBlockFooter>
        </CodeBlock>
      </section>

      {/* 6. Custom SVG Factory with Shadcn CodeBlock */}
      <section className="space-y-4 mb-12">
        <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
          <Layers size={18} className="text-neutral-600 dark:text-neutral-400" />
          <span>4. Custom SVG / Figma Factory (`createIcon`)</span>
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Need custom company logos or custom Figma icons with identical typing and props? Use the exported <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono text-xs text-neutral-900 dark:text-neutral-200">createIcon</code> helper:
        </p>

        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>CustomBrandIcon.tsx</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={createIconCode} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent>
            {createIconCode}
          </CodeBlockContent>
          <CodeBlockFooter>
            <span>SVG Factory</span>
            <span>createIcon API</span>
          </CodeBlockFooter>
        </CodeBlock>
      </section>

      {/* 7. Tree-Shaking Architecture */}
      <section className="space-y-4 mb-12">
        <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
          <Cpu size={18} className="text-neutral-600 dark:text-neutral-400" />
          <span>5. 100% Tree-Shakeable Architecture</span>
        </h2>
        <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-3">
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Even though the catalog has over <strong>2,000+ vector glyphs</strong>, modern bundlers (Vite, Rollup, Webpack 5, Next.js / Turbopack) only bundle the icons your code actually imports.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800">
              <div className="text-[11px] font-mono text-neutral-500">Per-Icon Weight</div>
              <div className="text-base font-bold text-neutral-900 dark:text-white tabular-nums">~1.1 kB</div>
              <div className="text-[10px] text-neutral-400">Minified & Gzipped</div>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800">
              <div className="text-[11px] font-mono text-neutral-500">Dual Package Exports</div>
              <div className="text-base font-bold text-neutral-900 dark:text-white">ESM + CJS</div>
              <div className="text-[10px] text-neutral-400">Universal Node & Browser</div>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800">
              <div className="text-[11px] font-mono text-neutral-500">Side Effects</div>
              <div className="text-base font-bold text-neutral-900 dark:text-white tabular-nums">false</div>
              <div className="text-[10px] text-neutral-400">Clean bundle stripping</div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Comprehensive Props Reference */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
          <ShieldCheck size={18} className="text-neutral-600 dark:text-neutral-400" />
          <span>6. Complete Props Reference</span>
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Every icon component implements the <code className="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 font-mono text-xs text-neutral-900 dark:text-neutral-200">IconProps</code> interface:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-2xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/50">
                <th className="py-3 px-4 font-mono font-semibold text-neutral-900 dark:text-neutral-100">Prop</th>
                <th className="py-3 px-4 font-mono font-semibold text-neutral-900 dark:text-neutral-100">Type</th>
                <th className="py-3 px-4 font-mono font-semibold text-neutral-900 dark:text-neutral-100">Default</th>
                <th className="py-3 px-4 font-semibold text-neutral-900 dark:text-neutral-100">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80">
              {propsData.map((prop) => (
                <tr key={prop.name} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                  <td className="py-3 px-4 font-mono font-semibold text-emerald-600 dark:text-emerald-400">{prop.name}</td>
                  <td className="py-3 px-4 font-mono text-neutral-500 dark:text-neutral-400">{prop.type}</td>
                  <td className="py-3 px-4 font-mono text-neutral-600 dark:text-neutral-300">{prop.default}</td>
                  <td className="py-3 px-4 text-neutral-600 dark:text-neutral-300 leading-relaxed">{prop.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
