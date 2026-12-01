import { getCollection } from 'astro:content';
import { INDEXING_ENABLED } from '../consts';

// Черновики видны, пока весь сайт закрыт от индексации (INDEXING_ENABLED = false в consts.ts),
// чтобы ты видел их онлайн. Как только включишь индексацию, черновики исчезнут с сайта:
// незаполненный обзор не попадёт в Google.
export async function getCasinos() {
  const all = await getCollection(
    'casinos',
    ({ data }) => import.meta.env.DEV || !INDEXING_ENABLED || !data.entwurf,
  );
  // Reihenfolge: nach Bonuswert (Bonus minus erwarteter Verlust beim Umsetzen), bester zuerst
  const w = (c: (typeof all)[number]) => bonusWert(c.data)?.wert ?? -Infinity;
  return all.sort((a, b) => w(b) - w(a));
}

export const formatRating = (r: number | null) =>
  r === null ? 'in Prüfung' : `${r.toLocaleString('de-DE', { minimumFractionDigits: 1 })} / 5`;

// Bonuswert: Was ein Bonus im Durchschnitt wirklich wert ist.
// Einzahlung so gewählt, dass der Maximalbonus erreicht wird; erwarteter Verlust beim Umsetzen bei RTP 96 %.
// Gleiche Formel wie im Umsatzrechner, damit die Zahlen überall übereinstimmen.
export function bonusWert(d: {
  bonusPercent: number;
  bonusMax: number;
  minDeposit: number;
  wagerCash: number;
  wagerBase: 'bonus' | 'deposit_bonus';
}, rtp = 96) {
  if (d.bonusPercent <= 0 || d.bonusMax <= 0) return null;
  const einzahlung = Math.max(d.minDeposit, Math.round(d.bonusMax / (d.bonusPercent / 100)));
  const bonus = Math.min((einzahlung * d.bonusPercent) / 100, d.bonusMax);
  const umsatz = (d.wagerBase === 'deposit_bonus' ? einzahlung + bonus : bonus) * d.wagerCash;
  const verlust = umsatz * (1 - rtp / 100);
  return { einzahlung, bonus, umsatz, verlust, wert: bonus - verlust };
}

export const eur = (n: number) =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n).replace('-', '−');

// Zahlungsmethoden aus den Testberichten. Eine eigene Seite entsteht erst ab MIN_ANBIETER Casinos,
// damit keine dünnen Seiten mit nur einem Eintrag entstehen.
export const MIN_ANBIETER = 2;
export const methodenSlug = (m: string) =>
  m.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export async function getZahlungsmethoden() {
  const casinos = await getCasinos();
  const map = new Map<string, { name: string; slug: string; casinos: typeof casinos }>();
  for (const c of casinos) {
    for (const m of c.data.zahlungsmethoden) {
      const slug = methodenSlug(m);
      if (!map.has(slug)) map.set(slug, { name: m, slug, casinos: [] });
      map.get(slug)!.casinos.push(c);
    }
  }
  return [...map.values()]
    .filter((m) => m.casinos.length >= MIN_ANBIETER)
    .sort((a, b) => b.casinos.length - a.casinos.length);
}

// „Schwester-Casinos“: gleicher Betreiber. Vergleich ohne Groß-/Kleinschreibung und Rechtsform-Kürzel.
const betreiberKey = (b: string) =>
  b.toLowerCase().replace(/\b(n\.?\s?v\.?|ltd\.?|limited|b\.?\s?v\.?|gmbh|s\.?r\.?l\.?)\b/g, '').replace(/[^a-z0-9]/g, '');

export function schwesterCasinos<T extends { id: string; data: { betreiber: string | null } }>(c: T, alle: T[]) {
  if (!c.data.betreiber) return [];
  const key = betreiberKey(c.data.betreiber);
  if (!key) return [];
  return alle.filter((x) => x.id !== c.id && x.data.betreiber && betreiberKey(x.data.betreiber) === key);
}
