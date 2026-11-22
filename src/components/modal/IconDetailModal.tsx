import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Copy, Download, Layers, Sparkles } from 'lucide-react';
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

  // Code formats
  const codeSnippets: Record<string, string> = {
    tsx: `import { ${inspectedIcon.componentName} } from 'iconcraft-icons';

<${inspectedIcon.componentName} 
  size={${settings.size}} 
  strokeWidth={${settings.strokeWidth}} 
  color="${settings.color === 'currentColor' ? 'currentColor' : settings.color}" 
/>`,
    jsx: `<${inspectedIcon.componentName} 
  className="w-[${settings.size}px] h-[${settings.size}px] ${settings.color === 'currentColor' ? 'text-current' : ''}" 
  strokeWidth={${settings.strokeWidth}} 
/>`,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${settings.size}" height="${settings.size}" viewBox="0 0 24 24" fill="none" stroke="${settings.color}" stroke-width="${settings.strokeWidth}" stroke-linecap="${settings.strokeLinecap}" stroke-linejoin="round">
  <!-- ${inspectedIcon.name} icon -->
</svg>`,
    import: `import { ${inspectedIcon.componentName} } from 'iconcraft-icons';`,
  };

  const currentCode = codeSnippets[activeCodeTab];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (err) {
      console.error('Failed to copy', err);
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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => setInspectedIcon(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-2xl bg-zinc-900 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col text-zinc-100 light:text-zinc-900"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/80 light:border-zinc-200 bg-zinc-950/40 light:bg-zinc-50/60">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-lg tracking-tight">
                {inspectedIcon.componentName}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-zinc-800 light:bg-zinc-200 text-zinc-400 light:text-zinc-600 border border-zinc-700/50 light:border-zinc-300">
                {inspectedIcon.category}
              </span>
              {inspectedIcon.isCustom && (
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  Custom SVG
                </span>
              )}
            </div>

            <button
              onClick={() => setInspectedIcon(null)}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 light:hover:text-zinc-900 hover:bg-zinc-800 light:hover:bg-zinc-200 transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Left: Vector Visual Display */}
            <div className="md:col-span-2 flex flex-col items-center justify-center p-6 rounded-xl bg-zinc-950/60 light:bg-zinc-100 border border-zinc-800/80 light:border-zinc-200/80 relative group">
              <div
                className="w-28 h-28 flex items-center justify-center rounded-xl bg-zinc-900 light:bg-white border border-zinc-800 light:border-zinc-300 shadow-inner relative"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(161,161,170,0.15) 1px, transparent 1px)',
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
                    size={Math.min(settings.size * 1.5, 56)}
                    strokeWidth={settings.strokeWidth}
                    color={settings.color === 'currentColor' ? undefined : settings.color}
                    strokeLinecap={settings.strokeLinecap}
                  />
                )}
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-zinc-400 light:text-zinc-600 font-mono">
                <span>{settings.size}x{settings.size}px</span>
                <span>•</span>
                <span>{settings.strokeWidth}px stroke</span>
              </div>

              {/* Action buttons under preview */}
              <div className="mt-4 flex flex-col w-full gap-2">
                <button
                  onClick={() => toggleTrayIcon(inspectedIcon)}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isInTray
                      ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25'
                      : 'bg-zinc-800 light:bg-zinc-200 border border-zinc-700 light:border-zinc-300 text-zinc-200 light:text-zinc-800 hover:bg-zinc-700 light:hover:bg-zinc-300'
                  }`}
                >
                  <Layers size={14} />
                  <span>{isInTray ? 'In Collection Tray ✓' : 'Add to Batch Tray'}</span>
                </button>

                <button
                  onClick={handleDownloadSvg}
                  className="w-full py-2 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 bg-zinc-800/60 light:bg-zinc-200/70 hover:bg-zinc-800 light:hover:bg-zinc-200 border border-zinc-700/60 light:border-zinc-300 text-zinc-300 light:text-zinc-700 transition-colors cursor-pointer"
                >
                  <Download size={14} />
                  <span>Download SVG</span>
                </button>
              </div>
            </div>

            {/* Right: Code Generator Tabs */}
            <div className="md:col-span-3 flex flex-col">
              {/* Tabs */}
              <div className="flex items-center gap-1 bg-zinc-950 light:bg-zinc-100 p-1 rounded-lg border border-zinc-800 light:border-zinc-200 text-xs mb-3">
                {(['tsx', 'jsx', 'svg', 'import'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveCodeTab(tab)}
                    className={`flex-1 py-1.5 px-2 rounded-md font-medium capitalize transition-all cursor-pointer ${
                      activeCodeTab === tab
                        ? 'bg-zinc-800 light:bg-white text-zinc-100 light:text-zinc-900 shadow-sm border border-zinc-700 light:border-zinc-200'
                        : 'text-zinc-400 light:text-zinc-600 hover:text-zinc-200'
                    }`}
                  >
                    {tab === 'tsx' ? 'React TSX' : tab === 'jsx' ? 'Tailwind' : tab === 'svg' ? 'Raw SVG' : 'Import'}
                  </button>
                ))}
              </div>

              {/* Code Box */}
              <div className="relative flex-1 bg-zinc-950 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-xl p-4 font-mono text-xs overflow-x-auto text-zinc-300 light:text-zinc-800">
                <pre className="whitespace-pre-wrap leading-relaxed">{currentCode}</pre>

                {/* Floating Copy Button */}
                <button
                  onClick={handleCopy}
                  className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-800 light:bg-white hover:bg-zinc-700 light:hover:bg-zinc-100 border border-zinc-700 light:border-zinc-300 text-xs font-sans text-zinc-200 light:text-zinc-800 shadow-sm transition-all cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-emerald-400" />
                      <span className="text-emerald-400 font-medium">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Quick tip */}
              <p className="mt-3 text-[11px] text-zinc-500 light:text-zinc-600 flex items-center gap-1.5">
                <Sparkles size={12} className="text-emerald-500" />
                <span>Tip: Fully tree-shakeable. Only imported icons are included in your bundle.</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
