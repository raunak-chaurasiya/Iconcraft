import React, { useState } from 'react';
import type { IconItem } from '../../types';
import { useStudioStore } from '../../store/useStudioStore';
import { generateExportCode } from '../../engine/codegen';
import { Check, Copy, Plus } from 'lucide-react';
import { VectorIcon } from '../ui/VectorIcon';

interface IconCardProps {
  icon: IconItem;
}

export const IconCard: React.FC<IconCardProps> = React.memo(({ icon }) => {
  const settings = useStudioStore((s) => s.settings);
  const showToast = useStudioStore((s) => s.showToast);
  const setSelectedIcon = useStudioStore((s) => s.setSelectedIcon);
  const isSelected = useStudioStore((s) => s.selectedIcon?.id === icon.id);
  const isInTray = useStudioStore((s) => s.trayIcons.some((i) => i.id === icon.id));
  const toggleTrayIcon = useStudioStore((s) => s.toggleTrayIcon);
  const setInspectedIcon = useStudioStore((s) => s.setInspectedIcon);
  const [copied, setCopied] = useState(false);

  const previewSize = Math.min(settings.size, 36);

  const handleClick = (e: React.MouseEvent) => {
    if (e.shiftKey) {
      e.preventDefault();
      toggleTrayIcon(icon);
      return;
    }

    setInspectedIcon(icon);
    setSelectedIcon(icon);
  };

  const handleQuickCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const code = generateExportCode(icon, settings);
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      showToast(`Copied ${icon.componentName}`, code);
      setTimeout(() => setCopied(false), 1400);
    } catch (err) {
      console.error(err);
    }
    setSelectedIcon(icon);
  };

  const handleTrayToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleTrayIcon(icon);
  };

  return (
    <div
      className={`group relative rounded-2xl sm:rounded-3xl border transition-all duration-150 active:scale-[0.96] select-none aspect-square shadow-2xs ${copied
        ? 'bg-foreground/[0.08] border-primary ring-2 ring-primary/15'
        : isInTray
          ? 'bg-foreground/[0.06] border-primary/35'
          : isSelected
            ? 'bg-foreground/[0.04] border-primary ring-1 ring-primary/15'
            : 'bg-card border-border hover:border-primary/35 hover:shadow-xs'
        }`}
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Inspect ${icon.name} icon`}
        className="flex h-full w-full flex-col items-center justify-center p-3 sm:p-4 rounded-2xl sm:rounded-3xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* Vector Icon Display */}
        <div
          className="flex items-center justify-center text-foreground transition-transform group-hover:scale-105"
          style={{
            width: `${Math.max(previewSize, 28)}px`,
            height: `${Math.max(previewSize, 28)}px`,
            color: settings.color === 'currentColor' ? undefined : settings.color,
          }}
        >
          {copied ? (
            <Check size={22} className="text-foreground" strokeWidth={2.5} />
          ) : (
            <VectorIcon
              icon={icon}
              size={previewSize}
              strokeWidth={settings.strokeWidth}
              strokeLinecap={settings.strokeLinecap}
            />
          )}
        </div>

        {/* Label under icon */}
        <span
          className={`mt-2 text-[10px] font-mono tracking-tight text-center truncate max-w-full px-1 transition-colors ${copied
            ? 'text-foreground font-medium'
            : 'text-foreground/55 group-hover:text-foreground'
            }`}
        >
          {copied ? 'Copied' : icon.name}
        </span>
      </button>

      {/* Top Left: Tray toggle button */}
      <button
        type="button"
        onClick={handleTrayToggle}
        aria-label={isInTray ? `Remove ${icon.name} from tray` : `Add ${icon.name} to batch tray`}
        aria-pressed={isInTray}
        title={isInTray ? 'Remove from tray' : 'Add to batch tray'}
        className={`absolute top-2 left-2 w-5 h-5 rounded-full flex items-center justify-center transition-all cursor-pointer ${isInTray
          ? 'bg-primary text-primary-foreground opacity-100'
          : 'bg-foreground/[0.06] text-foreground/55 hover:text-foreground opacity-0 group-hover:opacity-100 focus-visible:opacity-100'
          }`}
      >
        {isInTray ? <Check size={10} strokeWidth={2.5} /> : <Plus size={10} strokeWidth={2} />}
      </button>

      {/* Top Right: Quick copy button */}
      <button
        type="button"
        onClick={handleQuickCopy}
        aria-label={copied ? `${icon.name} code copied` : `Copy ${icon.name} code`}
        title="Quick copy snippet"
        className="absolute top-2 right-2 w-5 h-5 rounded-full bg-foreground/[0.06] text-foreground/55 hover:text-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
      >
        {copied ? <Check size={9} strokeWidth={2.5} /> : <Copy size={9} strokeWidth={2} />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${icon.name} code copied to clipboard` : ''}
      </span>
    </div>
  );
});

IconCard.displayName = 'IconCard';
