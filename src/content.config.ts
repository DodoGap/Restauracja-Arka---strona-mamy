import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Każdy tekst widoczny na stronie ma wersję polską i angielską.
// Brak którejkolwiek przerywa build, więc wersja EN nie może zostać w tyle.
const tekst = z.object({ pl: z.string(), en: z.string() });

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

const menu = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/menu' }),
  schema: z.object({
    kolejnosc: z.number(),
    nazwa: tekst,
    pozycje: z.array(z.object({ nazwa: tekst, opis: tekst.optional(), cena })),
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

const aktualnosci = defineCollection({
  loader: glob({ pattern: '{pl,en}/*.md', base: './src/content/aktualnosci' }),
  schema: z.object({
    tytul: z.string(),
    opublikowano: z.coerce.date(),
    zajawka: z.string(),
  }),
});

export const collections = { kontakt, strony, menu, przyjecia, catering, aktualnosci };
