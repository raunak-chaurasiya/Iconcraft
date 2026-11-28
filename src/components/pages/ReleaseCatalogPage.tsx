import React, { useState } from 'react';
import {
  Tag,
  Calendar,
  GitCommit,
  ArrowUpRight,
  ChevronDown,
  Layers,
  Terminal,
} from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';

type ChangeType = 'feat' | 'fix' | 'perf' | 'docs';

interface DetailedRelease {
  version: string;
  date: string;
  tag: 'latest' | 'feature' | 'patch';
  title: string;
  description: string;
  summary: string;
  highlights: string[];
  affectedAreas: string[];
  installCmd: string;
  changes: {
    type: ChangeType;
    text: string;
    detail: string;
  }[];
  githubUrl: string;
}

const RELEASES: DetailedRelease[] = [
  {
    version: 'v1.0.3',
    date: 'November 27, 2026',
    tag: 'latest',
    title: 'Monochrome studio refresh, click-to-edit modal, Bento grid & 3-column docs',
    description:
      'Unified the entire app around a strict #F5F5F5 / #121212 palette with InterVariable (400–500), upgraded the catalog click flow into a full icon editor, and rebuilt documentation into a 3-column guide.',
    summary:
      'Focused on clarity and day-to-day developer ergonomics: clicking any icon now opens a live editor for size, stroke, and color with real SVG path export, while the new Bento Grid demonstrates anatomy, SVG normalization, tree-shaking, and batch ZIP export directly on the landing page.',
    highlights: [
      'Strict #F5F5F5 / #121212 light & dark theme with InterVariable (400–500)',
      'Click-to-edit IconDetailModal with live Size, Stroke, Color & real SVG path export',
      'Interactive 6-card FeatureBento with cursor-tracking BorderGlow',
      'Shadcn-style 3-column DocsPage with left navigation & On This Page scroll-spy',
    ],
    affectedAreas: [
      'src/components/modal/IconDetailModal.tsx',
      'src/components/landing/FeatureBento.tsx',
      'src/components/pages/DocsPage.tsx',
      'src/components/layout/Header.tsx',
      'src/engine/codegen.ts',
    ],
    installCmd: 'npm install iconcraft-icons@1.0.3',
    changes: [
      {
        type: 'feat',
        text: 'Click-to-edit icon modal with real SVG vector export',
        detail:
          'Single-clicking any catalog icon opens IconDetailModal with Size (14–64px), Stroke (0.75–3px), Color picker, and Reset controls. Raw SVG tab and Download SVG now serialize full Lucide <path> nodes instead of placeholder comments.',
      },
      {
        type: 'feat',
        text: 'Interactive Live Product Bento Grid with BorderGlow',
        detail:
          'Added a 12-column Bento showcase covering 24×24 stroke anatomy, instant SVG normalizer preview, In-UI context check, tree-shaking meter, batch ZIP download, and framework export snippets.',
      },
      {
        type: 'feat',
        text: '3-column Docs architecture & Magic UI AnimatedThemeToggler',
        detail:
          'Added grouped left-sidebar navigation, Copy Page markdown action, Previous/Next footer cards, viewport-tracked On This Page TOC, GitHub logo header, and View Transitions theme wipe.',
      },
      {
        type: 'feat',
        text: 'Dual ESM (dist-lib/index.js) and CJS (dist-lib/index.cjs) exports',
        detail:
          'Verified package exports and TypeScript declarations for React 18, React 19, Vite, and Next.js App Router Server Components.',
      },
      {
        type: 'fix',
        text: 'Fixed modal Copy button overlap and package import names',
        detail:
          'Moved the Copy action into a dedicated code-box header bar so single-line imports never clip, and switched all generated snippets to import from iconcraft-icons.',
      },
      {
        type: 'docs',
        text: 'Updated README metadata, Quickstart, and IconProps API docs',
        detail:
          'Synchronized GitHub repository links (raunak-chaurasiya/Iconcraft), expanded code examples, and documented accessibility patterns.',
      },
    ],
    githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
  },
  {
    version: 'v1.0.2',
    date: 'November 18, 2026',
    tag: 'patch',
    title: 'Package naming and clean registry publishing',
    description: 'Migrated package identifier to iconcraft-icons and streamlined tree-shaking exports.',
    summary:
      'Aligned the npm package name across CLI snippets, documentation, and bundle entrypoints so users can install without scope prefixes.',
    highlights: [
      'Published unscoped npm package iconcraft-icons',
      'Cleaned barrel re-exports for smaller bundler dependency graphs',
    ],
    affectedAreas: ['package.json', 'src/lib/index.tsx', 'README.md'],
    installCmd: 'npm install iconcraft-icons@1.0.2',
    changes: [
      {
        type: 'fix',
        text: 'Claimed unscoped npm identifier iconcraft-icons',
        detail:
          'Updated package.json, installation docs, and copy-paste snippets across landing and studio views to reference iconcraft-icons.',
      },
      {
        type: 'perf',
        text: 'Optimized tree-shaking barrel export index',
        detail:
          'Ensured sideEffects: false metadata and clean ES module re-exports so unimported icons are stripped at build time.',
      },
    ],
    githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
  },
  {
    version: 'v1.0.1',
    date: 'November 17, 2026',
    tag: 'patch',
    title: 'Build pipeline and Lucide engine integration',
    description: 'Indexed the complete 2,089-icon catalog with progressive pagination to prevent DOM lag.',
    summary:
      'Resolved TypeScript build issues in the custom icon factory and introduced progressive page slicing so searching or switching categories stays instant.',
    highlights: [
      'Progressive catalog pagination (96–120 glyphs per batch)',
      'Fixed createIcon type compatibility with lucide-react',
    ],
    affectedAreas: ['src/engine/catalog.ts', 'src/lib/createIcon.tsx', 'tsconfig.lib.json'],
    installCmd: 'npm install iconcraft-icons@1.0.1',
    changes: [
      {
        type: 'feat',
        text: 'Progressive pagination across catalog and workbench grids',
        detail:
          'Rendered icons in incremental batches with Load more controls to avoid mounting 2,000+ SVG DOM nodes on initial page load.',
      },
      {
        type: 'fix',
        text: 'Resolved LucideIconNode type collision in createIcon factory',
        detail:
          'Aligned SVG element tuple typings and tsconfig.lib.json rootDir mappings for clean declaration (.d.ts) emission.',
      },
    ],
    githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
  },
  {
    version: 'v1.0.0',
    date: 'November 17, 2026',
    tag: 'feature',
    title: 'Initial launch of Iconcraft Studio',
    description: 'Initial release featuring 2,089 outline icons, client-side SVG normalizer, and batch ZIP export.',
    summary:
      'Launched the core Iconcraft experience combining an instant React icon library with a browser-based SVG normalizer and context preview workbench.',
    highlights: [
      '2,089 outline icons indexed across 10 functional categories',
      'Client-side DOMParser SVG normalizer + Batch Tray ZIP export',
    ],
    affectedAreas: ['src/engine/normalizer.ts', 'src/engine/batchExport.ts', 'src/components/tray/IconTray.tsx'],
    installCmd: 'npm install iconcraft-icons@1.0.0',
    changes: [
      {
        type: 'feat',
        text: '2,089 Lucide-compatible vector icons across 10 functional categories',
        detail:
          'Indexed the full catalog with keyword/tag filtering and category classification.',
      },
      {
        type: 'feat',
        text: 'Client-side SVG normalizer',
        detail:
          'Sanitizes pasted or dropped Figma SVGs in the browser, stripping scripts/metadata and normalizing viewBox to 0 0 24 24.',
      },
      {
        type: 'feat',
        text: 'Real-world In-UI context preview',
        detail:
          'Preview active icons inside buttons, form inputs, sidebar navigation items, and alert badges.',
      },
      {
        type: 'feat',
        text: 'Batch selection tray with ZIP export',
        detail:
          'Collect multiple icons via Shift+Click or the + button and export consolidated imports, JSX, or a .zip bundle with index.ts.',
      },
    ],
    githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
  },
];

export const ReleaseCatalogPage: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<'all' | ChangeType>('all');
  const [expandedVersions, setExpandedVersions] = useState<Record<string, boolean>>({
    'v1.0.3': true,
  });

  const toggleDetails = (version: string) => {
    setExpandedVersions((prev) => ({ ...prev, [version]: !prev[version] }));
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink to="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Releases</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Title */}
      <div className="border-b border-[#121212]/12 dark:border-[#F5F5F5]/14 pb-6 mb-8">
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#121212]/55 dark:text-[#F5F5F5]/55 mb-2">
          <Tag size={13} strokeWidth={1.5} />
          <span>Release catalog</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#121212] dark:text-[#F5F5F5]">
          Releases and detailed changelog
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#121212]/65 dark:text-[#F5F5F5]/65">
          Everything shipped in each version — features, bug fixes, bundle improvements, and affected modules.
        </p>

        {/* Filter Tags */}
        <div className="flex flex-wrap items-center gap-1.5 mt-5">
          {(['all', 'feat', 'fix', 'perf', 'docs'] as const).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`h-7 px-2.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                selectedTag === tag
                  ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212]'
                  : 'text-[#121212]/55 dark:text-[#F5F5F5]/55 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
              }`}
            >
              {tag === 'all'
                ? 'All updates'
                : tag === 'feat'
                  ? 'Features'
                  : tag === 'fix'
                    ? 'Bug fixes'
                    : tag === 'perf'
                      ? 'Performance'
                      : 'Documentation'}
            </button>
          ))}
        </div>
      </div>

      {/* Release Timeline Cards */}
      <div className="space-y-6 relative before:absolute before:left-2 before:top-3 before:bottom-3 before:w-px before:bg-[#121212]/12 dark:before:bg-[#F5F5F5]/14">
        {RELEASES.map((rel) => {
          const visibleChanges =
            selectedTag === 'all'
              ? rel.changes
              : rel.changes.filter((c) => c.type === selectedTag);

          if (visibleChanges.length === 0) return null;

          const isExpanded = Boolean(expandedVersions[rel.version]);

          return (
            <div key={rel.version} className="relative pl-7 group">
              <div className="absolute left-2 top-2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#F5F5F5] dark:bg-[#121212] border border-[#121212] dark:border-[#F5F5F5]" />

              <div className="p-5 rounded-xl bg-[#F5F5F5] dark:bg-[#121212] border border-[#121212]/12 dark:border-[#F5F5F5]/14 space-y-4">
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
                      {rel.version}
                    </span>
                    {rel.tag === 'latest' && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212]">
                        Latest
                      </span>
                    )}
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212]/55 dark:text-[#F5F5F5]/55 tabular-nums">
                      {visibleChanges.length} {visibleChanges.length === 1 ? 'change' : 'changes'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] font-mono text-[#121212]/55 dark:text-[#F5F5F5]/55 tabular-nums">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} strokeWidth={1.5} />
                      {rel.date}
                    </span>
                    <a
                      href={rel.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[#121212]/55 dark:text-[#F5F5F5]/55 hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
                    >
                      <GitCommit size={12} strokeWidth={1.5} />
                      <span>GitHub</span>
                      <ArrowUpRight size={11} strokeWidth={1.5} />
                    </a>
                  </div>
                </div>

                {/* Title & Overview */}
                <div>
                  <h2 className="text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
                    {rel.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#121212]/65 dark:text-[#F5F5F5]/65 leading-relaxed">
                    {rel.description}
                  </p>
                </div>

                {/* Changes List with Detailed Explanations */}
                <div className="space-y-3 pt-3 border-t border-[#121212]/10 dark:border-[#F5F5F5]/10">
                  {visibleChanges.map((change, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-start gap-2 text-xs text-[#121212] dark:text-[#F5F5F5]">
                        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] text-[#121212]/75 dark:text-[#F5F5F5]/75 uppercase shrink-0">
                          {change.type}
                        </span>
                        <span className="font-medium leading-relaxed">{change.text}</span>
                      </div>
                      <p className="pl-11 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60 leading-relaxed">
                        {change.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Expandable Technical Notes */}
                <div className="pt-2 border-t border-[#121212]/10 dark:border-[#F5F5F5]/10">
                  <button
                    type="button"
                    onClick={() => toggleDetails(rel.version)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#121212]/65 dark:text-[#F5F5F5]/65 hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
                  >
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-150 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                    <span>{isExpanded ? 'Hide technical summary' : 'Show technical summary'}</span>
                  </button>

                  {isExpanded && (
                    <div className="mt-3 p-3.5 rounded-lg bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.04] border border-[#121212]/10 dark:border-[#F5F5F5]/12 space-y-3 text-xs">
                      <p className="text-[#121212]/70 dark:text-[#F5F5F5]/70 leading-relaxed">
                        {rel.summary}
                      </p>

                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#121212]/50 dark:text-[#F5F5F5]/50">
                          <Layers size={11} />
                          <span>Key highlights</span>
                        </div>
                        <ul className="space-y-1 pl-4 list-disc text-[#121212]/65 dark:text-[#F5F5F5]/65">
                          {rel.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#121212]/10 dark:border-[#F5F5F5]/10">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {rel.affectedAreas.map((area) => (
                            <code
                              key={area}
                              className="px-1.5 py-0.5 rounded bg-[#F5F5F5] dark:bg-[#121212] border border-[#121212]/12 dark:border-[#F5F5F5]/14 font-mono text-[10px] text-[#121212]/70 dark:text-[#F5F5F5]/70"
                            >
                              {area}
                            </code>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#121212]/65 dark:text-[#F5F5F5]/65">
                          <Terminal size={11} />
                          {rel.installCmd}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
