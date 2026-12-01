// Erzeugt nach dem Build für jede Seite ein eigenes Vorschaubild (1200×630, JPEG) unter /og/<pfad>.jpg.
// Titel und Untertitel kommen aus dem fertigen HTML, daher braucht keine Seite eigene Angaben.
import { readFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import sharp from 'sharp';

const schrift = (w) => readFileSync(`./node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-${w}-normal.woff`);
const dateien = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? dateien(p) : [p];
});
const text = (s = '') => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const kurz = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + ' …' : s);
const rubrik = { 'online-casinos': 'Bonus-Analyse', ratgeber: 'Ratgeber', spiele: 'Casino-Spiele', zahlungsmethoden: 'Zahlungsmethoden', autor: 'Autor' };
const h = (type, style, ...children) => ({ type, props: { style: { display: 'flex', ...style }, children: children.length === 1 ? children[0] : children } });

function bild({ titel, unter, kicker, wert }) {
  return h('div', { width: 1072, height: 518, flexDirection: 'column', justifyContent: 'space-between', padding: '56px 64px', background: 'linear-gradient(135deg, #0e4b3b 0%, #0a3128 60%)', fontFamily: 'Bricolage', position: 'relative' },
    h('div', { position: 'absolute', right: -120, top: -160, width: 520, height: 520, borderRadius: '50%', border: '44px solid rgba(255,255,255,0.05)' }, ''),
    h('div', { justifyContent: 'space-between', alignItems: 'center' },
      h('div', { alignItems: 'center', gap: 16 },
        h('div', { width: 44, height: 44, borderRadius: '50%', border: '6px solid #c89b3c' }, ''),
        h('div', { color: '#ffffff', fontSize: 34, fontWeight: 700 }, 'Bonuslupe')),
      h('div', { color: '#c89b3c', fontSize: 24, border: '2px solid #c89b3c', borderRadius: 999, padding: '6px 20px' }, kicker)),
    h('div', { flexDirection: 'column', gap: 20, width: 1000 },
      h('div', { color: '#ffffff', fontSize: titel.length > 45 ? 60 : 72, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1 }, titel),
      unter ? h('div', { color: '#c3d9cf', fontSize: 30, lineHeight: 1.3 }, unter) : h('div', {}, '')),
    h('div', { justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '3px solid #c89b3c', paddingTop: 20 },
      h('div', { color: '#9dbcaf', fontSize: 22 }, '18+ | Glücksspiel kann süchtig machen'),
      wert ? h('div', { color: '#ffffff', fontSize: 26, fontWeight: 700 }, `Bonuswert ${wert}`) : h('div', { color: '#9dbcaf', fontSize: 22 }, 'Casino-Boni, nachgerechnet')));
}

export default function ogImages() {
  return {
    name: 'og-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const fonts = [
          { name: 'Bricolage', data: schrift(700), weight: 700, style: 'normal' },
          { name: 'Bricolage', data: schrift(400), weight: 400, style: 'normal' },
        ];
        let n = 0;
        for (const file of dateien(root)) {
          const rel = file.slice(root.length).replace(/\\/g, '/');
          if (!rel.endsWith('.html') || rel.startsWith('go/') || rel.startsWith('og/')) continue;
          const html = readFileSync(file, 'utf-8');
          const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
          if (!h1) continue;
          const titel = kurz(text(h1[1]), 70);
          const offer = html.match(/class="offer-bonus"[^>]*>([\s\S]*?)<\/p>/);
          const desc = html.match(/<meta property="og:description" content="([^"]*)"/);
          const unter = kurz(text(offer ? offer[1] : desc ? desc[1] : ''), offer ? 90 : 120);
          const wert = offer ? text((html.match(/class="wert (?:plus|minus)"[^>]*>([\s\S]*?)<\/dd>/) || [])[1]) : '';
          const kicker = rubrik[rel.split('/')[0]] ?? (rel === 'index.html' ? 'Startseite' : 'Vergleich');
          const svg = await satori(bild({ titel, unter, kicker, wert }), { width: 1200, height: 630, fonts });
          const ziel = join(root, 'og', (rel.replace(/(index)?\.html$/, '').replace(/\/$/, '') || 'index') + '.jpg');
          mkdirSync(dirname(ziel), { recursive: true });
          await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(ziel);
          n++;
        }
        logger.info(`${n} Vorschaubilder erzeugt`);
      },
    },
  };
}
