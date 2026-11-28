/**
 * Client-Side SVG Normalizer & Input Sanitization Engine
 * Enforces strict tag/attribute allowlists, normalizes viewBox to 0 0 24 24,
 * maps colors to currentColor, and sanitizes exported identifiers/colors/filenames.
 */

export const MAX_SVG_BYTES = 50_000;

const ALLOWED_SVG_TAGS = new Set([
  'svg',
  'g',
  'path',
  'circle',
  'rect',
  'line',
  'polyline',
  'polygon',
  'ellipse',
]);

const ALLOWED_SVG_ATTRS = new Set([
  'd',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'x',
  'y',
  'x1',
  'y1',
  'x2',
  'y2',
  'width',
  'height',
  'points',
  'transform',
  'viewbox',
  'fill',
  'fill-rule',
  'fill-opacity',
  'clip-rule',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-miterlimit',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-opacity',
  'opacity',
]);

const UNSAFE_ATTR_VALUE = /url\s*\(|javascript:|vbscript:|data:/i;

export interface NormalizedSvgResult {
  success: boolean;
  cleanSvg: string;
  innerMarkup: string;
  error?: string;
}

export function sanitizeColor(color: unknown): string {
  if (typeof color !== 'string') return 'currentColor';
  const trimmed = color.trim();
  if (trimmed === 'currentColor') return 'currentColor';
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(trimmed)
    ? trimmed
    : 'currentColor';
}

export function sanitizeIdentifier(name: unknown, fallback = 'Icon'): string {
  if (typeof name !== 'string') return fallback;
  const cleaned = name.replace(/[^a-zA-Z0-9_$]/g, '');
  if (!cleaned) return fallback;
  return /^[A-Za-z_$]/.test(cleaned) ? cleaned : `Icon${cleaned}`;
}

export function sanitizeFileStem(id: unknown, fallback = 'icon'): string {
  if (typeof id !== 'string') return fallback;
  const cleaned = id.replace(/[^a-zA-Z0-9_-]/g, '-').replace(/^-+|-+$/g, '');
  return cleaned || fallback;
}

export function buildCustomIconNames(proposal: string): {
  name: string;
  componentName: string;
} {
  const pascal = proposal
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

  const safeBase = pascal ? (/^[A-Za-z]/.test(pascal) ? pascal : `Custom${pascal}`) : 'Custom';
  const componentName = safeBase.endsWith('Icon') ? safeBase : `${safeBase}Icon`;
  return { name: safeBase, componentName };
}

export function sanitizeSvgInnerMarkup(rawInner: unknown): string {
  if (typeof rawInner !== 'string' || !rawInner.trim() || typeof DOMParser === 'undefined') {
    return '';
  }
  const result = normalizeSvg(`<svg xmlns="http://www.w3.org/2000/svg">${rawInner}</svg>`);
  return result.success ? result.innerMarkup : '';
}

export function normalizeSvg(rawSvgString: string): NormalizedSvgResult {
  try {
    if (typeof rawSvgString !== 'string' || !rawSvgString.trim()) {
      return {
        success: false,
        cleanSvg: '',
        innerMarkup: '',
        error: 'SVG markup cannot be empty.',
      };
    }

    if (rawSvgString.length > MAX_SVG_BYTES) {
      return {
        success: false,
        cleanSvg: '',
        innerMarkup: '',
        error: 'SVG exceeds the 50KB safety limit.',
      };
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(rawSvgString, 'image/svg+xml');

    const parserError = doc.querySelector('parsererror');
    if (parserError) {
      return {
        success: false,
        cleanSvg: '',
        innerMarkup: '',
        error: 'Invalid SVG format or corrupted XML markup.',
      };
    }

    const svgElement = doc.querySelector('svg');
    if (!svgElement) {
      return {
        success: false,
        cleanSvg: '',
        innerMarkup: '',
        error: 'No root <svg> element found.',
      };
    }

    // Read root dimensions before attribute allowlisting strips non-standard attrs
    let viewBox = svgElement.getAttribute('viewBox');
    const width = svgElement.getAttribute('width');
    const height = svgElement.getAttribute('height');

    // 1. Strict tag & attribute allowlist across descendants and root
    for (const el of Array.from(svgElement.querySelectorAll('*'))) {
      if (!ALLOWED_SVG_TAGS.has(el.localName.toLowerCase())) {
        el.remove();
      }
    }

    const remainingElements = [svgElement, ...Array.from(svgElement.querySelectorAll('*'))];
    for (const el of remainingElements) {
      for (const attr of Array.from(el.attributes)) {
        const lowerName = attr.name.toLowerCase();
        if (!ALLOWED_SVG_ATTRS.has(lowerName) || UNSAFE_ATTR_VALUE.test(attr.value)) {
          el.removeAttribute(attr.name);
        }
      }
    }

    // 2. Standardize viewBox and root SVG presentation attributes
    if (!viewBox && width && height) {
      const w = parseFloat(width.replace(/[^0-9.]/g, '')) || 24;
      const h = parseFloat(height.replace(/[^0-9.]/g, '')) || 24;
      viewBox = `0 0 ${w} ${h}`;
    }

    if (!viewBox || UNSAFE_ATTR_VALUE.test(viewBox)) {
      viewBox = '0 0 24 24';
    }

    svgElement.removeAttribute('width');
    svgElement.removeAttribute('height');
    svgElement.setAttribute('viewBox', viewBox);
    svgElement.setAttribute('fill', 'none');
    svgElement.setAttribute('stroke', 'currentColor');
    svgElement.setAttribute('stroke-width', '2');
    svgElement.setAttribute('stroke-linecap', 'round');
    svgElement.setAttribute('stroke-linejoin', 'round');

    // 3. Normalize stroke/fill on child shape elements
    const drawableElements = svgElement.querySelectorAll('path, circle, rect, line, polyline, polygon, ellipse');
    drawableElements.forEach((el) => {
      const stroke = el.getAttribute('stroke');
      if (stroke && stroke !== 'none') {
        el.setAttribute('stroke', 'currentColor');
      }

      const fill = el.getAttribute('fill');
      if (fill && fill !== 'none' && fill !== 'currentColor') {
        el.setAttribute('fill', 'none');
      }
    });

    const serializer = new XMLSerializer();
    const cleanSvg = serializer.serializeToString(svgElement);
    const innerMarkup = svgElement.innerHTML;

    return {
      success: true,
      cleanSvg,
      innerMarkup,
    };
  } catch (err) {
    return {
      success: false,
      cleanSvg: '',
      innerMarkup: '',
      error: (err as Error).message || 'Failed to parse and normalize SVG.',
    };
  }
}
