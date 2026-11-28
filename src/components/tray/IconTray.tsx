import React from 'react';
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
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-3xl w-[calc(100%-2rem)] select-none">
      <div className="rounded-xl bg-[#F5F5F5]/95 dark:bg-[#121212]/95 backdrop-blur-md border border-[#121212]/15 dark:border-[#F5F5F5]/15 shadow-xl p-3 text-[#121212] dark:text-[#F5F5F5]">
        {/* Tray Header Bar */}
        <div className="flex items-center justify-between pb-2 border-b border-[#121212]/10 dark:border-[#F5F5F5]/12">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-6 h-6 rounded-md bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] text-[#121212] dark:text-[#F5F5F5]">
              <Layers size={13} strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium">Tray</span>
            <span className="text-[11px] font-mono px-2 py-0.2 rounded bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] text-[#121212]/65 dark:text-[#F5F5F5]/65 tabular-nums">
              {trayIcons.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleCopyImports}
              className="h-7 px-2.5 rounded-md bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] hover:bg-[#121212]/10 dark:hover:bg-[#F5F5F5]/15 border border-[#121212]/12 dark:border-[#F5F5F5]/14 text-xs text-[#121212]/75 dark:text-[#F5F5F5]/75 hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Copy size={11} strokeWidth={1.5} />
              <span>Copy imports</span>
            </button>

            <button
              onClick={handleCopyJsx}
              className="h-7 px-2.5 rounded-md bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] hover:bg-[#121212]/10 dark:hover:bg-[#F5F5F5]/15 border border-[#121212]/12 dark:border-[#F5F5F5]/14 text-xs text-[#121212]/75 dark:text-[#F5F5F5]/75 hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <FileCode size={11} strokeWidth={1.5} />
              <span>Copy JSX</span>
            </button>

            <button
              onClick={handleDownloadZip}
              className="h-7 px-2.5 rounded-md bg-[#121212] dark:bg-[#F5F5F5] hover:opacity-85 text-[#F5F5F5] dark:text-[#121212] text-xs font-medium transition-opacity flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={11} strokeWidth={1.5} />
              <span>Export ZIP</span>
            </button>

            <button
              onClick={clearTray}
              className="h-7 w-7 rounded-md flex items-center justify-center text-[#121212]/55 dark:text-[#F5F5F5]/55 hover:text-[#121212] dark:hover:text-[#F5F5F5] hover:bg-[#121212]/[0.06] dark:hover:bg-[#F5F5F5]/[0.08] transition-colors cursor-pointer"
              title="Clear all"
            >
              <Trash2 size={12} strokeWidth={1.5} />
            </button>

            <button
              onClick={() => setTrayOpen(!isTrayOpen)}
              className="h-7 w-7 rounded-md flex items-center justify-center text-[#121212]/55 dark:text-[#F5F5F5]/55 hover:text-[#121212] dark:hover:text-[#F5F5F5] hover:bg-[#121212]/[0.06] dark:hover:bg-[#F5F5F5]/[0.08] transition-colors cursor-pointer"
              title={isTrayOpen ? 'Collapse' : 'Expand'}
            >
              {isTrayOpen ? <ChevronDown size={13} strokeWidth={1.5} /> : <ChevronUp size={13} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Tray Thumbnails */}
        {isTrayOpen && (
          <div className="pt-2 flex items-center gap-1.5 overflow-x-auto py-1">
            {trayIcons.map((icon) => {
              const IconComp =
                (LucideIcons[icon.componentName] as React.ElementType) || LucideIcons.HelpCircle;

              return (
                <div
                  key={icon.id}
                  className="group relative flex items-center justify-center w-8 h-8 rounded-lg bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#121212]/12 dark:border-[#F5F5F5]/14 shrink-0 text-[#121212]/75 dark:text-[#F5F5F5]/75"
                  title={icon.name}
                >
                  <IconComp size={15} strokeWidth={settings.strokeWidth} />

                  <button
                    onClick={() => removeFromTray(icon.id)}
                    className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <X size={8} strokeWidth={2} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
