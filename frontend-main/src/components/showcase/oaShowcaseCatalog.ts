import dashboard from './assets/dashboard.jpg';
import workspace from './assets/ai-workspace.jpg';
import assets from './assets/asset-ledger.jpg';
import observability from './assets/platform-observability.jpg';

export const oaShowcaseCatalog = [
  { id: 'dashboard', image: dashboard, route: 'dashboard' },
  { id: 'workspace', image: workspace, route: 'ai-workspace' },
  { id: 'assets', image: assets, route: 'asset-ledger' },
  { id: 'observability', image: observability, route: 'platform-observability' },
] as const;

export type ShowcaseId = typeof oaShowcaseCatalog[number]['id'];

export function oaShowcaseUrl(route = '') {
  const base = import.meta.env.VITE_OA_URL || `http://${window.location.hostname}:3001/oa/`;
  const url = new URL(base, window.location.href);
  if (route) url.pathname = `${url.pathname.replace(/\/$/, '')}/${route}`;
  return url.href;
}
