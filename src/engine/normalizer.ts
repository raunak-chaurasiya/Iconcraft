/**
 * Client-Side SVG Normalizer & Input Sanitization Engine
 * Enforces strict tag/attribute allowlists, safe local fragment references (#id),
 * SVG 2.0 attributes, fill preservation, lightweight optimization, and 24x24 viewBox normalization.
 */

export const MAX_SVG_BYTES = 50_000;

const ALLOWED_SVG_TAGS = new Set([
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

const ALLOWED_SVG_ATTRS = new Set([
  'id',
  'href',
  'xlink:href',
  'd',
  'pathlength',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'fx',
  'fy',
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
  'transform-origin',
  'viewbox',
  'preserveaspectratio',
  'fill',
  'fill-rule',
  'fill-opacity',
  'clip-rule',
  'clip-path',
  'mask',
  'filter',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-miterlimit',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-opacity',
  'marker-start',
  'marker-mid',
  'marker-end',
  'markerwidth',
  'markerheight',
  'refx',
  'refy',
  'orient',
  'offset',
  'stop-color',
  'stop-opacity',
  'gradientunits',
  'gradienttransform',
  'patternunits',
  'maskunits',
  'clippathunits',
  'spreadmethod',
  'opacity',
]);

const UNSAFE_ATTR_VALUE = /javascript:|vbscript:|data:|expression\s*\(/i;
const LOCAL_FRAGMENT_REF = /^#[A-Za-z_][A-Za-z0-9_.:-]*$/;
const LOCAL_URL_FUNC = /^url\(\s*(#[A-Za-z_][A-Za-z0-9_.:-]*)\s*\)$/i;
const SAFE_ID_VALUE = /^[A-Za-z_][A-Za-z0-9_.:-]*$/;
const URL_REF_ATTRS = new Set([
  'clip-path',
  'mask',
  'filter',
  'marker-start',
  'marker-mid',
  'marker-end',
  'fill',
  'stroke',
]);

const SVG_TAG_TO_REACT: Record<string, string> = {
  clippath: 'clipPath',
  lineargradient: 'linearGradient',
  radialgradient: 'radialGradient',
};

const SVG_ATTR_TO_REACT: Record<string, string> = {
  viewbox: 'viewBox',
  pathlength: 'pathLength',
  preserveaspectratio: 'preserveAspectRatio',
  'fill-rule': 'fillRule',
  'fill-opacity': 'fillOpacity',
  'clip-rule': 'clipRule',
  'clip-path': 'clipPath',
  'transform-origin': 'transformOrigin',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-miterlimit': 'strokeMiterlimit',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stroke-opacity': 'strokeOpacity',
  'marker-start': 'markerStart',
  'marker-mid': 'markerMid',
  'marker-end': 'markerEnd',
  markerwidth: 'markerWidth',
  markerheight: 'markerHeight',
  refx: 'refX',
  refy: 'refY',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  gradientunits: 'gradientUnits',
  gradienttransform: 'gradientTransform',
  patternunits: 'patternUnits',
  maskunits: 'maskUnits',
  clippathunits: 'clipPathUnits',
  spreadmethod: 'spreadMethod',
  'xlink:href': 'href',
};

const SVG_ATTR_CANONICAL_XML: Record<string, string> = {
  viewbox: 'viewBox',
  pathlength: 'pathLength',
  preserveaspectratio: 'preserveAspectRatio',
  markerwidth: 'markerWidth',
  markerheight: 'markerHeight',
  refx: 'refX',
  refy: 'refY',
  gradientunits: 'gradientUnits',
  gradienttransform: 'gradientTransform',
  patternunits: 'patternUnits',
  maskunits: 'maskUnits',
  clippathunits: 'clipPathUnits',
  spreadmethod: 'spreadMethod',
  'xlink:href': 'href',
};

export interface SafeSvgElementNode {
  tag: string;
  attrs: Record<string, string>;
  children: SafeSvgElementNode[];
}

export interface NormalizedSvgResult {
  success: boolean;
  cleanSvg: string;
  innerMarkup: string;
  /** Root paint intent: stroke-based outline icons vs. filled logo-style artwork. */
  fillMode: 'outline' | 'filled';
  error?: string;
}

export function toReactSvgTagName(tagName: string): string {
  const lower = tagName.toLowerCase();
  return SVG_TAG_TO_REACT[lower] ?? lower;
}

export function toReactSvgAttrName(attrName: string): string {
  const lower = attrName.toLowerCase();
  return SVG_ATTR_TO_REACT[lower] ?? attrName;
}

function sanitizeAttributeValue(lowerName: string, rawValue: string): string | null {
  const value = rawValue.trim();
  if (!value || UNSAFE_ATTR_VALUE.test(value)) {
    return null;
  }

  if (lowerName === 'id') {
    return SAFE_ID_VALUE.test(value) ? value : null;
  }

  if (lowerName === 'href' || lowerName === 'xlink:href') {
    return LOCAL_FRAGMENT_REF.test(value) ? value : null;
  }

  if (/url\s*\(/i.test(value)) {
    if (!URL_REF_ATTRS.has(lowerName)) return null;
    const match = value.match(LOCAL_URL_FUNC);
    return match ? `url(${match[1]})` : null;
  }

  return value;
}

function formatCompactNumber(num: number): string {
  if (!Number.isFinite(num)) return '0';
  const rounded = Math.round(num * 1000) / 1000;
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

export function optimizeSvgPathData(d: string): string {
  return d
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/-?\d*\.?\d+(?:e[+-]?\d+)?/gi, (token) => {
      const parsed = Number(token);
      return Number.isFinite(parsed) ? formatCompactNumber(parsed) : token;
    })
    .replace(/\s*,\s*/g, ',');
}

function optimizeNumericAttribute(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/-?\d*\.?\d+(?:e[+-]?\d+)?/gi, (token) => {
      const parsed = Number(token);
      return Number.isFinite(parsed) ? formatCompactNumber(parsed) : token;
    });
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

function domElementToSafeNode(el: Element): SafeSvgElementNode | null {
  const tag = el.localName.toLowerCase();
  if (!ALLOWED_SVG_TAGS.has(tag) || tag === 'svg') {
    return null;
  }

  const attrs: Record<string, string> = {};
  for (const attr of Array.from(el.attributes)) {
    const lowerName = attr.name.toLowerCase();
    if (!ALLOWED_SVG_ATTRS.has(lowerName)) continue;
    const safeVal = sanitizeAttributeValue(lowerName, attr.value);
    if (safeVal === null) continue;
    const canonicalName = SVG_ATTR_CANONICAL_XML[lowerName] ?? lowerName;
    attrs[canonicalName] = safeVal;
  }

  const children: SafeSvgElementNode[] = [];
  for (const child of Array.from(el.children)) {
    const safeChild = domElementToSafeNode(child);
    if (safeChild) children.push(safeChild);
  }

  return { tag, attrs, children };
}

/**
 * Parses inner SVG markup using DOMParser and extracts an allowlisted AST tree
 * so callers can construct React elements or AST nodes without dangerouslySetInnerHTML.
 */
export function parseSafeSvgMarkup(rawInner: unknown): SafeSvgElementNode[] {
  if (typeof rawInner !== 'string' || !rawInner.trim() || typeof DOMParser === 'undefined') {
    return [];
  }

  const normalized = normalizeSvg(`<svg xmlns="http://www.w3.org/2000/svg">${rawInner}</svg>`);
  if (!normalized.success || !normalized.cleanSvg) {
    return [];
  }

  const parser = new DOMParser();
  const doc = parser.parseFromString(normalized.cleanSvg, 'image/svg+xml');
  if (doc.querySelector('parsererror')) {
    return [];
  }

  const root = doc.querySelector('svg');
  if (!root) return [];

  const nodes: SafeSvgElementNode[] = [];
  for (const child of Array.from(root.children)) {
    const safeChild = domElementToSafeNode(child);
    if (safeChild) nodes.push(safeChild);
  }
  return nodes;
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
        fillMode: 'outline',
        error: 'SVG markup cannot be empty.',
      };
    }

    const byteLength =
      typeof TextEncoder !== 'undefined'
        ? new TextEncoder().encode(rawSvgString).byteLength
        : rawSvgString.length;

    if (byteLength > MAX_SVG_BYTES) {
      const kb = (byteLength / 1024).toFixed(1);
      return {
        success: false,
        cleanSvg: '',
        innerMarkup: '',
        fillMode: 'outline',
        error: `SVG is ${kb}KB, which exceeds the 50KB safety limit.`,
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
        fillMode: 'outline',
        error: 'Invalid SVG format or corrupted XML markup.',
      };
    }

    const svgElement = doc.querySelector('svg');
    if (!svgElement) {
      return {
        success: false,
        cleanSvg: '',
        innerMarkup: '',
        fillMode: 'outline',
        error: 'No root <svg> element found.',
      };
    }

    // Read root dimensions and fill intent before allowlisting strips non-standard attrs
    let viewBox = svgElement.getAttribute('viewBox');
    const width = svgElement.getAttribute('width');
    const height = svgElement.getAttribute('height');
    const rootRawFill = svgElement.getAttribute('fill')?.trim();
    const rootRawStroke = svgElement.getAttribute('stroke')?.trim();
    const isFillBasedRoot =
      Boolean(rootRawFill && rootRawFill !== 'none') &&
      (!rootRawStroke || rootRawStroke === 'none');

    // 1. Strict tag allowlist across descendants
    for (const el of Array.from(svgElement.querySelectorAll('*'))) {
      if (!ALLOWED_SVG_TAGS.has(el.localName.toLowerCase())) {
        el.remove();
      }
    }

    // 2. Strict attribute allowlist, local fragment validation, and optimization
    const remainingElements = [svgElement, ...Array.from(svgElement.querySelectorAll('*'))];
    for (const el of remainingElements) {
      for (const attr of Array.from(el.attributes)) {
        const lowerName = attr.name.toLowerCase();
        if (!ALLOWED_SVG_ATTRS.has(lowerName)) {
          el.removeAttribute(attr.name);
          continue;
        }

        const safeVal = sanitizeAttributeValue(lowerName, attr.value);
        if (safeVal === null) {
          el.removeAttribute(attr.name);
          continue;
        }

        // Remove redundant default opacity attributes
        if (
          (lowerName === 'opacity' ||
            lowerName === 'fill-opacity' ||
            lowerName === 'stroke-opacity') &&
          Number(safeVal) === 1
        ) {
          el.removeAttribute(attr.name);
          continue;
        }

        // Normalize xlink:href to SVG 2.0 href and optimize path/coordinate data
        let nextVal = safeVal;
        if (lowerName === 'd') {
          nextVal = optimizeSvgPathData(safeVal);
        } else if (
          lowerName === 'points' ||
          lowerName === 'cx' ||
          lowerName === 'cy' ||
          lowerName === 'r' ||
          lowerName === 'rx' ||
          lowerName === 'ry' ||
          lowerName === 'x' ||
          lowerName === 'y' ||
          lowerName === 'x1' ||
          lowerName === 'y1' ||
          lowerName === 'x2' ||
          lowerName === 'y2'
        ) {
          nextVal = optimizeNumericAttribute(safeVal);
        }

        const canonicalName = SVG_ATTR_CANONICAL_XML[lowerName];
        if (canonicalName && canonicalName !== attr.name) {
          el.removeAttribute(attr.name);
          el.setAttribute(canonicalName, nextVal);
        } else if (nextVal !== attr.value) {
          el.setAttribute(attr.name, nextVal);
        }
      }
    }

    // Prune empty <g> containers left behind after stripping disallowed tags/attrs
    for (const group of Array.from(svgElement.querySelectorAll('g')).reverse()) {
      if (group.children.length === 0 && group.attributes.length === 0) {
        group.remove();
      }
    }

    // 3. Standardize viewBox and root SVG presentation attributes
    if (!viewBox && width && height) {
      const w = parseFloat(width.replace(/[^0-9.]/g, '')) || 24;
      const h = parseFloat(height.replace(/[^0-9.]/g, '')) || 24;
      viewBox = `0 0 ${formatCompactNumber(w)} ${formatCompactNumber(h)}`;
    }

    if (!viewBox || UNSAFE_ATTR_VALUE.test(viewBox)) {
      viewBox = '0 0 24 24';
    } else {
      viewBox = optimizeNumericAttribute(viewBox);
    }

    svgElement.removeAttribute('width');
    svgElement.removeAttribute('height');
    svgElement.setAttribute('viewBox', viewBox);
    if (isFillBasedRoot) {
      // Filled artwork must not inherit an outline from the stroke defaults.
      svgElement.setAttribute('fill', 'currentColor');
      svgElement.setAttribute('stroke', 'none');
      svgElement.removeAttribute('stroke-width');
      svgElement.removeAttribute('stroke-linecap');
      svgElement.removeAttribute('stroke-linejoin');
    } else {
      svgElement.setAttribute('fill', 'none');
      svgElement.setAttribute('stroke', 'currentColor');
      svgElement.setAttribute('stroke-width', '2');
      svgElement.setAttribute('stroke-linecap', 'round');
      svgElement.setAttribute('stroke-linejoin', 'round');
    }

    // 4. Normalize stroke/fill on child shape elements without breaking filled icons or url(#id) gradients
    const drawableElements = svgElement.querySelectorAll(
      'path, circle, rect, line, polyline, polygon, ellipse, use'
    );
    drawableElements.forEach((el) => {
      const stroke = el.getAttribute('stroke');
      if (stroke && stroke !== 'none' && !LOCAL_URL_FUNC.test(stroke)) {
        el.setAttribute('stroke', 'currentColor');
      }

      const fill = el.getAttribute('fill');
      if (isFillBasedRoot) {
        // Children that relied on the root fill need it inlined, because only the
        // inner markup survives into the stored custom icon.
        if (fill === null || (fill !== 'none' && !LOCAL_URL_FUNC.test(fill))) {
          el.setAttribute('fill', 'currentColor');
        }
      } else if (fill && fill !== 'none' && fill !== 'currentColor' && !LOCAL_URL_FUNC.test(fill)) {
        el.setAttribute('fill', 'currentColor');
      }
    });

    const serializer = new XMLSerializer();
    const cleanSvg = serializer.serializeToString(svgElement);
    const innerMarkup = svgElement.innerHTML;
    const fillMode: NormalizedSvgResult['fillMode'] = isFillBasedRoot ? 'filled' : 'outline';

    return {
      success: true,
      cleanSvg,
      innerMarkup,
      fillMode,
    };
  } catch (err) {
    return {
      success: false,
      cleanSvg: '',
      innerMarkup: '',
      fillMode: 'outline',
      error: (err as Error).message || 'Failed to parse and normalize SVG.',
    };
  }
}
