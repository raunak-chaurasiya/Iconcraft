import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Copy, Download, Layers } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import * as LucideIcons from 'lucide-react';

export const IconDetailModal: React.FC = () => {
  const { inspectedIcon, setInspectedIcon, settings, toggleTrayIcon, trayIcons } = useStudioStore();
  const [activeCodeTab, setActiveCodeTab] = useState<'tsx' | 'jsx' | 'svg' | 'import'>('tsx');
  const [copied, setCopied] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedIcon(null);
    };
    if (inspectedIcon) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedIcon, setInspectedIcon]);

  if (!inspectedIcon) return null;

  const isInTray = trayIcons.some((i) => i.id === inspectedIcon.id);
  const IconComponent =
    (LucideIcons[inspectedIcon.componentName] as React.ElementType) || LucideIcons.HelpCircle;

  const codeSnippets: Record<string, string> = {
    tsx: `import { ${inspectedIcon.componentName} } from 'iconcraft-icons';

<${inspectedIcon.componentName} 
  size={${settings.size}} 
  strokeWidth={${settings.strokeWidth}} 
  color="${settings.color === 'currentColor' ? 'currentColor' : settings.color}" 
/>`,
    jsx: `<${inspectedIcon.componentName} 
  className="w-[${settings.size}px] h-[${settings.size}px]" 
  strokeWidth={${settings.strokeWidth}} 
/>`,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${settings.size}" height="${settings.size}" viewBox="0 0 24 24" fill="none" stroke="${settings.color}" stroke-width="${settings.strokeWidth}" stroke-linecap="${settings.strokeLinecap}" stroke-linejoin="round">
  <!-- ${inspectedIcon.name} -->
</svg>`,
    import: `import { ${inspectedIcon.componentName} } from 'iconcraft-icons';`,
  };

  const currentCode = codeSnippets[activeCodeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownloadSvg = () => {
    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="${settings.size}" height="${settings.size}" viewBox="0 0 24 24" fill="none" stroke="${settings.color === 'currentColor' ? '#000000' : settings.color}" stroke-width="${settings.strokeWidth}" stroke-linecap="${settings.strokeLinecap}" stroke-linejoin="round">
  <!-- ${inspectedIcon.name} -->
</svg>`;
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${inspectedIcon.name}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => setInspectedIcon(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 4 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="relative w-full max-w-xl bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] rounded-xl shadow-xl overflow-hidden z-10 flex flex-col text-[#ededed] light:text-[#171717]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 h-12 border-b border-white/[0.08] light:border-black/[0.08] bg-[#141415] light:bg-[#f4f4f5]">
            <div className="flex items-center gap-2.5">
              <span className="font-medium text-sm tracking-tight">
                {inspectedIcon.componentName}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#232325] light:bg-[#e4e4e7] text-[#85858b] light:text-[#737373]">
                {inspectedIcon.category}
              </span>
            </div>

            <button
              onClick={() => setInspectedIcon(null)}
              className="p-1 rounded text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717] transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={15} strokeWidth={1.5} />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 grid grid-cols-1 md:grid-cols-5 gap-5">
            {/* Left: Vector Display */}
            <div className="md:col-span-2 flex flex-col items-center justify-center p-4 rounded-lg bg-[#141415] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06]">
              <div
                className="w-24 h-24 flex items-center justify-center rounded-md bg-[#19191b] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(161,161,170,0.12) 1px, transparent 1px)',
                  backgroundSize: '12px 12px',
                }}
              >
                {inspectedIcon.isCustom && inspectedIcon.rawSvg ? (
                  <svg
                    viewBox="0 0 24 24"
                    width={settings.size}
                    height={settings.size}
                    fill="none"
                    stroke={settings.color}
                    strokeWidth={settings.strokeWidth}
                    strokeLinecap={settings.strokeLinecap}
                    strokeLinejoin="round"
                    dangerouslySetInnerHTML={{ __html: inspectedIcon.rawSvg }}
                  />
                ) : (
                  <IconComponent
                    size={Math.min(settings.size * 1.5, 48)}
                    strokeWidth={settings.strokeWidth}
                    color={settings.color === 'currentColor' ? undefined : settings.color}
                    strokeLinecap={settings.strokeLinecap}
                  />
                )}
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#85858b] light:text-[#737373] font-mono tabular-nums">
                <span>{settings.size}×{settings.size}px</span>
                <span>•</span>
                <span>{settings.strokeWidth}px</span>
              </div>

              {/* Actions */}
              <div className="mt-4 flex flex-col w-full gap-1.5">
                <button
                  onClick={() => toggleTrayIcon(inspectedIcon)}
                  className={`w-full h-8 px-3 rounded-md text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer border ${
                    isInTray
                      ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                      : 'bg-[#232325] light:bg-[#ffffff] text-[#ededed] light:text-[#171717] border-white/[0.08] light:border-black/[0.08] hover:bg-[#2b2b2e]'
                  }`}
                >
                  <Layers size={13} strokeWidth={1.5} />
                  <span>{isInTray ? 'In tray' : 'Add to tray'}</span>
                </button>

                <button
                  onClick={handleDownloadSvg}
                  className="w-full h-8 px-3 rounded-md text-xs font-medium flex items-center justify-center gap-1.5 bg-[#232325] light:bg-[#ffffff] border border-white/[0.08] light:border-black/[0.08] text-[#a1a1a6] light:text-[#525252] hover:text-[#ededed] light:hover:text-[#171717] transition-colors cursor-pointer"
                >
                  <Download size={13} strokeWidth={1.5} />
                  <span>Download SVG</span>
                </button>
              </div>
            </div>

            {/* Right: Code Tabs */}
            <div className="md:col-span-3 flex flex-col">
              <div className="flex items-center gap-1 bg-[#141415] light:bg-[#f4f4f5] p-1 rounded-md border border-white/[0.06] light:border-black/[0.06] text-xs mb-3">
                {(['tsx', 'jsx', 'svg', 'import'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveCodeTab(tab)}
                    className={`flex-1 h-7 rounded text-xs font-medium transition-colors cursor-pointer ${
                      activeCodeTab === tab
                        ? 'bg-[#232325] light:bg-[#ffffff] text-[#ededed] light:text-[#171717] border border-white/[0.08] light:border-black/[0.08]'
                        : 'text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717]'
                    }`}
                  >
                    {tab === 'tsx' ? 'React TSX' : tab === 'jsx' ? 'Tailwind' : tab === 'svg' ? 'Raw SVG' : 'Import'}
                  </button>
                ))}
              </div>

              {/* Code Box */}
              <div className="relative flex-1 bg-[#141415] light:bg-[#f4f4f5] border border-white/[0.06] light:border-black/[0.06] rounded-md p-3.5 font-mono text-[11px] overflow-x-auto text-[#ededed] light:text-[#171717]">
                <pre className="whitespace-pre-wrap leading-relaxed">{currentCode}</pre>

                <button
                  onClick={handleCopy}
                  className="absolute top-2.5 right-2.5 flex items-center gap-1 h-7 px-2.5 rounded bg-[#232325] light:bg-[#ffffff] hover:bg-[#2b2b2e] light:hover:bg-[#e4e4e7] border border-white/[0.08] light:border-black/[0.08] text-xs text-[#ededed] light:text-[#171717] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={12} className="text-emerald-500" strokeWidth={2} />
                      <span className="text-emerald-500 font-medium">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3 text-[11px] text-[#85858b] light:text-[#737373] font-mono">
                Tree-shakeable export. 0KB runtime overhead.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
