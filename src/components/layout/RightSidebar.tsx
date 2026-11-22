import React from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { Sliders, RotateCcw, CircleDot, Square, Eye } from 'lucide-react';
import { ContextPreview } from '../preview/ContextPreview';

const SIZES = [16, 20, 24, 32, 48];
const COLORS = [
  { label: 'CurrentColor', value: 'currentColor', class: 'bg-transparent border-dashed' },
  { label: 'White', value: '#FFFFFF', class: 'bg-white' },
  { label: 'Zinc', value: '#A1A1AA', class: 'bg-zinc-400' },
  { label: 'Emerald', value: '#10B981', class: 'bg-emerald-500' },
  { label: 'Blue', value: '#3B82F6', class: 'bg-blue-500' },
  { label: 'Violet', value: '#8B5CF6', class: 'bg-violet-500' },
  { label: 'Amber', value: '#F59E0B', class: 'bg-amber-500' },
  { label: 'Rose', value: '#F43F5E', class: 'bg-rose-500' },
];

export const RightSidebar: React.FC = () => {
  const { settings, updateSettings, resetSettings, sidebarTab, setSidebarTab } = useStudioStore();

  return (
    <aside className="w-80 border-l border-zinc-800/80 light:border-zinc-200 bg-zinc-950 light:bg-white flex flex-col h-[calc(100vh-3.5rem)] select-none shrink-0 overflow-y-auto p-4 space-y-5 transition-colors">
      {/* Top Tab Switcher */}
      <div className="flex items-center p-1 rounded-xl bg-zinc-900 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200">
        <button
          onClick={() => setSidebarTab('controls')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            sidebarTab === 'controls'
              ? 'bg-zinc-800 light:bg-white text-zinc-100 light:text-zinc-900 shadow-sm'
              : 'text-zinc-500 light:text-zinc-600 hover:text-zinc-300 light:hover:text-zinc-900'
          }`}
        >
          <Sliders size={13} />
          <span>Controls</span>
        </button>
        <button
          onClick={() => setSidebarTab('preview')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            sidebarTab === 'preview'
              ? 'bg-zinc-800 light:bg-white text-emerald-400 light:text-emerald-600 shadow-sm'
              : 'text-zinc-500 light:text-zinc-600 hover:text-zinc-300 light:hover:text-zinc-900'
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
          <div className="flex items-center justify-between pb-2 border-b border-zinc-800/80 light:border-zinc-200">
            <span className="text-xs font-semibold text-zinc-300 light:text-zinc-800">Live Customizer</span>
            <button
              onClick={resetSettings}
              title="Reset to defaults"
              className="flex items-center gap-1 text-[11px] text-zinc-500 light:text-zinc-600 hover:text-zinc-300 light:hover:text-zinc-900 transition-colors cursor-pointer"
            >
              <RotateCcw size={11} />
              <span>Reset</span>
            </button>
          </div>

          {/* Stroke Width */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400 light:text-zinc-600 font-medium">Stroke Width</span>
              <span className="font-mono text-zinc-200 light:text-zinc-800 bg-zinc-900 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 px-1.5 py-0.5 rounded text-[11px]">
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
              className="w-full accent-emerald-500 bg-zinc-800 light:bg-zinc-200 h-1.5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-zinc-500 font-mono">
              <span>0.5px</span>
              <span>1.5px</span>
              <span>3.0px</span>
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-400 light:text-zinc-600 font-medium">Icon Size</span>
              <span className="font-mono text-zinc-200 light:text-zinc-800 bg-zinc-900 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 px-1.5 py-0.5 rounded text-[11px]">
                {settings.size}px
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() => updateSettings({ size })}
                  className={`py-1.5 rounded-lg text-xs font-mono font-medium border transition-colors cursor-pointer ${
                    settings.size === size
                      ? 'bg-zinc-800 light:bg-zinc-900 text-zinc-100 border-zinc-700 light:border-zinc-900 shadow-sm'
                      : 'bg-zinc-900/60 light:bg-zinc-50 border-zinc-800 light:border-zinc-200 text-zinc-400 light:text-zinc-600 hover:text-zinc-200'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Stroke Linecap */}
          <div className="space-y-2.5">
            <span className="text-xs text-zinc-400 light:text-zinc-600 font-medium">Line Cap Style</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => updateSettings({ strokeLinecap: 'round' })}
                className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  settings.strokeLinecap === 'round'
                    ? 'bg-zinc-800 light:bg-zinc-900 text-zinc-100 border-zinc-700 light:border-zinc-900'
                    : 'bg-zinc-900/60 light:bg-zinc-50 border-zinc-800 light:border-zinc-200 text-zinc-400 light:text-zinc-600 hover:text-zinc-200'
                }`}
              >
                <CircleDot size={14} />
                <span>Round</span>
              </button>
              <button
                onClick={() => updateSettings({ strokeLinecap: 'square' })}
                className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  settings.strokeLinecap === 'square'
                    ? 'bg-zinc-800 light:bg-zinc-900 text-zinc-100 border-zinc-700 light:border-zinc-900'
                    : 'bg-zinc-900/60 light:bg-zinc-50 border-zinc-800 light:border-zinc-200 text-zinc-400 light:text-zinc-600 hover:text-zinc-200'
                }`}
              >
                <Square size={14} />
                <span>Square</span>
              </button>
            </div>
          </div>

          {/* Color Palette */}
          <div className="space-y-2.5">
            <span className="text-xs text-zinc-400 light:text-zinc-600 font-medium">Color Presets</span>
            <div className="grid grid-cols-4 gap-2">
              {COLORS.map((col) => (
                <button
                  key={col.label}
                  onClick={() => updateSettings({ color: col.value })}
                  title={col.label}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-lg border transition-all cursor-pointer ${
                    settings.color === col.value
                      ? 'border-emerald-500/80 bg-zinc-900 light:bg-zinc-100 ring-1 ring-emerald-500/40'
                      : 'border-zinc-800/80 light:border-zinc-200 bg-zinc-900/40 light:bg-zinc-50 hover:border-zinc-700'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full border border-zinc-700/50 ${col.class}`} />
                  <span className="text-[10px] text-zinc-400 light:text-zinc-600 truncate max-w-full">
                    {col.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
