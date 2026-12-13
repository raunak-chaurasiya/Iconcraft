import React from 'react';
import { useStudioStore } from '../../store/useStudioStore';
import { useTranslation } from '../../i18n';

export const ConsentBanner: React.FC = () => {
  const analyticsConsent = useStudioStore((s) => s.analyticsConsent);
  const setAnalyticsConsent = useStudioStore((s) => s.setAnalyticsConsent);
  const { t } = useTranslation();

  if (analyticsConsent !== 'unset') return null;

  return (
    <aside
      aria-label="Analytics consent"
      className="fixed bottom-20 sm:bottom-5 right-4 z-40 max-w-sm rounded-xl border border-border bg-card/95 backdrop-blur-md p-3.5 shadow-lg text-card-foreground"
    >
      <p className="text-xs text-foreground/80 leading-relaxed">{t('consent.message')}</p>
      <div className="mt-2.5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setAnalyticsConsent('denied')}
          className="h-7 px-3 rounded-lg border border-border text-[11px] font-medium text-foreground/70 hover:text-foreground cursor-pointer"
        >
          {t('consent.decline')}
        </button>
        <button
          type="button"
          onClick={() => setAnalyticsConsent('granted')}
          className="h-7 px-3 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-85 cursor-pointer"
        >
          {t('consent.accept')}
        </button>
      </div>
    </aside>
  );
};
