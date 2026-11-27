import type { CustomizerSettings, IconItem } from '../types';
import { getLucideIconNodes } from './catalog';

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
  const { strokeWidth, size, strokeLinecap, color, exportFormat } = settings;

  if (exportFormat === 'tsx') {
    if (icon.isCustom && icon.rawSvg) {
      // Custom uploaded SVG -> Standalone production-ready React TSX component
      return `import React from 'react';

export interface ${icon.componentName}Props extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number;
  color?: string;
}

export function ${icon.componentName}({
  size = ${size},
  strokeWidth = ${strokeWidth},
  color = '${color === 'currentColor' ? 'currentColor' : color}',
  className = '',
  ...props
}: ${icon.componentName}Props) {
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
      ${icon.rawSvg}
    </svg>
  );
}`;
    }

    // Standard Lucide icon import & snippet
    return `import { ${icon.componentName} } from 'iconcraft-icons';

<${icon.componentName}
  size={${size}}
  strokeWidth={${strokeWidth}}
  ${strokeLinecap !== 'round' ? `strokeLinecap="${strokeLinecap}"\n  ` : ''}${color !== 'currentColor' ? `color="${color}"\n  ` : ''}/>`;
  }

  if (exportFormat === 'svg') {
    const inner =
      icon.isCustom && icon.rawSvg ? `  ${icon.rawSvg}` : renderLucideInnerSvg(icon.componentName);

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="${strokeLinecap}" stroke-linejoin="round">
${inner}
</svg>`;
  }

  if (exportFormat === 'jsx') {
    // Tailwind JSX friendly format
    return `<${icon.componentName}
  className="w-[${size}px] h-[${size}px]"
  strokeWidth={${strokeWidth}}${color !== 'currentColor' ? `\n  color="${color}"` : ''}
/>`;
  }

  return '';
}
