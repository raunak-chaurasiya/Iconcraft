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
    }, 2400);

    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 15, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 select-none"
        >
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-zinc-900/95 light:bg-white/95 backdrop-blur-md border border-zinc-700/80 light:border-zinc-300 shadow-2xl text-xs text-zinc-100 light:text-zinc-900">
            <div className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 light:text-emerald-600">
              <Check size={13} />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">{toast.title}</span>
              <span className="text-zinc-500 light:text-zinc-500 font-mono">copied to clipboard</span>
            </div>
            <button
              onClick={clearToast}
              className="text-zinc-500 hover:text-zinc-300 light:hover:text-zinc-700 transition-colors ml-2 cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
