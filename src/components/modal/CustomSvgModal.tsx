import React, { useState } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { buildCustomIconNames, normalizeSvg } from '../../engine/normalizer';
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

    const { name: cleanName, componentName } = buildCustomIconNames(svgName);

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
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-[#121212]/70 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#F5F5F5] dark:bg-[#121212] border border-[#121212]/15 dark:border-[#F5F5F5]/18 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 text-[#121212] dark:text-[#F5F5F5]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#121212]/12 dark:border-[#F5F5F5]/14">
          <div className="flex items-center gap-2">
            <Sparkles size={16} />
            <h3 className="text-sm font-medium">Import Custom SVG</h3>
          </div>
          <button
            onClick={() => setUploadModalOpen(false)}
            className="p-1 rounded-lg text-[#121212]/60 dark:text-[#F5F5F5]/60 hover:text-[#121212] dark:hover:text-[#F5F5F5] hover:bg-[#121212]/[0.06] dark:hover:bg-[#F5F5F5]/[0.08] transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#121212]/65 dark:text-[#F5F5F5]/65 mb-1.5">
              Icon Name (PascalCase)
            </label>
            <input
              type="text"
              value={svgName}
              onChange={(e) => setSvgName(e.target.value)}
              placeholder="e.g. LogoBrand or BrandIcon"
              className="w-full bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#121212]/15 dark:border-[#F5F5F5]/15 rounded-xl px-3.5 py-2 text-xs text-[#121212] dark:text-[#F5F5F5] placeholder-[#121212]/40 dark:placeholder-[#F5F5F5]/40 focus:outline-none focus:border-[#121212]/45 dark:focus:border-[#F5F5F5]/45 font-mono transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#121212]/65 dark:text-[#F5F5F5]/65 mb-1.5">
              Paste SVG Code (From Figma, Illustrator, or raw file)
            </label>
            <textarea
              rows={6}
              value={rawSvgInput}
              onChange={(e) => setRawSvgInput(e.target.value)}
              placeholder="<svg viewBox='0 0 24 24' ...> ... </svg>"
              className="w-full bg-[#121212]/[0.04] dark:bg-[#F5F5F5]/[0.06] border border-[#121212]/15 dark:border-[#F5F5F5]/15 rounded-xl p-3.5 text-xs text-[#121212] dark:text-[#F5F5F5] placeholder-[#121212]/40 dark:placeholder-[#F5F5F5]/40 focus:outline-none focus:border-[#121212]/45 dark:focus:border-[#F5F5F5]/45 font-mono transition-colors resize-none"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] border border-[#121212]/20 dark:border-[#F5F5F5]/20 text-[#121212] dark:text-[#F5F5F5] text-xs">
              <AlertCircle size={14} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setUploadModalOpen(false)}
              className="px-3.5 py-2 rounded-xl text-xs font-medium text-[#121212]/65 dark:text-[#F5F5F5]/65 hover:text-[#121212] dark:hover:text-[#F5F5F5] hover:bg-[#121212]/[0.06] dark:hover:bg-[#F5F5F5]/[0.08] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#121212] dark:bg-[#F5F5F5] hover:opacity-85 text-[#F5F5F5] dark:text-[#121212] font-medium text-xs shadow-md transition-opacity cursor-pointer"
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
