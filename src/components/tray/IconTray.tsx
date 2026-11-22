import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStudioStore } from '../../store/useStudioStore';
import {
  generateConsolidatedImport,
  generateConsolidatedJsx,
  downloadIconsZip,
} from '../../engine/batchExport';
import * as LucideIcons from 'lucide-react';
import {
  Layers,
  Copy,
  Download,
  Trash2,
  X,
  ChevronDown,
  ChevronUp,
  FileCode,
} from 'lucide-react';

export const IconTray: React.FC = () => {
  const {
    trayIcons,
    removeFromTray,
    clearTray,
    isTrayOpen,
    setTrayOpen,
    settings,
    showToast,
  } = useStudioStore();

  if (trayIcons.length === 0) return null;

  const handleCopyImports = async () => {
    const code = generateConsolidatedImport(trayIcons);
    await navigator.clipboard.writeText(code);
    showToast(`Copied ${trayIcons.length} imports`, code);
  };

  const handleCopyJsx = async () => {
    const code = generateConsolidatedJsx(trayIcons, settings);
    await navigator.clipboard.writeText(code);
    showToast(`Copied ${trayIcons.length} components`, code);
  };

  const handleDownloadZip = async () => {
    await downloadIconsZip(trayIcons, settings);
    showToast('Downloaded ZIP', `Exported ${trayIcons.length} icons into zip bundle`);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.2 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-4xl w-[calc(100%-2rem)] select-none"
      >
        <div className="rounded-2xl bg-zinc-950/95 light:bg-white/95 backdrop-blur-xl border border-zinc-700/80 light:border-zinc-300 shadow-2xl p-3 text-zinc-100 light:text-zinc-900">
          {/* Tray Header Bar */}
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800/80 light:border-zinc-200">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 light:text-emerald-600">
                <Layers size={13} />
              </div>
              <span className="text-xs font-bold">Icon Collection</span>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 light:text-emerald-600 border border-emerald-500/30">
                {trayIcons.length} {trayIcons.length === 1 ? 'icon' : 'icons'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Action Buttons */}
              <button
                onClick={handleCopyImports}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 light:bg-zinc-100 hover:bg-zinc-800 light:hover:bg-zinc-200 text-zinc-200 light:text-zinc-800 border border-zinc-700/60 light:border-zinc-300 text-xs font-medium transition-colors cursor-pointer"
                title="Copy consolidated import statement"
              >
                <Copy size={12} className="text-emerald-400 light:text-emerald-600" />
                <span>Copy Imports</span>
              </button>

              <button
                onClick={handleCopyJsx}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 light:bg-zinc-100 hover:bg-zinc-800 light:hover:bg-zinc-200 text-zinc-200 light:text-zinc-800 border border-zinc-700/60 light:border-zinc-300 text-xs font-medium transition-colors cursor-pointer"
                title="Copy all JSX tags"
              >
                <FileCode size={12} className="text-blue-400 light:text-blue-600" />
                <span>Copy JSX</span>
              </button>

              <button
                onClick={handleDownloadZip}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-bold transition-colors shadow-xs cursor-pointer"
                title="Download icons as a ZIP bundle"
              >
                <Download size={13} />
                <span>Export ZIP</span>
              </button>

              <button
                onClick={clearTray}
                className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-zinc-900 light:hover:bg-zinc-100 transition-colors cursor-pointer"
                title="Clear all"
              >
                <Trash2 size={13} />
              </button>

              <button
                onClick={() => setTrayOpen(!isTrayOpen)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 light:hover:text-zinc-900 hover:bg-zinc-900 light:hover:bg-zinc-100 transition-colors cursor-pointer"
                title={isTrayOpen ? 'Collapse tray' : 'Expand tray'}
              >
                {isTrayOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
              </button>
            </div>
          </div>

          {/* Tray Icon Thumbnails (Expandable) */}
          {isTrayOpen && (
            <div className="pt-2 flex items-center gap-2 overflow-x-auto py-1">
              {trayIcons.map((icon) => {
                const IconComp =
                  (LucideIcons[icon.componentName] as React.ElementType) || LucideIcons.HelpCircle;

                return (
                  <div
                    key={icon.id}
                    className="group relative flex items-center justify-center w-10 h-10 rounded-xl bg-zinc-900 light:bg-zinc-100 border border-zinc-800 light:border-zinc-300 hover:border-zinc-700 shrink-0 transition-colors shadow-xs"
                    title={icon.name}
                  >
                    <IconComp size={18} strokeWidth={settings.strokeWidth} />

                    <button
                      onClick={() => removeFromTray(icon.id)}
                      className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-zinc-800 light:bg-zinc-300 text-zinc-400 hover:text-rose-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm cursor-pointer"
                    >
                      <X size={10} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
