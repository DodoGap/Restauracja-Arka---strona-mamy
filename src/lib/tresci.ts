import { existsSync, statSync } from 'node:fs';
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { jezyki, locale, type Jezyk } from '../i18n/ui';

// Teksty, których restauracja jeszcze nie dostarczyła, mają postać „[DO UZUPEŁNIENIA: …]”
// (po angielsku „[TO BE COMPLETED: …]”, po niemiecku „[ZU ERGÄNZEN: …]”). Na stronie są wyróżnione,
// a `npm run sprawdz` je wylicza.
const ZNACZNIK_BRAKU = /\[(DO UZUPEŁNIENIA|TO BE COMPLETED|ZU ERGÄNZEN)/;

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

// Karta menu do pobrania: PDF w public/pliki/, ten sam we wszystkich językach.
// Gdy pliku nie ma, przycisk na podstronie Menu znika.
const KARTA_MENU = 'pliki/menu-arka.pdf';

export function kartaMenu(): { adres: string; rozmiar: number } | undefined {
  const sciezka = `public/${KARTA_MENU}`;
  if (!existsSync(sciezka)) return undefined;
  return { adres: `/${KARTA_MENU}`, rozmiar: statSync(sciezka).size };
}

export async function catering() {
  const wpis = await getEntry('catering', 'oferta');
  if (!wpis) throw new Error('Brak oferty cateringu w src/content/catering.yaml (klucz „oferta”).');
  return wpis.data;
}

// Zdjęcia galerii (src/content/galeria.yaml) pogrupowane według miesięcy, od najnowszego.
// W miesiącu kolejność jest taka jak w pliku. Wpis z polem „oferta” bierze zdjęcie i opis z oferty przyjęć.
export async function zdjeciaGalerii() {
  const wpis = await getEntry('galeria', 'galeria');
  if (!wpis) throw new Error('Brak listy zdjęć w src/content/galeria.yaml (klucz „galeria”).');
  const zdjecia = await Promise.all(
    wpis.data.zdjecia.map(async ({ miesiac, oferta, zdjecie, opis }) => {
      if (!oferta) return { miesiac, zdjecie: zdjecie!, opis: opis! };
      const o = await getEntry(oferta);
      if (!o) throw new Error(`Galeria: nie ma oferty „${oferta.id}” w src/content/przyjecia/.`);
      return { miesiac, zdjecie: o.data.zdjecie, opis: o.data.zdjecieOpis };
    }),
  );
  const miesiace = [...new Set(zdjecia.map((z) => z.miesiac))].sort().reverse();
  return miesiace.map((miesiac) => ({ miesiac, zdjecia: zdjecia.filter((z) => z.miesiac === miesiac) }));
}

// „2026-11” → „Listopad 2026” albo „November 2026”.
export function formatujMiesiac(miesiac: string, jezyk: Jezyk): string {
  const [rok, numer] = miesiac.split('-').map(Number);
  const tekst = new Intl.DateTimeFormat(locale[jezyk], { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(rok, numer - 1, 1)),
  );
  return tekst.charAt(0).toLocaleUpperCase(locale[jezyk]) + tekst.slice(1);
}

export type Aktualnosc = { slug: string } & Record<Jezyk, CollectionEntry<'aktualnosci'>>;

// Każda aktualność istnieje we wszystkich językach pod tą samą nazwą pliku; brak któregoś pliku przerywa build.
export async function aktualnosci(): Promise<Aktualnosc[]> {
  const wersje = new Map<string, Partial<Record<Jezyk, CollectionEntry<'aktualnosci'>>>>();
  for (const wpis of await getCollection('aktualnosci')) {
    const [jezyk, slug] = wpis.id.split('/') as [Jezyk, string];
    wersje.set(slug, { ...wersje.get(slug), [jezyk]: wpis });
  }
  return [...wersje]
    .map(([slug, pliki]) => {
      const brak = jezyki.find((j) => !pliki[j]);
      if (brak) throw new Error(`Aktualność „${slug}” nie ma pliku w src/content/aktualnosci/${brak}/.`);
      return { slug, ...pliki } as Aktualnosc;
    })
    .sort((a, b) => b.pl.data.opublikowano.getTime() - a.pl.data.opublikowano.getTime());
}

export function formatujDate(data: Date, jezyk: Jezyk): string {
  return new Intl.DateTimeFormat(locale[jezyk], { day: 'numeric', month: 'long', year: 'numeric' }).format(data);
}

// Rozmiar pliku w MB z jednym miejscem po przecinku, np. „1,4 MB” (po angielsku „1.4 MB”).
export function formatujRozmiar(bajty: number, jezyk: Jezyk): string {
  return `${new Intl.NumberFormat(locale[jezyk], { maximumFractionDigits: 1 }).format(bajty / 1024 / 1024)} MB`;
}

// Wydarzenie do reklamy na stronie głównej: najbliższe z src/content/wydarzenia/, którego reklama
// jeszcze trwa w chwili buildu (po „reklamaDo” chowa je też skrypt na stronie głównej).
export async function wydarzenieNaGlownej() {
  const teraz = Date.now();
  return (await getCollection('wydarzenia'))
    .filter((w) => w.data.reklamaDo.getTime() > teraz)
    .sort((a, b) => a.data.poczatek.getTime() - b.data.poczatek.getTime())[0]?.data;
}

// Godzina w czasie polskim, np. „19:00”, niezależnie od strefy czasowej komputera, na którym jest build.
// samaGodzina: bez minut, np. „19” (po angielsku „7 pm”), do zdań typu „Zaczynamy o 19!”.
export function formatujGodzine(data: Date, jezyk: Jezyk, samaGodzina = false): string {
  const opcje: Intl.DateTimeFormatOptions = samaGodzina
    ? { hour: 'numeric', hour12: jezyk === 'en', timeZone: 'Europe/Warsaw' }
    : { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' };
  return new Intl.DateTimeFormat(locale[jezyk], opcje).format(data);
}

export function formatujLiczbe(liczba: number, jezyk: Jezyk): string {
  return new Intl.NumberFormat(locale[jezyk]).format(liczba);
}
