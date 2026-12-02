import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Casino-Testberichte: eine Markdown-Datei pro Anbieter.
// Oben (Frontmatter) stehen die Eckdaten, darunter der Testtext.
const casinos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/casinos' }),
  schema: z.object({
    name: z.string(),
    // Черновик: в продакшен-сборку не попадает. Поставь false, когда тест готов.
    entwurf: z.boolean().default(true),
    bonus: z.string(),
    bonusPercent: z.number().min(0),
    bonusMax: z.number().min(0),
    // Willkommenspaket über mehrere Einzahlungen? Dann rechnen Startguthaben und Bonuswert nur mit der ersten Stufe.
    paket: z.boolean().default(false),
    // Bonus auf die erste Einzahlung, falls bekannt (z. B. { prozent: 100, max: 500 })
    ersteEinzahlung: z.object({ prozent: z.number().min(0), max: z.number().min(0) }).nullable().default(null),
    freeSpins: z.number().int().min(0),
    minDeposit: z.number().min(0),
    wagerCash: z.number().min(0),
    wagerFs: z.number().min(0).nullable(),
    // Worauf der Umsatz gilt: nur Bonus oder Einzahlung + Bonus
    wagerBase: z.enum(['bonus', 'deposit_bonus']),
    license: z.string().nullable().default(null), // null = nicht bestätigt, Zeile wird ausgeblendet
    gglLizenz: z.boolean().default(false),
    betreiber: z.string().nullable().default(null),
    auszahlungsdauer: z.string(),
    zahlungsmethoden: z.array(z.string()).default([]),
    // null = noch nicht bewertet
    rating: z.number().min(1).max(5).nullable().default(null),
    // Partnerlink aus deinem Affiliate-Konto. null = Button „Partnerlink folgt“
    partnerUrl: z.string().url().nullable().default(null),
    // Eigener Title für Google (max. 65 Zeichen). null = automatisch: „<Name> Casino Erfahrungen <Jahr> …“
    seoTitle: z.string().max(65).nullable().default(null),
    bonusCode: z.string().nullable().default(null),
    // Bonus ohne Einzahlung, z. B. „20 Freispiele bei Registrierung“. null = keiner
    ohneEinzahlung: z.string().nullable().default(null),
    // Bonusbedingungen aus den Bonus-AGB (null = unbekannt, Zeile wird ausgeblendet)
    maxEinsatz: z.string().nullable().default(null),
    frist: z.string().nullable().default(null),
    maxGewinn: z.string().nullable().default(null),
    spielgewichtung: z.string().nullable().default(null),
    ohneBonusBei: z.string().nullable().default(null),
    spieleAnzahl: z.number().int().nullable().default(null),
    liveCasino: z.boolean().nullable().default(null),
    // „App (iOS/Android)“, „Browser“ …
    mobil: z.string().nullable().default(null),
    supportDeutsch: z.boolean().nullable().default(null),
    // Protokoll unseres eigenen Auszahlungstests
    auszahlungstest: z
      .object({
        datum: z.coerce.date(),
        methode: z.string(),
        betrag: z.number(),
        dauer: z.string(),
        // Gemessene Dauer in Stunden, für die Rangliste „Schnelle Auszahlung“
        stunden: z.number().min(0),
        notiz: z.string().optional(),
        // Link zum Video des Tests (z. B. YouTube)
        videoUrl: z.string().url().optional(),
      })
      .nullable()
      .default(null),
    gegruendet: z.number().int().min(1990).max(2100).nullable().default(null),
    // z. B. „4.000 € pro Woche“
    maxAuszahlung: z.string().nullable().default(null),
    cashback: z.string().nullable().default(null),
    vip: z.string().nullable().default(null),
    // Reload-Boni, Freispiele für Bestandskunden
    bestandskunden: z.string().nullable().default(null),
    turniere: z.boolean().nullable().default(null),
    sportwetten: z.boolean().nullable().default(null),
    // Optionale Tabelle je Zahlungsmethode
    zahlungsdetails: z
      .array(
        z.object({
          methode: z.string(),
          einzahlungMin: z.number().nullable().default(null),
          auszahlungMax: z.string().nullable().default(null),
          dauer: z.string().nullable().default(null),
          gebuehr: z.string().nullable().default(null),
        }),
      )
      .default([]),
    // Häufige Fragen: sichtbar am Ende des Tests
    faq: z.array(z.object({ frage: z.string(), antwort: z.string() })).default([]),
    // Änderungsprotokoll: was sich an Bedingungen oder Bewertung geändert hat
    aenderungen: z.array(z.object({ datum: z.coerce.date(), text: z.string() })).default([]),
    summary: z.string().max(200),
    pros: z.array(z.string()),
    cons: z.array(z.string()),
    updated: z.coerce.date(),
  }),
});

// SEO-Pflichtfelder: Länge von title und description wird beim Build geprüft.
const article = z.object({
  title: z.string().min(10).max(65),
  description: z.string().min(70).max(160),
  h1: z.string(),
  order: z.number().default(0),
  updated: z.coerce.date(),
});

const ratgeber = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/ratgeber' }),
  schema: article,
});

const spiele = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/spiele' }),
  schema: article,
});

export const collections = { casinos, ratgeber, spiele };
