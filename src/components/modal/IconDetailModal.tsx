import React, { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Copy, Download, Layers, RotateCcw } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import { generateExportCode } from '../../engine/codegen';
import { ContextPreview } from '../preview/ContextPreview';
import { VectorIcon } from '../ui/VectorIcon';
import { useFocusTrap } from '../../hooks/useFocusTrap';

export const IconDetailModal: React.FC = () => {
  const {
    inspectedIcon,
    setInspectedIcon,
    settings,
    updateSettings,
    resetSettings,
    toggleTrayIcon,
    trayIcons,
    theme,
  } = useStudioStore();
  const [activeCodeTab, setActiveCodeTab] = useState<'tsx' | 'jsx' | 'svg' | 'import' | 'preview'>('tsx');
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    setInspectedIcon(null);
  }, [setInspectedIcon]);

  useFocusTrap(Boolean(inspectedIcon), dialogRef, handleClose);

  if (!inspectedIcon) return null;

  const isInTray = trayIcons.some((i) => i.id === inspectedIcon.id);
  const resolvedColor =
    settings.color === 'currentColor'
      ? theme === 'dark'
        ? '#F5F5F5'
        : '#121212'
      : settings.color;
  const previewSize = Math.min(settings.size, 64);

  const codeSnippets: Record<string, string> = {
    tsx: generateExportCode(inspectedIcon, { ...settings, exportFormat: 'tsx' }),
    jsx: generateExportCode(inspectedIcon, { ...settings, exportFormat: 'jsx' }),
    svg: generateExportCode(inspectedIcon, { ...settings, exportFormat: 'svg' }),
    import: `import { ${inspectedIcon.componentName} } from 'iconcraft-icons';`,
  };

  const currentCode = activeCodeTab === 'preview' ? codeSnippets.tsx : codeSnippets[activeCodeTab];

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
    const svgContent = generateExportCode(inspectedIcon, {
      ...settings,
      color: settings.color === 'currentColor' ? '#121212' : settings.color,
      exportFormat: 'svg',
    });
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
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="icon-detail-modal-title"
          tabIndex={-1}
          data-lenis-prevent
          initial={{ opacity: 0, scale: 0.98, y: 4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 4 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-xl shadow-xl z-10 flex flex-col text-card-foreground focus:outline-none"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 h-12 border-b border-border bg-foreground/[0.03]">
            <div className="flex items-center gap-2.5">
              <span id="icon-detail-modal-title" className="font-medium text-sm tracking-tight">
                {inspectedIcon.componentName}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-foreground/[0.06] text-foreground/65">
                {inspectedIcon.category}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setInspectedIcon(null)}
              className="p-1 rounded text-foreground/55 hover:text-foreground transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X size={15} strokeWidth={1.5} />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 grid grid-cols-1 md:grid-cols-5 gap-5">
            {/* Left: Vector Display & Edit Controls */}
            <div className="md:col-span-2 flex flex-col items-center justify-between p-4 rounded-lg bg-foreground/[0.03] border border-border">
              <div
                className="w-28 h-28 flex items-center justify-center rounded-md bg-background border border-border"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(128,128,128,0.16) 1px, transparent 1px)',
                  backgroundSize: '12px 12px',
                }}
              >
                <VectorIcon
                  icon={inspectedIcon}
                  size={previewSize}
                  strokeWidth={settings.strokeWidth}
                  strokeLinecap={settings.strokeLinecap}
                  color={resolvedColor}
                />
              </div>

              <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-foreground/55 font-mono tabular-nums">
                <span>{settings.size}×{settings.size}px</span>
                <span>•</span>
                <span>{settings.strokeWidth}px</span>
              </div>

              {/* Edit Controls */}
              <div className="mt-3 w-full space-y-2.5 border-t border-border pt-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <label htmlFor="icon-detail-size" className="text-foreground/65 font-medium">
                    Size
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="icon-detail-size"
                      type="range"
                      min={14}
                      max={64}
                      step={2}
                      value={settings.size}
                      onChange={(e) => updateSettings({ size: Number(e.target.value) })}
                      className="w-20 accent-primary cursor-pointer"
                    />
                    <span className="w-8 text-right font-mono tabular-nums text-foreground">
                      {settings.size}px
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <label htmlFor="icon-detail-stroke" className="text-foreground/65 font-medium">
                    Stroke
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="icon-detail-stroke"
                      type="range"
                      min={0.75}
                      max={3}
                      step={0.25}
                      value={settings.strokeWidth}
                      onChange={(e) => updateSettings({ strokeWidth: Number(e.target.value) })}
                      className="w-20 accent-primary cursor-pointer"
                    />
                    <span className="w-8 text-right font-mono tabular-nums text-foreground">
                      {settings.strokeWidth}px
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <label htmlFor="icon-detail-color" className="text-foreground/65 font-medium">
                    Color
                  </label>
                  <div className="flex items-center gap-1.5">
                    <div className="inline-flex items-center gap-1.5 h-6 px-2 rounded border border-border bg-background">
                      <input
                        id="icon-detail-color"
                        type="color"
                        value={resolvedColor}
                        onChange={(e) => updateSettings({ color: e.target.value })}
                        className="w-3.5 h-3.5 rounded border-0 bg-transparent p-0 cursor-pointer"
                      />
                      <span className="font-mono text-[10px] text-foreground">
                        {settings.color === 'currentColor' ? 'Auto' : settings.color}
                      </span>
                    </div>
                    {settings.color !== 'currentColor' && (
                      <button
                        type="button"
                        onClick={() => updateSettings({ color: 'currentColor' })}
                        className="font-mono text-[10px] text-foreground/55 hover:text-foreground cursor-pointer"
                      >
                        Auto
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-3 flex flex-col w-full gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleTrayIcon(inspectedIcon)}
                  className={`w-full h-8 px-3 rounded-md text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer border ${isInTray
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-foreground border-border hover:bg-foreground/[0.05]'
                    }`}
                >
                  <Layers size={13} strokeWidth={1.5} />
                  <span>{isInTray ? 'In tray' : 'Add to tray'}</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleDownloadSvg}
                    className="flex-1 h-8 px-3 rounded-md text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap bg-background border border-border text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
                  >
                    <Download size={13} strokeWidth={1.5} />
                    <span>Download SVG</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetSettings}
                    aria-label="Reset icon styles"
                    title="Reset icon styles"
                    className="h-8 px-2.5 rounded-md text-xs flex items-center justify-center bg-background border border-border text-foreground/65 hover:text-foreground transition-colors cursor-pointer"
                  >
                    <RotateCcw size={12} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Code & UI Preview Tabs */}
            <div className="md:col-span-3 flex flex-col min-w-0">
              <div
                role="tablist"
                aria-label="Export format and preview"
                className="flex items-center gap-1 bg-foreground/[0.04] p-1 rounded-md border border-border text-xs mb-3"
              >
                {(['tsx', 'jsx', 'svg', 'import', 'preview'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeCodeTab === tab}
                    onClick={() => setActiveCodeTab(tab)}
                    className={`flex-1 h-7 px-1.5 rounded text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${activeCodeTab === tab
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground/60 hover:text-foreground'
                      }`}
                  >
                    {tab === 'tsx'
                      ? 'React TSX'
                      : tab === 'jsx'
                        ? 'Tailwind'
                        : tab === 'svg'
                          ? 'Raw SVG'
                          : tab === 'import'
                            ? 'Import'
                            : 'UI Preview'}
                  </button>
                ))}
              </div>

              {activeCodeTab === 'preview' ? (
                <div className="flex-1">
                  <ContextPreview icon={inspectedIcon} compact />
                </div>
              ) : (
                <>
                  {/* Code Box */}
                  <div className="flex-1 flex flex-col bg-foreground/[0.03] border border-border rounded-md overflow-hidden text-foreground">
                    <div className="flex items-center justify-between px-3 py-2 border-b border-border">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-foreground/50">
                        {activeCodeTab}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="flex items-center gap-1 h-6 px-2.5 rounded bg-background hover:bg-foreground/10 border border-border text-[11px] text-foreground transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check size={11} strokeWidth={2} />
                            <span className="font-medium">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={11} strokeWidth={1.5} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="flex-1 p-3.5 font-mono text-[11px] overflow-auto whitespace-pre-wrap break-words leading-relaxed">
                      {currentCode}
                    </pre>
                  </div>

                  <div className="mt-3 text-[11px] text-foreground/55 font-mono">
                    Tree-shakeable export. 0KB runtime overhead.
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
