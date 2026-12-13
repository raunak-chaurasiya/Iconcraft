import routes from './routes.json';
import type { ActiveTab } from '../types';

export interface RouteSeo {
  title: string;
  description: string;
  path: string;
  changefreq: string;
  priority: string;
}

/**
 * Single source of truth for per-route metadata.
 * `scripts/build-seo.mjs` reads the same JSON to prerender route HTML and sitemap.xml.
 */
export const ROUTE_SEO = routes as Record<ActiveTab, RouteSeo>;
