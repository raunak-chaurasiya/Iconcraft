import { describe, it, expect, vi, afterEach } from 'vitest';
import JSZip from 'jszip';
import {
  generateConsolidatedImport,
  generateConsolidatedJsx,
  downloadIconsZip,
} from './batchExport';
import type { CustomIconItem, CustomizerSettings, StandardIconItem } from '../types';

const settings: CustomizerSettings = {
  strokeWidth: 2,
  size: 24,
  strokeLinecap: 'round',
  color: 'currentColor',
  exportFormat: 'tsx',
};

const stdIcon: StandardIconItem = {
  id: 'arrow-right',
  name: 'Arrow Right',
  componentName: 'ArrowRight',
  category: 'arrows',
  tags: ['arrow'],
  isCustom: false,
  nodes: [['path', { d: 'M5 12h14' }]],
};

const customIcon: CustomIconItem = {
  id: 'custom-logo',
  name: 'CustomLogo',
  componentName: 'CustomLogoIcon',
  category: 'custom',
  tags: ['custom'],
  isCustom: true,
  rawSvg: '<circle cx="12" cy="12" r="8" />',
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('batchExport integration', () => {
  it('generates consolidated AST imports for standard and custom icons', () => {
    const out = generateConsolidatedImport([stdIcon, customIcon, stdIcon]);
    expect(out).toContain("import { ArrowRight } from 'iconcraft-icons';");
    expect(out).toContain("import { CustomLogoIcon } from './icons/CustomLogoIcon';");
  });

  it('generates consolidated JSX snippets for TSX and Tailwind formats', () => {
    const tsx = generateConsolidatedJsx([stdIcon, customIcon], settings);
    expect(tsx).toContain('<ArrowRight size={24} strokeWidth={2} />');
    expect(tsx).toContain('<CustomLogoIcon size={24} strokeWidth={2} />');

    const jsx = generateConsolidatedJsx([stdIcon], { ...settings, exportFormat: 'jsx' });
    expect(jsx).toContain('className="w-[24px] h-[24px] text-current"');
  });

  it('builds a valid ZIP archive containing all icon files and index.ts', async () => {
    let capturedBlob: Blob | null = null;
    const createObjectURL = vi.fn((blob: Blob) => {
      capturedBlob = blob;
      return 'blob:mock-zip';
    });
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    await downloadIconsZip([stdIcon, customIcon], settings);

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-zip');
    expect(capturedBlob).not.toBeNull();

    const buffer = await capturedBlob!.arrayBuffer();
    const zip = await JSZip.loadAsync(buffer);
    const files = Object.keys(zip.files);

    expect(files).toContain('iconcraft-bundle/arrow-right.tsx');
    expect(files).toContain('iconcraft-bundle/custom-logo.tsx');
    expect(files).toContain('iconcraft-bundle/index.ts');

    const customFile = await zip.file('iconcraft-bundle/custom-logo.tsx')!.async('string');
    expect(customFile).toContain('export function CustomLogoIcon');
    expect(customFile).toContain('<circle');
    expect(customFile).toContain('cx="12"');
    expect(customFile).toContain('cy="12"');
    expect(customFile).toContain('r="8"');
  });
});
