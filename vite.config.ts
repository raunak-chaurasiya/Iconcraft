import { defineConfig, type PluginOption } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { cloudflare } from '@cloudflare/vite-plugin';
import { visualizer } from 'rollup-plugin-visualizer';
import path from 'node:path';
import fs from 'node:fs';

/** Production site origin, sourced from VITE_SITE_URL or site.config.json (no trailing slash). */
function readSiteUrl(): string {
  const fromEnv = process.env.VITE_SITE_URL;
  if (fromEnv) return fromEnv.trim().replace(/\/+$/, '');

  try {
    const configPath = path.resolve(import.meta.dirname, 'site.config.json');
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8')) as { siteUrl?: unknown };
    if (typeof config.siteUrl === 'string') return config.siteUrl.trim().replace(/\/+$/, '');
  } catch {
    // site.config.json is optional; empty string keeps canonical URLs relative
  }
  return '';
}

function seoHtmlPlugin(siteUrl: string): PluginOption {
  return {
    name: 'iconcraft-seo-html',
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', siteUrl);
    },
  };
}

// Unified Vite config: default mode builds the Studio app; `--mode lib` builds the npm package
export default defineConfig(({ mode, command }) => {
  const isLib = mode === 'lib';
  const isAnalyze = process.env.ANALYZE === 'true';

  // The Cloudflare plugin is only needed for the dev/preview server (wrangler dev).
  // Production asset builds stay independent of wrangler internals.
  const plugins: PluginOption[] = isLib
    ? [react()]
    : [react(), tailwindcss(), seoHtmlPlugin(readSiteUrl())];

  if (!isLib && command === 'serve') {
    plugins.push(cloudflare());
  }

  if (!isLib && isAnalyze) {
    plugins.push(
      visualizer({
        filename: 'dist/bundle-stats.html',
        gzipSize: true,
        brotliSize: true,
        open: false,
      }) as PluginOption
    );
  }

  return {
    plugins,
    publicDir: isLib ? false : 'public',
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
    build: isLib
      ? {
          outDir: 'dist-lib',
          emptyOutDir: true,
          lib: {
            entry: path.resolve(import.meta.dirname, 'src/lib/index.tsx'),
            name: 'IconCraft',
            fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
            formats: ['es', 'cjs'],
          },
          rollupOptions: {
            external: ['react', 'react-dom', 'react/jsx-runtime', 'lucide-react'],
            output: {
              globals: {
                react: 'React',
                'react-dom': 'ReactDOM',
              },
            },
          },
        }
      : undefined,
  };
});
