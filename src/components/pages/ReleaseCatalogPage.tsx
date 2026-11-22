import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Tag, Calendar, GitCommit, ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';
import type { ReleaseItem } from '../../types';

export const ReleaseCatalogPage: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<'all' | 'feat' | 'fix' | 'docs'>('all');

  const releases: ReleaseItem[] = [
    {
      version: 'v1.0.3',
      date: 'November 22, 2026',
      tag: 'latest',
      title: 'Repository Links & ESM Bundle Verification',
      description: 'Synchronized GitHub repository metadata, verified dual ESM/CommonJS distribution bundles, and updated NPM package documentation.',
      changes: [
        { type: 'feat', text: 'Full dual ESM (dist-lib/index.js) and CJS (dist-lib/index.cjs) exports for React 19 compatibility.' },
        { type: 'docs', text: 'Updated README badges, verified repository URL to raunak-chaurasiya/Iconcraft.' },
        { type: 'fix', text: 'Resolved TypeScript rootDir declaration mappings in tsconfig.lib.json.' },
      ],
      githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
    },
    {
      version: 'v1.0.2',
      date: 'November 18, 2026',
      tag: 'patch',
      title: 'Package Naming & Clean Registry Publishing',
      description: 'Migrated package identifier to iconcraft-icons to bypass NPM unpublish namespace locks and streamline CLI installation.',
      changes: [
        { type: 'fix', text: 'Claimed clean unscoped npm identifier iconcraft-icons.' },
        { type: 'perf', text: 'Optimized tree-shaking barrel export index.' },
      ],
      githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
    },
    {
      version: 'v1.0.1',
      date: 'November 17, 2026',
      tag: 'patch',
      title: 'Build Pipeline & Lucide Engine Integration',
      description: 'Indexed complete 2,089 icon catalog with chunked progressive loading to eliminate browser DOM lag.',
      changes: [
        { type: 'feat', text: 'Integrated progressive infinite scroll pagination (120 icons/page).' },
        { type: 'fix', text: 'Fixed LucideIconNode type collision in createIcon factory.' },
      ],
      githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
    },
    {
      version: 'v1.0.0',
      date: 'November 17, 2026',
      tag: 'feature',
      title: 'Initial IconCraft Launch',
      description: 'Initial public launch of IconCraft Studio with client-side SVG normalizer, live UI context preview, and multi-select batch tray.',
      changes: [
        { type: 'feat', text: '2,089+ Lucide-compatible vector icons across 10 functional categories.' },
        { type: 'feat', text: 'Interactive SVG Normalizer & Figma vector importer.' },
        { type: 'feat', text: 'Real-world Context Preview (Buttons, inputs, navbars, contrast toggle).' },
        { type: 'feat', text: 'Floating Batch Tray with 1-click ZIP export via JSZip.' },
      ],
      githubUrl: 'https://github.com/raunak-chaurasiya/Iconcraft/releases',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.2 }}
      className="max-w-4xl mx-auto py-10 px-4 sm:px-6"
    >
      {/* Title */}
      <div className="border-b border-zinc-800/80 light:border-zinc-200 pb-6 mb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 light:text-emerald-600 mb-2">
          <Tag size={14} />
          <span>RELEASE CATALOG & CHANGELOG</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100 light:text-zinc-950">
          Releases & Version History
        </h1>
        <p className="mt-2 text-sm text-zinc-400 light:text-zinc-600">
          Track all new features, vector updates, bug fixes, and performance improvements across versions.
        </p>

        {/* Filter Tags */}
        <div className="flex items-center gap-2 mt-5">
          {(['all', 'feat', 'fix', 'docs'] as const).map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1 rounded-lg text-xs font-mono capitalize transition-colors cursor-pointer ${
                selectedTag === tag
                  ? 'bg-zinc-800 light:bg-zinc-200 text-zinc-100 light:text-zinc-900 border border-zinc-700 light:border-zinc-300'
                  : 'text-zinc-400 light:text-zinc-600 hover:text-zinc-200 hover:bg-zinc-800/40'
              }`}
            >
              {tag === 'all' ? 'All Updates' : tag === 'feat' ? 'Features' : tag === 'fix' ? 'Bug Fixes' : 'Documentation'}
            </button>
          ))}
        </div>
      </div>

      {/* Release Timeline Cards */}
      <div className="space-y-8 relative before:absolute before:left-3 before:top-4 before:bottom-4 before:w-0.5 before:bg-zinc-800/80 light:before:bg-zinc-300">
        {releases.map((rel) => {
          const visibleChanges =
            selectedTag === 'all'
              ? rel.changes
              : rel.changes.filter((c) => c.type === selectedTag);

          if (visibleChanges.length === 0) return null;

          return (
            <div key={rel.version} className="relative pl-8 sm:pl-10 group">
              {/* Timeline marker */}
              <div className="absolute left-1.5 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full bg-zinc-950 light:bg-white border-2 border-emerald-500 light:border-emerald-600 group-hover:scale-125 transition-transform" />

              {/* Release Card */}
              <div className="p-6 rounded-2xl bg-zinc-900/40 light:bg-zinc-50 border border-zinc-800/80 light:border-zinc-200 space-y-4 hover:border-zinc-700 light:hover:border-zinc-300 transition-colors shadow-xs">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-lg font-bold text-zinc-100 light:text-zinc-900">
                      {rel.version}
                    </span>
                    {rel.tag === 'latest' && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        <Sparkles size={11} />
                        Latest Release
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-400 light:text-zinc-600">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} />
                      {rel.date}
                    </span>
                    <a
                      href={rel.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-zinc-400 hover:text-emerald-400 transition-colors"
                    >
                      <GitCommit size={13} />
                      <span>Release Notes</span>
                      <ArrowUpRight size={12} />
                    </a>
                  </div>
                </div>

                {/* Subtitle / summary */}
                <h3 className="text-sm font-semibold text-zinc-200 light:text-zinc-800">
                  {rel.title}
                </h3>
                <p className="text-xs text-zinc-400 light:text-zinc-600 leading-relaxed">
                  {rel.description}
                </p>

                {/* Changes List */}
                <div className="space-y-2 pt-2 border-t border-zinc-800/40 light:border-zinc-200">
                  {visibleChanges.map((change, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-zinc-300 light:text-zinc-700"
                    >
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded uppercase mt-0.5 shrink-0 ${
                          change.type === 'feat'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                            : change.type === 'fix'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                            : 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                        }`}
                      >
                        {change.type}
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
    </motion.div>
  );
};
