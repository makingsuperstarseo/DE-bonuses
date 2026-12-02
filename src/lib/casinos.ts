import { getCollection } from 'astro:content';
import { INDEXING_ENABLED } from '../consts';
import { existsSync } from 'node:fs';

// Logo eines Anbieters: einfach eine Datei public/logos/<id>.svg|png|webp|jpg hochladen, sie wird überall angezeigt
export function logoFor(id: string): string | null {
  for (const ext of ['svg', 'png', 'webp', 'jpg']) if (existsSync(`./public/logos/${id}.${ext}`)) return `/logos/${id}.${ext}`;
  return null;
}

// Черновики видны, пока весь сайт закрыт от индексации (INDEXING_ENABLED = false в consts.ts),
// чтобы ты видел их онлайн. Как только включишь индексацию, черновики исчезнут с сайта:
// незаполненный обзор не попадёт в Google.
export async function getCasinos() {
  const all = await getCollection(
    'casinos',
    ({ data }) => import.meta.env.DEV || !INDEXING_ENABLED || !data.entwurf,
  );
  // Reihenfolge: nach Bonuswert (Ergebnis bei 100 € Einzahlung, simuliert), bester zuerst
  const w = (c: (typeof all)[number]) => bonusWert(c.data)?.wert ?? -Infinity;
  return all.sort((a, b) => w(b) - w(a));
}

export const formatRating = (r: number | null) =>
  r === null ? 'in Prüfung' : `${r.toLocaleString('de-DE', { minimumFractionDigits: 1 })} / 5`;

// Bonuswert: Was dir bei 100 € Einzahlung (mindestens der Mindesteinzahlung) nach dem Umsetzen im Schnitt bleibt,
// verglichen mit deiner Einzahlung. Berechnet per Simulation, weil man nie mehr als sein Guthaben verlieren kann:
// Einzahlung und Bonus als ein Guthaben, 1 € Einsatz pro Dreh, Slot mittlerer Volatilität, RTP 96 %,
// gespielt bis der Umsatz erfüllt oder das Guthaben aufgebraucht ist. Fester Startwert je Anbieter:
// Jeder Build liefert dieselben Zahlen.
// Zum Vergleich wird dieselbe Spielweise ohne Bonus simuliert („vorteil“ = mit Bonus minus ohne Bonus).
export const BONUSWERT_EINZAHLUNG = 100;
const SIM_DURCHLAEUFE = 4000;
const P_GEWINN = 0.25; // mittlere Volatilität, wie im Bonusrechner
const ALPHA = 2.3;

function zufall(seed: number) {
  // mulberry32: kleiner, reproduzierbarer Zufallsgenerator
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function spiele(start: number, umsatz: number, rtp: number, seed: number) {
  const rnd = zufall(seed);
  const xm = ((rtp / P_GEWINN) * (ALPHA - 1)) / ALPHA;
  let geschafft = 0, summe = 0;
  for (let i = 0; i < SIM_DURCHLAEUFE; i++) {
    let bal = start, done = 0;
    while (done < umsatz && bal >= 1) {
      bal -= 1;
      done += 1;
      if (rnd() < P_GEWINN) bal += Math.min(xm / Math.pow(rnd() || 1e-9, 1 / ALPHA), 5000);
    }
    if (done >= umsatz) { geschafft++; summe += bal; }
  }
  return { quote: geschafft / SIM_DURCHLAEUFE, schnitt: summe / SIM_DURCHLAEUFE };
}

type BonusDaten = {
  bonusPercent: number;
  bonusMax: number;
  minDeposit: number;
  wagerCash: number;
  wagerBase: 'bonus' | 'deposit_bonus';
  paket?: boolean;
  ersteEinzahlung?: { prozent: number; max: number } | null;
};
/** Bonus der ersten Einzahlung: bei Paketen mit bekannter erster Stufe diese, sonst die Angaben zum ganzen Bonus. */
export function ersteStufe(d: { bonusPercent: number; bonusMax: number; ersteEinzahlung?: { prozent: number; max: number } | null }) {
  return d.ersteEinzahlung ? { bonusPercent: d.ersteEinzahlung.prozent, bonusMax: d.ersteEinzahlung.max } : { bonusPercent: d.bonusPercent, bonusMax: d.bonusMax };
}
const cache = new Map<string, ReturnType<typeof rechne>>();
function rechne(d: BonusDaten, rtp: number) {
  const einzahlung = Math.max(d.minDeposit, BONUSWERT_EINZAHLUNG);
  const bonus = Math.min((einzahlung * d.bonusPercent) / 100, d.bonusMax);
  const umsatz = (d.wagerBase === 'deposit_bonus' ? einzahlung + bonus : bonus) * d.wagerCash;
  const seed = Math.round(d.bonusPercent * 7919 + d.bonusMax * 31 + d.wagerCash * 101 + einzahlung);
  if (umsatz === 0) {
    return { einzahlung, bonus, umsatz, verlust: 0, wert: bonus, chance: 1, vorteil: bonus };
  }
  const mit = spiele(einzahlung + bonus, umsatz, rtp / 100, seed);
  const ohne = spiele(einzahlung, umsatz, rtp / 100, seed + 1);
  const wert = mit.schnitt - einzahlung;
  return {
    einzahlung,
    bonus,
    umsatz,
    verlust: umsatz * (1 - rtp / 100), // rein rechnerischer Verlust ohne Guthabengrenze
    wert,
    chance: mit.quote,
    vorteil: mit.schnitt - ohne.schnitt,
  };
}
export function bonusWert(roh: BonusDaten, rtp = 96) {
  const d = { ...roh, ...ersteStufe(roh) };
  if (d.bonusPercent <= 0 || d.bonusMax <= 0) return null;
  const key = JSON.stringify([d.bonusPercent, d.bonusMax, d.minDeposit, d.wagerCash, d.wagerBase, rtp]);
  if (!cache.has(key)) cache.set(key, rechne(d, rtp));
  return cache.get(key)!;
}
export const plusEur = (n: number) => `${n > 0 ? '+' : ''}${eur(Math.round(n))}`;
/** Hauptkennzahl in Tabellen und Karten: Vorteil gegenüber derselben Spielweise ohne Bonus. */
export const VORTEIL = {
  kurz: 'Vorteil mit Bonus',
  info: 'So viel hast du nach dem Umsetzen im Schnitt mehr als bei gleicher Spielweise ohne Bonus (100 € Einzahlung, 1 € Einsatz, RTP 96 %, Simulation)',
};
export const prozent = (x: number) => `${Math.round(x * 100)} %`;

export const eur = (n: number) =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n).replace('-', '−');
// Mit Cent, wenn der Betrag nicht glatt ist (z. B. 37,50 €)
export const eurCent = (n: number) => {
  const r = Math.round(n * 100) / 100;
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(r) ? 0 : 2, maximumFractionDigits: 2 }).format(r).replace('-', '−');
};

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

// ── Angebot für Besucher: Startguthaben und echte Stärken im Vergleich zu den anderen Anbietern ──
const KRYPTO_NAMEN = ['Bitcoin', 'Ethereum', 'Litecoin', 'Tether', 'Dogecoin', 'Tron', 'Bitcoin Cash', 'Binance Pay'];
type CasinoEintrag = Awaited<ReturnType<typeof getCasinos>>[number];
let staerkenCache: Map<string, string[]> | null = null;

/** Mit welchem Guthaben du bei 100 € (oder der höheren Mindesteinzahlung) startest. */
type SgDaten = { bonusPercent: number; bonusMax: number; minDeposit: number; paket?: boolean; ersteEinzahlung?: { prozent: number; max: number } | null };
/**
 * „100 € einzahlen, mit 200 € spielen“. Bei einem Paket über mehrere Einzahlungen nur mit bekannter erster Stufe,
 * sonst bonus = 0 (die Zeile wird dann ausgeblendet, statt das ganze Paket als eine Einzahlung darzustellen).
 */
export function startguthaben(d: SgDaten) {
  const einzahlung = Math.max(d.minDeposit, BONUSWERT_EINZAHLUNG);
  const erste = !!d.paket;
  if (d.paket && !d.ersteEinzahlung) return { einzahlung, bonus: 0, start: einzahlung, erste };
  const e = ersteStufe(d);
  const bonus = Math.min((einzahlung * e.bonusPercent) / 100, e.bonusMax);
  return { einzahlung, bonus, start: einzahlung + bonus, erste };
}
/** Nutzenorientierter Text für die Partner-Schaltfläche, z. B. „Mit 200 € starten“. */
export function ctaText(d: SgDaten & { wagerCash: number }) {
  const s = startguthaben(d);
  if (s.bonus > 0) return `Mit ${eur(s.start)} starten`;
  return d.wagerCash === 0 ? 'Bonus ohne Umsatz sichern' : 'Bonus sichern';
}
/** Kurzzeile für Tabellen; null, wenn nichts Verlässliches zu sagen ist. */
export function sgZeile(d: SgDaten) {
  const s = startguthaben(d);
  if (s.bonus <= 0) return null;
  return `${s.erste ? '1. Einzahlung: ' : ''}${eur(s.einzahlung)} einzahlen, mit ${eur(s.start)} spielen`;
}

/** Bis zu drei Stärken, die sich aus den Daten im Vergleich zu allen Anbietern ergeben (nichts Ausgedachtes). */
export async function staerken(id: string): Promise<string[]> {
  if (!staerkenCache) {
    const alle: CasinoEintrag[] = await getCasinos();
    const mitUmsatz = alle.filter((c) => c.data.wagerCash > 0);
    const minUmsatz = Math.min(...mitUmsatz.map((c) => c.data.wagerCash));
    const maxBonus = Math.max(...alle.map((c) => c.data.bonusMax));
    const maxFs = Math.max(...alle.map((c) => c.data.freeSpins));
    const maxPct = Math.max(...alle.map((c) => c.data.bonusPercent));
    const tage = (f: string | null) => Number((f ?? '').match(/(\d+)\s*Tag/)?.[1] ?? 0);
    staerkenCache = new Map(
      alle.map((c) => {
        const d = c.data;
        const k: string[] = [];
        if (d.wagerCash === 0) k.push('Ohne Umsatzbedingungen');
        else if (d.wagerCash === minUmsatz) k.push(`Niedrigster Umsatz im Vergleich: ${d.wagerCash}×`);
        if (d.bonusMax === maxBonus) k.push(`Höchster Bonus im Vergleich: bis ${eur(d.bonusMax)}`);
        if (d.bonusPercent === maxPct) k.push(`Höchster Prozentsatz: ${d.bonusPercent} %`);
        if (d.freeSpins === maxFs && d.freeSpins > 0) k.push(`Meiste Freispiele: ${d.freeSpins}`);
        if (d.minDeposit <= 10) k.push(`Schon ab ${eur(d.minDeposit)} Einzahlung`);
        if (tage(d.frist) >= 30) k.push(`${tage(d.frist)} Tage Zeit für den Umsatz`);
        if (d.cashback) k.push('Mit Cashback');
        if (d.sportwetten) k.push('Casino und Sportwetten');
        if (d.zahlungsmethoden.filter((m) => KRYPTO_NAMEN.includes(m)).length >= 3) k.push('Zahlung mit Krypto');
        if (d.freeSpins > 0 && !k.some((x) => x.startsWith('Meiste'))) k.push(`${d.freeSpins} Freispiele inklusive`);
        return [c.id, k.slice(0, 3)];
      }),
    );
  }
  return staerkenCache.get(id) ?? [];
}
