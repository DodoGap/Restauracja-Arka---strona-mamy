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
    sekcje: z.record(z.string(), tekst).optional(),
  }),
});

// Kategoria menu: „opis” to np. porcja i dodatki do wszystkich dań kategorii. Pozycja bez pola „cena”
// nie ma ceny na stronie (menu jest bez cen od 2026-11-23), a „cena: null” oznacza cenę do uzupełnienia.
const menu = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/menu' }),
  schema: z.object({
    kolejnosc: z.number(),
    nazwa: tekst,
    opis: tekst.optional(),
    pozycje: z.array(z.object({ nazwa: tekst, opis: tekst.optional(), cena: cena.optional() })),
  }),
});

const przyjecia = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/przyjecia' }),
  schema: ({ image }) =>
    z.object({
      kolejnosc: z.number(),
      tytul: tekst,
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

const aktualnosci = defineCollection({
  loader: glob({ pattern: '{pl,en,de}/*.md', base: './src/content/aktualnosci' }),
  schema: z.object({
    tytul: z.string(),
    opublikowano: z.coerce.date(),
    zajawka: z.string(),
  }),
});

export const collections = { kontakt, strony, menu, przyjecia, catering, galeria, aktualnosci };
