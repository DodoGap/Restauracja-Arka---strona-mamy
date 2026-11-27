import type { Jezyk } from '../i18n/ui';

// Klipy wideo z public/wideo/, przygotowane przez `npm run media` z filmów w photos_videos/.
// Galeria pokazuje je w tej kolejności, więc nowe klipy dopisuj na górze.
export const klipy = {
  'dlugi-stol': {
    pl: 'Długi stół w bieli, złocie i butelkowej zieleni',
    en: 'A long table in white, gold and bottle green',
    de: 'Lange Tafel in Weiß, Gold und Flaschengrün',
  },
  'czarne-stoly': {
    pl: 'Okrągłe stoły w czerni i srebrze',
    en: 'Round tables in black and silver',
    de: 'Runde Tische in Schwarz und Silber',
  },
  zastawa: { pl: 'Nakryty stół weselny', en: 'A set wedding table', de: 'Gedeckte Hochzeitstafel' },
  sala: { pl: 'Sala z okrągłymi stołami', en: 'A hall with round tables', de: 'Saal mit runden Tischen' },
  przekaski: { pl: 'Stół z przekąskami', en: 'A table with finger food', de: 'Tisch mit Fingerfood' },
  desery: { pl: 'Stół z deserami', en: 'A dessert table', de: 'Desserttisch' },
} as const satisfies Record<string, Record<Jezyk, string>>;

export type Klip = keyof typeof klipy;
