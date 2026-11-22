export type ExportFormat = 'tsx' | 'svg' | 'jsx';

export type ThemeMode = 'dark' | 'light';

export type ActiveTab = 'icons' | 'docs' | 'faq' | 'contribute' | 'releases';

export interface CustomizerSettings {
  strokeWidth: number;
  size: number;
  strokeLinecap: 'round' | 'square';
  color: string;
  exportFormat: ExportFormat;
}

export interface IconItem {
  id: string;
  name: string;
  category: string;
  tags: string[];
  componentName: string;
  isCustom?: boolean;
  rawSvg?: string; // For uploaded custom SVGs
}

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
