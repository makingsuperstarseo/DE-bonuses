import type { APIRoute } from 'astro';

// Hinweis: Suchmaschinen lesen robots.txt nur im Hauptverzeichnis einer Domain.
// Auf github.io/DE-bonuses/ wird diese Datei ignoriert – mit eigener Domain greift sie.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/sitemap-index.xml`, site).href;
  const go = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/go/`;
  return new Response(`User-agent: *\nAllow: /\nDisallow: ${go}\n# Erlaubt Suche und KI-Antworten mit Quellenangabe, kein KI-Training\nContent-Signal: search=yes, ai-input=yes, ai-train=no\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
