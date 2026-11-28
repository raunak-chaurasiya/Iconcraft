import type { CustomizerSettings, IconItem } from '../types';
import { getLucideIconNodes } from './catalog';
import { sanitizeColor, sanitizeIdentifier, sanitizeSvgInnerMarkup } from './normalizer';

const VALID_LINECAPS = new Set(['round', 'square', 'butt']);

function renderLucideInnerSvg(componentName: string): string {
  const nodes = getLucideIconNodes(componentName);
  if (nodes.length === 0) return '  <!-- Use in HTML or Figma -->';
  return nodes
    .map(([tag, attrs]) => {
      const attrStr = Object.entries(attrs)
        .filter(([k]) => k !== 'key')
        .map(([k, v]) => `${k}="${v}"`)
        .join(' ');
      return `  <${tag} ${attrStr} />`;
    })
    .join('\n');
}

export function generateExportCode(icon: IconItem, settings: CustomizerSettings): string {
  const strokeWidth = Number.isFinite(settings.strokeWidth) ? settings.strokeWidth : 2;
  const size = Number.isFinite(settings.size) ? settings.size : 24;
  const strokeLinecap = VALID_LINECAPS.has(settings.strokeLinecap) ? settings.strokeLinecap : 'round';
  const color = sanitizeColor(settings.color);
  const componentName = sanitizeIdentifier(icon.componentName);
  const safeRawSvg = icon.isCustom && icon.rawSvg ? sanitizeSvgInnerMarkup(icon.rawSvg) : '';
  const { exportFormat } = settings;

  if (exportFormat === 'tsx') {
    if (icon.isCustom && safeRawSvg) {
      // Custom uploaded SVG -> Standalone production-ready React TSX component
      return `import React from 'react';

export interface ${componentName}Props extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
  color?: string;
}

export function ${componentName}({
  size = ${size},
  strokeWidth = ${strokeWidth},
  color = '${color}',
  className = '',
  ...props
}: ${componentName}Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="${strokeLinecap}"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      ${safeRawSvg}
    </svg>
  );
}`;
    }

    // Standard Lucide icon import & snippet
    return `import { ${componentName} } from 'iconcraft-icons';

<${componentName}
  size={${size}}
  strokeWidth={${strokeWidth}}
  ${strokeLinecap !== 'round' ? `strokeLinecap="${strokeLinecap}"\n  ` : ''}${color !== 'currentColor' ? `color="${color}"\n  ` : ''}/>`;
  }

  if (exportFormat === 'svg') {
    const inner =
      icon.isCustom && safeRawSvg ? `  ${safeRawSvg}` : renderLucideInnerSvg(componentName);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="${strokeLinecap}" stroke-linejoin="round">
${inner}
</svg>`;
  }

  if (exportFormat === 'jsx') {
    // Tailwind JSX friendly format
    return `<${componentName}
  className="w-[${size}px] h-[${size}px]"
  strokeWidth={${strokeWidth}}${color !== 'currentColor' ? `\n  color="${color}"` : ''}
/>`;
  }

  return '';
}
