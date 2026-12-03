import * as React from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import {
  generateConsolidatedImport,
  generateConsolidatedJsx,
  downloadIconsZip,
} from '../../engine/batchExport';
import { VectorIcon } from '../ui/VectorIcon';
import { copyText } from '../../lib/utils';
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
    if (await copyText(code)) {
      showToast(`Copied ${trayIcons.length} imports`, code);
    }
  };

  const handleCopyJsx = async () => {
    const code = generateConsolidatedJsx(trayIcons, settings);
    if (await copyText(code)) {
      showToast(`Copied ${trayIcons.length} components`, code);
    }
  };

  const handleDownloadZip = async () => {
    await downloadIconsZip(trayIcons, settings);
    showToast('Downloaded ZIP', `Exported ${trayIcons.length} icons into zip bundle`);
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-3xl w-[calc(100%-2rem)] select-none">
      <div className="rounded-xl bg-background/95 backdrop-blur-md border border-border shadow-xl p-3 text-foreground">
        {/* Tray Header Bar */}
        <div className="flex items-center justify-between pb-2 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-6 h-6 rounded-md bg-foreground/[0.06] text-foreground">
              <Layers size={13} strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium">Tray</span>
            <span className="text-[11px] font-mono px-2 py-0.2 rounded bg-foreground/[0.06] text-foreground/65 tabular-nums">
              {trayIcons.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyImports}
              className="h-7 px-2.5 rounded-md bg-foreground/[0.05] hover:bg-foreground/10 border border-border text-xs text-foreground/75 hover:text-foreground transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Copy size={11} strokeWidth={1.5} />
              <span>Copy imports</span>
            </button>

            <button
              type="button"
              onClick={handleCopyJsx}
              className="h-7 px-2.5 rounded-md bg-foreground/[0.05] hover:bg-foreground/10 border border-border text-xs text-foreground/75 hover:text-foreground transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <FileCode size={11} strokeWidth={1.5} />
              <span>Copy JSX</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadZip}
              className="h-7 px-2.5 rounded-md bg-primary hover:opacity-85 text-primary-foreground text-xs font-medium transition-opacity flex items-center gap-1.5 cursor-pointer"
            >
              <Download size={11} strokeWidth={1.5} />
              <span>Export ZIP</span>
            </button>

            <button
              type="button"
              onClick={clearTray}
              aria-label="Clear tray"
              className="h-7 w-7 rounded-md flex items-center justify-center text-foreground/55 hover:text-foreground hover:bg-foreground/[0.06] transition-colors cursor-pointer"
              title="Clear all"
            >
              <Trash2 size={12} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setTrayOpen(!isTrayOpen)}
              aria-label={isTrayOpen ? 'Collapse tray' : 'Expand tray'}
              className="h-7 w-7 rounded-md flex items-center justify-center text-foreground/55 hover:text-foreground hover:bg-foreground/[0.06] transition-colors cursor-pointer"
              title={isTrayOpen ? 'Collapse' : 'Expand'}
            >
              {isTrayOpen ? <ChevronDown size={13} strokeWidth={1.5} /> : <ChevronUp size={13} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Tray Thumbnails */}
        {isTrayOpen && (
          <div className="pt-2 flex items-center gap-1.5 overflow-x-auto py-1">
            {trayIcons.map((icon) => (
              <div
                key={icon.id}
                className="group relative flex items-center justify-center w-8 h-8 rounded-lg bg-foreground/[0.04] border border-border shrink-0 text-foreground/75"
                title={icon.name}
              >
                <VectorIcon
                  icon={icon}
                  size={15}
                  strokeWidth={settings.strokeWidth}
                  strokeLinecap={settings.strokeLinecap}
                />

                <button
                  type="button"
                  onClick={() => removeFromTray(icon.id)}
                  aria-label={`Remove ${icon.name} from tray`}
                  className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-primary text-primary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
                >
                  <X size={8} strokeWidth={2} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
