import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import type {
  ActiveTab,
  AnalyticsConsent,
  CustomIconItem,
  CustomizerSettings,
  ExportFormat,
  IconItem,
  ThemeMode,
  ToastState,
} from '../types';
import {
  sanitizeColor,
  sanitizeFileStem,
  sanitizeIdentifier,
  sanitizeSvgInnerMarkup,
} from '../engine/normalizer';

export const STUDIO_STORAGE_KEY = 'iconcraft-studio-storage';
export const STUDIO_STORAGE_VERSION = 3;
export const MAX_PERSISTED_TRAY_ICONS = 50;
export const MAX_PERSISTED_CUSTOM_ICONS = 40;

const VALID_EXPORT_FORMATS = new Set<ExportFormat>(['tsx', 'svg', 'jsx']);

interface StudioState {
  theme: ThemeMode;
  locale: 'en';
  analyticsConsent: AnalyticsConsent;
  activeTab: ActiveTab;
  searchQuery: string;
  activeCategory: string;
  settings: CustomizerSettings;
  customIcons: IconItem[];
  selectedIcon: IconItem | null;
  inspectedIcon: IconItem | null;
  trayIcons: IconItem[];
  isTrayOpen: boolean;
  toast: ToastState | null;
  isUploadModalOpen: boolean;
  isShortcutsOpen: boolean;

  // Actions
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setLocale: (locale: 'en') => void;
  setAnalyticsConsent: (consent: AnalyticsConsent) => void;
  setActiveTab: (tab: ActiveTab) => void;
  setSearchQuery: (query: string) => void;
  setActiveCategory: (category: string) => void;
  updateSettings: (updates: Partial<CustomizerSettings>) => void;
  setExportFormat: (format: ExportFormat) => void;
  resetSettings: () => void;
  setSelectedIcon: (icon: IconItem | null) => void;
  setInspectedIcon: (icon: IconItem | null) => void;
  toggleTrayIcon: (icon: IconItem) => void;
  removeFromTray: (id: string) => void;
  clearTray: () => void;
  setTrayOpen: (open: boolean) => void;
  addCustomIcon: (icon: CustomIconItem) => void;
  addCustomIcons: (icons: CustomIconItem[]) => void;
  removeCustomIcon: (id: string) => void;
  clearCustomIcons: () => void;
  showToast: (title: string, codeSnippet: string) => void;
  clearToast: () => void;
  setUploadModalOpen: (open: boolean) => void;
  setShortcutsOpen: (open: boolean) => void;
}

const DEFAULT_SETTINGS: CustomizerSettings = {
  strokeWidth: 2,
  size: 24,
  strokeLinecap: 'round',
  color: 'currentColor',
  exportFormat: 'tsx',
};

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export function sanitizePersistedSettings(
  raw: unknown,
  fallback: CustomizerSettings = DEFAULT_SETTINGS
): CustomizerSettings {
  if (!raw || typeof raw !== 'object') return fallback;
  const candidate = raw as Record<string, unknown>;
  return {
    strokeWidth: clampNumber(candidate.strokeWidth, 0.5, 4, fallback.strokeWidth),
    size: clampNumber(candidate.size, 12, 128, fallback.size),
    strokeLinecap: candidate.strokeLinecap === 'square' ? 'square' : 'round',
    color: sanitizeColor(candidate.color),
    exportFormat: VALID_EXPORT_FORMATS.has(candidate.exportFormat as ExportFormat)
      ? (candidate.exportFormat as ExportFormat)
      : 'tsx',
  };
}

export function sanitizePersistedIconList(items: unknown, limit: number): IconItem[] {
  if (!Array.isArray(items)) return [];
  const cleaned: IconItem[] = [];
  for (const raw of items) {
    if (cleaned.length >= limit) break;
    if (!raw || typeof raw !== 'object') continue;
    const candidate = raw as Record<string, unknown>;
    const id = sanitizeFileStem(candidate.id);
    const componentName = sanitizeIdentifier(candidate.componentName);
    const name =
      typeof candidate.name === 'string' && candidate.name.trim()
        ? candidate.name
        : componentName;
    const category =
      typeof candidate.category === 'string' && candidate.category.trim()
        ? candidate.category
        : 'general';
    const tags = Array.isArray(candidate.tags)
      ? candidate.tags.filter((t): t is string => typeof t === 'string')
      : [];

    if (candidate.isCustom === true) {
      const rawSvg = sanitizeSvgInnerMarkup(candidate.rawSvg);
      if (rawSvg) {
        cleaned.push({
          id,
          name,
          componentName,
          category,
          tags,
          isCustom: true,
          rawSvg,
          fillMode: candidate.fillMode === 'filled' ? 'filled' : 'outline',
        });
      }
    } else {
      cleaned.push({
        id,
        name,
        componentName,
        category,
        tags,
        isCustom: false,
      });
    }
  }
  return cleaned;
}

type PersistedStudioSnapshot = {
  theme: ThemeMode;
  locale: 'en';
  analyticsConsent: AnalyticsConsent;
  settings: CustomizerSettings;
  customIcons: IconItem[];
  trayIcons: IconItem[];
};

export function migratePersistedStudioState(
  persistedState: unknown,
  version: number
): PersistedStudioSnapshot {
  const incoming =
    persistedState && typeof persistedState === 'object'
      ? (persistedState as Record<string, unknown>)
      : {};

  // Version 0/1/2 migration: enforce strict settings, consent, and bounded icon lists
  if (version <= STUDIO_STORAGE_VERSION) {
    const consent: AnalyticsConsent =
      incoming.analyticsConsent === 'granted' || incoming.analyticsConsent === 'denied'
        ? incoming.analyticsConsent
        : 'unset';
    return {
      theme: incoming.theme === 'dark' ? 'dark' : 'light',
      locale: 'en',
      analyticsConsent: consent,
      settings: sanitizePersistedSettings(incoming.settings),
      customIcons: sanitizePersistedIconList(incoming.customIcons, MAX_PERSISTED_CUSTOM_ICONS),
      trayIcons: sanitizePersistedIconList(incoming.trayIcons, MAX_PERSISTED_TRAY_ICONS),
    };
  }

  return {
    theme: 'light',
    locale: 'en',
    analyticsConsent: 'unset',
    settings: DEFAULT_SETTINGS,
    customIcons: [],
    trayIcons: [],
  };
}

function stripNodesForStorage(icon: IconItem): IconItem {
  if (icon.isCustom) return icon;
  return {
    id: icon.id,
    name: icon.name,
    category: icon.category,
    tags: icon.tags,
    componentName: icon.componentName,
    isCustom: false,
  };
}

const safeLocalStorage: StateStorage = {
  getItem: (name) => {
    try {
      return typeof window !== 'undefined' ? window.localStorage.getItem(name) : null;
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(name, value);
      }
    } catch {
      // Ignore QuotaExceededError / private browsing storage locks so UI keeps working
    }
  },
  removeItem: (name) => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(name);
      }
    } catch {
      // Ignore storage access errors
    }
  },
};

export const useStudioStore = create<StudioState>()(
  persist(
    (set) => ({
      theme: 'light',
      locale: 'en',
      analyticsConsent: 'unset',
      activeTab: 'icons',
      searchQuery: '',
      activeCategory: 'all',
      settings: DEFAULT_SETTINGS,
      customIcons: [],
      selectedIcon: null,
      inspectedIcon: null,
      trayIcons: [],
      isTrayOpen: true,
      toast: null,
      isUploadModalOpen: false,
      isShortcutsOpen: false,

      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setLocale: (locale) => set({ locale }),
      setAnalyticsConsent: (analyticsConsent) => set({ analyticsConsent }),
      setActiveTab: (activeTab) => set({ activeTab }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setActiveCategory: (activeCategory) => set({ activeCategory }),
      updateSettings: (updates) =>
        set((state) => ({
          settings: { ...state.settings, ...updates },
        })),
      setExportFormat: (exportFormat) =>
        set((state) => ({
          settings: { ...state.settings, exportFormat },
        })),
      resetSettings: () => set({ settings: DEFAULT_SETTINGS }),
      setSelectedIcon: (selectedIcon) => set({ selectedIcon }),
      setInspectedIcon: (inspectedIcon) => set({ inspectedIcon }),

      toggleTrayIcon: (icon) =>
        set((state) => {
          const exists = state.trayIcons.some((i) => i.id === icon.id);
          if (exists) {
            return { trayIcons: state.trayIcons.filter((i) => i.id !== icon.id) };
          }
          return {
            trayIcons: [...state.trayIcons, icon].slice(-MAX_PERSISTED_TRAY_ICONS),
            isTrayOpen: true,
          };
        }),
      removeFromTray: (id) =>
        set((state) => ({
          trayIcons: state.trayIcons.filter((i) => i.id !== id),
        })),
      clearTray: () => set({ trayIcons: [] }),
      setTrayOpen: (isTrayOpen) => set({ isTrayOpen }),

      addCustomIcon: (icon) =>
        set((state) => ({
          customIcons: [icon, ...state.customIcons].slice(0, MAX_PERSISTED_CUSTOM_ICONS),
          selectedIcon: icon,
          activeCategory: 'custom',
        })),
      addCustomIcons: (icons) =>
        set((state) => {
          if (icons.length === 0) return state;
          return {
            customIcons: [...icons, ...state.customIcons].slice(0, MAX_PERSISTED_CUSTOM_ICONS),
            selectedIcon: icons[0],
            activeCategory: 'custom',
          };
        }),
      removeCustomIcon: (id) =>
        set((state) => ({
          customIcons: state.customIcons.filter((i) => i.id !== id),
          selectedIcon: state.selectedIcon?.id === id ? null : state.selectedIcon,
          trayIcons: state.trayIcons.filter((i) => i.id !== id),
        })),
      clearCustomIcons: () => set({ customIcons: [], selectedIcon: null }),
      showToast: (title, codeSnippet) =>
        set({
          toast: {
            id: Math.random().toString(36).substring(2, 9),
            title,
            codeSnippet,
          },
        }),
      clearToast: () => set({ toast: null }),
      setUploadModalOpen: (isUploadModalOpen) => set({ isUploadModalOpen }),
      setShortcutsOpen: (isShortcutsOpen) => set({ isShortcutsOpen }),
    }),
    {
      name: STUDIO_STORAGE_KEY,
      version: STUDIO_STORAGE_VERSION,
      storage: createJSONStorage(() => safeLocalStorage),
      partialize: (state) => ({
        theme: state.theme,
        locale: state.locale,
        analyticsConsent: state.analyticsConsent,
        settings: state.settings,
        customIcons: state.customIcons.slice(0, MAX_PERSISTED_CUSTOM_ICONS),
        trayIcons: state.trayIcons.slice(0, MAX_PERSISTED_TRAY_ICONS).map(stripNodesForStorage),
      }),
      migrate: (persistedState, version) => migratePersistedStudioState(persistedState, version),
      merge: (persistedState, currentState) => {
        const sanitized = migratePersistedStudioState(persistedState, STUDIO_STORAGE_VERSION);
        return {
          ...currentState,
          ...sanitized,
        };
      },
    }
  )
);
