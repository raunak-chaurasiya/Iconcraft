import React, { useState } from 'react';
import type { IconItem } from '../../types';
import { useStudioStore } from '../../store/useStudioStore';
import { generateExportCode } from '../../engine/codegen';
import * as LucideIcons from 'lucide-react';
import { Check, Copy, Plus } from 'lucide-react';

interface IconCardProps {
  icon: IconItem;
}

export const IconCard: React.FC<IconCardProps> = ({ icon }) => {
  const {
    settings,
    showToast,
    setSelectedIcon,
    selectedIcon,
    trayIcons,
    toggleTrayIcon,
    setInspectedIcon,
    theme,
  } = useStudioStore();
  const [copied, setCopied] = useState(false);

  const IconComponent =
    (LucideIcons[icon.componentName] as React.ElementType) || LucideIcons.HelpCircle;

  const isSelected = selectedIcon?.id === icon.id;
  const isInTray = trayIcons.some((i) => i.id === icon.id);

  const handleClick = async (e: React.MouseEvent) => {
    if (e.shiftKey) {
      e.preventDefault();
      toggleTrayIcon(icon);
      return;
    }

    // Quick copy SVG / JSX code
    const code = generateExportCode(icon, settings);
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      showToast(`Copied ${icon.componentName}`, code);
      setTimeout(() => setCopied(false), 1400);
    } catch (err) {
      console.error(err);
    }

    // Also select for preview/detail
    setSelectedIcon(icon);
  };

  const handleInspect = (e: React.MouseEvent) => {
    e.stopPropagation();
    setInspectedIcon(icon);
    setSelectedIcon(icon);
  };

  const handleTrayToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleTrayIcon(icon);
  };

  return (
    <div
      onClick={handleClick}
      onDoubleClick={handleInspect}
      className={`group relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl sm:rounded-3xl border transition-all duration-150 cursor-pointer select-none aspect-square shadow-2xs ${
        copied
          ? 'bg-emerald-500/10 border-emerald-500/50 ring-2 ring-emerald-500/20'
          : isInTray
          ? 'bg-neutral-100 dark:bg-neutral-800 border-neutral-400 dark:border-neutral-600'
          : isSelected
          ? 'bg-neutral-50 dark:bg-neutral-900 border-black dark:border-white ring-1 ring-black/10 dark:ring-white/10'
          : 'bg-white dark:bg-neutral-900 border-neutral-200/80 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 hover:shadow-xs'
      }`}
    >
      {/* Top Left: Tray toggle button */}
      <button
        onClick={handleTrayToggle}
        title={isInTray ? 'Remove from tray' : 'Add to batch tray'}
        className={`absolute top-2 left-2 w-5 h-5 rounded-full flex items-center justify-center transition-all cursor-pointer ${
          isInTray
            ? 'bg-black dark:bg-white text-white dark:text-black opacity-100'
            : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-black dark:hover:text-white opacity-0 group-hover:opacity-100'
        }`}
      >
        {isInTray ? <Check size={10} strokeWidth={2.5} /> : <Plus size={10} strokeWidth={2} />}
      </button>

      {/* Top Right: Inspect details button */}
      <button
        onClick={handleInspect}
        title="Inspect and copy formats"
        className="absolute top-2 right-2 w-5 h-5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-black dark:hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
      >
        <Copy size={9} strokeWidth={2} />
      </button>

      {/* Vector Icon Display */}
      <div
        className="flex items-center justify-center transition-transform group-hover:scale-105"
        style={{
          width: `${Math.max(settings.size, 28)}px`,
          height: `${Math.max(settings.size, 28)}px`,
          color:
            settings.color === 'currentColor'
              ? theme === 'dark'
                ? '#ffffff'
                : '#000000'
              : settings.color,
        }}
      >
        {copied ? (
          <Check size={22} className="text-emerald-500" strokeWidth={2.5} />
        ) : icon.isCustom && icon.rawSvg ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={settings.size}
            height={settings.size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={settings.strokeWidth}
            strokeLinecap={settings.strokeLinecap}
            strokeLinejoin="round"
            dangerouslySetInnerHTML={{ __html: icon.rawSvg }}
          />
        ) : (
          <IconComponent
            size={settings.size}
            strokeWidth={settings.strokeWidth}
            strokeLinecap={settings.strokeLinecap}
            color={settings.color}
          />
        )}
      </div>

      {/* Label under icon */}
      <span
        className={`mt-2 text-[10px] font-mono tracking-tight text-center truncate max-w-full px-1 transition-colors ${
          copied
            ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
            : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100'
        }`}
      >
        {copied ? 'Copied' : icon.name}
      </span>
    </div>
  );
};
