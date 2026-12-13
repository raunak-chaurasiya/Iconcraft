import { useStudioStore } from '../store/useStudioStore';

export const en = {
  'nav.icons': 'Icons',
  'nav.docs': 'Docs',
  'nav.releases': 'Releases',
  'nav.faq': 'FAQ',
  'nav.contribute': 'Contribute',
  'nav.shortcuts': 'Keyboard shortcuts',
  'catalog.title': 'Icon Catalog',
  'catalog.subtitle': 'Click any icon to edit size, stroke, color, or copy code',
  'catalog.searchPlaceholder': 'Search 2,000+ icons...',
  'catalog.all': 'All',
  'catalog.loadMore': 'Load more ({count} remaining)',
  'catalog.loading': 'Loading icons...',
  'consent.message': 'Allow anonymous usage analytics to help improve Iconcraft?',
  'consent.accept': 'Accept',
  'consent.decline': 'Decline',
  'shortcuts.title': 'Keyboard Shortcuts',
  'shortcuts.subtitle': 'Navigate the studio faster without leaving your keyboard.',
  'shortcuts.close': 'Close shortcuts dialog',
} as const;

export type TranslationKey = keyof typeof en;
export type Locale = 'en';

const DICTIONARIES: Record<Locale, Record<TranslationKey, string>> = { en };

export function translate(
  key: TranslationKey,
  vars?: Record<string, string | number>,
  locale: Locale = 'en'
): string {
  const dict = DICTIONARIES[locale] ?? en;
  let text = dict[key] ?? en[key];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}

export function useTranslation() {
  const locale = useStudioStore((s) => s.locale);
  return {
    locale,
    t: (key: TranslationKey, vars?: Record<string, string | number>) => translate(key, vars, locale),
  };
}
