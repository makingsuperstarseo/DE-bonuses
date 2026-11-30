// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Хостинг: Cloudflare Pages на своём домене (код по-прежнему на GitHub).
// ВАЖНО: перед запуском замени site на свой домен — от него строятся canonical, sitemap и Open Graph.
export default defineConfig({
  site: 'https://www.example.de',
  trailingSlash: 'always',
  // Astro 7 entfernt sonst Leerzeichen zwischen Text und Links in mehrzeiligem Markup
  compressHTML: false,
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // noindex-Seiten gehören nicht in die Sitemap
      filter: (page) => !/\/(404|impressum|datenschutz)\/?$/.test(page),
    }),
  ],
});
