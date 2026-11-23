import React, { useState } from 'react';
import { Tag, Calendar, GitCommit, ArrowUpRight } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';
import type { ReleaseItem } from '../../types';

export const ReleaseCatalogPage: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<'all' | 'feat' | 'fix' | 'docs'>('all');

  const releases: ReleaseItem[] = [
    {
      version: 'v1.0.3',
      date: 'November 22, 2026',
      tag: 'latest',
      title: 'Repository links and ESM bundle verification',
      description: 'Synchronized GitHub repository metadata, verified dual ESM and CommonJS bundles, and updated NPM documentation.',
      changes: [
        { type: 'feat', text: 'Dual ESM (dist-lib/index.js) and CJS (dist-lib/index.cjs) exports for React 19 compatibility' },
        { type: 'docs', text: 'Updated README badges, verified repository URL to raunak-chaurasiya/Iconcraft' },
        { type: 'fix', text: 'Resolved TypeScript rootDir declaration mappings in tsconfig.lib.json' },
      ],
      githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
    },
    {
      version: 'v1.0.2',
      date: 'November 18, 2026',
      tag: 'patch',
      title: 'Package naming and clean registry publishing',
      description: 'Migrated package identifier to iconcraft-icons to streamline installation.',
      changes: [
        { type: 'fix', text: 'Claimed unscoped npm identifier iconcraft-icons' },
        { type: 'perf', text: 'Optimized tree-shaking barrel export index' },
      ],
      githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
    },
    {
      version: 'v1.0.1',
      date: 'November 17, 2026',
      tag: 'patch',
      title: 'Build pipeline and Lucide engine integration',
      description: 'Indexed complete 2,089 icon catalog with progressive loading to prevent DOM lag.',
      changes: [
        { type: 'feat', text: 'Progressive pagination (120 icons per page)' },
        { type: 'fix', text: 'Resolved LucideIconNode type collision in createIcon factory' },
      ],
      githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
    },
    {
      version: 'v1.0.0',
      date: 'November 17, 2026',
      tag: 'feature',
      title: 'Initial launch',
      description: 'Initial release of IconCraft Studio with client-side normalizer and context preview.',
      changes: [
        { type: 'feat', text: '2,089 Lucide-compatible vector icons across 10 functional categories' },
        { type: 'feat', text: 'Client-side SVG normalizer' },
        { type: 'feat', text: 'Real-world context preview' },
        { type: 'feat', text: 'Batch selection tray with ZIP export' },
      ],
      githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
    },
  ];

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
      <div className="border-b border-white/[0.08] light:border-black/[0.08] pb-6 mb-8">
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#85858b] light:text-[#737373] mb-2">
          <Tag size={13} strokeWidth={1.5} />
          <span>Release catalog</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed] light:text-[#171717]">
          Releases and changelog
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#a1a1a6] light:text-[#525252]">
          Version history, fixes, and release notes.
        </p>

        {/* Filter Tags */}
        <div className="flex items-center gap-1.5 mt-5">
          {(['all', 'feat', 'fix', 'docs'] as const).map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`h-7 px-2.5 rounded text-xs font-mono capitalize transition-colors cursor-pointer ${
                selectedTag === tag
                  ? 'bg-[#232325] light:bg-[#f4f4f5] text-[#ededed] light:text-[#171717] border border-white/[0.08] light:border-black/[0.08]'
                  : 'text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717]'
              }`}
            >
              {tag === 'all' ? 'All updates' : tag === 'feat' ? 'Features' : tag === 'fix' ? 'Bug fixes' : 'Documentation'}
            </button>
          ))}
        </div>
      </div>

      {/* Release Timeline Cards */}
      <div className="space-y-6 relative before:absolute before:left-2 before:top-3 before:bottom-3 before:w-px before:bg-white/[0.08] light:before:bg-black/[0.08]">
        {releases.map((rel) => {
          const visibleChanges =
            selectedTag === 'all'
              ? rel.changes
              : rel.changes.filter((c) => c.type === selectedTag);

          if (visibleChanges.length === 0) return null;

          return (
            <div key={rel.version} className="relative pl-7 group">
              <div className="absolute left-2 top-2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#19191b] light:bg-[#ffffff] border border-emerald-500" />

              <div className="p-5 rounded-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-sm font-semibold text-[#ededed] light:text-[#171717]">
                      {rel.version}
                    </span>
                    {rel.tag === 'latest' && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        Latest
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-[11px] font-mono text-[#85858b] light:text-[#737373] tabular-nums">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} strokeWidth={1.5} />
                      {rel.date}
                    </span>
                    <a
                      href={rel.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[#85858b] hover:text-[#ededed] transition-colors"
                    >
                      <GitCommit size={12} strokeWidth={1.5} />
                      <span>Notes</span>
                      <ArrowUpRight size={11} strokeWidth={1.5} />
                    </a>
                  </div>
                </div>

                <h3 className="text-xs font-medium text-[#ededed] light:text-[#171717]">
                  {rel.title}
                </h3>
                <p className="text-xs text-[#a1a1a6] light:text-[#525252] leading-relaxed">
                  {rel.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-white/[0.04] light:border-black/[0.04]">
                  {visibleChanges.map((change, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[#a1a1a6] light:text-[#525252]"
                    >
                      <span className="font-mono text-[10px] text-[#85858b] light:text-[#737373] uppercase mt-0.5 shrink-0">
                        [{change.type}]
                      </span>
                      <span className="leading-relaxed">{change.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
