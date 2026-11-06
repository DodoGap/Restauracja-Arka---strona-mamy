import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { locale, type Jezyk } from '../i18n/ui';

// Teksty, których restauracja jeszcze nie dostarczyła, mają postać „[DO UZUPEŁNIENIA: …]”
// (po angielsku „[TO BE COMPLETED: …]”). Na stronie są wyróżnione, a `npm run sprawdz` je wylicza.
const ZNACZNIK_BRAKU = /\[(DO UZUPEŁNIENIA|TO BE COMPLETED)/;

export function jestDoUzupelnienia(tekst: string): boolean {
  return ZNACZNIK_BRAKU.test(tekst);
}

export async function kontakt() {
  const wpis = await getEntry('kontakt', 'arka');
  if (!wpis) throw new Error('Brak danych kontaktowych w src/content/kontakt.yaml (klucz „arka”).');
  return wpis.data;
}

export function telefonLink(telefon: string): string {
  return `tel:${telefon.replace(/[^\d+]/g, '')}`;
}

export async function strona(id: string) {
  const wpis = await getEntry('strony', id);
  if (!wpis) throw new Error(`Brak wpisu „${id}” w src/content/strony.yaml.`);
  return wpis.data;
}

export async function sekcja(id: string, klucz: string, jezyk: Jezyk): Promise<string> {
  const tekst = (await strona(id)).sekcje?.[klucz];
  if (!tekst) throw new Error(`Brak sekcji „${klucz}” strony „${id}” w src/content/strony.yaml.`);
  return tekst[jezyk];
}

export async function przyjecia() {
  return (await getCollection('przyjecia')).sort((a, b) => a.data.kolejnosc - b.data.kolejnosc);
}

export async function kategorieMenu() {
  return (await getCollection('menu')).sort((a, b) => a.data.kolejnosc - b.data.kolejnosc);
}

// Podstrona Menu i linki do niej istnieją tylko wtedy, gdy w src/content/menu/ jest co najmniej jedna kategoria.
export async function jestMenu(): Promise<boolean> {
  return (await kategorieMenu()).length > 0;
}

export async function catering() {
  const wpis = await getEntry('catering', 'oferta');
  if (!wpis) throw new Error('Brak oferty cateringu w src/content/catering.yaml (klucz „oferta”).');
  return wpis.data;
}

export interface Aktualnosc {
  slug: string;
  pl: CollectionEntry<'aktualnosci'>;
  en: CollectionEntry<'aktualnosci'>;
}

// Każda aktualność istnieje w obu językach pod tą samą nazwą pliku; brak pary przerywa build.
export async function aktualnosci(): Promise<Aktualnosc[]> {
  const pary = new Map<string, Partial<Record<Jezyk, CollectionEntry<'aktualnosci'>>>>();
  for (const wpis of await getCollection('aktualnosci')) {
    const [jezyk, slug] = wpis.id.split('/') as [Jezyk, string];
    pary.set(slug, { ...pary.get(slug), [jezyk]: wpis });
  }
  return [...pary]
    .map(([slug, { pl, en }]) => {
      if (!pl || !en) {
        const brak = pl ? 'en' : 'pl';
        throw new Error(`Aktualność „${slug}” nie ma pliku w src/content/aktualnosci/${brak}/.`);
      }
      return { slug, pl, en };
    })
    .sort((a, b) => b.pl.data.opublikowano.getTime() - a.pl.data.opublikowano.getTime());
}

export function formatujDate(data: Date, jezyk: Jezyk): string {
  return new Intl.DateTimeFormat(locale[jezyk], { day: 'numeric', month: 'long', year: 'numeric' }).format(data);
}

export function formatujLiczbe(liczba: number, jezyk: Jezyk): string {
  return new Intl.NumberFormat(locale[jezyk]).format(liczba);
}
