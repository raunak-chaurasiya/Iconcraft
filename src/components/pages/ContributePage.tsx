import React from 'react';
import { motion } from 'framer-motion';
import { GitPullRequest, GitFork, Terminal, CheckCircle2, ShieldAlert, ArrowUpRight } from 'lucide-react';

export const ContributePage: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Fork and Clone',
      cmd: 'git clone https://github.com/raunak-chaurasiya/Iconcraft.git\ncd Iconcraft/iconcraft\nnpm install',
      desc: 'Fork the repository on GitHub and install dependencies locally.',
    },
    {
      num: '02',
      title: 'Run Development Server',
      cmd: 'npm run dev',
      desc: 'Launches Vite at http://localhost:5173 with hot-module reloading.',
    },
    {
      num: '03',
      title: 'Build & Verify Dual Bundles',
      cmd: 'npm run build:lib',
      desc: 'Compiles dual ESM and CommonJS bundles and outputs TypeScript declarations to dist-lib/.',
    },
    {
      num: '04',
      title: 'Open Pull Request',
      cmd: 'git checkout -b feat/new-icon-name\ngit commit -m "feat: add new-icon vector"\ngit push origin feat/new-icon-name',
      desc: 'Submit your PR with a clear description and screenshot preview.',
    },
  ];

  const guidelines = [
    'Canvas grid must be strictly 24×24 pixels (viewBox="0 0 24 24").',
    'Base stroke width is 2px with uniform path alignment.',
    'Use strokeLinecap="round" and strokeLinejoin="round" for visual harmony.',
    'Avoid merged solid fills unless creating a dedicated solid variant.',
    'Remove non-standard metadata, raster images, and inline styles.',
    'Ensure all paths are closed or precisely snapped to coordinates.',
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
          <GitPullRequest size={14} />
          <span>OPEN-SOURCE CONTRIBUTOR GUIDE</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100 light:text-zinc-950">
          How to contribute to IconCraft
        </h1>
        <p className="mt-2 text-sm text-zinc-400 light:text-zinc-600">
          IconCraft is an open-source community effort. We welcome contributions from developers, designers, and creators worldwide.
        </p>

        <a
          href="https://github.com/raunak-chaurasiya/Iconcraft"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-emerald-400 light:text-emerald-600 hover:underline"
        >
          <span>View GitHub Repository</span>
          <ArrowUpRight size={13} />
        </a>
      </div>

      {/* 4 Step Workflow */}
      <div className="space-y-6">
        <h2 className="text-base font-semibold text-zinc-200 light:text-zinc-900 flex items-center gap-2">
          <Terminal size={16} />
          <span>Contribution Workflow</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((step) => (
            <div
              key={step.num}
              className="p-5 rounded-xl bg-zinc-900/40 light:bg-zinc-50 border border-zinc-800/80 light:border-zinc-200 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-emerald-400 light:text-emerald-600 font-bold">
                  {step.num}
                </span>
                <span className="text-xs font-semibold text-zinc-200 light:text-zinc-800">
                  {step.title}
                </span>
              </div>
              <p className="text-xs text-zinc-400 light:text-zinc-600 leading-relaxed">
                {step.desc}
              </p>
              <div className="bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 rounded-lg p-3 font-mono text-[11px] text-zinc-300 light:text-zinc-800 overflow-x-auto">
                <pre className="whitespace-pre">{step.cmd}</pre>
              </div>
            </div>
          ))}
        </div>

        {/* Vector Design Rules */}
        <div className="mt-8 p-6 rounded-2xl bg-zinc-900/60 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 space-y-4">
          <h2 className="text-base font-semibold text-zinc-200 light:text-zinc-900 flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-400 light:text-emerald-600" />
            <span>Vector Icon Specifications</span>
          </h2>
          <p className="text-xs text-zinc-400 light:text-zinc-600">
            To ensure all icons fit seamlessly alongside the existing 2,000+ set, please follow these geometry rules:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {guidelines.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs text-zinc-300 light:text-zinc-700"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 light:bg-emerald-600 mt-1.5 shrink-0" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};
