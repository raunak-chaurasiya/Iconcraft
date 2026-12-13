import manifest from '../data/catalog/manifest.json';
import type { LucideNode, StandardIconItem } from '../types';

export interface Category {
  id: string;
  name: string;
  iconName: string;
}

interface CatalogJsonEntry {
  id: string;
  name: string;
  componentName: string;
  category: string;
  tags: string[];
  nodes: unknown[];
}

interface CatalogManifest {
  total: number;
  categories: Record<string, number>;
  defaultIcon: CatalogJsonEntry;
}

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'All Icons', iconName: 'LayoutGrid' },
  { id: 'custom', name: 'My Custom SVGs', iconName: 'Sparkles' },
  { id: 'navigation', name: 'Navigation & Places', iconName: 'Compass' },
  { id: 'arrows', name: 'Arrows & Controls', iconName: 'MoveRight' },
  { id: 'commerce', name: 'Commerce & Money', iconName: 'ShoppingBag' },
  { id: 'media', name: 'Media & Audio', iconName: 'Play' },
  { id: 'system', name: 'System & Security', iconName: 'Shield' },
  { id: 'communication', name: 'Communication', iconName: 'Mail' },
  { id: 'devices', name: 'Devices & Hardware', iconName: 'Monitor' },
  { id: 'design', name: 'Design & Tools', iconName: 'Palette' },
  { id: 'general', name: 'General & Others', iconName: 'Shapes' },
];

export const LUCIDE_CATEGORY_IDS = [
  'navigation',
  'arrows',
  'commerce',
  'media',
  'system',
  'communication',
  'devices',
  'design',
  'general',
] as const;

const typedManifest: CatalogManifest = manifest;

export const TOTAL_LUCIDE_ICON_COUNT = typedManifest.total;
export const CATEGORY_COUNTS: Readonly<Record<string, number>> = typedManifest.categories;

function toLucideNodes(rawNodes: unknown[]): LucideNode[] {
  const result: LucideNode[] = [];
  for (const node of rawNodes) {
    if (!Array.isArray(node) || node.length < 2) continue;
    const [tag, rawAttrs] = node;
    if (typeof tag !== 'string' || !rawAttrs || typeof rawAttrs !== 'object') continue;
    const attrs: Record<string, string | number> = {};
    for (const [k, v] of Object.entries(rawAttrs as Record<string, unknown>)) {
      if (typeof v === 'string' || typeof v === 'number') {
        attrs[k] = v;
      }
    }
    result.push([tag, attrs]);
  }
  return result;
}

function toStandardIconItem(entry: CatalogJsonEntry): StandardIconItem {
  return {
    id: entry.id,
    name: entry.name,
    componentName: entry.componentName,
    category: entry.category,
    tags: entry.tags,
    isCustom: false,
    nodes: toLucideNodes(entry.nodes),
  };
}

export const DEFAULT_PREVIEW_ICON: StandardIconItem = toStandardIconItem(typedManifest.defaultIcon);

const CATEGORY_LOADERS: Record<string, () => Promise<CatalogJsonEntry[]>> = {
  navigation: () =>
    import('../data/catalog/navigation.json').then((m) => m.default as CatalogJsonEntry[]),
  arrows: () => import('../data/catalog/arrows.json').then((m) => m.default as CatalogJsonEntry[]),
  commerce: () =>
    import('../data/catalog/commerce.json').then((m) => m.default as CatalogJsonEntry[]),
  media: () => import('../data/catalog/media.json').then((m) => m.default as CatalogJsonEntry[]),
  system: () => import('../data/catalog/system.json').then((m) => m.default as CatalogJsonEntry[]),
  communication: () =>
    import('../data/catalog/communication.json').then((m) => m.default as CatalogJsonEntry[]),
  devices: () =>
    import('../data/catalog/devices.json').then((m) => m.default as CatalogJsonEntry[]),
  design: () => import('../data/catalog/design.json').then((m) => m.default as CatalogJsonEntry[]),
  general: () =>
    import('../data/catalog/general.json').then((m) => m.default as CatalogJsonEntry[]),
};

const loadedCategories = new Map<string, StandardIconItem[]>();
const pendingCategoryLoads = new Map<string, Promise<StandardIconItem[]>>();
const nodesByComponentName = new Map<string, LucideNode[]>([
  [DEFAULT_PREVIEW_ICON.componentName, DEFAULT_PREVIEW_ICON.nodes ?? []],
]);
const nodesById = new Map<string, LucideNode[]>([
  [DEFAULT_PREVIEW_ICON.id, DEFAULT_PREVIEW_ICON.nodes ?? []],
]);

function indexLoadedIcons(items: StandardIconItem[]): void {
  for (const item of items) {
    if (item.nodes) {
      nodesByComponentName.set(item.componentName, item.nodes);
      nodesById.set(item.id, item.nodes);
    }
  }
}

export function isCategoryLoaded(categoryId: string): boolean {
  return loadedCategories.has(categoryId);
}

export function getLoadedCategoryIcons(categoryId: string): StandardIconItem[] {
  return loadedCategories.get(categoryId) ?? [];
}

export function getLoadedCatalogIcons(): StandardIconItem[] {
  const combined: StandardIconItem[] = [];
  for (const catId of LUCIDE_CATEGORY_IDS) {
    const items = loadedCategories.get(catId);
    if (items) combined.push(...items);
  }
  return combined;
}

export async function loadCategoryIcons(categoryId: string): Promise<StandardIconItem[]> {
  const cached = loadedCategories.get(categoryId);
  if (cached) return cached;

  const inflight = pendingCategoryLoads.get(categoryId);
  if (inflight) return inflight;

  const loader = CATEGORY_LOADERS[categoryId];
  if (!loader) return [];

  const promise = loader()
    .then((entries) => {
      const items = entries.map(toStandardIconItem);
      loadedCategories.set(categoryId, items);
      indexLoadedIcons(items);
      pendingCategoryLoads.delete(categoryId);
      return items;
    })
    .catch((err) => {
      pendingCategoryLoads.delete(categoryId);
      throw err;
    });

  pendingCategoryLoads.set(categoryId, promise);
  return promise;
}

export async function loadCategories(categoryIds: readonly string[]): Promise<StandardIconItem[]> {
  const results = await Promise.all(categoryIds.map((id) => loadCategoryIcons(id)));
  return results.flat();
}

export async function loadAllCatalogIcons(): Promise<StandardIconItem[]> {
  return loadCategories(LUCIDE_CATEGORY_IDS);
}

export function getLucideIconNodes(componentName: string): LucideNode[] {
  return nodesByComponentName.get(componentName) ?? [];
}

export function getCachedLucideNodesById(id: string): LucideNode[] | undefined {
  return nodesById.get(id);
}

export async function resolveLucideNodesById(id: string): Promise<LucideNode[]> {
  const cached = nodesById.get(id);
  if (cached) return cached;

  // Load remaining category chunks sequentially until found so persisted tray icons render without full eager bundle
  for (const catId of LUCIDE_CATEGORY_IDS) {
    if (!loadedCategories.has(catId)) {
      await loadCategoryIcons(catId);
      const found = nodesById.get(id);
      if (found) return found;
    }
  }
  return [];
}
