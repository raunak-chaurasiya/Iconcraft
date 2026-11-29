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
      onClick={handleClick}
      className={`group relative flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl sm:rounded-3xl border transition-all duration-150 active:scale-[0.96] cursor-pointer select-none aspect-square shadow-2xs ${copied
        ? 'bg-[#121212]/[0.08] dark:bg-[#F5F5F5]/[0.1] border-[#121212] dark:border-[#F5F5F5] ring-2 ring-[#121212]/15 dark:ring-[#F5F5F5]/15'
        : isInTray
          ? 'bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] border-[#121212]/35 dark:border-[#F5F5F5]/35'
          : isSelected
            ? 'bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border-[#121212] dark:border-[#F5F5F5] ring-1 ring-[#121212]/15 dark:ring-[#F5F5F5]/15'
            : 'bg-[#F5F5F5] dark:bg-[#121212] border-[#121212]/12 dark:border-[#F5F5F5]/14 hover:border-[#121212]/35 dark:hover:border-[#F5F5F5]/35 hover:shadow-xs'
        }`}
    >
      {/* Top Left: Tray toggle button */}
      <button
        onClick={handleTrayToggle}
        title={isInTray ? 'Remove from tray' : 'Add to batch tray'}
        className={`absolute top-2 left-2 w-5 h-5 rounded-full flex items-center justify-center transition-all cursor-pointer ${isInTray
          ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] opacity-100'
          : 'bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] text-[#121212]/55 dark:text-[#F5F5F5]/55 hover:text-[#121212] dark:hover:text-[#F5F5F5] opacity-0 group-hover:opacity-100'
          }`}
      >
        {isInTray ? <Check size={10} strokeWidth={2.5} /> : <Plus size={10} strokeWidth={2} />}
      </button>

      {/* Top Right: Quick copy button */}
      <button
        onClick={handleQuickCopy}
        title="Quick copy snippet"
        className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] text-[#121212]/55 dark:text-[#F5F5F5]/55 hover:text-[#121212] dark:hover:text-[#F5F5F5] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
      >
        {copied ? <Check size={9} strokeWidth={2.5} /> : <Copy size={9} strokeWidth={2} />}
      </button>

      {/* Vector Icon Display */}
      <div
        className="flex items-center justify-center transition-transform group-hover:scale-105"
        style={{
          width: `${Math.max(previewSize, 28)}px`,
          height: `${Math.max(previewSize, 28)}px`,
          color:
            settings.color === 'currentColor'
              ? theme === 'dark'
                ? '#F5F5F5'
                : '#121212'
              : settings.color,
        }}
      >
        {copied ? (
          <Check size={22} className="text-[#121212] dark:text-[#F5F5F5]" strokeWidth={2.5} />
        ) : icon.isCustom && icon.rawSvg ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={previewSize}
            height={previewSize}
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
            size={previewSize}
            strokeWidth={settings.strokeWidth}
            strokeLinecap={settings.strokeLinecap}
            color="currentColor"
          />
        )}
      </div>

      {/* Label under icon */}
      <span
        className={`mt-2 text-[10px] font-mono tracking-tight text-center truncate max-w-full px-1 transition-colors ${copied
          ? 'text-[#121212] dark:text-[#F5F5F5] font-medium'
          : 'text-[#121212]/55 dark:text-[#F5F5F5]/55 group-hover:text-[#121212] dark:group-hover:text-[#F5F5F5]'
          }`}
      >
        {copied ? 'Copied' : icon.name}
      </span>
    </div>
  );
};
