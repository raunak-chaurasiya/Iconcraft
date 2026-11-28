import React, { useState, useEffect } from 'react';
import { UploadCloud, Sparkles } from 'lucide-react';
import { buildCustomIconNames, MAX_SVG_BYTES, normalizeSvg } from '../../engine/normalizer';
import { useStudioStore } from '../../store/useStudioStore';

export const DropZone: React.FC = () => {
  const { addCustomIcon, showToast } = useStudioStore();
  const [isWindowDragging, setIsWindowDragging] = useState(false);

  useEffect(() => {
    let dragCounter = 0;

    const handleDragEnter = (e: DragEvent) => {
      e.preventDefault();
      dragCounter++;
      if (e.dataTransfer?.types.includes('Files')) {
        setIsWindowDragging(true);
      }
    };

    const handleDragLeave = (e: DragEvent) => {
      e.preventDefault();
      dragCounter--;
      if (dragCounter === 0) {
        setIsWindowDragging(false);
      }
    };

    const handleDragOver = (e: DragEvent) => {
      e.preventDefault();
    };

    const handleDrop = (e: DragEvent) => {
      e.preventDefault();
      dragCounter = 0;
      setIsWindowDragging(false);

      if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
        processFiles(e.dataTransfer.files);
      }
    };

    window.addEventListener('dragenter', handleDragEnter);
    window.addEventListener('dragleave', handleDragLeave);
    window.addEventListener('dragover', handleDragOver);
    window.addEventListener('drop', handleDrop);

    return () => {
      window.removeEventListener('dragenter', handleDragEnter);
      window.removeEventListener('dragleave', handleDragLeave);
      window.removeEventListener('dragover', handleDragOver);
      window.removeEventListener('drop', handleDrop);
    };
  }, []);

  const processFiles = (files: FileList) => {
    Array.from(files).forEach((file) => {
      if (file.name.endsWith('.svg') || file.type.includes('svg')) {
        if (file.size > MAX_SVG_BYTES) {
          showToast('SVG Rejected', `${file.name} exceeds the 50KB safety limit.`);
          return;
        }
        const reader = new FileReader();
        reader.onload = (event) => {
          const content = event.target?.result as string;
          if (content) {
            handleRawSvg(content, file.name.replace(/\.svg$/i, ''));
          }
        };
        reader.readAsText(file);
      }
    });
  };

  const handleRawSvg = (rawContent: string, nameProposal: string) => {
    const result = normalizeSvg(rawContent);
    if (!result.success) {
      showToast('Invalid SVG', result.error || 'Failed to normalize SVG.');
      return;
    }

    const { name: cleanName, componentName } = buildCustomIconNames(nameProposal);

    addCustomIcon({
      id: `custom-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: cleanName,
      componentName,
      category: 'custom',
      tags: ['custom', 'uploaded'],
      isCustom: true,
      rawSvg: result.innerMarkup,
    });

    showToast(`Standardized ${cleanName}`, `<${componentName} size={24} /> ready to use!`);
  };

  return (
    <>
      {/* Full Window Drag Overlay */}
      {isWindowDragging && (
        <div className="fixed inset-0 z-50 bg-[#F5F5F5]/85 dark:bg-[#121212]/85 backdrop-blur-md border-4 border-dashed border-[#121212]/70 dark:border-[#F5F5F5]/70 flex flex-col items-center justify-center pointer-events-none animate-in fade-in-50 duration-150">
          <div className="p-6 rounded-2xl bg-[#F5F5F5] dark:bg-[#121212] border border-[#121212]/20 dark:border-[#F5F5F5]/20 flex flex-col items-center shadow-2xl">
            <UploadCloud size={48} className="text-[#121212] dark:text-[#F5F5F5] animate-bounce" />
            <h3 className="mt-3 text-lg font-medium text-[#121212] dark:text-[#F5F5F5]">Drop SVG files here</h3>
            <p className="mt-1 text-xs text-[#121212]/60 dark:text-[#F5F5F5]/60">
              Sanitizes, normalizes viewBox, and converts into 1-click React icons
            </p>
          </div>
        </div>
      )}

      {/* Top Banner Dropzone in Canvas */}
      <div className="mb-4">
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files) {
              processFiles(e.dataTransfer.files);
            }
          }}
          className="flex items-center justify-between p-3 rounded-xl border border-dashed border-[#121212]/20 dark:border-[#F5F5F5]/20 bg-[#121212]/[0.02] dark:bg-[#F5F5F5]/[0.03] hover:bg-[#121212]/[0.05] dark:hover:bg-[#F5F5F5]/[0.06] hover:border-[#121212]/40 dark:hover:border-[#F5F5F5]/40 transition-all cursor-pointer group"
        >
          <input
            type="file"
            accept=".svg"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files) {
                processFiles(e.target.files);
              }
            }}
          />
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] text-[#121212]/65 dark:text-[#F5F5F5]/65 group-hover:text-[#121212] dark:group-hover:text-[#F5F5F5] transition-colors">
              <UploadCloud size={16} />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#121212] dark:text-[#F5F5F5]">
                <span>Drag & drop any SVG from Figma or desktop</span>
                <Sparkles size={12} />
              </div>
              <p className="text-[11px] text-[#121212]/55 dark:text-[#F5F5F5]/55">
                Strips junk attributes, standardizes viewBox to 0 0 24 24, and injects currentColor.
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-block px-2.5 py-1 text-[11px] font-mono font-medium rounded-md bg-[#121212]/[0.06] dark:bg-[#F5F5F5]/[0.08] text-[#121212] dark:text-[#F5F5F5] border border-[#121212]/12 dark:border-[#F5F5F5]/14">
            Browse files
          </span>
        </label>
      </div>
    </>
  );
};
