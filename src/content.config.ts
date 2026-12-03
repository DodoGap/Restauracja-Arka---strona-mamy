import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Każdy tekst widoczny na stronie ma wersję polską, angielską i niemiecką.
// Brak którejkolwiek przerywa build, więc wersje EN i DE nie mogą zostać w tyle.
const tekst = z.object({ pl: z.string(), en: z.string(), de: z.string() });

// Cena w złotych; null oznacza cenę jeszcze nieznaną (na stronie pojawia się placeholder).
const cena = z.number().nullable();

const kontakt = defineCollection({
  loader: file('src/content/kontakt.yaml'),
  schema: z.object({
    hotel: z.string(),
    manager: z.object({ imieNazwisko: z.string(), funkcja: tekst }),
    telefon: z.string(),
    email: z.string(),
    adres: z.object({ nazwa: tekst, ulica: z.string(), kod: z.string(), miasto: z.string() }),
    godziny: z.array(z.object({ dni: tekst, godziny: tekst })),
  }),
});

const strony = defineCollection({
  loader: file('src/content/strony.yaml'),
  schema: z.object({
    tytul: tekst,
    opisSeo: tekst,
    wstep: tekst.optional(),
    // akapity treści pod nagłówkiem strony (np. na podstronie Catering)
    tresc: z.array(tekst).optional(),
    sekcje: z.record(z.string(), tekst).optional(),
  }),
});

// Kategoria menu: „opis” to np. porcja i dodatki do wszystkich dań kategorii, a „cenaOd” to cena
// najtańszego dania kategorii („od 15 zł” pod nagłówkiem). Pozycja bez pola „cena” nie ma ceny na stronie
// (ceny pojedynczych dań nie są podane od 2026-11-23), a „cena: null” / „cenaOd: null” to cena do uzupełnienia.
const menu = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/menu' }),
  schema: z.object({
    kolejnosc: z.number(),
    nazwa: tekst,
    opis: tekst.optional(),
    cenaOd: cena.optional(),
    pozycje: z.array(z.object({ nazwa: tekst, opis: tekst.optional(), cena: cena.optional() })),
  }),
});

const przyjecia = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/przyjecia' }),
  schema: ({ image }) =>
    z.object({
      kolejnosc: z.number(),
      // tytul: krótka nazwa do nawigacji, stopki i kart; naglowek: nagłówek podstrony i tytuł w Google
      tytul: tekst,
      naglowek: tekst.optional(),
      opisSeo: tekst,
      zajawka: tekst,
      wstep: tekst,
      zdjecie: image(),
      zdjecieOpis: tekst,
      wideo: z.enum(['zastawa', 'sala', 'przekaski', 'desery']),
      oferta: z.array(tekst),
      pakiety: z.array(
        z.object({
          nazwa: tekst,
          cena,
          jednostka: tekst,
          zawiera: z.array(tekst),
        }),
      ),
    }),
});

const catering = defineCollection({
  loader: file('src/content/catering.yaml'),
  schema: z.object({
    wstep: tekst,
    zasady: z.array(tekst),
    pozycje: z.array(z.object({ nazwa: tekst, opis: tekst.optional(), cena })),
  }),
});

// Zdjęcia galerii w kolejności z pliku. „miesiac” (RRRR-MM) wyznacza sekcję galerii. Zdjęcie oferty przyjęć
// wskazuje pole „oferta” (zdjęcie i opis pochodzą wtedy z oferty), a pozostałe zdjęcia mają „zdjecie” i „opis”.
const galeria = defineCollection({
  loader: file('src/content/galeria.yaml'),
  schema: ({ image }) =>
    z.object({
      zdjecia: z.array(
        z
          .object({
            miesiac: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Pole „miesiac” ma postać RRRR-MM, np. "2026-11".'),
            oferta: reference('przyjecia').optional(),
            zdjecie: image().optional(),
            opis: tekst.optional(),
          })
          .refine(
            (w) => (w.oferta ? !w.zdjecie && !w.opis : Boolean(w.zdjecie && w.opis)),
            'Zdjęcie w galerii ma albo pole „oferta”, albo pola „zdjecie” i „opis”.',
          ),
      ),
    }),
});

// Wydarzenie reklamowane na stronie głównej (np. Sylwester): zastępuje zwykły nagłówek i ma sekcję
// z ceną i tym, co jest w cenie. Reklama znika po chwili „reklamaDo” (przy buildzie i w przeglądarce).
const wydarzenia = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/wydarzenia' }),
  schema: z.object({
    poczatek: z.coerce.date(),
    reklamaDo: z.coerce.date(),
    nadtytul: tekst,
    tytul: tekst,
    opis: tekst,
    // atrakcja wieczoru, np. niespodzianka: złoty prezent na środku nagłówka strony głównej (pod nim „naglowek”
    // i „zacheta”, po kliknięciu karteczka „odslona”) i pierwszy punkt listy „Co jest w cenie” („naglowek – podpis”)
    atrakcja: z
      .object({
        naglowek: tekst,
        podpis: tekst,
        zacheta: tekst,
        odslona: z.object({ tytul: tekst, tekst: tekst }),
      })
      .optional(),
    cena,
    jednostka: tekst,
    // „pod”: dopisek w kolejnej linii pod punktem, np. „Stół szwedzki:” → „dodatkowe 6 dań ciepłych”
    zawiera: z.array(tekst.extend({ pod: tekst.optional() })),
    // menu wydarzenia w oknie nad stroną (otwiera je przycisk w karcie „Co jest w cenie” i złota wstęga z nadtytułem); bez cen
    menu: z
      .object({
        przycisk: tekst,
        tytul: tekst,
        sekcje: z.array(
          z.object({
            naglowek: tekst,
            // dopisek pod nagłówkiem, np. „forma podania: stół szwedzki”
            uwaga: tekst.optional(),
            pozycje: z.array(tekst),
          }),
        ),
      })
      .optional(),
  }),
});

const aktualnosci = defineCollection({
  loader: glob({ pattern: '{pl,en,de}/*.md', base: './src/content/aktualnosci' }),
  schema: z.object({
    tytul: z.string(),
    opublikowano: z.coerce.date(),
    zajawka: z.string(),
  }),
});

export const collections = { kontakt, strony, menu, przyjecia, catering, galeria, wydarzenia, aktualnosci };
