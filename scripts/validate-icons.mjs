import fs from 'node:fs/promises';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const MAX_SVG_BYTES = 50_000;
const ALLOWED_TAGS = new Set([
  'svg',
  'g',
  'defs',
  'symbol',
  'use',
  'mask',
  'clippath',
  'marker',
  'lineargradient',
  'radialgradient',
  'stop',
  'pattern',
  'path',
  'circle',
  'rect',
  'line',
  'polyline',
  'polygon',
  'ellipse',
]);
const UNSAFE_VALUE = /javascript:|vbscript:|data:|expression\s*\(/i;
const LOCAL_URL = /^url\(\s*#[A-Za-z_][A-Za-z0-9_.:-]*\s*\)$/i;

async function validateSvgFile(filePath) {
  const abs = path.resolve(filePath);
  const raw = await fs.readFile(abs, 'utf8');
  const bytes = Buffer.byteLength(raw, 'utf8');
  if (bytes === 0) return ['SVG file is empty'];
  if (bytes > MAX_SVG_BYTES) return [`SVG is ${(bytes / 1024).toFixed(1)}KB (max 50KB)`];

  const dom = new JSDOM('');
  const parser = new dom.window.DOMParser();
  const doc = parser.parseFromString(raw, 'image/svg+xml');
  if (doc.querySelector('parsererror')) return ['Invalid XML / SVG syntax'];

  const svg = doc.querySelector('svg');
  if (!svg) return ['Missing root <svg> element'];

  const errors = [];
  const viewBox = svg.getAttribute('viewBox');
  if (viewBox && viewBox.trim() !== '0 0 24 24') {
    errors.push(`viewBox must be "0 0 24 24" (got "${viewBox}")`);
  }

  for (const el of Array.from(svg.querySelectorAll('*'))) {
    const tag = el.localName.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) {
      errors.push(`Disallowed tag <${el.localName}>`);
    }
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      if (name.startsWith('on')) {
        errors.push(`Disallowed event handler "${attr.name}"`);
      }
      if (UNSAFE_VALUE.test(attr.value)) {
        errors.push(`Unsafe attribute value on "${attr.name}"`);
      }
      if (/url\s*\(/i.test(attr.value) && !LOCAL_URL.test(attr.value)) {
        errors.push(`External url() not allowed in "${attr.name}"`);
      }
    }
  }

  return errors;
}

async function main() {
  const args = process.argv.slice(2);
  let targets = args;
  if (targets.length === 0) {
    const iconsDir = path.join(process.cwd(), 'icons');
    try {
      const entries = await fs.readdir(iconsDir);
      targets = entries.filter((f) => f.endsWith('.svg')).map((f) => path.join('icons', f));
    } catch {
      targets = [];
    }
  }

  if (targets.length === 0) {
    console.log('No contributed SVG files found to validate.');
    return;
  }

  let failed = 0;
  for (const file of targets) {
    const errors = await validateSvgFile(file);
    if (errors.length > 0) {
      failed += 1;
      console.error(`FAIL ${file}: ${errors.join('; ')}`);
    } else {
      console.log(`OK   ${file}`);
    }
  }

  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
