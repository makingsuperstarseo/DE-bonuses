// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import ogImages from './og-images.mjs';
import seoChecks from './seo-checks.mjs';
import { readdirSync, readFileSync } from 'node:fs';

// lastmod für die Sitemap aus dem Feld „updated“ der Inhaltsdateien
const lastmod = {};
for (const [ordner, pfad] of [['casinos', 'online-casinos'], ['ratgeber', 'ratgeber'], ['spiele', 'spiele']]) {
  for (const datei of readdirSync(`./src/content/${ordner}`).filter((f) => f.endsWith('.md'))) {
    const m = readFileSync(`./src/content/${ordner}/${datei}`, 'utf-8').match(/^updated:\s*(\d{4}-\d{2}-\d{2})/m);
    if (m) lastmod[`/${pfad}/${datei.replace(/\.md$/, '')}/`] = new Date(m[1]).toISOString();
  }
}

const BASE = '/DE-bonuses';

// Сайт живёт по адресу https://makingsuperstarseo.github.io/DE-bonuses/
// site — домен, base — подпапка репозитория на GitHub Pages.
// Когда подключишь свой домен: site: 'https://твой-домен.de', а base удали.
export default defineConfig({
  site: 'https://makingsuperstarseo.github.io',
  base: BASE,
  trailingSlash: 'always',
  // Astro 7 entfernt sonst Leerzeichen zwischen Text und Links in mehrzeiligem Markup
  compressHTML: false,
  // CSS direkt ins HTML: eine Anfrage weniger, die das Rendern blockiert
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      // noindex-Seiten und Weiterleitungen gehören nicht in die Sitemap
      filter: (page) => !/\/(404|impressum|datenschutz)\/?$/.test(page) && !page.includes('/go/'),
      // Eine Sitemap je Bereich: In der Search Console sieht man so, welcher Bereich wie gut indexiert ist
      chunks: {
        'bonus-analysen': (item) => (/\/online-casinos\/(?!vergleich|testmethode)[^/]+\/$/.test(item.url) ? item : undefined),
        ratgeber: (item) => (/\/ratgeber\/[^/]+\/$/.test(item.url) ? item : undefined),
        spiele: (item) => (/\/spiele\/[^/]+\/$/.test(item.url) ? item : undefined),
        zahlungsmethoden: (item) => (/\/zahlungsmethoden\/[^/]+\/$/.test(item.url) ? item : undefined),
      },
      serialize(item) {
        const pfad = new URL(item.url).pathname.replace(BASE, '');
        if (lastmod[pfad]) item.lastmod = lastmod[pfad];
        return item;
      },
    }),
    ogImages(),
    seoChecks({ base: BASE }),
  ],
});
