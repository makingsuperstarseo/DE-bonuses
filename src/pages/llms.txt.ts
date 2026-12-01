import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getCasinos } from '../lib/casinos';
import { SITE, INDEXING_ENABLED } from '../consts';
import { absoluteUrl } from '../lib/url';

// llms.txt: kompakte Übersicht der Seiten für KI-Suchmaschinen (https://llmstxt.org).
// Solange die Website gesperrt ist (INDEXING_ENABLED = false), enthält die Datei nur den Hinweis.
export const GET: APIRoute = async ({ site }) => {
  if (!INDEXING_ENABLED) {
    return new Response(`# ${SITE.name}\n\n> Website im Aufbau.\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const casinos = (await getCasinos()).filter((c) => !c.data.entwurf);
  const ratgeber = await getCollection('ratgeber');
  const zeilen = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    '## Bonus-Analysen',
    ...casinos.map((c) => `- [${c.data.name} Erfahrungen](${absoluteUrl(`/online-casinos/${c.id}/`, site)}): ${c.data.summary}`),
    '',
    '## Übersichten',
    `- [Casino Bonus Vergleich](${absoluteUrl('/casino-bonus/', site)}): Boni nach Bonuswert sortiert`,
    `- [Schnelle Auszahlung](${absoluteUrl('/schnelle-auszahlung/', site)}): Krypto-Auszahlungen und Auszahlungslimits`,
    `- [Testmethode](${absoluteUrl('/online-casinos/testmethode/', site)})`,
    '',
    '## Ratgeber',
    ...ratgeber.map((r) => `- [${r.data.h1}](${absoluteUrl(`/ratgeber/${r.id}/`, site)}): ${r.data.description}`),
    '',
  ];
  return new Response(zeilen.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
