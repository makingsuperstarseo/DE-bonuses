// Baut interne Links. Mit eigener Domain ist BASE leer; die Funktion bleibt,
// damit der Umzug in einen Unterordner jederzeit möglich ist.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${clean}`;
}

// Vorschaubild einer Seite, erzeugt von og-images.mjs: /og/<pfad>.jpg (Startseite: /og/index.jpg)
export function ogImagePath(pathname: string): string {
  const p = pathname.replace(BASE, '').replace(/^\/|\/$/g, '');
  return `/og/${p || 'index'}.jpg`;
}

// Partnerlink über die eigene Weiterleitung, mit Klickposition (pos) für die Auswertung
export function goHref(id: string, pos?: string): string {
  return url(`/go/${id}/`) + (pos ? `?pos=${encodeURIComponent(pos)}` : '');
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(url(path), site).href;
}
