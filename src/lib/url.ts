// Baut interne Links mit dem base-Pfad von GitHub Pages ("/DE-bonuses").
// url('/ratgeber/') -> '/DE-bonuses/ratgeber/'
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${clean}`;
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(url(path), site).href;
}
