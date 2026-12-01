import React, { useEffect } from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { Check, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const toast = useStudioStore((s) => s.toast);
  const clearToast = useStudioStore((s) => s.clearToast);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      clearToast();
    }, 2200);

    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 select-none animate-toast-in">
      <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-[#121212] dark:bg-[#F5F5F5] border border-[#F5F5F5]/15 dark:border-[#121212]/15 shadow-lg text-xs text-[#F5F5F5] dark:text-[#121212]">
        <Check size={13} strokeWidth={2} />
        <div className="flex items-center gap-1.5">
          <span className="font-medium">{toast.title}</span>
          <span className="opacity-65">copied to clipboard</span>
        </div>
        <button
          onClick={clearToast}
          aria-label="Dismiss notification"
          className="opacity-65 hover:opacity-100 transition-opacity ml-1.5 cursor-pointer"
        >
          <X size={12} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
};
