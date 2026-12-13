import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const LUCIDE_ICONS_DIR = path.join(ROOT, 'node_modules', 'lucide-react', 'dist', 'esm', 'icons');
const LUCIDE_INDEX_PATH = path.join(LUCIDE_ICONS_DIR, 'index.mjs');
const OUTPUT_DIR = path.join(ROOT, 'src', 'data', 'catalog');

function formatName(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1 $2');
}

function toKebabCase(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function inferCategory(name) {
  const lower = name.toLowerCase();
  if (
    lower.includes('arrow') ||
    lower.includes('chevron') ||
    lower.includes('move') ||
    lower.includes('corner') ||
    lower.includes('rotate') ||
    lower.includes('redo') ||
    lower.includes('undo') ||
    lower.includes('refresh')
  ) {
    return 'arrows';
  }
  if (
    lower.includes('map') ||
    lower.includes('compass') ||
    lower.includes('pin') ||
    lower.includes('navigation') ||
    lower.includes('route') ||
    lower.includes('globe') ||
    lower.includes('home') ||
    lower.includes('menu') ||
    lower.includes('search') ||
    lower.includes('filter') ||
    lower.includes('location')
  ) {
    return 'navigation';
  }
  if (
    lower.includes('cart') ||
    lower.includes('bag') ||
    lower.includes('shop') ||
    lower.includes('dollar') ||
    lower.includes('credit') ||
    lower.includes('card') ||
    lower.includes('wallet') ||
    lower.includes('receipt') ||
    lower.includes('coin') ||
    lower.includes('tag') ||
    lower.includes('percent') ||
    lower.includes('bank') ||
    lower.includes('currency')
  ) {
    return 'commerce';
  }
  if (
    lower.includes('play') ||
    lower.includes('pause') ||
    lower.includes('music') ||
    lower.includes('audio') ||
    lower.includes('video') ||
    lower.includes('camera') ||
    lower.includes('mic') ||
    lower.includes('speaker') ||
    lower.includes('volume') ||
    lower.includes('radio') ||
    lower.includes('film') ||
    lower.includes('disc') ||
    lower.includes('podcast')
  ) {
    return 'media';
  }
  if (
    lower.includes('shield') ||
    lower.includes('lock') ||
    lower.includes('key') ||
    lower.includes('security') ||
    lower.includes('user') ||
    lower.includes('database') ||
    lower.includes('server') ||
    lower.includes('cpu') ||
    lower.includes('terminal') ||
    lower.includes('code') ||
    lower.includes('bug') ||
    lower.includes('settings') ||
    lower.includes('cloud') ||
    lower.includes('file') ||
    lower.includes('folder')
  ) {
    return 'system';
  }
  if (
    lower.includes('mail') ||
    lower.includes('message') ||
    lower.includes('phone') ||
    lower.includes('bell') ||
    lower.includes('send') ||
    lower.includes('at') ||
    lower.includes('chat') ||
    lower.includes('inbox') ||
    lower.includes('notification') ||
    lower.includes('share')
  ) {
    return 'communication';
  }
  if (
    lower.includes('monitor') ||
    lower.includes('smartphone') ||
    lower.includes('tablet') ||
    lower.includes('laptop') ||
    lower.includes('device') ||
    lower.includes('watch') ||
    lower.includes('wifi') ||
    lower.includes('bluetooth') ||
    lower.includes('battery') ||
    lower.includes('tv') ||
    lower.includes('printer') ||
    lower.includes('hard')
  ) {
    return 'devices';
  }
  if (
    lower.includes('palette') ||
    lower.includes('brush') ||
    lower.includes('pen') ||
    lower.includes('pencil') ||
    lower.includes('edit') ||
    lower.includes('crop') ||
    lower.includes('shapes') ||
    lower.includes('sparkle') ||
    lower.includes('wand') ||
    lower.includes('layout') ||
    lower.includes('layers') ||
    lower.includes('color') ||
    lower.includes('scissors')
  ) {
    return 'design';
  }
  return 'general';
}

function cleanIconNodes(rawNodes) {
  if (!Array.isArray(rawNodes)) return [];
  return rawNodes.map(([tag, attrs = {}]) => {
    const cleanedAttrs = {};
    for (const [k, v] of Object.entries(attrs)) {
      if (k !== 'key' && (typeof v === 'string' || typeof v === 'number')) {
        cleanedAttrs[k] = v;
      }
    }
    return [tag, cleanedAttrs];
  });
}

async function generateCatalog() {
  const indexSrc = await fs.readFile(LUCIDE_INDEX_PATH, 'utf8');
  const exportMatches = [
    ...indexSrc.matchAll(/export\s*\{\s*default\s+as\s+(\w+)\s*\}\s*from\s*'\.\/([^']+)'/g),
  ];

  const byCategory = new Map();
  let total = 0;
  let defaultIcon = null;

  for (const [, componentName, file] of exportMatches) {
    const modUrl = pathToFileURL(path.join(LUCIDE_ICONS_DIR, file)).href;
    const mod = await import(modUrl);
    const rawNodes = mod.__iconData?.node;
    if (!Array.isArray(rawNodes)) {
      throw new Error(`Missing __iconData.node for ${componentName} (${file})`);
    }

    const formatted = formatName(componentName);
    const words = formatted.toLowerCase().split(' ');
    const category = inferCategory(componentName);
    const entry = {
      id: toKebabCase(componentName),
      name: formatted,
      componentName,
      category,
      tags: Array.from(new Set([componentName.toLowerCase(), ...words])),
      nodes: cleanIconNodes(rawNodes),
    };

    if (!defaultIcon) {
      defaultIcon = entry;
    }

    const list = byCategory.get(category) ?? [];
    list.push(entry);
    byCategory.set(category, list);
    total += 1;
  }

  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const categoryCounts = {};
  for (const [category, items] of byCategory.entries()) {
    categoryCounts[category] = items.length;
    await fs.writeFile(
      path.join(OUTPUT_DIR, `${category}.json`),
      JSON.stringify(items),
      'utf8'
    );
  }

  const manifest = {
    total,
    categories: categoryCounts,
    defaultIcon,
  };

  await fs.writeFile(
    path.join(OUTPUT_DIR, 'manifest.json'),
    JSON.stringify(manifest, null, 2),
    'utf8'
  );

  console.log(`Generated ${total} Lucide icons across ${byCategory.size} category chunks.`);
}

generateCatalog().catch((err) => {
  console.error(err);
  process.exit(1);
});
