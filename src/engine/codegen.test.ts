import { describe, it, expect } from 'vitest';
import { transformWithOxc } from 'vite';
import { generateExportCode, generateImportStatement, generateJsxUsage } from './codegen';
import type { CustomIconItem, CustomizerSettings, StandardIconItem } from '../types';

const baseSettings: CustomizerSettings = {
  strokeWidth: 1.75,
  size: 24,
  strokeLinecap: 'round',
  color: 'currentColor',
  exportFormat: 'tsx',
};

const sampleStandardIcon: StandardIconItem = {
  id: 'arrow-right',
  name: 'Arrow Right',
  componentName: 'ArrowRight',
  category: 'arrows',
  tags: ['arrow', 'right'],
  isCustom: false,
  nodes: [
    ['path', { d: 'M5 12h14' }],
    ['path', { d: 'm12 5 7 7-7 7' }],
  ],
};

const sampleCustomIcon: CustomIconItem = {
  id: 'custom-brand',
  name: 'CustomBrand',
  componentName: 'CustomBrandIcon',
  category: 'custom',
  tags: ['custom'],
  isCustom: true,
  rawSvg:
    '<defs><clipPath id="c"><rect x="0" y="0" width="24" height="24" /></clipPath></defs><path d="M2 12h20" stroke-width="1.5" fill-rule="evenodd" clip-path="url(#c)" /><script>alert(1)</script>',
};

describe('codegen AST generator', () => {
  it('generates valid TSX snippet for standard icons verified by Oxc TypeScript parser', async () => {
    const code = generateExportCode(sampleStandardIcon, {
      ...baseSettings,
      color: '#3B82F6',
      strokeLinecap: 'square',
    });

    expect(code).toContain("import { ArrowRight } from 'iconcraft-icons';");
    expect(code).toContain('strokeLinecap="square"');
    expect(code).toContain('color="#3B82F6"');

    const parsed = await transformWithOxc(code, 'StandardIcon.tsx', { lang: 'tsx' });
    expect(parsed.code).toContain('ArrowRight');
  });

  it('generates sanitized React TSX component verified by Oxc AST parser', async () => {
    const code = generateExportCode(sampleCustomIcon, baseSettings);

    expect(code).toContain("import React from 'react';");
    expect(code).toContain('export interface CustomBrandIconProps extends React.SVGProps<SVGSVGElement>');
    expect(code).toContain('export function CustomBrandIcon({');
    expect(code).toContain('<clipPath id="c">');
    expect(code).toContain('strokeWidth="1.5"');
    expect(code).toContain('fillRule="evenodd"');
    expect(code).toContain('clipPath="url(#c)"');
    expect(code).not.toContain('<script');

    const parsed = await transformWithOxc(code, 'CustomBrandIcon.tsx', { lang: 'tsx' });
    expect(parsed.code).toContain('export function CustomBrandIcon');
  });

  it('generates valid SVG output for both standard and custom icons', () => {
    const stdSvg = generateExportCode(sampleStandardIcon, {
      ...baseSettings,
      exportFormat: 'svg',
    });
    expect(stdSvg).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
    expect(stdSvg).toContain('<path d="M5 12h14" />');
    expect(stdSvg).toContain('<path d="m12 5 7 7-7 7" />');

    const customSvg = generateExportCode(sampleCustomIcon, {
      ...baseSettings,
      exportFormat: 'svg',
    });
    expect(customSvg).toContain('stroke-width="1.5"');
    expect(customSvg).not.toContain('<script');
  });

  it('generates valid Tailwind JSX output and import/usage AST helpers', async () => {
    const jsx = generateExportCode(sampleStandardIcon, {
      ...baseSettings,
      exportFormat: 'jsx',
      size: 32,
    });
    expect(jsx).toContain('<ArrowRight');
    expect(jsx).toContain('className="w-[32px] h-[32px]"');
    expect(jsx).toContain('strokeWidth={1.75}');

    const parsedJsx = await transformWithOxc(jsx, 'TailwindIcon.tsx', { lang: 'tsx' });
    expect(parsedJsx.code).toContain('ArrowRight');

    expect(generateImportStatement(['ArrowRight', 'ArrowRight', 'Home'], 'iconcraft-icons')).toBe(
      "import { ArrowRight, Home } from 'iconcraft-icons';"
    );
    expect(generateJsxUsage(sampleStandardIcon, baseSettings)).toContain('<ArrowRight');
  });

  it('exports filled custom icons without outline stroke defaults', () => {
    const filledIcon: CustomIconItem = {
      ...sampleCustomIcon,
      fillMode: 'filled',
      rawSvg: '<path d="M2 2h20v20H2z" fill="currentColor" />',
    };

    const tsx = generateExportCode(filledIcon, baseSettings);
    expect(tsx).toContain('fill="currentColor"');
    expect(tsx).toContain('stroke="none"');
    expect(tsx).not.toContain('strokeWidth={strokeWidth}');

    const svg = generateExportCode(filledIcon, { ...baseSettings, exportFormat: 'svg' });
    expect(svg).toContain('fill="currentColor"');
    expect(svg).toContain('stroke="none"');
    expect(svg).not.toContain('stroke-width');
  });
});
