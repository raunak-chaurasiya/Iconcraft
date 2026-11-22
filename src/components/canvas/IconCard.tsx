import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { IconItem } from '../../types';
import { useStudioStore } from '../../store/useStudioStore';
import { generateExportCode } from '../../engine/codegen';
import * as LucideIcons from 'lucide-react';
import { Check, Copy, Eye, Plus, Maximize2 } from 'lucide-react';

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
    // If Shift is pressed, toggle into tray
    if (e.shiftKey) {
      e.preventDefault();
      toggleTrayIcon(icon);
      return;
    }

    // Default action on click: Open detailed inspection modal (like Iconoir)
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
    <motion.div
      onClick={handleClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className={`group relative flex flex-col items-center justify-center p-4 rounded-xl border transition-colors cursor-pointer select-none aspect-square shadow-xs ${
        copied
          ? 'bg-emerald-500/10 border-emerald-500/50 ring-2 ring-emerald-500/20'
          : isInTray
          ? 'bg-zinc-900/90 light:bg-emerald-50/60 border-emerald-500/60 ring-1 ring-emerald-500/40'
          : isSelected
          ? 'bg-zinc-900 light:bg-zinc-100 border-zinc-600 light:border-zinc-400 ring-1 ring-zinc-500/30'
          : 'bg-zinc-900/40 light:bg-white border-zinc-800/80 light:border-zinc-200/90 hover:bg-zinc-900 light:hover:bg-zinc-50 hover:border-zinc-700 light:hover:border-zinc-300'
      }`}
    >
      {/* Top Left: Add to Tray Button */}
      <button
        onClick={handleTrayToggle}
        title={isInTray ? 'Remove from Tray' : 'Add to Collection Tray'}
        className={`absolute top-2 left-2 p-1 rounded-md transition-all cursor-pointer ${
          isInTray
            ? 'bg-emerald-500 text-zinc-950 shadow-sm opacity-100'
            : 'bg-zinc-800/80 light:bg-zinc-200 text-zinc-400 light:text-zinc-600 hover:text-emerald-400 hover:bg-zinc-700 opacity-0 group-hover:opacity-100'
        }`}
      >
        {isInTray ? <Check size={11} strokeWidth={3} /> : <Plus size={11} strokeWidth={2.5} />}
      </button>

      {/* Top Right: Quick Actions on Hover */}
      <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleQuickCopy}
          title="Quick Copy Code"
          className="p-1 rounded bg-zinc-800/90 light:bg-zinc-100 hover:bg-zinc-700 light:hover:bg-zinc-200 text-zinc-400 light:text-zinc-600 hover:text-emerald-400 light:hover:text-emerald-600 border border-zinc-700/60 light:border-zinc-300 transition-colors cursor-pointer"
        >
          <Copy size={10} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setInspectedIcon(icon);
          }}
          title="Inspect Details"
          className="p-1 rounded bg-zinc-800/90 light:bg-zinc-100 hover:bg-zinc-700 light:hover:bg-zinc-200 text-zinc-400 light:text-zinc-600 hover:text-emerald-400 light:hover:text-emerald-600 border border-zinc-700/60 light:border-zinc-300 transition-colors cursor-pointer"
        >
          <Maximize2 size={10} />
        </button>
      </div>

      {/* Custom badge if user uploaded */}
      {icon.isCustom && !isInTray && (
        <div className="absolute bottom-2 left-2">
          <span className="text-[8px] font-mono font-semibold px-1 py-0.2 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            CUSTOM
          </span>
        </div>
      )}

      {/* Render Icon (Lucide or Custom SVG) */}
      <div
        className="flex items-center justify-center transition-transform duration-150 group-hover:scale-110"
        style={{
          width: `${Math.max(settings.size, 32)}px`,
          height: `${Math.max(settings.size, 32)}px`,
          color:
            settings.color === 'currentColor'
              ? theme === 'dark'
                ? '#f4f4f5'
                : '#18181b'
              : settings.color,
        }}
      >
        {copied ? (
          <Check size={28} className="text-emerald-400" />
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

      {/* Icon Name Label */}
      <span
        className={`mt-3 text-[11px] font-mono tracking-tight text-center truncate max-w-full px-1 transition-colors ${
          copied
            ? 'text-emerald-400 font-semibold'
            : 'text-zinc-400 light:text-zinc-600 group-hover:text-zinc-200 light:group-hover:text-zinc-900'
        }`}
      >
        {copied ? 'Copied!' : icon.name}
      </span>
    </motion.div>
  );
};
