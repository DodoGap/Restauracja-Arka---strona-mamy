// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Jedyne miejsce z adresem strony (CLAUDE.md, punkt „Domena”).
  site: 'https://arkakoszalin.pl',
  i18n: {
    locales: ['pl', 'en'],
    defaultLocale: 'pl',
    routing: { prefixDefaultLocale: false },
  },
});
