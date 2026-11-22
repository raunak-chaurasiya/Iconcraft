import React, { useState } from 'react';
import type { IconItem } from '../../types';
import { useStudioStore } from '../../store/useStudioStore';
import { generateExportCode } from '../../engine/codegen';
import * as LucideIcons from 'lucide-react';
import { Check, Copy, Plus, Maximize2 } from 'lucide-react';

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

  // Dynamic Lucide component resolution
  const IconComponent =
    (LucideIcons[icon.componentName] as React.ElementType) || LucideIcons.HelpCircle;

  const isSelected = selectedIcon?.id === icon.id;
  const isInTray = trayIcons.some((i) => i.id === icon.id);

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
      console.error('Failed to copy', err);
    }
  };

  const handleTrayToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleTrayIcon(icon);
  };

  return (
    <div
      onClick={handleClick}
      className={`group relative flex flex-col items-center justify-center p-4 rounded-xl border transition-colors duration-150 cursor-pointer select-none aspect-square ${
        copied
          ? 'bg-emerald-500/10 border-emerald-500/50'
          : isInTray
          ? 'bg-[#232325] light:bg-[#f4f4f5] border-emerald-500/50'
          : isSelected
          ? 'bg-[#232325] light:bg-[#f4f4f5] border-white/20 light:border-black/20'
          : 'bg-[#19191b] light:bg-[#ffffff] border-white/[0.08] light:border-black/[0.08] hover:bg-[#232325] light:hover:bg-[#f4f4f5] hover:border-white/[0.16] light:hover:border-black/[0.16]'
      }`}
    >
      {/* Top Left: Tray toggle */}
      <button
        onClick={handleTrayToggle}
        title={isInTray ? 'Remove from tray' : 'Add to tray'}
        className={`absolute top-2 left-2 w-6 h-6 rounded flex items-center justify-center transition-colors cursor-pointer ${
          isInTray
            ? 'bg-emerald-500 text-[#0f0f10] opacity-100'
            : 'bg-[#232325] light:bg-[#f4f4f5] text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717] opacity-0 group-hover:opacity-100'
        }`}
      >
        {isInTray ? <Check size={12} strokeWidth={2.5} /> : <Plus size={12} strokeWidth={2} />}
      </button>

      {/* Top Right: Actions on hover */}
      <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleQuickCopy}
          title="Copy code"
          className="w-6 h-6 flex items-center justify-center rounded bg-[#232325] light:bg-[#f4f4f5] text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717] border border-white/[0.06] light:border-black/[0.06] transition-colors cursor-pointer"
        >
          <Copy size={11} strokeWidth={1.5} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setInspectedIcon(icon);
          }}
          title="Inspect"
          className="w-6 h-6 flex items-center justify-center rounded bg-[#232325] light:bg-[#f4f4f5] text-[#85858b] light:text-[#737373] hover:text-[#ededed] light:hover:text-[#171717] border border-white/[0.06] light:border-black/[0.06] transition-colors cursor-pointer"
        >
          <Maximize2 size={11} strokeWidth={1.5} />
        </button>
      </div>

      {/* Custom badge */}
      {icon.isCustom && !isInTray && (
        <div className="absolute bottom-2 left-2">
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#232325] light:bg-[#f4f4f5] text-[#85858b] light:text-[#737373] border border-white/[0.06] light:border-black/[0.06]">
            Custom
          </span>
        </div>
      )}

      {/* Vector Icon */}
      <div
        className="flex items-center justify-center"
        style={{
          width: `${Math.max(settings.size, 32)}px`,
          height: `${Math.max(settings.size, 32)}px`,
          color:
            settings.color === 'currentColor'
              ? theme === 'dark'
                ? '#ededed'
                : '#171717'
              : settings.color,
        }}
      >
        {copied ? (
          <Check size={24} className="text-emerald-500" strokeWidth={2} />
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

      {/* Label */}
      <span
        className={`mt-3 text-[11px] font-mono tracking-tight text-center truncate max-w-full px-1 transition-colors ${
          copied
            ? 'text-emerald-500 font-medium'
            : 'text-[#85858b] light:text-[#737373] group-hover:text-[#ededed] light:group-hover:text-[#171717]'
        }`}
      >
        {copied ? 'Copied' : icon.name}
      </span>
    </div>
  );
};
