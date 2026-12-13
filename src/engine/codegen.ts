import type { CustomizerSettings, IconItem, LucideNode } from '../types';
import { getLucideIconNodes } from './catalog';
import {
  parseSafeSvgMarkup,
  sanitizeColor,
  sanitizeIdentifier,
  toReactSvgAttrName,
  toReactSvgTagName,
  type SafeSvgElementNode,
} from './normalizer';

const VALID_LINECAPS = new Set(['round', 'square', 'butt']);
const SAFE_SVG_TAG_RE =
  /^(svg|g|defs|symbol|use|mask|clipPath|clippath|marker|linearGradient|lineargradient|radialGradient|radialgradient|stop|pattern|path|circle|rect|line|polyline|polygon|ellipse)$/;
const SAFE_ATTR_NAME_RE = /^[a-zA-Z][a-zA-Z0-9:-]*$/;

type JsExpr =
  | { kind: 'ident'; name: string }
  | { kind: 'number'; value: number }
  | { kind: 'string'; value: string };

type JsxAttr =
  | { kind: 'attr'; name: string; value: JsExpr }
  | { kind: 'spread'; name: string };

interface JsxElementNode {
  kind: 'jsx';
  tag: string;
  attrs: JsxAttr[];
  children: JsxElementNode[];
}

interface TsImportDecl {
  kind: 'import';
  named: string[];
  defaultImport?: string;
  from: string;
}

interface TsInterfaceDecl {
  kind: 'interface';
  name: string;
  extendsClause: string;
  properties: Array<{ name: string; type: string; optional?: boolean }>;
}

interface TsFunctionDecl {
  kind: 'function';
  name: string;
  params: Array<{ name: string; defaultValue?: JsExpr }>;
  restParam: string;
  paramsType: string;
  body: JsxElementNode;
}

type TsModuleStatement = TsImportDecl | TsInterfaceDecl | TsFunctionDecl | JsxElementNode;

interface SvgElementAst {
  kind: 'svgElement';
  tag: string;
  attrs: Array<{ name: string; value: string }>;
  children: Array<SvgElementAst | SvgCommentAst>;
}

interface SvgCommentAst {
  kind: 'svgComment';
  text: string;
}

function escapeSingleQuotedString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, '\\n');
}

function escapeXmlAttrValue(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function assertSafeTag(tag: string): string {
  if (SAFE_SVG_TAG_RE.test(tag)) return tag;
  return sanitizeIdentifier(tag, 'path');
}

function printJsExpr(expr: JsExpr): string {
  switch (expr.kind) {
    case 'ident':
      return sanitizeIdentifier(expr.name);
    case 'number':
      return String(Number.isFinite(expr.value) ? expr.value : 0);
    case 'string':
      return `'${escapeSingleQuotedString(expr.value)}'`;
  }
}

function printJsxAttr(attr: JsxAttr): string {
  if (attr.kind === 'spread') {
    return `{...${sanitizeIdentifier(attr.name, 'props')}}`;
  }
  const attrName = SAFE_ATTR_NAME_RE.test(attr.name) ? attr.name : 'data-attr';
  if (attr.value.kind === 'string') {
    return `${attrName}="${escapeXmlAttrValue(attr.value.value)}"`;
  }
  return `${attrName}={${printJsExpr(attr.value)}}`;
}

function printJsxElement(node: JsxElementNode, indent = 0): string {
  const pad = ' '.repeat(indent);
  const tag = assertSafeTag(node.tag);
  const renderedAttrs = node.attrs.map(printJsxAttr);

  if (node.children.length === 0) {
    if (renderedAttrs.length === 0) {
      return `${pad}<${tag} />`;
    }
    if (renderedAttrs.length <= 2 && renderedAttrs.join(' ').length <= 60) {
      return `${pad}<${tag} ${renderedAttrs.join(' ')} />`;
    }
    const attrLines = renderedAttrs.map((a) => `${pad}  ${a}`).join('\n');
    return `${pad}<${tag}\n${attrLines}\n${pad}/>`;
  }

  const openTag =
    renderedAttrs.length === 0
      ? `${pad}<${tag}>`
      : renderedAttrs.length <= 2 && renderedAttrs.join(' ').length <= 60
        ? `${pad}<${tag} ${renderedAttrs.join(' ')}>`
        : `${pad}<${tag}\n${renderedAttrs.map((a) => `${pad}  ${a}`).join('\n')}\n${pad}>`;

  const childLines = node.children.map((child) => printJsxElement(child, indent + 2)).join('\n');
  return `${openTag}\n${childLines}\n${pad}</${tag}>`;
}

function printTsModule(statements: TsModuleStatement[]): string {
  return statements
    .map((stmt) => {
      switch (stmt.kind) {
        case 'import': {
          const parts: string[] = [];
          if (stmt.defaultImport) {
            parts.push(sanitizeIdentifier(stmt.defaultImport, 'React'));
          }
          if (stmt.named.length > 0) {
            parts.push(`{ ${stmt.named.map((n) => sanitizeIdentifier(n)).join(', ')} }`);
          }
          return `import ${parts.join(', ')} from '${escapeSingleQuotedString(stmt.from)}';`;
        }
        case 'interface': {
          const props = stmt.properties
            .map(
              (p) =>
                `  ${sanitizeIdentifier(p.name)}${p.optional ? '?' : ''}: ${p.type};`
            )
            .join('\n');
          return `export interface ${sanitizeIdentifier(stmt.name)} extends ${stmt.extendsClause} {\n${props}\n}`;
        }
        case 'function': {
          const paramLines = stmt.params.map((p) => {
            const name = sanitizeIdentifier(p.name);
            return p.defaultValue ? `  ${name} = ${printJsExpr(p.defaultValue)},` : `  ${name},`;
          });
          paramLines.push(`  ...${sanitizeIdentifier(stmt.restParam, 'props')}`);
          return [
            `export function ${sanitizeIdentifier(stmt.name)}({`,
            ...paramLines,
            `}: ${sanitizeIdentifier(stmt.paramsType)}) {`,
            '  return (',
            printJsxElement(stmt.body, 4),
            '  );',
            '}',
          ].join('\n');
        }
        case 'jsx':
          return printJsxElement(stmt, 0);
      }
    })
    .join('\n\n');
}

function printSvgAst(node: SvgElementAst | SvgCommentAst, indent = 0): string {
  const pad = ' '.repeat(indent);
  if (node.kind === 'svgComment') {
    const safeText = node.text.replace(/--/g, '- -');
    return `${pad}<!-- ${safeText} -->`;
  }

  const tag = SAFE_SVG_TAG_RE.test(node.tag) ? node.tag : 'path';
  const attrsStr = node.attrs
    .filter((a) => SAFE_ATTR_NAME_RE.test(a.name))
    .map((a) => `${a.name}="${escapeXmlAttrValue(a.value)}"`)
    .join(' ');
  const open = attrsStr ? `${pad}<${tag} ${attrsStr}` : `${pad}<${tag}`;

  if (node.children.length === 0) {
    return `${open} />`;
  }

  const childrenStr = node.children.map((c) => printSvgAst(c, indent + 2)).join('\n');
  return `${open}>\n${childrenStr}\n${pad}</${tag}>`;
}

function safeSvgNodesToJsx(nodes: SafeSvgElementNode[]): JsxElementNode[] {
  return nodes.map((node) => ({
    kind: 'jsx',
    tag: assertSafeTag(toReactSvgTagName(node.tag)),
    attrs: Object.entries(node.attrs).map(([name, value]) => ({
      kind: 'attr',
      name: toReactSvgAttrName(name),
      value: { kind: 'string', value },
    })),
    children: safeSvgNodesToJsx(node.children),
  }));
}

function safeSvgNodesToSvgAst(nodes: SafeSvgElementNode[]): SvgElementAst[] {
  return nodes.map((node) => ({
    kind: 'svgElement',
    tag: assertSafeTag(toReactSvgTagName(node.tag)),
    attrs: Object.entries(node.attrs).map(([name, value]) => ({ name, value })),
    children: safeSvgNodesToSvgAst(node.children),
  }));
}

function lucideNodesToSvgAst(nodes: LucideNode[]): Array<SvgElementAst | SvgCommentAst> {
  if (nodes.length === 0) {
    return [{ kind: 'svgComment', text: 'Use in HTML or Figma' }];
  }
  return nodes.map(([tag, attrs]) => ({
    kind: 'svgElement',
    tag: assertSafeTag(tag),
    attrs: Object.entries(attrs)
      .filter(([k]) => k !== 'key')
      .map(([name, value]) => ({ name, value: String(value) })),
    children: [],
  }));
}

export function generateImportStatement(names: string[], from: string): string {
  const unique = Array.from(new Set(names.map((n) => sanitizeIdentifier(n))));
  if (unique.length === 0) return '';
  return printTsModule([{ kind: 'import', named: unique, from }]);
}

export function generateJsxUsage(icon: IconItem, settings: CustomizerSettings): string {
  const name = sanitizeIdentifier(icon.componentName);
  const strokeWidth = Number.isFinite(settings.strokeWidth) ? settings.strokeWidth : 2;
  const size = Number.isFinite(settings.size) ? settings.size : 24;
  const attrs: JsxAttr[] =
    settings.exportFormat === 'jsx'
      ? [
          {
            kind: 'attr',
            name: 'className',
            value: {
              kind: 'string',
              value: `w-[${size}px] h-[${size}px]${settings.color === 'currentColor' ? ' text-current' : ''}`,
            },
          },
          { kind: 'attr', name: 'strokeWidth', value: { kind: 'number', value: strokeWidth } },
        ]
      : [
          { kind: 'attr', name: 'size', value: { kind: 'number', value: size } },
          { kind: 'attr', name: 'strokeWidth', value: { kind: 'number', value: strokeWidth } },
        ];

  return printJsxElement({ kind: 'jsx', tag: name, attrs, children: [] });
}

function getNormalizedSvgParts(
  icon: IconItem,
  componentName: string
): {
  customNodes: SafeSvgElementNode[];
  lucideNodes: LucideNode[];
} {
  if (icon.isCustom) {
    return { customNodes: parseSafeSvgMarkup(icon.rawSvg), lucideNodes: [] };
  }
  const lucideNodes =
    icon.nodes && icon.nodes.length > 0 ? icon.nodes : getLucideIconNodes(componentName);
  return { customNodes: [], lucideNodes };
}

export function generateExportCode(icon: IconItem, settings: CustomizerSettings): string {
  const strokeWidth = Number.isFinite(settings.strokeWidth) ? settings.strokeWidth : 2;
  const size = Number.isFinite(settings.size) ? settings.size : 24;
  const strokeLinecap = VALID_LINECAPS.has(settings.strokeLinecap) ? settings.strokeLinecap : 'round';
  const color = sanitizeColor(settings.color);
  const componentName = sanitizeIdentifier(icon.componentName);
  const { customNodes: safeCustomNodes, lucideNodes } = getNormalizedSvgParts(icon, componentName);
  const { exportFormat } = settings;
  // Filled logo-style artwork exports without outline stroke defaults.
  const isFilledCustom = icon.isCustom && icon.fillMode === 'filled';

  if (exportFormat === 'tsx') {
    if (icon.isCustom && safeCustomNodes.length > 0) {
      const propsTypeName = `${componentName}Props`;
      const statements: TsModuleStatement[] = [
        { kind: 'import', defaultImport: 'React', named: [], from: 'react' },
        {
          kind: 'interface',
          name: propsTypeName,
          extendsClause: 'React.SVGProps<SVGSVGElement>',
          properties: [
            { name: 'size', type: 'number | string', optional: true },
            { name: 'strokeWidth', type: 'number', optional: true },
            { name: 'color', type: 'string', optional: true },
          ],
        },
        {
          kind: 'function',
          name: componentName,
          paramsType: propsTypeName,
          params: [
            { name: 'size', defaultValue: { kind: 'number', value: size } },
            { name: 'strokeWidth', defaultValue: { kind: 'number', value: strokeWidth } },
            { name: 'color', defaultValue: { kind: 'string', value: color } },
            { name: 'className', defaultValue: { kind: 'string', value: '' } },
          ],
          restParam: 'props',
          body: {
            kind: 'jsx',
            tag: 'svg',
            attrs: [
              { kind: 'attr', name: 'xmlns', value: { kind: 'string', value: 'http://www.w3.org/2000/svg' } },
              { kind: 'attr', name: 'width', value: { kind: 'ident', name: 'size' } },
              { kind: 'attr', name: 'height', value: { kind: 'ident', name: 'size' } },
              { kind: 'attr', name: 'viewBox', value: { kind: 'string', value: '0 0 24 24' } },
              { kind: 'attr', name: 'fill', value: { kind: 'string', value: isFilledCustom ? 'currentColor' : 'none' } },
              {
                kind: 'attr',
                name: 'stroke',
                value: isFilledCustom ? { kind: 'string', value: 'none' } : { kind: 'ident', name: 'color' },
              },
              ...(isFilledCustom
                ? []
                : ([
                    { kind: 'attr', name: 'strokeWidth', value: { kind: 'ident', name: 'strokeWidth' } },
                    {
                      kind: 'attr',
                      name: 'strokeLinecap',
                      value: { kind: 'string', value: strokeLinecap },
                    },
                    {
                      kind: 'attr',
                      name: 'strokeLinejoin',
                      value: { kind: 'string', value: 'round' },
                    },
                  ] satisfies JsxAttr[])),
              { kind: 'attr', name: 'className', value: { kind: 'ident', name: 'className' } },
              { kind: 'spread', name: 'props' },
            ],
            children: safeSvgNodesToJsx(safeCustomNodes),
          },
        },
      ];
      return printTsModule(statements);
    }

    const attrs: JsxAttr[] = [
      { kind: 'attr', name: 'size', value: { kind: 'number', value: size } },
      { kind: 'attr', name: 'strokeWidth', value: { kind: 'number', value: strokeWidth } },
    ];
    if (strokeLinecap !== 'round') {
      attrs.push({ kind: 'attr', name: 'strokeLinecap', value: { kind: 'string', value: strokeLinecap } });
    }
    if (color !== 'currentColor') {
      attrs.push({ kind: 'attr', name: 'color', value: { kind: 'string', value: color } });
    }

    return printTsModule([
      { kind: 'import', named: [componentName], from: 'iconcraft-icons' },
      { kind: 'jsx', tag: componentName, attrs, children: [] },
    ]);
  }

  if (exportFormat === 'svg') {
    const children =
      icon.isCustom && safeCustomNodes.length > 0
        ? safeSvgNodesToSvgAst(safeCustomNodes)
        : lucideNodesToSvgAst(lucideNodes);

    const rootAst: SvgElementAst = {
      kind: 'svgElement',
      tag: 'svg',
      attrs: [
        { name: 'xmlns', value: 'http://www.w3.org/2000/svg' },
        { name: 'width', value: String(size) },
        { name: 'height', value: String(size) },
        { name: 'viewBox', value: '0 0 24 24' },
        ...(isFilledCustom
          ? [
              { name: 'fill', value: 'currentColor' },
              { name: 'stroke', value: 'none' },
            ]
          : [
              { name: 'fill', value: 'none' },
              { name: 'stroke', value: color },
              { name: 'stroke-width', value: String(strokeWidth) },
              { name: 'stroke-linecap', value: strokeLinecap },
              { name: 'stroke-linejoin', value: 'round' },
            ]),
      ],
      children,
    };

    return printSvgAst(rootAst);
  }

  if (exportFormat === 'jsx') {
    const attrs: JsxAttr[] = [
      { kind: 'attr', name: 'className', value: { kind: 'string', value: `w-[${size}px] h-[${size}px]` } },
      { kind: 'attr', name: 'strokeWidth', value: { kind: 'number', value: strokeWidth } },
    ];
    if (color !== 'currentColor') {
      attrs.push({ kind: 'attr', name: 'color', value: { kind: 'string', value: color } });
    }
    return printJsxElement({ kind: 'jsx', tag: componentName, attrs, children: [] });
  }

  return '';
}
