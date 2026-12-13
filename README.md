# IconCraft Icons

<div align="center">
  <img src="https://i.postimg.cc/k5gW15cV/iconcraft-github-social-preview.png" alt="IconCraft — a modern icon library for React and SVG" width="100%" />

  <p>A monochrome, customizable React icon library and SVG studio.</p>

  <p>
    <a href="https://www.npmjs.com/package/iconcraft-icons">
      <img src="https://img.shields.io/npm/v/iconcraft-icons?logo=npm&label=npm" alt="npm version" />
    </a>
    <a href="https://www.npmjs.com/package/iconcraft-icons">
      <img src="https://img.shields.io/npm/dw/iconcraft-icons?logo=npm&label=weekly%20downloads" alt="weekly npm downloads" />
    </a>
    <a href="https://www.npmjs.com/package/iconcraft-icons">
      <img src="https://img.shields.io/npm/dt/iconcraft-icons?logo=npm&label=total%20downloads" alt="total npm downloads" />
    </a>
    <a href="https://github.com/raunak-chaurasiya/Iconcraft/stargazers">
      <img src="https://img.shields.io/github/stars/raunak-chaurasiya/Iconcraft?style=flat&logo=github" alt="GitHub stars" />
    </a>
    <a href="https://www.npmjs.com/package/iconcraft-icons">
      <img src="https://img.shields.io/npm/l/iconcraft-icons" alt="MIT license" />
    </a>
    <img src="https://img.shields.io/badge/React-18%2B%20%7C%2019%2B-61DAFB?logo=react&logoColor=black" alt="React 18 and 19 compatible" />
  </p>

  <p>
    <a href="https://www.npmjs.com/package/iconcraft-icons"><strong>View on npm</strong></a>
    ·
    <a href="https://github.com/raunak-chaurasiya/Iconcraft/issues">Report an issue</a>
  </p>
</div>

## What is IconCraft?

**IconCraft** is a monochrome icon library for React, paired with an interactive studio for browsing, customizing, and exporting icons.

Use icons as lightweight React components in your application, or take the SVG into any workflow. The library uses a consistent `24 × 24` grid and includes **2,089 icons across 9 categories**.

## Features

- **2,089 icons** organized into 9 categories.
- **Tree-shakeable React components** — import the icons you use.
- **Customizable appearance** — control size, color, stroke width, line caps, and line joins.
- **Dynamic icon lookup** with the `<Icon />` component.
- **Custom icon creation** with `createIcon()`.
- **TypeScript support** with bundled declaration files.
- **ESM and CommonJS** package entry points.
- **Interactive SVG Studio** with search, live previews, customization, and export tools.
- **Batch export** to SVG, JSX, TSX, and ZIP bundles.

## Installation

Install the package using your preferred package manager:

```bash
# npm
npm install iconcraft-icons

# pnpm
pnpm add iconcraft-icons

# yarn
yarn add iconcraft-icons

# bun
bun add iconcraft-icons
```

IconCraft supports **React 18 and React 19**. The package declares `react` and `react-dom` as peer dependencies.

## Quick start

Import the icons you need and use them like regular React components:

```tsx
import { ArrowRight, Heart, Home, Search } from "iconcraft-icons";

export function Example() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Home size={24} />
      <Search size={24} strokeWidth={1.75} />
      <Heart size={24} color="#e11d48" />
      <ArrowRight size={20} />
    </div>
  );
}
```

Because IconCraft exports individual components, you can import only the icons your application needs.

## Customize icons

Icon components accept the following IconCraft props, along with standard SVG attributes:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number \| string` | `24` | Width and height of the icon. |
| `color` | `string` | `currentColor` | Icon stroke color. |
| `strokeWidth` | `number \| string` | `2` | Width of the icon stroke. |
| `strokeLinecap` | `round \| square \| inherit` | `round` | Shape of line endings. |
| `strokeLinejoin` | `round \| miter \| inherit` | `round` | Shape of line joins. |
| `className` | `string` | `""` | CSS class names for styling. |

Example:

```tsx
import { Bell } from "iconcraft-icons";

export function NotificationButton() {
  return (
    <button aria-label="Notifications">
      <Bell size="1.5rem" color="currentColor" strokeWidth={1.75} />
    </button>
  );
}
```

Every icon also forwards its ref to the underlying `<svg>` element.

## Dynamic icon lookup

When the icon name comes from data — for example, a navigation configuration or CMS response — use the `Icon` component:

```tsx
import { Icon } from "iconcraft-icons";

const iconName = "Home";

export function NavigationItem() {
  return (
    <div className="flex items-center gap-2">
      <Icon name={iconName} size={20} strokeWidth={1.75} />
      <span>Home</span>
    </div>
  );
}
```

If the requested name is not found, the dynamic lookup uses a `HelpCircle` fallback.

## Create a custom icon

Use `createIcon()` to turn custom `24 × 24` SVG node tuples into typed React components:

```tsx
import { createIcon } from "iconcraft-icons";

export const BrandRocket = createIcon("BrandRocket", [
  ["path", { d: "M4.5 16.5c-1.5 1.26-2 5-2s3.74-.5 5-2" }],
  ["path", { d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2" }],
]);
```

The returned component follows the same icon props and ref-forwarding behavior as the built-in icons.

## Explore the SVG Studio

The repository also includes an interactive Vite + React studio for working with the icon collection.

- Search the icon catalog with `Ctrl + K` / `Cmd + K`.
- Adjust icon size, stroke width, and color.
- Preview icons in UI surfaces.
- Upload custom SVG files. Uploaded SVGs are sanitized using an allowlist; the studio enforces a 50,000-byte SVG limit.
- Export individual icons as SVG, JSX, or TSX.
- Export multiple icons together as a ZIP bundle.

If an icon is missing, the empty state can prepare a GitHub issue with your search term so you can request it.

## Use with Next.js

IconCraft components are regular React components, so you can import them into a React or Next.js project:

```tsx
import { ArrowRight, Sparkles } from "iconcraft-icons";

export default function Page() {
  return (
    <main>
      <h1>Build something great</h1>
      <Sparkles size={24} />
      <ArrowRight size={20} />
    </main>
  );
}
```

## Local development

Clone the repository and install its dependencies from the repository root:

```bash
git clone https://github.com/raunak-chaurasiya/Iconcraft.git
cd Iconcraft
npm install
npm run dev
```

### Site URL and SEO output

Set your production origin once, then every route ships correct canonical, Open Graph,
Twitter, and JSON-LD tags plus `sitemap.xml` and `robots.txt`:

```json
// site.config.json
{ "siteUrl": "https://your-domain.example" }
```

`VITE_SITE_URL` overrides the config file in CI. If both are empty, canonical URLs stay
relative and `sitemap.xml` is skipped, so no placeholder domain is ever published.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Build the studio (with SEO output) and the React icon library. |
| `npm test` | Run the test suite. |
| `npm run lint` | Run Oxlint checks. |
| `npm run typecheck` | Type-check the app, library, and build configs. |
| `npm run preview` | Build the studio and serve it with Wrangler. |

## Package and project links

- **npm package:** [iconcraft-icons](https://www.npmjs.com/package/iconcraft-icons)
- **GitHub repository:** [raunak-chaurasiya/Iconcraft](https://github.com/raunak-chaurasiya/Iconcraft)
- **Issues and icon requests:** [GitHub Issues](https://github.com/raunak-chaurasiya/Iconcraft/issues)

## Contributing

Contributions, bug reports, and icon requests are welcome.

1. Fork the repository.
2. Create a branch for your change.
3. Make your changes and add or update tests where appropriate.
4. Run `npm test`, `npm run lint`, and `npm run build`.
5. Open a pull request with a clear description of the change.

For bugs or missing icons, you can also [open an issue](https://github.com/raunak-chaurasiya/Iconcraft/issues).

## License

IconCraft is open source under the MIT License, as declared in [`package.json`](./package.json)
and [`LICENSE`](./LICENSE).

Icon artwork is derived from [Lucide](https://lucide.dev) (ISC License) and Feather
(MIT License). Their copyright notices must be preserved when redistributing the icons;
see [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).

---

<div align="center">
  Built for developers who care about the details.
  <br />
  <a href="https://www.npmjs.com/package/iconcraft-icons">iconcraft-icons on npm</a>
</div>
