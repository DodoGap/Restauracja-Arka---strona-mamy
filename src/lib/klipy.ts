import type { Jezyk } from '../i18n/ui';

// Klipy wideo z public/wideo/, przygotowane przez `npm run media` z filmów w photos_videos/.
export const klipy = {
  zastawa: { pl: 'Nakryty stół weselny', en: 'A set wedding table', de: 'Gedeckte Hochzeitstafel' },
  sala: { pl: 'Sala z okrągłymi stołami', en: 'A hall with round tables', de: 'Saal mit runden Tischen' },
  przekaski: { pl: 'Stół z przekąskami', en: 'A table with finger food', de: 'Tisch mit Fingerfood' },
  desery: { pl: 'Stół z deserami', en: 'A dessert table', de: 'Desserttisch' },
} as const satisfies Record<string, Record<Jezyk, string>>;

export type Klip = keyof typeof klipy;
