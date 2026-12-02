// Welche Ratgeber-Artikel einen Datenblock aus dem Vergleich bekommen (Überschrift und Anker fürs Inhaltsverzeichnis).
export const RATGEBER_DATEN: Record<string, { slug: string; text: string }> = {
  bonusbedingungen: { slug: 'bedingungen-im-vergleich', text: 'Bonusbedingungen in unserem Vergleich' },
  'bonus-umsetzen': { slug: 'umsatz-in-euro', text: 'So viel Umsatz verlangen die Anbieter in Euro' },
  auszahlungslimits: { slug: 'limits-im-vergleich', text: 'Auszahlungslimits in unserem Vergleich' },
  'bonus-ohne-umsatzbedingungen': { slug: 'niedrigster-umsatz', text: 'Boni mit dem niedrigsten Umsatz' },
  'krypto-casino': { slug: 'krypto-im-vergleich', text: 'Krypto-Casinos in unserem Vergleich' },
};
