import React from 'react';
import { GitPullRequest, Terminal, CheckCircle2, ArrowUpRight } from 'lucide-react';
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
} from '../ui/code-block';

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
    <div className="max-w-3xl mx-auto py-10 px-4 sm:px-6">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink to="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Contribute</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Title */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 pb-6 mb-8">
        <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-2">
          <GitPullRequest size={13} strokeWidth={1.5} />
          <span>Contributor guide</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          Contributing to IconCraft
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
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
        <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
          <Terminal size={15} strokeWidth={1.75} />
          <span>Workflow</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((step) => (
            <div
              key={step.num}
              className="p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 space-y-3 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-neutral-400 font-semibold">
                  {step.num}
                </span>
                <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                  {step.title}
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {step.desc}
              </p>
              <CodeBlock className="text-[11px] rounded-xl">
                <CodeBlockHeader className="py-1.5 px-3">
                  <CodeBlockTitle>Step {step.num}</CodeBlockTitle>
                  <CodeBlockActions>
                    <CodeBlockCopyButton value={step.cmd} />
                  </CodeBlockActions>
                </CodeBlockHeader>
                <CodeBlockContent className="p-3 text-[11px]">
                  {step.cmd}
                </CodeBlockContent>
              </CodeBlock>
            </div>
          ))}
        </div>

        {/* Vector Rules */}
        <div className="mt-6 p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 space-y-3 shadow-2xs">
          <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
            <CheckCircle2 size={16} strokeWidth={1.75} className="text-emerald-500" />
            <span>Vector geometry specifications</span>
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {guidelines.map((rule, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
