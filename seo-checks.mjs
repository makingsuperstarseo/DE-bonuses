// SEO-Prüfung nach jedem Build (Warnungen im Build-Log, der Build bricht nicht ab):
// genau eine H1, Title- und Description-Länge, doppelte Metadaten, Title/Description-Dopplung,
// interne Links ohne Ziel, Bilder ohne alt.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dateien = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? dateien(p) : [p];
});
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export default function seoChecks({ base = '' } = {}) {
  return {
    name: 'seo-checks',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const warn = [];
        const titles = new Map();
        const descs = new Map();
        for (const file of dateien(root).filter((f) => f.endsWith('.html'))) {
          const rel = '/' + file.slice(root.length).replace(/\\/g, '/').replace(/index\.html$/, '');
          if (rel.startsWith('/go/') || /^\/(404\.html|impressum\/|datenschutz\/)$/.test(rel)) continue;
          const html = readFileSync(file, 'utf-8');
          if (!html.includes('<title>')) continue; // z. B. Verifizierungsdatei von Google
          const h1 = (html.match(/<h1[\s>]/g) || []).length;
          if (h1 !== 1) warn.push(`${rel}: ${h1} × H1`);
          const t = dec((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
          const d = dec((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
          const kern = t.replace(/\s*\|\s*Bonuslupe$/, '');
          if (kern.length < 30 || kern.length > 65) warn.push(`${rel}: Title ${kern.length} Zeichen`);
          if (d.length < 70 || d.length > 160) warn.push(`${rel}: Description ${d.length} Zeichen`);
          const start = (s) => s.toLowerCase().split(/\s+/).slice(0, 4).join(' ');
          if (d && start(d) === start(kern)) warn.push(`${rel}: Description wiederholt den Title-Anfang`);
          titles.set(t, [...(titles.get(t) || []), rel]);
          descs.set(d, [...(descs.get(d) || []), rel]);
          for (const img of html.match(/<img\b[^>]*>/g) || []) if (!/\balt=/.test(img)) warn.push(`${rel}: Bild ohne alt`);
          for (const [, href] of html.matchAll(/href="([^"#?]+)[^"]*"/g)) {
            if (!href.startsWith(base + '/') || /\.(xml|txt|jpg|png|svg|ico)$/.test(href)) continue;
            const ziel = join(root, href.slice(base.length));
            if (!existsSync(join(ziel, 'index.html')) && !existsSync(ziel)) warn.push(`${rel}: Link ohne Ziel ${href}`);
          }
        }
        for (const [k, v] of titles) if (k && v.length > 1) warn.push(`Doppelter Title: ${v.join(', ')}`);
        for (const [k, v] of descs) if (k && v.length > 1) warn.push(`Doppelte Description: ${v.join(', ')}`);
        if (warn.length) warn.forEach((w) => logger.warn(w));
        else logger.info('SEO-Prüfung: keine Probleme');
      },
    },
  };
}
