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
