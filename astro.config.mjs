// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Jedyne miejsce z adresem strony (CLAUDE.md, punkt „Domena”).
  site: 'https://arkakoszalin.pl',
  i18n: {
    locales: ['pl', 'en', 'de'],
    defaultLocale: 'pl',
    routing: { prefixDefaultLocale: false },
  },
  // Mapa witryny dla Google (dist/sitemap-index.xml). Bez opcji i18n, bo wersje językowe mają
  // różne adresy (/wesela/, /en/weddings/, /de/hochzeiten/), a hreflang jest już w <head> każdej strony.
  integrations: [sitemap()],
});
