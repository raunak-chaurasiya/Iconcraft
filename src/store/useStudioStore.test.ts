import { describe, it, expect, beforeEach } from 'vitest';
import {
  MAX_PERSISTED_CUSTOM_ICONS,
  MAX_PERSISTED_TRAY_ICONS,
  migratePersistedStudioState,
  sanitizePersistedIconList,
  sanitizePersistedSettings,
  useStudioStore,
} from './useStudioStore';

describe('useStudioStore persistence and migration', () => {
  beforeEach(() => {
    useStudioStore.setState({
      theme: 'light',
      customIcons: [],
      trayIcons: [],
      selectedIcon: null,
      inspectedIcon: null,
      isUploadModalOpen: false,
    });
  });

  it('migrates legacy v1 persisted state, sanitizes XSS, and normalizes discriminated unions', () => {
    const legacy = {
      theme: 'dark',
      settings: {
        strokeWidth: 99,
        size: 2,
        strokeLinecap: 'invalid',
        color: 'javascript:alert(1)',
        exportFormat: 'unknown',
      },
      customIcons: [
        {
          id: '../../evil',
          name: 'Evil',
          componentName: '123Bad;',
          category: 'custom',
          tags: ['custom', 42],
          isCustom: true,
          rawSvg: '<path d="M0 0"/><script>alert(1)</script>',
        },
        {
          id: 'empty-custom',
          componentName: 'Empty',
          isCustom: true,
          rawSvg: '<script>alert(1)</script>',
        },
      ],
      trayIcons: [
        {
          id: 'arrow-right',
          name: 'Arrow Right',
          componentName: 'ArrowRight',
          category: 'arrows',
          tags: ['arrow'],
        },
      ],
    };

    const migrated = migratePersistedStudioState(legacy, 1);

    expect(migrated.theme).toBe('dark');
    expect(migrated.settings).toEqual({
      strokeWidth: 4,
      size: 12,
      strokeLinecap: 'round',
      color: 'currentColor',
      exportFormat: 'tsx',
    });

    expect(migrated.customIcons).toHaveLength(1);
    expect(migrated.customIcons[0]).toMatchObject({
      id: 'evil',
      componentName: 'Icon123Bad',
      isCustom: true,
    });
    if (migrated.customIcons[0].isCustom) {
      expect(migrated.customIcons[0].rawSvg).not.toContain('<script');
    }

    expect(migrated.trayIcons).toHaveLength(1);
    expect(migrated.trayIcons[0].isCustom).toBe(false);
  });

  it('caps persisted tray icons to protect localStorage quota', () => {
    const oversizedTray = Array.from({ length: MAX_PERSISTED_TRAY_ICONS + 20 }, (_, i) => ({
      id: `icon-${i}`,
      name: `Icon ${i}`,
      componentName: `Icon${i}`,
      category: 'general',
      tags: [],
    }));

    const migrated = migratePersistedStudioState({ trayIcons: oversizedTray }, 2);
    expect(migrated.trayIcons).toHaveLength(MAX_PERSISTED_TRAY_ICONS);
  });

  it('clamps settings cleanly in sanitizePersistedSettings', () => {
    expect(sanitizePersistedSettings({ size: 48, strokeWidth: 1.5, color: '#112233' })).toEqual({
      size: 48,
      strokeWidth: 1.5,
      strokeLinecap: 'round',
      color: '#112233',
      exportFormat: 'tsx',
    });
  });

  it('preserves the filled paint mode of persisted custom icons', () => {
    const [icon] = sanitizePersistedIconList(
      [
        {
          id: 'logo',
          name: 'Logo',
          componentName: 'LogoIcon',
          category: 'custom',
          tags: [],
          isCustom: true,
          rawSvg: '<path d="M0 0h24v24H0z" fill="currentColor" />',
          fillMode: 'filled',
        },
      ],
      MAX_PERSISTED_CUSTOM_ICONS
    );

    expect(icon.isCustom).toBe(true);
    if (icon.isCustom) {
      expect(icon.fillMode).toBe('filled');
    }
  });
});
