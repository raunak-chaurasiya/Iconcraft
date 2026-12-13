import React, { useCallback, useRef } from 'react';
import { Keyboard, X } from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useTranslation } from '../../i18n';

const SHORTCUTS = [
  { keys: ['⌘', 'K'], alt: 'Ctrl + K', description: 'Focus icon search' },
  { keys: ['Shift', 'Click'], description: 'Add or remove icon in batch tray' },
  { keys: ['?'], description: 'Open or close keyboard shortcuts' },
  { keys: ['Esc'], description: 'Close active dialog or blur search' },
];

export const ShortcutsModal: React.FC = () => {
  const isShortcutsOpen = useStudioStore((s) => s.isShortcutsOpen);
  const setShortcutsOpen = useStudioStore((s) => s.setShortcutsOpen);
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    setShortcutsOpen(false);
  }, [setShortcutsOpen]);

  useFocusTrap(isShortcutsOpen, dialogRef, handleClose);

  if (!isShortcutsOpen) return null;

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
        aria-labelledby="shortcuts-modal-title"
        tabIndex={-1}
        className="w-full max-w-md rounded-2xl bg-card border border-border shadow-2xl overflow-hidden text-card-foreground focus:outline-none"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Keyboard size={16} />
            <h3 id="shortcuts-modal-title" className="text-sm font-medium">
              {t('shortcuts.title')}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t('shortcuts.close')}
            className="p-1 rounded-lg text-foreground/60 hover:text-foreground hover:bg-foreground/[0.06] transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-5 space-y-3">
          <p className="text-xs text-foreground/60">{t('shortcuts.subtitle')}</p>
          <ul className="divide-y divide-border rounded-xl border border-border overflow-hidden">
            {SHORTCUTS.map((item) => (
              <li
                key={item.description}
                className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs bg-foreground/[0.02]"
              >
                <span className="text-foreground/80">{item.description}</span>
                <div className="flex items-center gap-1 shrink-0">
                  {item.keys.map((key) => (
                    <kbd
                      key={key}
                      className="px-1.5 py-0.5 text-[10px] font-mono bg-background border border-border rounded shadow-2xs"
                    >
                      {key}
                    </kbd>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
