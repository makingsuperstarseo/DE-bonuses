// Bonus-Ampel: Bedingungen mit Grün / Gelb / Rot. Grenzwerte für alle Anbieter gleich; Unbekanntes bleibt grau.
import type { CollectionEntry } from 'astro:content';
export type Farbe = 'gruen' | 'gelb' | 'rot' | 'grau';

export function bonusAmpel(c: CollectionEntry<'casinos'>['data']) {
const zahl = (s: string | null) => (s ? Number((s.match(/[\d,.]+/) || ['0'])[0].replace(',', '.')) : NaN);
const tage = (s: string | null) => {
  if (!s) return NaN;
  const t = s.match(/(\d+)\s*Tag/); if (t) return Number(t[1]);
  const h = s.match(/(\d+)\s*Stunden/); return h ? Number(h[1]) / 24 : NaN;
};
const zeilen: { name: string; wert: string; farbe: Farbe; text: string }[] = [];

zeilen.push(c.wagerCash === 0
  ? { name: 'Umsatz auf Bonusgeld', wert: 'keiner', farbe: 'gruen', text: 'Gewinne aus dem Bonus sind ohne Umsatz auszahlbar.' }
  : { name: 'Umsatz auf Bonusgeld', wert: `${c.wagerCash}×${c.wagerBase === 'deposit_bonus' ? ' (Einz. + Bonus)' : ''}`,
      farbe: c.wagerCash <= 30 && c.wagerBase === 'bonus' ? 'gruen' : c.wagerCash <= 40 && c.wagerBase === 'bonus' ? 'gelb' : 'rot',
      text: c.wagerCash <= 30 ? 'Niedrig: Das Umsetzen kostet vergleichsweise wenig.' : c.wagerCash <= 40 ? 'Marktüblich: Das Umsetzen kostet im Schnitt etwas Geld.' : 'Hoch: Der Bonus wird beim Umsetzen teuer.' });

if (c.freeSpins > 0 && c.wagerFs !== null) zeilen.push({ name: 'Umsatz auf Freispielgewinne', wert: `${c.wagerFs}×`,
  farbe: c.wagerFs <= 35 ? 'gruen' : c.wagerFs <= 40 ? 'gelb' : 'rot',
  text: c.wagerFs <= 35 ? 'Freispielgewinne sind vergleichsweise leicht umzusetzen.' : c.wagerFs <= 40 ? 'Üblicher Umsatz auf Freispielgewinne.' : 'Hoch: Gewinne aus Freispielen bleiben selten übrig.' });

zeilen.push({ name: 'Mindesteinzahlung', wert: `${c.minDeposit} €`,
  farbe: c.minDeposit <= 10 ? 'gruen' : c.minDeposit <= 20 ? 'gelb' : 'rot',
  text: c.minDeposit <= 10 ? 'Einstieg schon mit kleinem Betrag.' : c.minDeposit <= 20 ? 'Üblicher Einstiegsbetrag.' : 'Hoher Einstieg für den Bonus.' });

const t = tage(c.frist);
zeilen.push(Number.isNaN(t)
  ? { name: 'Frist für den Umsatz', wert: 'keine Angabe', farbe: 'grau', text: 'Steht in den Bonusbedingungen des Anbieters; vor der Aktivierung prüfen.' }
  : { name: 'Frist für den Umsatz', wert: c.frist!, farbe: t >= 14 ? 'gruen' : t >= 7 ? 'gelb' : 'rot',
      text: t >= 14 ? 'Genug Zeit, den Umsatz in Ruhe zu spielen.' : t >= 7 ? 'Machbar, aber plane die Spielzeit.' : 'Sehr knapp: In wenigen Tagen viel spielen.' });

const e = zahl(c.maxEinsatz);
zeilen.push(Number.isNaN(e)
  ? { name: 'Höchsteinsatz mit Bonus', wert: 'keine Angabe', farbe: 'grau', text: 'Fast jeder Bonus hat einen; vor dem Spielen in den Bedingungen nachsehen.' }
  : { name: 'Höchsteinsatz mit Bonus', wert: c.maxEinsatz!, farbe: e >= 5 ? 'gruen' : 'gelb',
      text: e >= 5 ? 'Üblich; darüber zu setzen kann den Bonus kosten.' : 'Niedrig: Begrenzt, wie schnell du umsetzen kannst.' });

if (c.ohneBonusBei) zeilen.push({ name: 'Ausgeschlossene Zahlungsarten', wert: c.ohneBonusBei, farbe: 'gelb', text: 'Mit diesen Methoden gibt es keinen Bonus.' });
if (c.maxGewinn) zeilen.push({ name: 'Gewinnlimit', wert: c.maxGewinn, farbe: 'gelb', text: 'Was darüber liegt, verfällt beim Abschluss des Bonus.' });

return zeilen;
}
export function ampelSumme(c: CollectionEntry<'casinos'>['data']) {
  const z = bonusAmpel(c);
  const n = (f: Farbe) => z.filter((x) => x.farbe === f).length;
  return { gut: n('gruen'), mittel: n('gelb'), schlecht: n('rot') };
}
