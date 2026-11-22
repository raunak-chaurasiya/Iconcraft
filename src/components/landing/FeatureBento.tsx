import React from 'react';
import { Layers, Zap, Wand2, Eye, Package, Code2 } from 'lucide-react';

export const FeatureBento: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="max-w-md mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#ededed] light:text-[#171717]">
          Built for production frontends
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#85858b] light:text-[#737373]">
          A clean icon set and a local studio designed to remove friction from vector workflows.
        </p>
      </div>

      {/* Varied Rhythm Bento Layout */}
      <div className="space-y-3">
        {/* Row 1: Two Primary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Card 1 */}
          <div className="p-6 rounded-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] flex flex-col justify-between">
            <div>
              <div className="w-8 h-8 rounded-lg bg-[#232325] light:bg-[#f4f4f5] border border-white/[0.08] light:border-black/[0.08] text-[#ededed] light:text-[#171717] flex items-center justify-center mb-4">
                <Layers size={16} strokeWidth={1.5} />
              </div>
              <h3 className="font-medium text-sm text-[#ededed] light:text-[#171717]">
                2,089 vector icons on a 24×24 grid
              </h3>
              <p className="mt-2 text-xs text-[#a1a1a6] light:text-[#525252] leading-relaxed">
                Consistent line geometry across 10 functional categories. Snapped to pixel boundaries for sharp rendering on standard and high-density screens.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/[0.06] light:border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-[#85858b] light:text-[#737373]">
              <span>viewBox="0 0 24 24"</span>
              <span className="tabular-nums">2.0px stroke</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] flex flex-col justify-between">
            <div>
              <div className="w-8 h-8 rounded-lg bg-[#232325] light:bg-[#f4f4f5] border border-white/[0.08] light:border-black/[0.08] text-[#ededed] light:text-[#171717] flex items-center justify-center mb-4">
                <Wand2 size={16} strokeWidth={1.5} />
              </div>
              <h3 className="font-medium text-sm text-[#ededed] light:text-[#171717]">
                Figma and custom SVG normalizer
              </h3>
              <p className="mt-2 text-xs text-[#a1a1a6] light:text-[#525252] leading-relaxed">
                Paste or drop raw vector code to automatically clean paths, strip hardcoded dimensions, and produce production-ready React TSX components.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/[0.06] light:border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-[#85858b] light:text-[#737373]">
              <span>Client-side DOMParser</span>
              <span>100% private</span>
            </div>
          </div>
        </div>

        {/* Row 2: Four Compact Technical Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-4 rounded-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08]">
            <div className="w-7 h-7 rounded-md bg-[#232325] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06] text-[#a1a1a6] light:text-[#525252] flex items-center justify-center mb-3">
              <Zap size={14} strokeWidth={1.5} />
            </div>
            <h4 className="font-medium text-xs text-[#ededed] light:text-[#171717]">Tree-shakeable</h4>
            <p className="mt-1 text-[11px] text-[#85858b] light:text-[#737373] leading-relaxed">
              Dual ESM and CommonJS bundles. Unimported icons are omitted at build time.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08]">
            <div className="w-7 h-7 rounded-md bg-[#232325] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06] text-[#a1a1a6] light:text-[#525252] flex items-center justify-center mb-3">
              <Eye size={14} strokeWidth={1.5} />
            </div>
            <h4 className="font-medium text-xs text-[#ededed] light:text-[#171717]">In-UI preview</h4>
            <p className="mt-1 text-[11px] text-[#85858b] light:text-[#737373] leading-relaxed">
              Test icon weights directly inside active buttons, form inputs, and navbars.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08]">
            <div className="w-7 h-7 rounded-md bg-[#232325] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06] text-[#a1a1a6] light:text-[#525252] flex items-center justify-center mb-3">
              <Package size={14} strokeWidth={1.5} />
            </div>
            <h4 className="font-medium text-xs text-[#ededed] light:text-[#171717]">Batch export</h4>
            <p className="mt-1 text-[11px] text-[#85858b] light:text-[#737373] leading-relaxed">
              Collect multiple icons into the tray to export as a ZIP or combined index.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08]">
            <div className="w-7 h-7 rounded-md bg-[#232325] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06] text-[#a1a1a6] light:text-[#525252] flex items-center justify-center mb-3">
              <Code2 size={14} strokeWidth={1.5} />
            </div>
            <h4 className="font-medium text-xs text-[#ededed] light:text-[#171717]">React 19</h4>
            <p className="mt-1 text-[11px] text-[#85858b] light:text-[#737373] leading-relaxed">
              Full TypeScript definitions, className support, and Next.js compatibility.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
