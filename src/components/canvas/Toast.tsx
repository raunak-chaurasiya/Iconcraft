import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStudioStore } from '../../store/useStudioStore';
import { Check, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toast, clearToast } = useStudioStore();

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      clearToast();
    }, 2200);

    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 select-none"
        >
          <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-[#19191b]/95 light:bg-[#ffffff]/95 backdrop-blur-md border border-white/[0.08] light:border-black/[0.08] shadow-lg text-xs text-[#ededed] light:text-[#171717]">
            <Check size={13} strokeWidth={2} className="text-emerald-500" />
            <div className="flex items-center gap-1.5">
              <span className="font-medium">{toast.title}</span>
              <span className="text-[#85858b] light:text-[#737373]">copied to clipboard</span>
            </div>
            <button
              onClick={clearToast}
              className="text-[#85858b] hover:text-[#ededed] transition-colors ml-1.5 cursor-pointer"
            >
              <X size={12} strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
