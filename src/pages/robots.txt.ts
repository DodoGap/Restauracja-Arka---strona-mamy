import type { APIRoute } from 'astro';

// robots.txt wskazuje wyszukiwarkom mapę witryny. Adres strony pochodzi z opcji `site` w astro.config.mjs.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`);
