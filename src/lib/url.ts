// Baut interne Links. Mit eigener Domain ist BASE leer; die Funktion bleibt,
// damit der Umzug in einen Unterordner jederzeit möglich ist.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${clean}`;
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(url(path), site).href;
}
