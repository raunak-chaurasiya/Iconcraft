import { describe, it, expect } from 'vitest';
import {
  CATEGORY_COUNTS,
  DEFAULT_PREVIEW_ICON,
  TOTAL_LUCIDE_ICON_COUNT,
  getLucideIconNodes,
  isCategoryLoaded,
  loadCategoryIcons,
} from './catalog';

describe('catalog lazy loader', () => {
  it('exposes manifest totals and default preview icon without loading all chunks', () => {
    expect(TOTAL_LUCIDE_ICON_COUNT).toBeGreaterThan(2000);
    expect(DEFAULT_PREVIEW_ICON.isCustom).toBe(false);
    expect(DEFAULT_PREVIEW_ICON.nodes?.length).toBeGreaterThan(0);
    expect(Object.keys(CATEGORY_COUNTS).length).toBe(9);
  });

  it('loads a single category chunk lazily and populates node lookup', async () => {
    const icons = await loadCategoryIcons('devices');
    expect(isCategoryLoaded('devices')).toBe(true);
    expect(icons.length).toBe(CATEGORY_COUNTS.devices);
    expect(icons.every((icon) => icon.isCustom === false && (icon.nodes?.length ?? 0) > 0)).toBe(
      true
    );

    const first = icons[0];
    expect(getLucideIconNodes(first.componentName)).toEqual(first.nodes);
  });
});
