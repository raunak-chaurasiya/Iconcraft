import React, { useState } from 'react';
import { Check, Copy, BookOpen, Layers } from 'lucide-react';

export const DocsPage: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1400);
    } catch (e) {
      console.error(e);
    }
  };

  const codeBlocks = [
    {
      title: 'Installation',
      code: `npm install iconcraft-icons\n# or\npnpm add iconcraft-icons\n# or\nyarn add iconcraft-icons`,
    },
    {
      title: 'Basic usage',
      code: `import { Heart, Sparkles, Compass } from 'iconcraft-icons';

export default function Hero() {
  return (
    <div className="flex items-center gap-4">
      {/* Default 24px icon */}
      <Heart />

      {/* Styled with size and custom stroke */}
      <Sparkles size={24} strokeWidth={1.5} color="#10b981" />

      {/* Tailwind CSS class support */}
      <Compass className="w-6 h-6 text-blue-500" />
    </div>
  );
}`,
    },
    {
      title: 'Next.js App Router',
      code: `import { Bell, User } from 'iconcraft-icons';

export default function Header() {
  return (
    <header className="flex justify-between p-4 border-b border-white/[0.08]">
      <h1 className="text-sm font-medium">Dashboard</h1>
      <div className="flex gap-2 text-zinc-400">
        <Bell size={18} strokeWidth={1.5} />
        <User size={18} strokeWidth={1.5} />
      </div>
    </header>
  );
}`,
    },
  ];

  const propsData = [
    { name: 'size', type: 'number | string', default: '24', desc: 'Width and height of the SVG element in pixels' },
    { name: 'color', type: 'string', default: "'currentColor'", desc: 'Stroke or fill color. Inherits from text color by default' },
    { name: 'strokeWidth', type: 'number | string', default: '2', desc: 'Thickness of vector lines in pixels' },
    { name: 'strokeLinecap', type: "'round' | 'square'", default: "'round'", desc: 'Shape at the end of open vector paths' },
    { name: 'strokeLinejoin', type: "'round' | 'miter' | 'bevel'", default: "'round'", desc: 'Shape of path corners' },
    { name: 'className', type: 'string', default: "''", desc: 'Class names passed directly to the SVG element' },
  ];

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
      {/* Title */}
      <div className="border-b border-white/[0.08] light:border-black/[0.08] pb-6 mb-8">
        <div className="flex items-center gap-2 text-xs font-mono text-[#85858b] light:text-[#737373] mb-2">
          <BookOpen size={13} strokeWidth={1.5} />
          <span>Documentation</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed] light:text-[#171717]">
          Getting started with iconcraft-icons
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#a1a1a6] light:text-[#525252]">
          Install, import, and configure icons in React, Next.js, and Vite frontends.
        </p>
      </div>

      {/* Code sections */}
      <div className="space-y-8">
        {codeBlocks.map((block, idx) => (
          <div key={block.title} className="space-y-2">
            <h2 className="text-xs font-medium text-[#ededed] light:text-[#171717]">
              {block.title}
            </h2>
            <div className="relative bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] rounded-xl p-4 font-mono text-xs overflow-x-auto text-[#ededed] light:text-[#171717]">
              <pre className="whitespace-pre leading-relaxed">{block.code}</pre>
              <button
                onClick={() => copyToClipboard(block.code, idx)}
                className="absolute top-3 right-3 p-1.5 rounded-lg bg-[#232325] light:bg-[#f4f4f5] hover:bg-[#2b2b2e] light:hover:bg-[#e4e4e7] border border-white/[0.08] light:border-black/[0.08] text-[#a1a1a6] light:text-[#525252] transition-colors cursor-pointer"
                title="Copy snippet"
              >
                {copiedIndex === idx ? (
                  <Check size={13} className="text-emerald-500" strokeWidth={2} />
                ) : (
                  <Copy size={13} strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        ))}

        {/* Props Reference Table */}
        <div className="space-y-3 pt-4">
          <h2 className="text-xs font-medium text-[#ededed] light:text-[#171717] flex items-center gap-2">
            <Layers size={14} strokeWidth={1.5} />
            <span>Props reference</span>
          </h2>
          <div className="overflow-x-auto rounded-xl border border-white/[0.08] light:border-black/[0.08] bg-[#19191b] light:bg-[#ffffff]">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/[0.06] light:border-black/[0.06] bg-[#141415] light:bg-[#f4f4f5] text-[#85858b] light:text-[#737373] font-mono">
                  <th className="py-2.5 px-4 font-medium">Prop</th>
                  <th className="py-2.5 px-4 font-medium">Type</th>
                  <th className="py-2.5 px-4 font-medium">Default</th>
                  <th className="py-2.5 px-4 font-medium">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04] light:divide-black/[0.04] text-[#a1a1a6] light:text-[#525252]">
                {propsData.map((row) => (
                  <tr key={row.name}>
                    <td className="py-2.5 px-4 font-mono font-medium text-[#ededed] light:text-[#171717]">
                      {row.name}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-[11px] text-[#85858b] light:text-[#737373]">
                      {row.type}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-[11px] text-[#85858b] light:text-[#737373]">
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
    </div>
  );
};
