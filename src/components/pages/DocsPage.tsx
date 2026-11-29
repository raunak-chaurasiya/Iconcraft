import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';
import { HighlightedCodeBlock } from '../ui/code-block';
import { scrollToTop } from '../../lib/motion';

type DocPageId =
  | 'introduction'
  | 'installation'
  | 'quickstart'
  | 'nextjs'
  | 'create-icon'
  | 'tree-shaking'
  | 'props'
  | 'accessibility';

interface TocHeading {
  id: string;
  label: string;
}

interface DocPageMeta {
  id: DocPageId;
  group: 'Get Started' | 'Guides' | 'Reference';
  title: string;
  description: string;
  toc: TocHeading[];
  markdown: string;
}

const INSTALL_COMMANDS = {
  npm: 'npm install iconcraft-icons',
  pnpm: 'pnpm add iconcraft-icons',
  yarn: 'yarn add iconcraft-icons',
  bun: 'bun add iconcraft-icons',
} as const;

const REACT_BASIC_CODE = `import { Heart, Sparkles, Compass } from 'iconcraft-icons';

export default function App() {
  return (
    <div className="flex items-center gap-4">
      {/* 1. Default 24px outline icon */}
      <Heart />

      {/* 2. Custom size, strokeWidth & color */}
      <Sparkles size={28} strokeWidth={1.5} color="#121212" />

      {/* 3. Full Tailwind CSS integration */}
      <Compass className="w-6 h-6 hover:rotate-45 transition-transform" />
    </div>
  );
}`;

const TAILWIND_CODE = `import { ArrowRight, Check } from 'iconcraft-icons';

export function ActionButton() {
  return (
    <button className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs text-white">
      <Check className="size-4" strokeWidth={1.75} />
      <span>Save changes</span>
      <ArrowRight className="size-3.5" />
    </button>
  );
}`;

const NEXTJS_CODE = `import { ShieldCheck, ArrowRight } from 'iconcraft-icons';

export default async function DashboardPage() {
  return (
    <main className="p-8 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <ShieldCheck size={20} />
        <span className="font-medium text-sm">Server Component Ready</span>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-xs">
        <span>Upgrade Plan</span>
        <ArrowRight size={14} />
      </button>
    </main>
  );
}`;

const CREATE_ICON_CODE = `import { createIcon } from 'iconcraft-icons';

// Convert raw SVG paths from Figma into a typed React component:
export const BrandMark = createIcon('BrandMark', [
  ['polygon', { points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2', key: 'star-path' }]
]);

// Usage:
// <BrandMark size={24} strokeWidth={1.75} className="hover:scale-110" />`;

const ACCESSIBILITY_CODE = `import { Search, Trash2 } from 'iconcraft-icons';

export function Toolbar() {
  return (
    <div className="flex items-center gap-2">
      {/* Decorative icon next to visible label: hidden from screen readers */}
      <button className="inline-flex items-center gap-2">
        <Search size={16} aria-hidden="true" />
        <span>Search</span>
      </button>

      {/* Icon-only button: provide an accessible label */}
      <button aria-label="Delete item">
        <Trash2 size={16} aria-hidden="true" />
      </button>
    </div>
  );
}`;

const PROPS_DATA = [
  { name: 'size', type: 'number | string', default: '24', desc: 'Width and height of the icon in pixels (e.g. 16, 24, "1.5rem")' },
  { name: 'color', type: 'string', default: "'currentColor'", desc: 'Stroke color. Inherits parent CSS text color by default' },
  { name: 'strokeWidth', type: 'number | string', default: '2', desc: 'Line thickness in px. Supports fractional values (e.g. 1.25, 1.5, 2)' },
  { name: 'strokeLinecap', type: "'round' | 'square'", default: "'round'", desc: 'End stroke cap style across path endpoints' },
  { name: 'strokeLinejoin', type: "'round' | 'miter' | 'bevel'", default: "'round'", desc: 'Corner joint geometry for interconnected paths' },
  { name: 'className', type: 'string', default: "''", desc: 'Utility classes passed to SVG (e.g. Tailwind "w-6 h-6 hover:scale-110")' },
  { name: 'aria-hidden', type: 'boolean', default: 'true', desc: 'Hides decorative icon from screen readers for accessible UI' },
  { name: 'aria-label', type: 'string', default: 'undefined', desc: 'Accessible label when icon functions as an interactive element' },
];

const DOC_PAGES: DocPageMeta[] = [
  {
    id: 'introduction',
    group: 'Get Started',
    title: 'Introduction',
    description: 'Clean, pixel-snapped outline SVG icons and a built-in normalizer studio for React and Tailwind apps.',
    toc: [
      { id: 'overview', label: 'Overview' },
      { id: 'principles', label: 'Design principles' },
      { id: 'workflow', label: 'Studio workflow' },
    ],
    markdown: `# Introduction\n\nIconcraft provides 2,089+ outline SVG icons on a strict 24x24 grid with React 18/19, Next.js App Router, and Tailwind CSS support.\n\n- Uniform 24x24 viewBox\n- Dual ESM + CJS tree-shakeable exports\n- Built-in SVG normalizer and live customizer`,
  },
  {
    id: 'installation',
    group: 'Get Started',
    title: 'Installation',
    description: 'Install iconcraft-icons with your preferred package manager in seconds.',
    toc: [
      { id: 'package-managers', label: 'Package managers' },
      { id: 'requirements', label: 'Requirements' },
      { id: 'verify-install', label: 'Verify install' },
    ],
    markdown: `# Installation\n\n\`\`\`bash\nnpm install iconcraft-icons\n\`\`\`\n\nSupports React 18+, React 19+, Vite, and Next.js 14/15.`,
  },
  {
    id: 'quickstart',
    group: 'Get Started',
    title: 'Quickstart',
    description: 'Import individual icons and customize size, stroke width, and color.',
    toc: [
      { id: 'basic-usage', label: 'Basic React usage' },
      { id: 'tailwind-styling', label: 'Tailwind CSS' },
    ],
    markdown: `# Quickstart\n\n\`\`\`tsx\n${REACT_BASIC_CODE}\n\`\`\``,
  },
  {
    id: 'nextjs',
    group: 'Guides',
    title: 'Next.js App Router',
    description: 'Zero-client-state SVG components compatible with React Server Components.',
    toc: [
      { id: 'rsc-support', label: 'Server Components' },
      { id: 'ssr-notes', label: 'SSR & hydration' },
    ],
    markdown: `# Next.js App Router\n\n\`\`\`tsx\n${NEXTJS_CODE}\n\`\`\``,
  },
  {
    id: 'create-icon',
    group: 'Guides',
    title: 'Custom SVG Factory',
    description: 'Turn Figma exports or raw SVGs into typed React components with createIcon.',
    toc: [
      { id: 'factory-api', label: 'createIcon API' },
      { id: 'normalizer-rules', label: 'Normalizer rules' },
    ],
    markdown: `# Custom SVG Factory\n\n\`\`\`tsx\n${CREATE_ICON_CODE}\n\`\`\``,
  },
  {
    id: 'tree-shaking',
    group: 'Guides',
    title: 'Tree-Shaking & Bundles',
    description: 'Understand bundle footprint, dual exports, and dead-code elimination.',
    toc: [
      { id: 'bundle-metrics', label: 'Bundle metrics' },
      { id: 'bundler-support', label: 'Bundler support' },
    ],
    markdown: `# Tree-Shaking & Bundles\n\nPer-icon weight: ~1.1 kB minified & gzipped. Dual ESM + CJS with sideEffects: false.`,
  },
  {
    id: 'props',
    group: 'Reference',
    title: 'IconProps API',
    description: 'Complete reference of props accepted by every Iconcraft icon component.',
    toc: [
      { id: 'props-table', label: 'Props table' },
      { id: 'defaults', label: 'Defaults' },
    ],
    markdown: `# IconProps API\n\n${PROPS_DATA.map((p) => `- \`${p.name}\` (${p.type}, default ${p.default}): ${p.desc}`).join('\n')}`,
  },
  {
    id: 'accessibility',
    group: 'Reference',
    title: 'Accessibility',
    description: 'Best practices for decorative glyphs and icon-only interactive buttons.',
    toc: [
      { id: 'a11y-patterns', label: 'ARIA patterns' },
      { id: 'checklist', label: 'Checklist' },
    ],
    markdown: `# Accessibility\n\n\`\`\`tsx\n${ACCESSIBILITY_CODE}\n\`\`\``,
  },
];

const InlineCode: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <code className="px-1.5 py-0.5 rounded bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] font-mono text-xs text-[#121212] dark:text-[#F5F5F5]">
    {children}
  </code>
);

const NAV_GROUPS: Array<DocPageMeta['group']> = ['Get Started', 'Guides', 'Reference'];

export const DocsPage: React.FC = () => {
  const [activePageId, setActivePageId] = useState<DocPageId>('introduction');
  const [activePkgManager, setActivePkgManager] =
    useState<keyof typeof INSTALL_COMMANDS>('npm');
  const [activeHeadingId, setActiveHeadingId] = useState<string>('overview');
  const [copiedPage, setCopiedPage] = useState(false);

  const currentIndex = DOC_PAGES.findIndex((p) => p.id === activePageId);
  const currentPage = DOC_PAGES[currentIndex] || DOC_PAGES[0];
  const prevPage = currentIndex > 0 ? DOC_PAGES[currentIndex - 1] : null;
  const nextPage = currentIndex < DOC_PAGES.length - 1 ? DOC_PAGES[currentIndex + 1] : null;

  const groupedPages = useMemo(
    () =>
      NAV_GROUPS.map((group) => ({
        group,
        items: DOC_PAGES.filter((page) => page.group === group),
      })),
    []
  );

  // Reset scroll & active TOC heading when changing doc page
  useEffect(() => {
    setActiveHeadingId(currentPage.toc[0]?.id ?? '');
    scrollToTop();
  }, [currentPage]);

  // Track active section heading in viewport for "On This Page"
  useEffect(() => {
    const ids = currentPage.toc.map((h) => h.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveHeadingId(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPage]);

  const scrollToHeading = (id: string) => {
    setActiveHeadingId(id);
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const handleCopyPage = async () => {
    try {
      await navigator.clipboard.writeText(currentPage.markdown);
      setCopiedPage(true);
      setTimeout(() => setCopiedPage(false), 1500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-8 flex gap-8 lg:gap-10">
      {/* 1. Left Sidebar: Docs Navigation (What's in Docs & What's Next) */}
      <aside className="hidden lg:block w-56 shrink-0">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2 space-y-6">
          {groupedPages.map(({ group, items }) => (
            <div key={group} className="space-y-1.5">
              <div className="px-2.5 text-[11px] font-mono uppercase tracking-wider text-[#121212]/45 dark:text-[#F5F5F5]/45 font-medium">
                {group}
              </div>
              <nav className="space-y-0.5">
                {items.map((item) => {
                  const isActive = item.id === currentPage.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePageId(item.id)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#121212]/[0.07] dark:bg-[#F5F5F5]/[0.1] text-[#121212] dark:text-[#F5F5F5] font-medium'
                          : 'text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5] hover:bg-[#121212]/[0.03] dark:hover:bg-[#F5F5F5]/[0.04] font-normal'
                      }`}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </aside>

      {/* 2. Center: Main Documentation Content */}
      <article className="flex-1 min-w-0 max-w-3xl">
        {/* Mobile/Tablet Page Switcher */}
        <div className="lg:hidden mb-6 flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {DOC_PAGES.map((page) => (
            <button
              key={page.id}
              type="button"
              onClick={() => setActivePageId(page.id)}
              className={`h-7 px-3 rounded-full text-xs shrink-0 border transition-colors cursor-pointer ${
                page.id === currentPage.id
                  ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] border-[#121212] dark:border-[#F5F5F5] font-medium'
                  : 'border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212]/65 dark:text-[#F5F5F5]/65'
              }`}
            >
              {page.title}
            </button>
          ))}
        </div>

        {/* Top Breadcrumb + Copy Page + Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink to="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePageId('introduction');
                  }}
                >
                  Docs
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{currentPage.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyPage}
              className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md border border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.05] text-[11px] font-medium text-[#121212] dark:text-[#F5F5F5] hover:bg-[#121212]/[0.07] dark:hover:bg-[#F5F5F5]/[0.1] transition-colors cursor-pointer"
            >
              {copiedPage ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedPage ? 'Copied' : 'Copy Page'}</span>
            </button>
            <button
              type="button"
              disabled={!prevPage}
              onClick={() => prevPage && setActivePageId(prevPage.id)}
              title={prevPage ? `Previous: ${prevPage.title}` : 'No previous page'}
              aria-label="Previous page"
              className="h-7 w-7 rounded-md border border-[#121212]/12 dark:border-[#F5F5F5]/14 flex items-center justify-center text-[#121212]/75 dark:text-[#F5F5F5]/75 hover:text-[#121212] dark:hover:text-[#F5F5F5] disabled:opacity-30 cursor-pointer disabled:cursor-default transition-colors"
            >
              <ArrowLeft size={13} />
            </button>
            <button
              type="button"
              disabled={!nextPage}
              onClick={() => nextPage && setActivePageId(nextPage.id)}
              title={nextPage ? `Next: ${nextPage.title}` : 'No next page'}
              aria-label="Next page"
              className="h-7 w-7 rounded-md border border-[#121212]/12 dark:border-[#F5F5F5]/14 flex items-center justify-center text-[#121212]/75 dark:text-[#F5F5F5]/75 hover:text-[#121212] dark:hover:text-[#F5F5F5] disabled:opacity-30 cursor-pointer disabled:cursor-default transition-colors"
            >
              <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* Page Title & Subtitle */}
        <header className="border-b border-[#121212]/12 dark:border-[#F5F5F5]/14 pb-6 mb-8">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#121212]/50 dark:text-[#F5F5F5]/50 mb-2">
            <BookOpen size={13} strokeWidth={1.75} />
            <span>{currentPage.group}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#121212] dark:text-[#F5F5F5]">
            {currentPage.title}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#121212]/65 dark:text-[#F5F5F5]/65 leading-relaxed">
            {currentPage.description}
          </p>
        </header>

        {/* Active Doc Page Content */}
        <div className="space-y-10">
          {activePageId === 'introduction' && (
            <>
              <section id="overview" className="space-y-3 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Overview</h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  <code className="px-1.5 py-0.5 rounded bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] font-mono text-xs text-[#121212] dark:text-[#F5F5F5]">
                    iconcraft-icons
                  </code>{' '}
                  is an open-source, MIT-licensed icon library and browser studio built for React 18, React 19, Next.js App Router, and Tailwind CSS. Every glyph sits on a 24×24 viewBox with crisp outline geometry.
                </p>
              </section>

              <section id="principles" className="space-y-3 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Design principles</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { title: 'Consistent 24×24 grid', desc: 'Uniform optical sizing, 2px base stroke, and clean round/square linecaps.' },
                    { title: 'Zero runtime overhead', desc: 'Pure functional SVG components with no context wrappers or CSS injection.' },
                    { title: 'Full TypeScript safety', desc: 'Every icon extends SVGProps<SVGSVGElement> with typed size and stroke props.' },
                    { title: 'Tree-shakeable by default', desc: 'Only the exact icons you import are included in your production bundle.' },
                  ].map((card) => (
                    <div
                      key={card.title}
                      className="p-4 rounded-xl border border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.02] dark:bg-[#F5F5F5]/[0.03]"
                    >
                      <div className="text-xs font-medium text-[#121212] dark:text-[#F5F5F5]">{card.title}</div>
                      <p className="mt-1 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="workflow" className="space-y-3 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Studio workflow</h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  Browse the catalog, click any icon to adjust size, stroke width, or color live, then copy React TSX, Tailwind JSX, or clean raw SVG markup directly into your project.
                </p>
              </section>
            </>
          )}

          {activePageId === 'installation' && (
            <>
              <section id="package-managers" className="space-y-4 scroll-mt-24">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5] flex items-center gap-2">
                    <Terminal size={17} className="text-[#121212]/65 dark:text-[#F5F5F5]/65" />
                    <span>Package managers</span>
                  </h2>
                  <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.06] border border-[#121212]/12 dark:border-[#F5F5F5]/14 text-xs font-mono">
                    {(['npm', 'pnpm', 'yarn', 'bun'] as const).map((pkg) => (
                      <button
                        key={pkg}
                        type="button"
                        onClick={() => setActivePkgManager(pkg)}
                        className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                          activePkgManager === pkg
                            ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] font-medium'
                            : 'text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
                        }`}
                      >
                        {pkg}
                      </button>
                    ))}
                  </div>
                </div>
                <HighlightedCodeBlock
                  code={INSTALL_COMMANDS[activePkgManager]}
                  language="bash"
                  filename={`Terminal (${activePkgManager})`}
                  icon={<Terminal size={14} />}
                  lineNumbers={false}
                />
              </section>

              <section id="requirements" className="space-y-3 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Requirements</h2>
                <ul className="space-y-2 text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 list-disc pl-5">
                  <li>
                    React <InlineCode>18.0.0</InlineCode> or <InlineCode>19.0.0+</InlineCode>
                  </li>
                  <li>Any modern bundler (Vite, Next.js / Turbopack, Rollup, Webpack 5)</li>
                </ul>
              </section>

              <section id="verify-install" className="space-y-3 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Verify install</h2>
                <HighlightedCodeBlock
                  code={`import { Sparkles } from 'iconcraft-icons';\n\nexport function Badge() {\n  return <Sparkles size={18} />;\n}`}
                  language="tsx"
                  filename="src/Badge.tsx"
                  icon={<Code2 size={14} />}
                  lineNumbers={true}
                />
              </section>
            </>
          )}

          {activePageId === 'quickstart' && (
            <>
              <section id="basic-usage" className="space-y-4 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5] flex items-center gap-2">
                  <Code2 size={17} className="text-[#121212]/65 dark:text-[#F5F5F5]/65" />
                  <span>Basic React usage</span>
                </h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  Import individual icons directly by name and pass vector props like <InlineCode>size</InlineCode>, <InlineCode>strokeWidth</InlineCode>, and <InlineCode>color</InlineCode>:
                </p>
                <HighlightedCodeBlock
                  code={REACT_BASIC_CODE}
                  language="tsx"
                  filename="src/App.tsx"
                  icon={<Code2 size={14} />}
                  lineNumbers={true}
                  highlightLine={9}
                  footerLeft={<span>React Component</span>}
                  footerRight={<span>TypeScript</span>}
                />
              </section>

              <section id="tailwind-styling" className="space-y-4 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Tailwind CSS</h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  Every icon forwards <InlineCode>className</InlineCode> straight to the root <InlineCode>&lt;svg&gt;</InlineCode>, inheriting <InlineCode>currentColor</InlineCode> from parent text classes:
                </p>
                <HighlightedCodeBlock
                  code={TAILWIND_CODE}
                  language="tsx"
                  filename="src/components/ActionButton.tsx"
                  icon={<Code2 size={14} />}
                  lineNumbers={true}
                />
              </section>
            </>
          )}

          {activePageId === 'nextjs' && (
            <>
              <section id="rsc-support" className="space-y-4 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5] flex items-center gap-2">
                  <Sparkles size={17} className="text-[#121212]/65 dark:text-[#F5F5F5]/65" />
                  <span>Server Components</span>
                </h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  Iconcraft icons contain zero client hooks or browser globals, so they render cleanly inside Next.js 14 / 15 React Server Components without <InlineCode>&quot;use client&quot;</InlineCode>.
                </p>
                <HighlightedCodeBlock
                  code={NEXTJS_CODE}
                  language="tsx"
                  filename="app/dashboard/page.tsx"
                  icon={<Sparkles size={14} />}
                  lineNumbers={true}
                  highlightLine={2}
                  footerLeft={<span>RSC</span>}
                  footerRight={<span>React Server Component</span>}
                />
              </section>

              <section id="ssr-notes" className="space-y-3 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">SSR & hydration</h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  Attributes remain deterministic between server and client renders, preventing hydration mismatches when combining dynamic props or <InlineCode>className</InlineCode> utilities.
                </p>
              </section>
            </>
          )}

          {activePageId === 'create-icon' && (
            <>
              <section id="factory-api" className="space-y-4 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5] flex items-center gap-2">
                  <Layers size={17} className="text-[#121212]/65 dark:text-[#F5F5F5]/65" />
                  <span>createIcon API</span>
                </h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  Need brand marks or custom Figma glyphs with identical typing and props? Pass an SVG node tuple array to <InlineCode>createIcon</InlineCode>:
                </p>
                <HighlightedCodeBlock
                  code={CREATE_ICON_CODE}
                  language="tsx"
                  filename="src/components/BrandMark.tsx"
                  icon={<Layers size={14} />}
                  lineNumbers={true}
                  highlightLine={3}
                  footerLeft={<span>SVG Factory</span>}
                  footerRight={<span>createIcon API</span>}
                />
              </section>

              <section id="normalizer-rules" className="space-y-3 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Normalizer rules</h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  When pasting custom SVGs in the Studio, Iconcraft strips hardcoded <InlineCode>width</InlineCode>/<InlineCode>height</InlineCode>, <InlineCode>&lt;script&gt;</InlineCode>/<InlineCode>&lt;metadata&gt;</InlineCode> nodes, and editor namespaces while normalizing the <InlineCode>viewBox</InlineCode> to <InlineCode>0 0 24 24</InlineCode>.
                </p>
              </section>
            </>
          )}

          {activePageId === 'tree-shaking' && (
            <>
              <section id="bundle-metrics" className="space-y-4 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5] flex items-center gap-2">
                  <Cpu size={17} className="text-[#121212]/65 dark:text-[#F5F5F5]/65" />
                  <span>Bundle metrics</span>
                </h2>
                <div className="p-5 rounded-2xl bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.04] border border-[#121212]/12 dark:border-[#F5F5F5]/14 space-y-3">
                  <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                    Even with over <strong>2,000+ vector glyphs</strong> in the catalog, modern bundlers only ship the icons your code imports.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-[#F5F5F5] dark:bg-[#121212] border border-[#121212]/12 dark:border-[#F5F5F5]/14">
                      <div className="text-[11px] font-mono text-[#121212]/55 dark:text-[#F5F5F5]/55">Per-Icon Weight</div>
                      <div className="text-base font-medium text-[#121212] dark:text-[#F5F5F5] tabular-nums">~1.1 kB</div>
                      <div className="text-[10px] text-[#121212]/50 dark:text-[#F5F5F5]/50">Minified & Gzipped</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F5F5F5] dark:bg-[#121212] border border-[#121212]/12 dark:border-[#F5F5F5]/14">
                      <div className="text-[11px] font-mono text-[#121212]/55 dark:text-[#F5F5F5]/55">Dual Exports</div>
                      <div className="text-base font-medium text-[#121212] dark:text-[#F5F5F5]">ESM + CJS</div>
                      <div className="text-[10px] text-[#121212]/50 dark:text-[#F5F5F5]/50">Node & Browser</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F5F5F5] dark:bg-[#121212] border border-[#121212]/12 dark:border-[#F5F5F5]/14">
                      <div className="text-[11px] font-mono text-[#121212]/55 dark:text-[#F5F5F5]/55">Side Effects</div>
                      <div className="text-base font-medium text-[#121212] dark:text-[#F5F5F5] tabular-nums">false</div>
                      <div className="text-[10px] text-[#121212]/50 dark:text-[#F5F5F5]/50">Clean stripping</div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="bundler-support" className="space-y-3 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Bundler support</h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  Verified with Vite (Rollup/Rolldown), Next.js Turbopack, Webpack 5, and esbuild via named ES module imports.
                </p>
              </section>
            </>
          )}

          {activePageId === 'props' && (
            <>
              <section id="props-table" className="space-y-4 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5] flex items-center gap-2">
                  <ShieldCheck size={17} className="text-[#121212]/65 dark:text-[#F5F5F5]/65" />
                  <span>Props table</span>
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#F5F5F5] dark:bg-[#121212] shadow-2xs">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.04]">
                        <th className="py-3 px-4 font-mono font-medium text-[#121212] dark:text-[#F5F5F5]">Prop</th>
                        <th className="py-3 px-4 font-mono font-medium text-[#121212] dark:text-[#F5F5F5]">Type</th>
                        <th className="py-3 px-4 font-mono font-medium text-[#121212] dark:text-[#F5F5F5]">Default</th>
                        <th className="py-3 px-4 font-medium text-[#121212] dark:text-[#F5F5F5]">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#121212]/10 dark:divide-[#F5F5F5]/10">
                      {PROPS_DATA.map((prop) => (
                        <tr key={prop.name} className="hover:bg-[#121212]/[0.03] dark:hover:bg-[#F5F5F5]/[0.04] transition-colors">
                          <td className="py-3 px-4 font-mono font-medium text-[#121212] dark:text-[#F5F5F5]">{prop.name}</td>
                          <td className="py-3 px-4 font-mono text-[#121212]/55 dark:text-[#F5F5F5]/55">{prop.type}</td>
                          <td className="py-3 px-4 font-mono text-[#121212]/70 dark:text-[#F5F5F5]/70">{prop.default}</td>
                          <td className="py-3 px-4 text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">{prop.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="defaults" className="space-y-3 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Defaults</h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  All standard SVG presentation attributes (<InlineCode>id</InlineCode>, <InlineCode>onClick</InlineCode>, <InlineCode>data-*</InlineCode>, <InlineCode>aria-*</InlineCode>) pass straight through to the underlying <InlineCode>&lt;svg&gt;</InlineCode> element.
                </p>
              </section>
            </>
          )}

          {activePageId === 'accessibility' && (
            <>
              <section id="a11y-patterns" className="space-y-4 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">ARIA patterns</h2>
                <p className="text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                  Decorative icons inside labeled buttons should stay hidden from assistive technology (<InlineCode>aria-hidden=&quot;true&quot;</InlineCode>), while icon-only buttons need a descriptive <InlineCode>aria-label</InlineCode>.
                </p>
                <HighlightedCodeBlock
                  code={ACCESSIBILITY_CODE}
                  language="tsx"
                  filename="src/components/Toolbar.tsx"
                  icon={<ShieldCheck size={14} />}
                  lineNumbers={true}
                />
              </section>

              <section id="checklist" className="space-y-3 scroll-mt-24">
                <h2 className="text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Checklist</h2>
                <ul className="space-y-2 text-sm text-[#121212]/70 dark:text-[#F5F5F5]/70 list-disc pl-5">
                  <li>
                    Use <InlineCode>currentColor</InlineCode> so high-contrast and dark modes adapt automatically.
                  </li>
                  <li>
                    Keep interactive click targets on <InlineCode>&lt;button&gt;</InlineCode> or <InlineCode>&lt;a&gt;</InlineCode> elements, never bare <InlineCode>&lt;svg&gt;</InlineCode> tags.
                  </li>
                </ul>
              </section>
            </>
          )}
        </div>

        {/* Bottom Previous / Next Page Navigation */}
        <footer className="mt-12 pt-6 border-t border-[#121212]/12 dark:border-[#F5F5F5]/14 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevPage ? (
            <button
              type="button"
              onClick={() => setActivePageId(prevPage.id)}
              className="p-4 rounded-xl border border-[#121212]/12 dark:border-[#F5F5F5]/14 hover:border-[#121212]/35 dark:hover:border-[#F5F5F5]/35 text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#121212]/50 dark:text-[#F5F5F5]/50">
                <ArrowLeft size={12} />
                <span>Previous</span>
              </div>
              <div className="mt-1 text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
                {prevPage.title}
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextPage && (
            <button
              type="button"
              onClick={() => setActivePageId(nextPage.id)}
              className="p-4 rounded-xl border border-[#121212]/12 dark:border-[#F5F5F5]/14 hover:border-[#121212]/35 dark:hover:border-[#F5F5F5]/35 text-right transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-end gap-1.5 text-[11px] font-mono text-[#121212]/50 dark:text-[#F5F5F5]/50">
                <span>Next</span>
                <ArrowRight size={12} />
              </div>
              <div className="mt-1 text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
                {nextPage.title}
              </div>
            </button>
          )}
        </footer>
      </article>

      {/* 3. Right Sidebar: "On This Page" Table of Contents */}
      <aside className="hidden xl:block w-52 shrink-0">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pl-2 space-y-3">
          <div className="text-xs font-medium text-[#121212] dark:text-[#F5F5F5]">
            On This Page
          </div>
          <nav className="space-y-1.5 border-l border-[#121212]/12 dark:border-[#F5F5F5]/14 pl-3">
            {currentPage.toc.map((heading) => {
              const isActive = activeHeadingId === heading.id;
              return (
                <button
                  key={heading.id}
                  type="button"
                  onClick={() => scrollToHeading(heading.id)}
                  className={`block w-full text-left text-xs transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#121212] dark:text-[#F5F5F5] font-medium'
                      : 'text-[#121212]/55 dark:text-[#F5F5F5]/55 hover:text-[#121212] dark:hover:text-[#F5F5F5] font-normal'
                  }`}
                >
                  {heading.label}
                </button>
              );
            })}
          </nav>

          {nextPage && (
            <div className="pt-4 mt-4 border-t border-[#121212]/10 dark:border-[#F5F5F5]/10">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#121212]/45 dark:text-[#F5F5F5]/45 mb-1">
                Up Next
              </div>
              <button
                type="button"
                onClick={() => setActivePageId(nextPage.id)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#121212]/80 dark:text-[#F5F5F5]/80 hover:text-[#121212] dark:hover:text-[#F5F5F5] cursor-pointer"
              >
                <span>{nextPage.title}</span>
                <ArrowRight size={11} />
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
