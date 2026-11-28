import React from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { Sliders, RotateCcw, CircleDot, Square, Eye } from 'lucide-react';
import { ContextPreview } from '../preview/ContextPreview';

const SIZES = [16, 20, 24, 32, 48];
const COLORS = [
  { label: 'Current', value: 'currentColor', class: 'bg-transparent border-dashed' },
  { label: 'Black', value: '#121212', class: 'bg-[#121212]' },
  { label: 'Off White', value: '#F5F5F5', class: 'bg-[#F5F5F5]' },
];

export const RightSidebar: React.FC = () => {
  const { settings, updateSettings, resetSettings, sidebarTab, setSidebarTab } = useStudioStore();

  return (
    <aside className="w-80 border-l border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#F5F5F5] dark:bg-[#121212] flex flex-col h-[calc(100vh-3.5rem)] select-none shrink-0 overflow-y-auto p-4 space-y-5 transition-colors">
      {/* Top Tab Switcher */}
      <div className="flex items-center p-1 rounded-xl bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.06] border border-[#121212]/12 dark:border-[#F5F5F5]/14">
        <button
          onClick={() => setSidebarTab('controls')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${sidebarTab === 'controls'
            ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] shadow-sm'
            : 'text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
            }`}
        >
          <Sliders size={13} />
          <span>Controls</span>
        </button>
        <button
          onClick={() => setSidebarTab('preview')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${sidebarTab === 'preview'
            ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] shadow-sm'
            : 'text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
            }`}
        >
          <Eye size={13} />
          <span>In-UI Preview</span>
        </button>
      </div>

      {sidebarTab === 'preview' ? (
        <ContextPreview />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-2 border-b border-[#121212]/12 dark:border-[#F5F5F5]/14">
            <span className="text-xs font-medium text-[#121212] dark:text-[#F5F5F5]">Live Customizer</span>
            <button
              onClick={resetSettings}
              title="Reset to defaults"
              className="flex items-center gap-1 text-[11px] text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              <RotateCcw size={11} />
              <span>Reset</span>
            </button>
          </div>

          {/* Stroke Width */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#121212]/65 dark:text-[#F5F5F5]/65 font-medium">Stroke Width</span>
              <span className="font-mono text-[#121212] dark:text-[#F5F5F5] bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] border border-[#121212]/12 dark:border-[#F5F5F5]/14 px-1.5 py-0.5 rounded text-[11px]">
                {settings.strokeWidth}px
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.25"
              value={settings.strokeWidth}
              onChange={(e) => updateSettings({ strokeWidth: parseFloat(e.target.value) })}
              className="w-full accent-[#121212] dark:accent-[#F5F5F5] bg-[#121212]/15 dark:bg-[#F5F5F5]/15 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#121212]/50 dark:text-[#F5F5F5]/50 font-mono">
              <span>0.5px</span>
              <span>1.5px</span>
              <span>3.0px</span>
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#121212]/65 dark:text-[#F5F5F5]/65 font-medium">Icon Size</span>
              <span className="font-mono text-[#121212] dark:text-[#F5F5F5] bg-[#121212]/[0.05] dark:bg-[#F5F5F5]/[0.08] border border-[#121212]/12 dark:border-[#F5F5F5]/14 px-1.5 py-0.5 rounded text-[11px]">
                {settings.size}px
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() => updateSettings({ size })}
                  className={`py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors cursor-pointer ${settings.size === size
                    ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] border-[#121212] dark:border-[#F5F5F5] shadow-sm'
                    : 'bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212]/65 dark:text-[#F5F5F5]/65 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Stroke Linecap */}
          <div className="space-y-2.5">
            <span className="text-xs text-[#121212]/65 dark:text-[#F5F5F5]/65 font-medium">Line Cap Style</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => updateSettings({ strokeLinecap: 'round' })}
                className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${settings.strokeLinecap === 'round'
                  ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] border-[#121212] dark:border-[#F5F5F5]'
                  : 'bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212]/65 dark:text-[#F5F5F5]/65 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
                  }`}
              >
                <CircleDot size={14} />
                <span>Round</span>
              </button>
              <button
                onClick={() => updateSettings({ strokeLinecap: 'square' })}
                className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${settings.strokeLinecap === 'square'
                  ? 'bg-[#121212] dark:bg-[#F5F5F5] text-[#F5F5F5] dark:text-[#121212] border-[#121212] dark:border-[#F5F5F5]'
                  : 'bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border-[#121212]/12 dark:border-[#F5F5F5]/14 text-[#121212]/65 dark:text-[#F5F5F5]/65 hover:text-[#121212] dark:hover:text-[#F5F5F5]'
                  }`}
              >
                <Square size={14} />
                <span>Square</span>
              </button>
            </div>
          </div>

          {/* Color Palette */}
          <div className="space-y-2.5">
            <span className="text-xs text-[#121212]/65 dark:text-[#F5F5F5]/65 font-medium">Color Presets</span>
            <div className="grid grid-cols-3 gap-2">
              {COLORS.map((col) => (
                <button
                  key={col.label}
                  onClick={() => updateSettings({ color: col.value })}
                  title={col.label}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-all cursor-pointer ${settings.color === col.value
                    ? 'border-[#121212] dark:border-[#F5F5F5] bg-[#121212]/[0.08] dark:bg-[#F5F5F5]/[0.1] ring-1 ring-[#121212]/20 dark:ring-[#F5F5F5]/20'
                    : 'border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.05] hover:border-[#121212]/30 dark:hover:border-[#F5F5F5]/30'
                    }`}
                >
                  <span className={`w-4 h-4 rounded-full border border-[#121212]/25 dark:border-[#F5F5F5]/30 ${col.class}`} />
                  <span className="text-[10px] text-[#121212]/70 dark:text-[#F5F5F5]/70 truncate max-w-full">
                    {col.label}
                  </span>
                </button>
              ))}
            </div>
            <label className="flex items-center justify-between px-2.5 py-1.5 rounded-lg border border-[#121212]/12 dark:border-[#F5F5F5]/14 bg-[#121212]/[0.03] dark:bg-[#F5F5F5]/[0.05] text-xs cursor-pointer">
              <span className="text-[#121212]/70 dark:text-[#F5F5F5]/70">Custom Color</span>
              <input
                type="color"
                value={settings.color === 'currentColor' ? '#121212' : settings.color}
                onChange={(e) => updateSettings({ color: e.target.value })}
                className="w-5 h-5 rounded border-0 bg-transparent p-0 cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}
    </aside>
  );
};
