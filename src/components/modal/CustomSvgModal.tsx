import React, { useCallback, useMemo, useRef, useState } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { MAX_SVG_BYTES, buildCustomIconNames, normalizeSvg } from '../../engine/normalizer';
import { VectorIcon } from '../ui/VectorIcon';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import type { CustomIconItem } from '../../types';
import { X, Sparkles, AlertCircle, Check, Upload } from 'lucide-react';

interface StagedSvgFile {
  id: string;
  fileName: string;
  name: string;
  componentName: string;
  innerMarkup: string;
  bytes: number;
  fillMode: 'outline' | 'filled';
}

function getUtf8ByteLength(text: string): number {
  return typeof TextEncoder !== 'undefined'
    ? new TextEncoder().encode(text).byteLength
    : text.length;
}

export const CustomSvgModal: React.FC = () => {
  const {
    isUploadModalOpen,
    setUploadModalOpen,
    addCustomIcon,
    addCustomIcons,
    showToast,
  } = useStudioStore();
  const [svgName, setSvgName] = useState('');
  const [rawSvgInput, setRawSvgInput] = useState('');
  const [stagedFiles, setStagedFiles] = useState<StagedSvgFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const resetForm = useCallback(() => {
    setSvgName('');
    setRawSvgInput('');
    setStagedFiles([]);
    setIsDragging(false);
    setError(null);
  }, []);

  const handleClose = useCallback(() => {
    setUploadModalOpen(false);
    resetForm();
  }, [setUploadModalOpen, resetForm]);

  useFocusTrap(isUploadModalOpen, dialogRef, handleClose);

  const inputBytes = useMemo(() => getUtf8ByteLength(rawSvgInput), [rawSvgInput]);
  const livePreview = useMemo(() => {
    if (!rawSvgInput.trim()) return null;
    const result = normalizeSvg(rawSvgInput);
    if (!result.success) {
      return { valid: false as const, error: result.error || 'Invalid SVG markup.' };
    }
    const { name, componentName } = buildCustomIconNames(svgName || 'Preview');
    const previewIcon: CustomIconItem = {
      id: 'preview-custom-svg',
      name,
      componentName,
      category: 'custom',
      tags: ['custom'],
      isCustom: true,
      rawSvg: result.innerMarkup,
      fillMode: result.fillMode,
    };
    return { valid: true as const, icon: previewIcon };
  }, [rawSvgInput, svgName]);

  if (!isUploadModalOpen) return null;

  const processFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;
    setError(null);

    const errors: string[] = [];
    const parsedBatch: StagedSvgFile[] = [];

    for (let i = 0; i < fileArray.length; i += 1) {
      const file = fileArray[i];
      const isSvgFile =
        file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg');
      if (!isSvgFile) {
        errors.push(`${file.name}: only .svg files are supported.`);
        continue;
      }

      if (file.size > MAX_SVG_BYTES) {
        errors.push(
          `${file.name}: ${(file.size / 1024).toFixed(1)}KB exceeds the 50KB limit.`
        );
        continue;
      }

      const text = await file.text();
      const result = normalizeSvg(text);
      if (!result.success) {
        errors.push(`${file.name}: ${result.error || 'failed to parse SVG.'}`);
        continue;
      }

      const stem = file.name.replace(/\.svg$/i, '');
      const { name, componentName } = buildCustomIconNames(stem);
      parsedBatch.push({
        id: `custom-${Date.now()}-${i}`,
        fileName: file.name,
        name,
        componentName,
        innerMarkup: result.innerMarkup,
        bytes: getUtf8ByteLength(text),
        fillMode: result.fillMode,
      });
    }

    if (fileArray.length === 1 && parsedBatch.length === 1 && errors.length === 0) {
      // Single file upload populates editor & live preview for optional renaming
      const single = parsedBatch[0];
      const text = await fileArray[0].text();
      setSvgName((prev) => prev || single.name);
      setRawSvgInput(text);
      setStagedFiles([]);
    } else {
      if (parsedBatch.length > 0) {
        setStagedFiles((prev) => [...prev, ...parsedBatch]);
      }
      if (errors.length > 0) {
        setError(errors.join(' '));
      }
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      void processFiles(e.dataTransfer.files);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (stagedFiles.length > 0) {
      const newIcons: CustomIconItem[] = stagedFiles.map((file) => ({
        id: file.id,
        name: file.name,
        componentName: file.componentName,
        category: 'custom',
        tags: ['custom', 'imported'],
        isCustom: true,
        rawSvg: file.innerMarkup,
        fillMode: file.fillMode,
      }));
      addCustomIcons(newIcons);
      showToast(
        `Added ${newIcons.length} custom icon${newIcons.length > 1 ? 's' : ''}`,
        newIcons.map((i) => `<${i.componentName} size={24} />`).join(' ')
      );
      handleClose();
      return;
    }

    if (!rawSvgInput.trim()) {
      setError('Please paste SVG markup or drop .svg files.');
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
      fillMode: result.fillMode,
    });

    showToast(`Standardized ${cleanName}`, `<${componentName} size={24} /> ready!`);
    handleClose();
  };

  const removeStagedFile = (id: string) => {
    setStagedFiles((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-svg-modal-title"
        tabIndex={-1}
        className="w-full max-w-lg rounded-2xl bg-card border border-border shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 text-card-foreground focus:outline-none max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles size={16} />
            <h3 id="custom-svg-modal-title" className="text-sm font-medium">
              Import Custom SVG
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="p-1 rounded-lg text-foreground/60 hover:text-foreground hover:bg-foreground/[0.06] transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
          {/* Drag-Drop & Multi-File Picker */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`rounded-xl border border-dashed p-3.5 text-center transition-colors ${
              isDragging
                ? 'border-primary bg-foreground/[0.06]'
                : 'border-border bg-foreground/[0.02]'
            }`}
          >
            <input
              ref={fileInputRef}
              id="custom-svg-file-input"
              type="file"
              accept=".svg,image/svg+xml"
              multiple
              onChange={(e) => {
                if (e.target.files) {
                  void processFiles(e.target.files);
                  e.target.value = '';
                }
              }}
              className="sr-only"
            />
            <div className="flex flex-col items-center gap-1.5">
              <Upload size={16} className="text-foreground/60" />
              <p className="text-xs text-foreground/75">
                Drag and drop <span className="font-mono">.svg</span> files here, or{' '}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="underline font-medium text-foreground hover:opacity-80 cursor-pointer"
                >
                  browse files
                </button>
              </p>
              <span className="text-[10px] font-mono text-foreground/50">
                Single or batch upload • Max {(MAX_SVG_BYTES / 1000).toFixed(0)}KB per SVG
              </span>
            </div>
          </div>

          {stagedFiles.length > 0 ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-foreground/70">
                <span className="font-medium">Batch queue ({stagedFiles.length} ready)</span>
                <button
                  type="button"
                  onClick={() => setStagedFiles([])}
                  className="text-[11px] text-foreground/55 hover:text-foreground cursor-pointer"
                >
                  Clear batch
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-44 overflow-y-auto pr-1">
                {stagedFiles.map((item) => (
                  <div
                    key={item.id}
                    className="relative flex items-center gap-2 p-2 rounded-lg border border-border bg-foreground/[0.03]"
                  >
                    <div className="w-7 h-7 rounded bg-background border border-border flex items-center justify-center shrink-0">
                      <VectorIcon
                        icon={{
                          id: item.id,
                          name: item.name,
                          componentName: item.componentName,
                          category: 'custom',
                          tags: [],
                          isCustom: true,
                          rawSvg: item.innerMarkup,
                          fillMode: item.fillMode,
                        }}
                        size={16}
                        strokeWidth={2}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-mono truncate">{item.componentName}</div>
                      <div className="text-[10px] text-foreground/50">
                        {(item.bytes / 1024).toFixed(1)}KB
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeStagedFile(item.id)}
                      aria-label={`Remove ${item.fileName}`}
                      className="p-0.5 rounded text-foreground/50 hover:text-foreground cursor-pointer"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div>
                <label
                  htmlFor="custom-svg-name"
                  className="block text-xs font-medium text-foreground/65 mb-1.5"
                >
                  Icon Name (PascalCase)
                </label>
                <input
                  id="custom-svg-name"
                  type="text"
                  value={svgName}
                  onChange={(e) => setSvgName(e.target.value)}
                  placeholder="e.g. LogoBrand or BrandIcon"
                  className="w-full bg-foreground/[0.04] border border-border rounded-xl px-3.5 py-2 text-xs text-foreground placeholder-foreground/40 focus:outline-none focus:border-foreground/45 font-mono transition-colors"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="custom-svg-markup"
                    className="block text-xs font-medium text-foreground/65"
                  >
                    Paste SVG Code (From Figma, Illustrator, or raw file)
                  </label>
                  {rawSvgInput.length > 0 && (
                    <span
                      className={`text-[10px] font-mono tabular-nums ${
                        inputBytes > MAX_SVG_BYTES ? 'text-destructive' : 'text-foreground/50'
                      }`}
                    >
                      {(inputBytes / 1024).toFixed(1)}KB / 50KB
                    </span>
                  )}
                </div>
                <textarea
                  id="custom-svg-markup"
                  rows={5}
                  value={rawSvgInput}
                  onChange={(e) => setRawSvgInput(e.target.value)}
                  placeholder="<svg viewBox='0 0 24 24' ...> ... </svg>"
                  className="w-full bg-foreground/[0.04] border border-border rounded-xl p-3.5 text-xs text-foreground placeholder-foreground/40 focus:outline-none focus:border-foreground/45 font-mono transition-colors resize-none"
                />
              </div>

              {livePreview && livePreview.valid && (
                <div className="flex items-center gap-3 p-3 rounded-xl border border-border bg-foreground/[0.025]">
                  <div className="w-11 h-11 rounded-lg bg-background border border-border flex items-center justify-center shrink-0">
                    <VectorIcon icon={livePreview.icon} size={24} strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-foreground">
                      Live normalized preview
                    </div>
                    <div className="text-[11px] font-mono text-foreground/55 truncate">
                      &lt;{livePreview.icon.componentName} viewBox=&quot;0 0 24 24&quot; /&gt;
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {(error || (livePreview && !livePreview.valid)) && (
            <div
              role="alert"
              className="flex items-center gap-2 p-2.5 rounded-lg bg-foreground/[0.06] border border-foreground/20 text-foreground text-xs"
            >
              <AlertCircle size={14} className="shrink-0" />
              <span>{error || (livePreview && !livePreview.valid ? livePreview.error : '')}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-3.5 py-2 rounded-xl text-xs font-medium text-foreground/65 hover:text-foreground hover:bg-foreground/[0.06] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:opacity-85 text-primary-foreground font-medium text-xs shadow-md transition-opacity cursor-pointer"
            >
              <Check size={14} />
              <span>
                {stagedFiles.length > 0
                  ? `Normalize & Add ${stagedFiles.length}`
                  : 'Normalize & Add'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
