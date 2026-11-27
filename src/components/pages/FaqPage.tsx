import React, { useMemo, useState } from 'react';
import { ChevronDown, HelpCircle, Search, ArrowRight } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';

type FaqCategory = 'All' | 'Usage & Export' | 'Customization' | 'Custom SVGs' | 'Performance & License';

interface FaqItem {
  category: Exclude<FaqCategory, 'All'>;
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    category: 'Performance & License',
    q: 'Is Iconcraft free for commercial use?',
    a: 'Yes. Iconcraft is released under the MIT License, so you can use it in personal, client, SaaS, and commercial products without fees or mandatory attribution.',
  },
  {
    category: 'Usage & Export',
    q: 'Should I install iconcraft-icons or lucide-react?',
    a: 'Install iconcraft-icons (npm install iconcraft-icons). It re-exports all 2,089+ icons with identical React props plus the createIcon helper for building custom brand glyphs.',
  },
  {
    category: 'Customization',
    q: 'How do I change an icon size, stroke width, or color before copying?',
    a: 'Click any icon in the catalog to open the Icon Editor modal. Adjust Size (14–64px), Stroke (0.75–3px), and Color (or reset to Auto currentColor), then copy React TSX, Tailwind, Raw SVG, or download the .svg file.',
  },
  {
    category: 'Usage & Export',
    q: 'What is the difference between React TSX, Tailwind, and Raw SVG exports?',
    a: 'React TSX copies an import + component JSX with explicit size/strokeWidth/color props. Tailwind uses utility classes (w-[24px] h-[24px]). Raw SVG outputs standalone <svg> vector markup you can paste into HTML, Figma, or any framework.',
  },
  {
    category: 'Usage & Export',
    q: 'How do I export multiple icons together as a ZIP?',
    a: 'Hold Shift and click icons (or click the + button in the top-left corner of any icon card) to add them to the floating Batch Tray. From the tray, copy consolidated imports, combined JSX, or export a .zip bundle with index.ts.',
  },
  {
    category: 'Custom SVGs',
    q: 'Can I import custom icons from Figma, and are they uploaded to a server?',
    a: 'Yes, and nothing leaves your browser. Drop any .svg file onto the Studio Workbench or paste SVG markup in the Import modal. The client-side DOMParser strips scripts/metadata, normalizes viewBox to 0 0 24 24, maps colors to currentColor, and saves locally in localStorage.',
  },
  {
    category: 'Customization',
    q: 'What is Studio Workbench mode and how do I open it?',
    a: 'Click the Studio button in the top navigation bar. Workbench mode opens a 3-pane layout with category filters, drag-and-drop SVG upload, live stroke/linecap controls, and an In-UI Context Preview showing your icon inside buttons, inputs, and badges.',
  },
  {
    category: 'Customization',
    q: 'Why are icons outline-only instead of solid filled?',
    a: 'All 2,089+ icons are drawn on a uniform 24×24 stroke grid so line weights stay visually balanced across sizes from 14px to 64px. You can tune strokeWidth and strokeLinecap (round or square) without losing crispness.',
  },
  {
    category: 'Performance & License',
    q: 'How does tree-shaking work — will importing one icon bloat my bundle?',
    a: 'No. Iconcraft ships dual ESM and CommonJS exports with sideEffects: false. Modern bundlers (Vite, Rollup, Webpack 5, Next.js Turbopack) strip every icon you do not import, keeping each icon around ~1.1 kB minified and gzipped.',
  },
  {
    category: 'Performance & License',
    q: 'Does it support React 19 and Next.js App Router (Server Components)?',
    a: 'Yes. Every icon is a stateless functional SVG component with zero client hooks or browser globals, so it renders directly inside React 18, React 19, and Next.js 14/15 Server Components without "use client".',
  },
  {
    category: 'Usage & Export',
    q: 'How should I handle accessibility (aria-hidden vs aria-label)?',
    a: 'When an icon sits next to visible text inside a button or link, keep aria-hidden="true" (default) so screen readers skip duplicate noise. For icon-only buttons, put aria-label on the parent <button> element.',
  },
  {
    category: 'Custom SVGs',
    q: 'Can I build my own reusable React icon component in code?',
    a: 'Yes. Import createIcon from iconcraft-icons and pass your component name plus SVG node tuples. The generated component automatically inherits size, color, strokeWidth, className, and full TypeScript props.',
  },
];

const CATEGORIES: FaqCategory[] = [
  'All',
  'Usage & Export',
  'Customization',
  'Custom SVGs',
  'Performance & License',
];

export const FaqPage: React.FC = () => {
  const { setActiveTab } = useStudioStore();
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQS[0].q);
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('All');
  const [filterQuery, setFilterQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const query = filterQuery.toLowerCase().trim();
    return FAQS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.q.toLowerCase().includes(query) ||
        item.a.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, filterQuery]);

  return (
    <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink to="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>FAQ</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Title */}
      <div className="border-b border-[#000000]/12 dark:border-[#F5F5F5]/14 pb-6 mb-8 text-center">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#000000]/55 dark:text-[#F5F5F5]/55 mb-2">
          <HelpCircle size={13} strokeWidth={1.5} />
          <span>Frequently asked questions</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#000000] dark:text-[#F5F5F5]">
          Common questions
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#000000]/65 dark:text-[#F5F5F5]/65">
          Everything about installation, live customization, custom Figma SVGs, tree-shaking, and licensing.
        </p>

        {/* Search */}
        <div className="relative mt-6 max-w-sm mx-auto">
          <Search
            size={14}
            strokeWidth={1.75}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#000000]/45 dark:text-[#F5F5F5]/45"
          />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Search questions (e.g. Figma, ZIP, Next.js)..."
            className="w-full h-9 bg-[#000000]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#000000]/12 dark:border-[#F5F5F5]/14 rounded-lg pl-9 pr-3 text-xs text-[#000000] dark:text-[#F5F5F5] placeholder-[#000000]/40 dark:placeholder-[#F5F5F5]/40 focus:outline-none focus:border-[#000000]/40 dark:focus:border-[#F5F5F5]/40 transition-colors shadow-2xs"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`h-7 px-3 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                activeCategory === category
                  ? 'bg-[#000000] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#000000] border-[#000000] dark:border-[#F5F5F5]'
                  : 'border-[#000000]/12 dark:border-[#F5F5F5]/14 text-[#000000]/60 dark:text-[#F5F5F5]/60 hover:text-[#000000] dark:hover:text-[#F5F5F5]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Accordion List */}
      {filteredFaqs.length > 0 ? (
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openQuestion === faq.q;

            return (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#000000]/12 dark:border-[#F5F5F5]/14 bg-[#F5F5F5] dark:bg-[#000000] overflow-hidden transition-colors shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenQuestion(isOpen ? null : faq.q)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left text-xs font-medium text-[#000000] dark:text-[#F5F5F5] cursor-pointer"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#000000]/45 dark:text-[#F5F5F5]/45">
                      {faq.category}
                    </span>
                    <span className="text-xs sm:text-sm font-medium">{faq.q}</span>
                  </div>
                  <ChevronDown
                    size={14}
                    strokeWidth={2}
                    className={`text-[#000000]/50 dark:text-[#F5F5F5]/50 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs text-[#000000]/65 dark:text-[#F5F5F5]/65 leading-relaxed border-t border-[#000000]/10 dark:border-[#F5F5F5]/10 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-14 text-center rounded-2xl border border-dashed border-[#000000]/15 dark:border-[#F5F5F5]/15 space-y-2">
          <p className="text-xs font-medium text-[#000000] dark:text-[#F5F5F5]">
            No matching questions found
          </p>
          <p className="text-xs text-[#000000]/55 dark:text-[#F5F5F5]/55">
            Try clearing your search or switching category.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterQuery('');
              setActiveCategory('All');
            }}
            className="mt-2 h-7 px-3 rounded-full border border-[#000000]/15 dark:border-[#F5F5F5]/15 text-[11px] font-medium text-[#000000] dark:text-[#F5F5F5] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Helpful Footer CTA */}
      <div className="mt-10 p-5 rounded-2xl border border-[#000000]/12 dark:border-[#F5F5F5]/14 bg-[#000000]/[0.02] dark:bg-[#F5F5F5]/[0.03] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-medium text-[#000000] dark:text-[#F5F5F5]">
            Still need help?
          </h2>
          <p className="mt-0.5 text-xs text-[#000000]/60 dark:text-[#F5F5F5]/60">
            Check the full API guide or ask in GitHub Discussions.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('docs')}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-[#000000] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#000000] text-xs font-medium cursor-pointer"
          >
            <span>Read Docs</span>
            <ArrowRight size={12} />
          </button>
          <a
            href="https://github.com/raunak-chaurasiya/Iconcraft/discussions"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center h-8 px-3.5 rounded-full border border-[#000000]/15 dark:border-[#F5F5F5]/15 text-xs font-medium text-[#000000] dark:text-[#F5F5F5] hover:bg-[#000000]/[0.05] dark:hover:bg-[#F5F5F5]/[0.08] transition-colors"
          >
            GitHub Discussions
          </a>
        </div>
      </div>
    </div>
  );
};
