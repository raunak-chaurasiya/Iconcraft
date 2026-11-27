import React, { useState } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { ALL_LUCIDE_ICONS } from '../../engine/catalog';
import * as LucideIcons from 'lucide-react';
import { Copy, Sun, Moon } from 'lucide-react';
import { generateExportCode } from '../../engine/codegen';

export const ContextPreview: React.FC = () => {
  const { selectedIcon, settings, showToast } = useStudioStore();
  const [previewTheme, setPreviewTheme] = useState<'dark' | 'light'>('dark');

  // If no icon selected, default to the first one in the library
  const currentIcon = selectedIcon || ALL_LUCIDE_ICONS[0];

  const IconComponent =
    // @ts-expect-error dynamic component access
    (LucideIcons[currentIcon.componentName] as React.ElementType) || LucideIcons.Sparkles;

  const renderIcon = (size: number, extraStroke?: number) => {
    const stroke = extraStroke ?? settings.strokeWidth;
    if (currentIcon.isCustom && currentIcon.rawSvg) {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap={settings.strokeLinecap}
          strokeLinejoin="round"
          dangerouslySetInnerHTML={{ __html: currentIcon.rawSvg }}
        />
      );
    }
    return (
      <IconComponent
        size={size}
        strokeWidth={stroke}
        strokeLinecap={settings.strokeLinecap}
      />
    );
  };

  const handleCopy = async () => {
    const code = generateExportCode(currentIcon, settings);
    await navigator.clipboard.writeText(code);
    showToast(`Copied ${currentIcon.componentName}`, code);
  };

  return (
    <div className="space-y-5 select-none">
      {/* Active Icon Header */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-[#000000]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#000000]/12 dark:border-[#F5F5F5]/14">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#000000]/[0.06] dark:bg-[#F5F5F5]/[0.08] border border-[#000000]/15 dark:border-[#F5F5F5]/15 flex items-center justify-center text-[#000000] dark:text-[#F5F5F5]">
            {renderIcon(22)}
          </div>
          <div>
            <h4 className="text-xs font-medium text-[#000000] dark:text-[#F5F5F5]">{currentIcon.name}</h4>
            <span className="text-[10px] font-mono text-[#000000]/55 dark:text-[#F5F5F5]/55">
              &lt;{currentIcon.componentName} /&gt;
            </span>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#000000] dark:bg-[#F5F5F5] hover:opacity-85 text-[#F5F5F5] dark:text-[#000000] text-xs font-medium transition-opacity cursor-pointer"
          title="Copy component code"
        >
          <Copy size={12} />
          <span>Copy</span>
        </button>
      </div>

      {/* Surface Theme Toggle (Dark vs Light) */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#000000]/65 dark:text-[#F5F5F5]/65">Surface Theme</span>
        <div className="flex items-center bg-[#000000]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#000000]/12 dark:border-[#F5F5F5]/14 rounded-lg p-0.5 text-xs">
          <button
            onClick={() => setPreviewTheme('dark')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${previewTheme === 'dark'
              ? 'bg-[#000000] text-[#F5F5F5] font-medium'
              : 'text-[#000000]/55 dark:text-[#F5F5F5]/55 hover:text-[#000000] dark:hover:text-[#F5F5F5]'
              }`}
          >
            <Moon size={12} />
            <span>Dark</span>
          </button>
          <button
            onClick={() => setPreviewTheme('light')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${previewTheme === 'light'
              ? 'bg-[#F5F5F5] text-[#000000] border border-[#000000]/15 font-medium'
              : 'text-[#000000]/55 dark:text-[#F5F5F5]/55 hover:text-[#000000] dark:hover:text-[#F5F5F5]'
              }`}
          >
            <Sun size={12} />
            <span>Light</span>
          </button>
        </div>
      </div>

      {/* Real-World UI Mockup Container */}
      <div
        className={`p-4 rounded-xl border transition-colors space-y-4 ${previewTheme === 'dark'
          ? 'bg-[#000000] border-[#F5F5F5]/15 text-[#F5F5F5]'
          : 'bg-[#F5F5F5] border-[#000000]/15 text-[#000000]'
          }`}
      >
        {/* 1. Button Mockups */}
        <div className="space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider opacity-60 font-medium">
            Buttons
          </div>
          <div className="flex flex-wrap gap-2">
            {/* Primary Action Button */}
            <button
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium shadow-sm transition-all cursor-pointer ${previewTheme === 'dark'
                ? 'bg-[#F5F5F5] text-[#000000] hover:opacity-85'
                : 'bg-[#000000] text-[#F5F5F5] hover:opacity-85'
                }`}
            >
              {renderIcon(15)}
              <span>Primary Action</span>
            </button>

            {/* Outline Button */}
            <button
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${previewTheme === 'dark'
                ? 'border-[#F5F5F5]/20 bg-[#F5F5F5]/[0.06] text-[#F5F5F5] hover:bg-[#F5F5F5]/12'
                : 'border-[#000000]/20 bg-[#000000]/[0.04] text-[#000000] hover:bg-[#000000]/[0.08]'
                }`}
            >
              <span>Explore</span>
              {renderIcon(14)}
            </button>

            {/* Icon-Only Button */}
            <button
              className={`p-2 rounded-lg border transition-all cursor-pointer ${previewTheme === 'dark'
                ? 'border-[#F5F5F5]/20 bg-[#F5F5F5]/[0.06] text-[#F5F5F5]'
                : 'border-[#000000]/20 bg-[#000000]/[0.04] text-[#000000]'
                }`}
            >
              {renderIcon(16)}
            </button>
          </div>
        </div>

        {/* 2. Input Field Mockup */}
        <div className="space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider opacity-60 font-medium">
            Form Input Field
          </div>
          <div
            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-xs ${previewTheme === 'dark'
              ? 'bg-[#000000] border-[#F5F5F5]/20 text-[#F5F5F5]'
              : 'bg-[#F5F5F5] border-[#000000]/20 text-[#000000]'
              }`}
          >
            <div className="opacity-60">{renderIcon(15)}</div>
            <span className="opacity-45">Filter items or enter query...</span>
          </div>
        </div>

        {/* 3. Navigation Sidebar Item */}
        <div className="space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider opacity-60 font-medium">
            Sidebar Nav Item
          </div>
          <div
            className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium ${previewTheme === 'dark'
              ? 'bg-[#F5F5F5]/[0.08] text-[#F5F5F5] border border-[#F5F5F5]/15'
              : 'bg-[#000000]/[0.06] text-[#000000] border border-[#000000]/15'
              }`}
          >
            <div className="flex items-center gap-2.5">
              <div>{renderIcon(16)}</div>
              <span className="font-medium">{currentIcon.name}</span>
            </div>
            <span
              className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-medium ${previewTheme === 'dark'
                ? 'bg-[#F5F5F5] text-[#000000]'
                : 'bg-[#000000] text-[#F5F5F5]'
                }`}
            >
              Active
            </span>
          </div>
        </div>

        {/* 4. Alert / Notification Card */}
        <div className="space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider opacity-60 font-medium">
            Alert Badge
          </div>
          <div
            className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-xs ${previewTheme === 'dark'
              ? 'bg-[#F5F5F5]/[0.05] border-[#F5F5F5]/20 text-[#F5F5F5]'
              : 'bg-[#000000]/[0.04] border-[#000000]/20 text-[#000000]'
              }`}
          >
            <div className="shrink-0">{renderIcon(16)}</div>
            <span className="text-[11px] leading-tight">
              Action verified. Icon rendered smoothly with current stroke weight.
            </span>
          </div>
        </div>
      </div>

      {/* Size Scale Matrix */}
      <div className="space-y-2 p-3.5 rounded-xl bg-[#000000]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#000000]/12 dark:border-[#F5F5F5]/14">
        <div className="flex items-center justify-between text-xs font-medium text-[#000000]/75 dark:text-[#F5F5F5]/75">
          <span>Optical Size Scale</span>
          <span className="text-[10px] font-mono text-[#000000]/50 dark:text-[#F5F5F5]/50">16px to 48px</span>
        </div>
        <div className="flex items-end justify-between pt-2 px-2 text-[#000000] dark:text-[#F5F5F5]">
          <div className="flex flex-col items-center gap-1.5">
            {renderIcon(16)}
            <span className="text-[10px] font-mono text-[#000000]/50 dark:text-[#F5F5F5]/50">16</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            {renderIcon(20)}
            <span className="text-[10px] font-mono text-[#000000]/50 dark:text-[#F5F5F5]/50">20</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            {renderIcon(24)}
            <span className="text-[10px] font-mono text-[#000000] dark:text-[#F5F5F5] font-medium">24</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            {renderIcon(32)}
            <span className="text-[10px] font-mono text-[#000000]/50 dark:text-[#F5F5F5]/50">32</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            {renderIcon(40)}
            <span className="text-[10px] font-mono text-[#000000]/50 dark:text-[#F5F5F5]/50">40</span>
          </div>
        </div>
      </div>
    </div>
  );
};
