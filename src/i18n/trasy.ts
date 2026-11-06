import type { Jezyk } from './ui';

// Adresy podstron w obu językach. Przełącznik języka i znaczniki hreflang korzystają z tej mapy.
// Klucze ofert przyjęć odpowiadają nazwom plików w src/content/przyjecia/.
export const trasy = {
  glowna: { pl: '/', en: '/en/' },
  menu: { pl: '/menu/', en: '/en/menu/' },
  wesela: { pl: '/wesela/', en: '/en/weddings/' },
  bankiety: { pl: '/bankiety/', en: '/en/banquets/' },
  'imprezy-okolicznosciowe': { pl: '/imprezy-okolicznosciowe/', en: '/en/celebrations/' },
  'eventy-firmowe': { pl: '/eventy-firmowe/', en: '/en/corporate-events/' },
  catering: { pl: '/catering/', en: '/en/catering/' },
  galeria: { pl: '/galeria/', en: '/en/gallery/' },
  aktualnosci: { pl: '/aktualnosci/', en: '/en/news/' },
  kontakt: { pl: '/kontakt/', en: '/en/contact/' },
} as const satisfies Record<string, Record<Jezyk, string>>;

export type Trasa = keyof typeof trasy;

export function trasaPrzyjecia(id: string): Record<Jezyk, string> {
  if (!(id in trasy)) throw new Error(`Brak adresu w src/i18n/trasy.ts dla oferty „${id}”.`);
  return trasy[id as Trasa];
}

export function trasaAktualnosci(slug: string): Record<Jezyk, string> {
  return { pl: `${trasy.aktualnosci.pl}${slug}/`, en: `${trasy.aktualnosci.en}${slug}/` };
}
