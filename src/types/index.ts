export type ExportFormat = 'tsx' | 'svg' | 'jsx';

export type AnalyticsConsent = 'unset' | 'granted' | 'denied';

export type ThemeMode = 'dark' | 'light';

export type ActiveTab = 'icons' | 'docs' | 'faq' | 'contribute' | 'releases';

export type LucideNode = [string, Record<string, string | number>];

export interface CustomizerSettings {
  strokeWidth: number;
  size: number;
  strokeLinecap: 'round' | 'square';
  color: string;
  exportFormat: ExportFormat;
}

export interface BaseIconItem {
  id: string;
  name: string;
  category: string;
  tags: string[];
  componentName: string;
}

export interface StandardIconItem extends BaseIconItem {
  isCustom: false;
  nodes?: LucideNode[];
}

export interface CustomIconItem extends BaseIconItem {
  isCustom: true;
  rawSvg: string; // For uploaded custom SVGs
  /** 'filled' avoids painting an outline over logo-style artwork. */
  fillMode?: 'outline' | 'filled';
}

export type IconItem = StandardIconItem | CustomIconItem;

export interface ToastState {
  id: string;
  title: string;
  codeSnippet: string;
}

export interface ReleaseItem {
  version: string;
  date: string;
  tag: 'latest' | 'feature' | 'patch';
  title: string;
  description: string;
  changes: {
    type: 'feat' | 'fix' | 'perf' | 'docs';
    text: string;
  }[];
  githubUrl: string;
}
