import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Terminal, BookOpen, Layers } from 'lucide-react';

export const DocsPage: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch (e) {
      console.error(e);
    }
  };

  const codeBlocks = [
    {
      title: '1. Installation',
      code: `npm install iconcraft-icons\n# or\npnpm add iconcraft-icons\n# or\nyarn add iconcraft-icons`,
    },
    {
      title: '2. Basic React Usage',
      code: `import { Heart, Sparkles, Compass } from 'iconcraft-icons';

export default function Hero() {
  return (
    <div className="flex items-center gap-4">
      {/* Default 24px icon */}
      <Heart />

      {/* Styled with size and custom stroke */}
      <Sparkles size={28} strokeWidth={1.5} color="#10b981" />

      {/* Tailwind CSS class support */}
      <Compass className="w-8 h-8 text-blue-500 hover:rotate-45 transition-transform" />
    </div>
  );
}`,
    },
    {
      title: '3. Next.js (Server & Client Components)',
      code: `// Works seamlessly in Next.js 13/14/15 App Router
import { Bell, User } from 'iconcraft-icons';

export default function Header() {
  return (
    <header className="flex justify-between p-4 border-b">
      <h1 className="text-xl font-bold">Dashboard</h1>
      <div className="flex gap-2">
        <Bell size={20} />
        <User size={20} />
      </div>
    </header>
  );
}`,
    },
  ];

  const propsData = [
    { name: 'size', type: 'number | string', default: '24', desc: 'Width and height of the SVG element in pixels.' },
    { name: 'color', type: 'string', default: "'currentColor'", desc: 'Stroke or fill color. Inherits from text color by default.' },
    { name: 'strokeWidth', type: 'number | string', default: '2', desc: 'Thickness of vector lines in pixels.' },
    { name: 'strokeLinecap', type: "'round' | 'square'", default: "'round'", desc: 'Shape at the end of open vector paths.' },
    { name: 'strokeLinejoin', type: "'round' | 'miter' | 'bevel'", default: "'round'", desc: 'Shape of path corners.' },
    { name: 'className', type: 'string', default: "''", desc: 'Tailwind CSS or custom class names passed directly to the SVG.' },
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
          <BookOpen size={14} />
          <span>DOCUMENTATION & GETTING STARTED</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100 light:text-zinc-950">
          Getting started with iconcraft-icons
        </h1>
        <p className="mt-2 text-sm text-zinc-400 light:text-zinc-600">
          Learn how to install, import, and configure IconCraft icons in your React, Next.js, or Vite application.
        </p>
      </div>

      {/* Code sections */}
      <div className="space-y-8">
        {codeBlocks.map((block, idx) => (
          <div key={block.title} className="space-y-2">
            <h2 className="text-base font-semibold text-zinc-200 light:text-zinc-900">
              {block.title}
            </h2>
            <div className="relative bg-zinc-900 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 rounded-xl p-4 font-mono text-xs overflow-x-auto text-zinc-300 light:text-zinc-800 shadow-sm">
              <pre className="whitespace-pre leading-relaxed">{block.code}</pre>
              <button
                onClick={() => copyToClipboard(block.code, idx)}
                className="absolute top-3 right-3 p-1.5 rounded-lg bg-zinc-800 light:bg-white hover:bg-zinc-700 light:hover:bg-zinc-200 border border-zinc-700 light:border-zinc-300 text-zinc-300 light:text-zinc-700 transition-colors cursor-pointer"
                title="Copy snippet"
              >
                {copiedIndex === idx ? (
                  <Check size={14} className="text-emerald-400" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>
          </div>
        ))}

        {/* Props Reference Table */}
        <div className="space-y-3 pt-4">
          <h2 className="text-base font-semibold text-zinc-200 light:text-zinc-900 flex items-center gap-2">
            <Layers size={16} />
            <span>Props Reference</span>
          </h2>
          <div className="overflow-x-auto rounded-xl border border-zinc-800/80 light:border-zinc-200 bg-zinc-900/40 light:bg-zinc-50">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 light:border-zinc-200 bg-zinc-950/60 light:bg-zinc-100 text-zinc-400 light:text-zinc-600 font-mono">
                  <th className="py-2.5 px-4 font-medium">Prop</th>
                  <th className="py-2.5 px-4 font-medium">Type</th>
                  <th className="py-2.5 px-4 font-medium">Default</th>
                  <th className="py-2.5 px-4 font-medium">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 light:divide-zinc-200 text-zinc-300 light:text-zinc-700">
                {propsData.map((row) => (
                  <tr key={row.name} className="hover:bg-zinc-800/30 light:hover:bg-zinc-100/60 transition-colors">
                    <td className="py-2.5 px-4 font-mono font-medium text-emerald-400 light:text-emerald-600">
                      {row.name}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-[11px] text-zinc-400 light:text-zinc-500">
                      {row.type}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-[11px] text-zinc-400 light:text-zinc-500">
                      {row.default}
                    </td>
                    <td className="py-2.5 px-4 leading-relaxed">
                      {row.desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
