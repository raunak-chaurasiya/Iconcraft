import React, { useState } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { ALL_LUCIDE_ICONS } from '../../engine/catalog';
import * as LucideIcons from 'lucide-react';
import { Check, Copy, Sun, Moon } from 'lucide-react';
import { generateExportCode } from '../../engine/codegen';
import type { IconItem } from '../../types';

interface ContextPreviewProps {
  icon?: IconItem | null;
  compact?: boolean;
}

export const ContextPreview: React.FC<ContextPreviewProps> = ({ icon, compact = false }) => {
  const { selectedIcon, settings, showToast, theme } = useStudioStore();
  const [surfaceOverride, setSurfaceOverride] = useState<'dark' | 'light' | null>(null);
  const [copiedPattern, setCopiedPattern] = useState(false);

  const previewTheme = surfaceOverride ?? theme;

  const currentIcon = icon || selectedIcon || ALL_LUCIDE_ICONS[0];
  const isCustomColor = settings.color !== 'currentColor';
  const customColorProp = isCustomColor ? settings.color : undefined;

  const IconComponent =
    // @ts-expect-error dynamic component access
    (LucideIcons[currentIcon.componentName] as React.ElementType) || LucideIcons.Sparkles;

  const renderIcon = (size: number, useCurrentColorOnly = false) => {
    const strokeColor = !useCurrentColorOnly && customColorProp ? customColorProp : 'currentColor';

    if (currentIcon.isCustom && currentIcon.rawSvg) {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={strokeColor}
          strokeWidth={settings.strokeWidth}
          strokeLinecap={settings.strokeLinecap}
          strokeLinejoin="round"
          dangerouslySetInnerHTML={{ __html: currentIcon.rawSvg }}
        />
      );
    }

    return (
      <IconComponent
        size={size}
        strokeWidth={settings.strokeWidth}
        strokeLinecap={settings.strokeLinecap}
        color={strokeColor}
      />
    );
  };

  const handleCopy = async () => {
    const code = generateExportCode(currentIcon, settings);
    await navigator.clipboard.writeText(code);
    showToast(`Copied ${currentIcon.componentName}`, code);
  };

  const handleCopyButtonPattern = async () => {
    const snippet = `<button className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium">\n  <${currentIcon.componentName} size={${Math.min(settings.size, 20)}} strokeWidth={${settings.strokeWidth}} />\n  <span>${currentIcon.name}</span>\n</button>`;
    await navigator.clipboard.writeText(snippet);
    setCopiedPattern(true);
    setTimeout(() => setCopiedPattern(false), 1400);
    showToast(`Copied ${currentIcon.componentName} UI snippet`, snippet);
  };

  const isDarkSurface = previewTheme === 'dark';
  const surfaceBg = isDarkSurface
    ? 'bg-[#121212] border-[#F5F5F5]/15 text-[#F5F5F5]'
    : 'bg-[#F5F5F5] border-[#121212]/15 text-[#121212]';
  const subtleBox = isDarkSurface
    ? 'bg-[#F5F5F5]/[0.04] border-[#F5F5F5]/12'
    : 'bg-[#121212]/[0.03] border-[#121212]/12';

  return (
    <div className={`${compact ? 'space-y-3' : 'space-y-5'} select-none`}>
      {!compact && (
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#121212]/12 dark:border-[#F5F5F5]/14">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] border border-[#121212]/15 dark:border-[#F5F5F5]/15 flex items-center justify-center text-[#121212] dark:text-[#F5F5F5]">
              {renderIcon(22)}
            </div>
            <div>
              <h4 className="text-xs font-medium text-[#121212] dark:text-[#F5F5F5]">{currentIcon.name}</h4>
              <span className="text-[10px] font-mono text-[#121212]/55 dark:text-[#F5F5F5]/55">
                &lt;{currentIcon.componentName} /&gt;
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#121212] dark:bg-[#F5F5F5] hover:opacity-85 text-[#F5F5F5] dark:text-[#121212] text-xs font-medium transition-opacity cursor-pointer"
            title="Copy component code"
          >
            <Copy size={12} />
            <span>Copy</span>
          </button>
        </div>
      )}

      {/* Surface Theme Toggle & Pattern Copy */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium text-[#121212]/65 dark:text-[#F5F5F5]/65">
          Website Surface
        </span>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#121212]/12 dark:border-[#F5F5F5]/14 rounded-lg p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setSurfaceOverride('light')}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-md transition-all cursor-pointer ${!isDarkSurface
                  ? 'bg-[#F5F5F5] text-[#121212] border border-[#121212]/15 font-medium'
                  : 'text-[#121212]/55 dark:text-[#F5F5F5]/55 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
                }`}
            >
              <Sun size={11} />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => setSurfaceOverride('dark')}
              className={`flex items-center gap-1 px-2 py-0.5 rounded-md transition-all cursor-pointer ${isDarkSurface
                  ? 'bg-[#121212] text-[#F5F5F5] border border-[#F5F5F5]/15 font-medium'
                  : 'text-[#121212]/55 dark:text-[#F5F5F5]/55 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
                }`}
            >
              <Moon size={11} />
              <span>Dark</span>
            </button>
          </div>
        </div>
      </div>

      {/* Real-World Website Mockup Container */}
      <div className={`p-3.5 rounded-xl border transition-colors space-y-3.5 ${surfaceBg}`}>
        {/* 1. Mini Website Navbar */}
        <div className={`flex items-center justify-between px-3 py-2 rounded-lg border ${subtleBox}`}>
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 ${isDarkSurface ? 'bg-[#F5F5F5] text-[#121212]' : 'bg-[#121212] text-[#F5F5F5]'
                }`}
            >
              {renderIcon(13, !isCustomColor)}
            </span>
            <span className="text-[11px] font-medium truncate">acme.app</span>
            <span className="text-[10px] opacity-35">/</span>
            <span className="text-[11px] opacity-60 truncate">{currentIcon.name}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0 text-[10px] opacity-60">
            <span className="hidden sm:inline">Docs</span>
            <span className={`p-1 rounded border ${subtleBox}`}>{renderIcon(13)}</span>
          </div>
        </div>

        {/* 2. Button Pairings */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider opacity-55 font-medium">
              Buttons
            </span>
            <button
              type="button"
              onClick={handleCopyButtonPattern}
              className="inline-flex items-center gap-1 text-[10px] font-mono opacity-65 hover:opacity-100 transition-opacity cursor-pointer"
            >
              {copiedPattern ? <Check size={10} /> : <Copy size={10} />}
              <span>{copiedPattern ? 'Copied JSX' : 'Copy JSX'}</span>
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium ${isDarkSurface ? 'bg-[#F5F5F5] text-[#121212]' : 'bg-[#121212] text-[#F5F5F5]'
                }`}
            >
              {renderIcon(14, !isCustomColor)}
              <span>Primary</span>
            </span>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium border ${isDarkSurface
                  ? 'border-[#F5F5F5]/20 bg-[#F5F5F5]/[0.06]'
                  : 'border-[#121212]/20 bg-[#121212]/[0.04]'
                }`}
            >
              <span>Explore</span>
              {renderIcon(13)}
            </span>

            <span
              className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border ${isDarkSurface
                  ? 'border-[#F5F5F5]/20 bg-[#F5F5F5]/[0.06]'
                  : 'border-[#121212]/20 bg-[#121212]/[0.04]'
                }`}
              aria-hidden="true"
            >
              {renderIcon(15)}
            </span>
          </div>
        </div>

        {/* 3. Command Input / Menu Row */}
        <div className="space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider opacity-55 font-medium">
            Search & Command Row
          </div>
          <div className={`rounded-lg border overflow-hidden ${subtleBox}`}>
            <div
              className={`flex items-center justify-between gap-2 px-3 py-2 border-b text-[11px] ${isDarkSurface ? 'border-[#F5F5F5]/10' : 'border-[#121212]/10'
                }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="opacity-70 shrink-0">{renderIcon(14)}</span>
                <span className="opacity-50 truncate">Search {currentIcon.name} actions...</span>
              </div>
              <kbd
                className={`text-[9px] font-mono px-1.5 py-0.5 rounded border shrink-0 opacity-65 ${isDarkSurface ? 'border-[#F5F5F5]/15' : 'border-[#121212]/15'
                  }`}
              >
                ⌘K
              </kbd>
            </div>
            <div className="flex items-center justify-between px-3 py-2 text-[11px]">
              <div className="flex items-center gap-2">
                {renderIcon(15)}
                <span className="font-medium">{currentIcon.componentName}</span>
              </div>
              <span
                className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-medium ${isDarkSurface ? 'bg-[#F5F5F5] text-[#121212]' : 'bg-[#121212] text-[#F5F5F5]'
                  }`}
              >
                Active
              </span>
            </div>
          </div>
        </div>

        {/* 4. Notification Pill */}
        <div className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-[11px] ${subtleBox}`}>
          <div className="shrink-0">{renderIcon(15)}</div>
          <span className="opacity-80 truncate">
            Rendered at {settings.strokeWidth}px stroke width with {settings.strokeLinecap} caps.
          </span>
        </div>
      </div>

      {/* Optical Size Scale */}
      <div className="space-y-1.5 px-3.5 py-2.5 rounded-xl bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#121212]/12 dark:border-[#F5F5F5]/14">
        <div className="flex items-center justify-between text-[11px] font-medium text-[#121212]/75 dark:text-[#F5F5F5]/75">
          <span>Optical Size Scale</span>
          <span className="text-[10px] font-mono text-[#121212]/50 dark:text-[#F5F5F5]/50">14px – 32px</span>
        </div>
        <div className="flex items-end justify-between pt-1 px-1 text-[#121212] dark:text-[#F5F5F5]">
          {[14, 16, 20, 24, 32].map((sz) => (
            <div key={sz} className="flex flex-col items-center gap-1">
              {renderIcon(sz)}
              <span
                className={`text-[10px] font-mono tabular-nums ${sz === 24
                    ? 'text-[#121212] dark:text-[#F5F5F5] font-medium'
                    : 'text-[#121212]/50 dark:text-[#F5F5F5]/50'
                  }`}
              >
                {sz}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
