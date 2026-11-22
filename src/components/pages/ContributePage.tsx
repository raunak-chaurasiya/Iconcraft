import React from 'react';
import { GitPullRequest, Terminal, CheckCircle2, ArrowUpRight } from 'lucide-react';

export const ContributePage: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Fork and clone',
      cmd: 'git clone https://github.com/raunak-chaurasiya/Iconcraft.git\ncd Iconcraft/iconcraft\nnpm install',
      desc: 'Fork the repository and install dependencies locally.',
    },
    {
      num: '02',
      title: 'Start development server',
      cmd: 'npm run dev',
      desc: 'Runs Vite at http://localhost:5173 with hot-module reloading.',
    },
    {
      num: '03',
      title: 'Compile and verify bundles',
      cmd: 'npm run build:lib',
      desc: 'Compiles dual ESM and CommonJS bundles and outputs TypeScript declarations.',
    },
    {
      num: '04',
      title: 'Submit pull request',
      cmd: 'git checkout -b feat/new-icon\ngit commit -m "feat: add new-icon"\ngit push origin feat/new-icon',
      desc: 'Open a PR with vector SVG source and a brief description.',
    },
  ];

  const guidelines = [
    'Canvas grid must be strictly 24×24 pixels (viewBox="0 0 24 24").',
    'Base stroke width is 2px with uniform path alignment.',
    'Use strokeLinecap="round" and strokeLinejoin="round".',
    'Avoid merged solid fills unless creating a dedicated solid variant.',
    'Remove non-standard metadata, raster images, and inline styles.',
    'Ensure all paths are snapped to coordinates.',
  ];

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
      {/* Title */}
      <div className="border-b border-white/[0.08] light:border-black/[0.08] pb-6 mb-8">
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#85858b] light:text-[#737373] mb-2">
          <GitPullRequest size={13} strokeWidth={1.5} />
          <span>Contributor guide</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed] light:text-[#171717]">
          Contributing to IconCraft
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#a1a1a6] light:text-[#525252]">
          Guidelines for adding icons, optimizing paths, and submitting pull requests.
        </p>

        <a
          href="https://github.com/raunak-chaurasiya/Iconcraft"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 mt-4 text-xs font-medium text-emerald-500 hover:underline"
        >
          <span>GitHub repository</span>
          <ArrowUpRight size={12} strokeWidth={1.5} />
        </a>
      </div>

      {/* Steps */}
      <div className="space-y-6">
        <h2 className="text-xs font-medium text-[#ededed] light:text-[#171717] flex items-center gap-2">
          <Terminal size={14} strokeWidth={1.5} />
          <span>Workflow</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="p-4 rounded-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#85858b] light:text-[#737373]">
                  {step.num}
                </span>
                <span className="text-xs font-medium text-[#ededed] light:text-[#171717]">
                  {step.title}
                </span>
              </div>
              <p className="text-xs text-[#a1a1a6] light:text-[#525252]">
                {step.desc}
              </p>
              <div className="bg-[#141415] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06] rounded-md p-2.5 font-mono text-[11px] text-[#ededed] light:text-[#171717] overflow-x-auto">
                <pre className="whitespace-pre">{step.cmd}</pre>
              </div>
            </div>
          ))}
        </div>

        {/* Vector Rules */}
        <div className="mt-6 p-5 rounded-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] space-y-3">
          <h2 className="text-xs font-medium text-[#ededed] light:text-[#171717] flex items-center gap-2">
            <CheckCircle2 size={14} strokeWidth={1.5} className="text-emerald-500" />
            <span>Vector geometry specifications</span>
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {guidelines.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-[#a1a1a6] light:text-[#525252]"
              >
                <span className="w-1 h-1 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
