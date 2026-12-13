#!/usr/bin/env node
/**
 * Post-build SEO step:
 *  - Re-applies per-route <title>, description, canonical, Open Graph, Twitter and JSON-LD
 *  - Emits a static HTML entry per route so crawlers and social cards see correct metadata
 *  - Regenerates sitemap.xml / robots.txt from the same route source of truth
 *
 * Site origin comes from VITE_SITE_URL, then site.config.json. When neither is set the
 * URLs stay relative (canonical is still valid) and sitemap.xml is skipped.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const ROUTES_PATH = path.join(ROOT, 'src', 'seo', 'routes.json');

const normalizeUrl = (value) =>
  typeof value === 'string' ? value.trim().replace(/\/+$/, '') : '';

const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function setMetaContent(html, attr, key, value) {
  const pattern = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`, 's');
  return html.replace(pattern, (_match, open, close) => `${open}${escapeHtml(value)}${close}`);
}

function setCanonical(html, url) {
  return html.replace(
    /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
    (_match, open, close) => `${open}${url}${close}`
  );
}

function setStructuredData(html, route, pageUrl) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Iconcraft',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    license: 'https://opensource.org/licenses/MIT',
    url: pageUrl,
    description: route.description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
  return html.replace(
    /(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/,
    (_match, open, close) => `${open}\n${JSON.stringify(data, null, 2)}\n    ${close}`
  );
}

async function resolveSiteUrl() {
  if (process.env.VITE_SITE_URL) return normalizeUrl(process.env.VITE_SITE_URL);
  try {
    const raw = await fs.readFile(path.join(ROOT, 'site.config.json'), 'utf8');
    return normalizeUrl(JSON.parse(raw).siteUrl);
  } catch {
    return '';
  }
}

function renderRoute(template, route, siteUrl) {
  const pageUrl = siteUrl ? `${siteUrl}${route.path}` : route.path;
  const imageUrl = siteUrl ? `${siteUrl}/favicon.svg` : '/favicon.svg';

  let html = template.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(route.title)}</title>`
  );
  html = setMetaContent(html, 'name', 'description', route.description);
  html = setMetaContent(html, 'property', 'og:title', route.title);
  html = setMetaContent(html, 'property', 'og:description', route.description);
  html = setMetaContent(html, 'property', 'og:url', pageUrl);
  html = setMetaContent(html, 'property', 'og:image', imageUrl);
  html = setMetaContent(html, 'name', 'twitter:title', route.title);
  html = setMetaContent(html, 'name', 'twitter:description', route.description);
  html = setMetaContent(html, 'name', 'twitter:image', imageUrl);
  html = setCanonical(html, pageUrl);
  html = setStructuredData(html, route, pageUrl);
  return html;
}

function buildSitemap(routes, siteUrl) {
  const entries = Object.values(routes)
    .map(
      (route) => `  <url>
    <loc>${siteUrl}${route.path}</loc>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function buildRobots(siteUrl) {
  const lines = ['User-agent: *', 'Allow: /', ''];
  if (siteUrl) lines.push(`Sitemap: ${siteUrl}/sitemap.xml`, '');
  return lines.join('\n');
}

async function main() {
  const routes = JSON.parse(await fs.readFile(ROUTES_PATH, 'utf8'));
  const siteUrl = await resolveSiteUrl();

  let template;
  try {
    template = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');
  } catch {
    console.error('[build-seo] dist/index.html not found. Run `vite build` first.');
    process.exitCode = 1;
    return;
  }

  for (const route of Object.values(routes)) {
    const html = renderRoute(template, route, siteUrl);
    const target =
      route.path === '/'
        ? path.join(DIST, 'index.html')
        : path.join(DIST, route.path, 'index.html');
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, html, 'utf8');
  }

  await fs.writeFile(path.join(DIST, 'robots.txt'), buildRobots(siteUrl), 'utf8');

  if (siteUrl) {
    await fs.writeFile(path.join(DIST, 'sitemap.xml'), buildSitemap(routes, siteUrl), 'utf8');
    console.log(`[build-seo] ${Object.keys(routes).length} route entries + sitemap for ${siteUrl}`);
  } else {
    await fs.rm(path.join(DIST, 'sitemap.xml'), { force: true });
    console.warn(
      '[build-seo] siteUrl is empty: canonical/OG URLs are relative and sitemap.xml was skipped. ' +
        'Set "siteUrl" in site.config.json (or VITE_SITE_URL) for production SEO.'
    );
  }
}

await main();
