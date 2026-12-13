import { describe, it, expect } from 'vitest';
import {
  MAX_SVG_BYTES,
  sanitizeColor,
  sanitizeIdentifier,
  sanitizeFileStem,
  buildCustomIconNames,
  sanitizeSvgInnerMarkup,
  parseSafeSvgMarkup,
  optimizeSvgPathData,
  normalizeSvg,
} from './normalizer';

describe('normalizer', () => {
  it('sanitizeColor allows currentColor and hex only', () => {
    expect(sanitizeColor('currentColor')).toBe('currentColor');
    expect(sanitizeColor(' #0f0 ')).toBe('#0f0');
    expect(sanitizeColor('#121212')).toBe('#121212');
    expect(sanitizeColor('#12121280')).toBe('#12121280');
    expect(sanitizeColor('red; background:url(x)')).toBe('currentColor');
    expect(sanitizeColor(null)).toBe('currentColor');
  });

  it('sanitizeIdentifier strips unsafe chars and fixes numeric prefix', () => {
    expect(sanitizeIdentifier('ArrowRight')).toBe('ArrowRight');
    expect(sanitizeIdentifier('123Badge')).toBe('Icon123Badge');
    expect(sanitizeIdentifier('Bad; alert(1) />')).toBe('Badalert1');
    expect(sanitizeIdentifier('!!!')).toBe('Icon');
  });

  it('sanitizeFileStem strips path separators and leading/trailing dashes', () => {
    expect(sanitizeFileStem('../../etc/passwd')).toBe('etc-passwd');
    expect(sanitizeFileStem('icon-star_01')).toBe('icon-star_01');
    expect(sanitizeFileStem('///')).toBe('icon');
  });

  it('buildCustomIconNames generates valid PascalCase Icon name', () => {
    expect(buildCustomIconNames('my-custom brand!')).toEqual({
      name: 'MyCustomBrand',
      componentName: 'MyCustomBrandIcon',
    });
    expect(buildCustomIconNames('42-badge')).toEqual({
      name: 'Custom42Badge',
      componentName: 'Custom42BadgeIcon',
    });
  });

  it('sanitizeSvgInnerMarkup strips unsafe tags and event handlers', () => {
    expect(sanitizeSvgInnerMarkup('')).toBe('');
    const sanitized = sanitizeSvgInnerMarkup(
      '<path d="M0 0L10 10" onclick="alert(1)"/><script>alert(1)</script><foreignObject><div>bad</div></foreignObject>'
    );
    expect(sanitized).toContain('<path');
    expect(sanitized).toContain('d="M0 0L10 10"');
    expect(sanitized).not.toContain('<script');
    expect(sanitized).not.toContain('onclick');
    expect(sanitized).not.toContain('foreignObject');
  });

  it('supports SVG 2.0 tags/attrs, local #id fragment refs, and blocks external url()', () => {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 24 24">
        <defs>
          <clipPath id="badgeClip"><rect x="2" y="2" width="20" height="20" /></clipPath>
          <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#000000" />
          </linearGradient>
        </defs>
        <path d="M2 2h20" pathLength="100" clip-path="url(#badgeClip)" fill="url(#grad)" />
        <use xlink:href="#badgeClip" />
        <use href="https://evil.example/a.svg#x" />
        <path d="M0 0" filter="url(https://evil.example/filter.svg#f)" />
      </svg>
    `;
    const res = normalizeSvg(svg);
    expect(res.success).toBe(true);
    expect(res.cleanSvg).toContain('id="badgeClip"');
    expect(res.cleanSvg).toContain('clip-path="url(#badgeClip)"');
    expect(res.cleanSvg).toContain('fill="url(#grad)"');
    expect(res.cleanSvg).toContain('pathLength="100"');
    expect(res.cleanSvg).toContain('href="#badgeClip"');
    expect(res.cleanSvg).not.toContain('evil.example');
  });

  it('preserves filled icon intent as currentColor without adding an outline', () => {
    const res = normalizeSvg('<svg fill="#3B82F6" viewBox="0 0 24 24"><path d="M4 4h16v16H4z" fill="#3B82F6" /></svg>');
    expect(res.success).toBe(true);
    expect(res.fillMode).toBe('filled');
    expect(res.cleanSvg).toContain('fill="currentColor"');
    expect(res.cleanSvg).toContain('stroke="none"');
    expect(res.cleanSvg).not.toContain('stroke-width="2"');
  });

  it('inlines inherited root fill into children so filled icons survive inner-markup storage', () => {
    const res = normalizeSvg('<svg viewBox="0 0 24 24" fill="#3B82F6"><path d="M4 4h16v16H4z" /><circle cx="12" cy="12" r="3" /></svg>');
    expect(res.success).toBe(true);
    expect(res.fillMode).toBe('filled');
    expect(res.cleanSvg).toContain('stroke="none"');
    expect(res.innerMarkup.match(/fill="currentColor"/g)?.length).toBe(2);
  });

  it('keeps outline intent for stroke-based icons', () => {
    const res = normalizeSvg('<svg viewBox="0 0 24 24"><path d="M2 2h20" /></svg>');
    expect(res.fillMode).toBe('outline');
    expect(res.cleanSvg).toContain('stroke="currentColor"');
    expect(res.cleanSvg).toContain('stroke-width="2"');
  });

  it('optimizes path precision, redundant opacity, and empty groups', () => {
    expect(optimizeSvgPathData('M 12.00000 4.123456 L 20.500 8')).toBe('M 12 4.123 L 20.5 8');
    const res = normalizeSvg('<svg><g></g><path d="M 1.000 2.000" opacity="1" /></svg>');
    expect(res.success).toBe(true);
    expect(res.innerMarkup).not.toContain('<g');
    expect(res.innerMarkup).not.toContain('opacity=');
    expect(res.innerMarkup).toContain('d="M 1 2"');
  });

  it('parseSafeSvgMarkup builds allowlisted AST nodes via DOMParser', () => {
    const nodes = parseSafeSvgMarkup(
      '<g stroke-width="1.5"><path d="M2 2h20" fill-rule="evenodd" onmouseover="alert(1)" /></g><script>evil()</script>'
    );
    expect(nodes).toHaveLength(1);
    expect(nodes[0].tag).toBe('g');
    expect(nodes[0].attrs['stroke-width']).toBe('1.5');
    expect(nodes[0].children).toHaveLength(1);
    expect(nodes[0].children[0].tag).toBe('path');
    expect(nodes[0].children[0].attrs).toEqual({
      d: 'M2 2h20',
      'fill-rule': 'evenodd',
    });
  });

  it('normalizeSvg rejects empty or oversized input with byte feedback', () => {
    expect(normalizeSvg('   ').success).toBe(false);
    const oversized = `<svg>${'a'.repeat(MAX_SVG_BYTES)}</svg>`;
    const res = normalizeSvg(oversized);
    expect(res.success).toBe(false);
    expect(res.error ?? '').toMatch(/50KB/);
  });
});
