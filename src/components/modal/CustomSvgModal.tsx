import React, { useState } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { normalizeSvg } from '../../engine/normalizer';
import { X, Sparkles, AlertCircle, Check } from 'lucide-react';

export const CustomSvgModal: React.FC = () => {
  const { isUploadModalOpen, setUploadModalOpen, addCustomIcon, showToast } = useStudioStore();
  const [svgName, setSvgName] = useState('');
  const [rawSvgInput, setRawSvgInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!isUploadModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!rawSvgInput.trim()) {
      setError('Please paste your SVG markup.');
      return;
    }

    const result = normalizeSvg(rawSvgInput);
    if (!result.success) {
      setError(result.error || 'Failed to parse SVG.');
      return;
    }

    const cleanName = (svgName.trim() || 'CustomIcon')
      .replace(/[^a-zA-Z0-9-_]/g, '')
      .replace(/^./, (c) => c.toUpperCase());
    const componentName = `${cleanName}Icon`;

    addCustomIcon({
      id: `custom-${Date.now()}`,
      name: cleanName,
      componentName,
      category: 'custom',
      tags: ['custom', 'imported'],
      isCustom: true,
      rawSvg: result.innerMarkup,
    });

    showToast(`Standardized ${cleanName}`, `<${componentName} size={24} /> ready!`);
    setUploadModalOpen(false);
    setSvgName('');
    setRawSvgInput('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-300 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 text-zinc-100 light:text-zinc-900">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800/80 light:border-zinc-200">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-emerald-400 light:text-emerald-600" />
            <h3 className="text-sm font-bold">Import Custom SVG</h3>
          </div>
          <button
            onClick={() => setUploadModalOpen(false)}
            className="p-1 rounded-lg text-zinc-400 hover:text-zinc-200 light:hover:text-zinc-800 hover:bg-zinc-900 light:hover:bg-zinc-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-400 light:text-zinc-600 mb-1.5">
              Icon Name (PascalCase)
            </label>
            <input
              type="text"
              value={svgName}
              onChange={(e) => setSvgName(e.target.value)}
              placeholder="e.g. LogoBrand or BrandIcon"
              className="w-full bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-300 rounded-xl px-3.5 py-2 text-xs text-zinc-200 light:text-zinc-900 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 light:focus:border-zinc-400 font-mono transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-400 light:text-zinc-600 mb-1.5">
              Paste SVG Code (From Figma, Illustrator, or raw file)
            </label>
            <textarea
              rows={6}
              value={rawSvgInput}
              onChange={(e) => setRawSvgInput(e.target.value)}
              placeholder="<svg viewBox='0 0 24 24' ...> ... </svg>"
              className="w-full bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-300 rounded-xl p-3.5 text-xs text-zinc-200 light:text-zinc-900 placeholder-zinc-500 focus:outline-none focus:border-zinc-700 light:focus:border-zinc-400 font-mono transition-colors resize-none"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">
              <AlertCircle size={14} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setUploadModalOpen(false)}
              className="px-3.5 py-2 rounded-xl text-xs font-medium text-zinc-400 light:text-zinc-600 hover:text-zinc-200 light:hover:text-zinc-900 hover:bg-zinc-900 light:hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs shadow-md transition-colors cursor-pointer"
            >
              <Check size={14} />
              <span>Normalize & Add</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
