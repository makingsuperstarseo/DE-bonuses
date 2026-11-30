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
    freeSpins: z.number().int().min(0),
    minDeposit: z.number().min(0),
    wagerCash: z.number().min(0),
    wagerFs: z.number().min(0).nullable(),
    // Worauf der Umsatz gilt: nur Bonus oder Einzahlung + Bonus
    wagerBase: z.enum(['bonus', 'deposit_bonus']),
    license: z.string(),
    gglLizenz: z.boolean().default(false),
    betreiber: z.string(),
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
        notiz: z.string().optional(),
      })
      .nullable()
      .default(null),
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
