# iconcraft-icons

A monochrome, tree-shakeable React icon library (`1.10 kB` ESM wrapper) and local SVG studio built on a uniform `24×24` grid.

```text
+----------------- [ ICONCRAFT ] ------------------+
|                                                  |
| 2,089    9           1.10 kB   MIT               |
| icons    categories  esm lib   license           |
|                                                  |
+--------------------------------------------------+
```

## Installation

Install `iconcraft-icons` via npm, pnpm, yarn, or bun. Requires React `18+` or `19+` and exposes both ESM (`dist-lib/index.js`) and CommonJS (`dist-lib/index.cjs`) entry points with full TypeScript declarations.

```text
+------------------- [ INSTALL ] ------------------+
|                                                  |
| $ npm install iconcraft-icons                    |
| ✓ ESM + CJS bundles and TypeScript types ready   |
|                                                  |
+--------------------------------------------------+
```

```bash
npm install iconcraft-icons
# or: pnpm add iconcraft-icons / yarn add iconcraft-icons / bun add iconcraft-icons
```

## Quick Start

### Named Imports (Tree-Shakeable)

Import icons directly by name. Only referenced icons are bundled into your application build.

```tsx
import { Home, Sparkles, ShoppingBag, ArrowRight } from 'iconcraft-icons';

export function NavigationBar() {
  return (
    <nav className="flex items-center gap-4">
      <Home />
      <Sparkles size={20} strokeWidth={1.5} />
      <ShoppingBag className="w-5 h-5" />
      <ArrowRight size={18} strokeLinecap="square" strokeLinejoin="miter" />
    </nav>
  );
}
```

### Dynamic Lookup (`<Icon />`)

Render icons by string name for navigation configs, tables, or CMS-driven menus (`HelpCircle` fallback if missing).

```tsx
import { Icon } from 'iconcraft-icons';

export function MenuItem({ title, iconName }: { title: string; iconName: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon name={iconName} size={18} strokeWidth={1.75} />
      <span>{title}</span>
    </div>
  );
}
```

### Custom Icons (`createIcon`)

Convert custom `24×24` SVG node tuples into first-class React components with identical typing and ref forwarding.

```tsx
import { createIcon } from 'iconcraft-icons';

export const BrandRocket = createIcon('BrandRocket', [
  ['path', { d: 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z' }],
  ['path', { d: 'm12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z' }],
  ['path', { d: 'M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0' }],
  ['path', { d: 'M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5' }],
]);
```

## Props Reference

Every icon forwards its ref to `<svg>` and accepts standard `SVGProps<SVGSVGElement>` attributes alongside the props defined in `IconProps`.

```text
+---------------------------- [ ICONPROPS API ] -----------------------------+
|                                                                            |
| Prop           | Type                           | Default                  |
| ---------------+--------------------------------+------------------------- |
| size           | number | string                | 24                       |
| strokeWidth    | number | string                | 2                        |
| color          | string                         | 'currentColor'           |
| strokeLinecap  | 'round' | 'square' | 'inherit' | 'round'                  |
| strokeLinejoin | 'round' | 'miter' | 'inherit'  | 'round'                  |
| className      | string                         | ''                       |
|                                                                            |
+----------------------------------------------------------------------------+
```

## Interactive Web Studio

The repository ships a standalone Vite + React studio for searching with `Cmd/Ctrl+K`, adjusting stroke/size/color, previewing icons in UI surfaces, uploading sanitized custom SVGs, and exporting batch ZIP bundles.

```text
+------------------ [ STUDIO SPEC ] -------------------+
|                                                      |
| Grid      24 x 24 viewBox                            |
| Stroke    2px default, round caps                    |
| Palette   #F5F5F5 / #121212                          |
| SVG Cap   50,000 bytes (allowlist sanitized)         |
| Export    TSX, JSX, SVG, batch ZIP                   |
|                                                      |
+------------------------------------------------------+
```

If an icon is missing from the catalog, the empty state pre-fills a GitHub issue request with your search term.

## Local Development

Run the studio locally or build the dual library targets inside the `iconcraft/` directory.

```text
+------------------ [ STRUCTURE ] -----------------+
|                                                  |
| src                                              |
| ├─ lib              package exports & createIcon |
| ├─ engine           catalog, codegen, normalizer |
| ├─ components       catalog, modal, docs, tray   |
| └─ registry/default GraphTable mdxcn source      |
|                                                  |
+--------------------------------------------------+
```

```bash
git clone https://github.com/raunak-chaurasiya/Iconcraft.git
cd Iconcraft/iconcraft
npm install
npm run dev
```

Run tests, linting, and production builds:

```text
+------------------- [ SCRIPTS ] ------------------+
|                                                  |
| $ npm test         normalizer unit tests         |
| $ npm run lint     oxlint static checks          |
| $ npm run build    vite app + dist-lib bundles   |
|                                                  |
+--------------------------------------------------+
```

## License

MIT © [Raunak Chaurasiya](https://github.com/raunak-chaurasiya)
