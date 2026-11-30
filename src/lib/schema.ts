import type { Crumb } from '../components/Breadcrumbs.astro';
import { absoluteUrl } from './url';

export function breadcrumbSchema(items: Crumb[], site: URL | undefined) {
  const all = [{ label: 'Startseite', href: '/' }, ...items];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href, site),
    })),
  };
}
