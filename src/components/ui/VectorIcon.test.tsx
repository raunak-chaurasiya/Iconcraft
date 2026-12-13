import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { VectorIcon } from './VectorIcon';
import type { CustomIconItem, StandardIconItem } from '../../types';

describe('VectorIcon', () => {
  it('renders custom SVG nodes via DOMParser without executing or injecting unsafe HTML', () => {
    const maliciousCustomIcon: CustomIconItem = {
      id: 'xss-test',
      name: 'XssTest',
      componentName: 'XssTestIcon',
      category: 'custom',
      tags: ['custom'],
      isCustom: true,
      rawSvg:
        '<path d="M2 2L22 22" onclick="window.__xss=true" /><script>window.__xss=true</script><image href="javascript:alert(1)" />',
    };

    const { container } = render(
      <VectorIcon icon={maliciousCustomIcon} size={24} strokeWidth={2} color="#111111" />
    );

    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('image')).toBeNull();
    const pathEl = container.querySelector('path');
    expect(pathEl).not.toBeNull();
    expect(pathEl?.getAttribute('d')).toBe('M2 2L22 22');
    expect(pathEl?.getAttribute('onclick')).toBeNull();
  });

  it('renders standard Lucide icon nodes directly without importing full lucide-react registry', () => {    const standardIcon: StandardIconItem = {
      id: 'sample-line',
      name: 'Sample Line',
      componentName: 'SampleLine',
      category: 'general',
      tags: ['line'],
      isCustom: false,
      nodes: [['line', { x1: 4, y1: 12, x2: 20, y2: 12 }]],
    };

    const { container } = render(
      <VectorIcon icon={standardIcon} size={20} strokeWidth={1.5} />
    );

    const lineEl = container.querySelector('line');
    expect(lineEl).not.toBeNull();
    expect(lineEl?.getAttribute('x1')).toBe('4');
    expect(lineEl?.getAttribute('x2')).toBe('20');
  });

  it('renders filled custom artwork without an outline stroke', () => {
    const filledIcon: CustomIconItem = {
      id: 'filled-logo',
      name: 'FilledLogo',
      componentName: 'FilledLogoIcon',
      category: 'custom',
      tags: ['custom'],
      isCustom: true,
      fillMode: 'filled',
      rawSvg: '<path d="M4 4h16v16H4z" fill="currentColor" />',
    };

    const { container } = render(<VectorIcon icon={filledIcon} size={24} strokeWidth={2} />);

    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('stroke')).toBe('none');
    expect(svg?.getAttribute('fill')).toBe('currentColor');
    expect(svg?.hasAttribute('stroke-width')).toBe(false);
  });
});
