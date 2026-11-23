import { jezyki, type Jezyk } from './ui';

// Adresy podstron we wszystkich językach. Przełącznik języka i znaczniki hreflang korzystają z tej mapy.
// Klucze ofert przyjęć odpowiadają nazwom plików w src/content/przyjecia/.
export const trasy = {
  glowna: { pl: '/', en: '/en/', de: '/de/' },
  menu: { pl: '/menu/', en: '/en/menu/', de: '/de/speisekarte/' },
  wesela: { pl: '/wesela/', en: '/en/weddings/', de: '/de/hochzeiten/' },
  bankiety: { pl: '/bankiety/', en: '/en/banquets/', de: '/de/bankette/' },
  'imprezy-okolicznosciowe': {
    pl: '/imprezy-okolicznosciowe/',
    en: '/en/celebrations/',
    de: '/de/feierlichkeiten/',
  },
  'eventy-firmowe': { pl: '/eventy-firmowe/', en: '/en/corporate-events/', de: '/de/firmenveranstaltungen/' },
  catering: { pl: '/catering/', en: '/en/catering/', de: '/de/catering/' },
  galeria: { pl: '/galeria/', en: '/en/gallery/', de: '/de/galerie/' },
  aktualnosci: { pl: '/aktualnosci/', en: '/en/news/', de: '/de/aktuelles/' },
  kontakt: { pl: '/kontakt/', en: '/en/contact/', de: '/de/kontakt/' },
} as const satisfies Record<string, Record<Jezyk, string>>;

export type Trasa = keyof typeof trasy;

export function trasaPrzyjecia(id: string): Record<Jezyk, string> {
  if (!(id in trasy)) throw new Error(`Brak adresu w src/i18n/trasy.ts dla oferty „${id}”.`);
  return trasy[id as Trasa];
}

export function trasaAktualnosci(slug: string): Record<Jezyk, string> {
  return Object.fromEntries(jezyki.map((j) => [j, `${trasy.aktualnosci[j]}${slug}/`])) as Record<Jezyk, string>;
}
