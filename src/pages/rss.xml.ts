import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';
import { absoluteUrl } from '../lib/url';
import { getCasinos } from '../lib/casinos';

// RSS-Feed mit allen Bonus-Analysen, Ratgebern und Spiele-Seiten, neueste Aktualisierung zuerst
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const items = [
    ...(await getCasinos()).map((c) => ({ title: `${c.data.name} Casino Bonus`, path: `/online-casinos/${c.id}/`, desc: c.data.summary, date: c.data.updated })),
    ...(await getCollection('ratgeber')).map((e) => ({ title: e.data.h1, path: `/ratgeber/${e.id}/`, desc: e.data.description, date: e.data.updated })),
    ...(await getCollection('spiele')).map((e) => ({ title: e.data.h1, path: `/spiele/${e.id}/`, desc: e.data.description, date: e.data.updated })),
  ].sort((a, b) => b.date.valueOf() - a.date.valueOf());

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(SITE.name)}</title>
<link>${absoluteUrl('/', site)}</link>
<atom:link href="${absoluteUrl('/rss.xml', site)}" rel="self" type="application/rss+xml" />
<description>${esc(SITE.description)}</description>
<language>de-de</language>
${items.map((i) => `<item>
<title>${esc(i.title)}</title>
<link>${absoluteUrl(i.path, site)}</link>
<guid>${absoluteUrl(i.path, site)}</guid>
<description>${esc(i.desc)}</description>
<pubDate>${i.date.toUTCString()}</pubDate>
</item>`).join('\n')}
</channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
