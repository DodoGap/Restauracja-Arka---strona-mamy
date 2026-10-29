# ARKA – strona restauracji

Strona internetowa restauracji **ARKA** w hotelu **Gromada** w Koszalinie. Pokazuje w równym stopniu restaurację na co dzień oraz organizację wesel i imprez okolicznościowych.

Adres strony: **arkakoszalin.pl** (domena wybrana, jeszcze niekupiona).

> **Stan projektu (28.10.2026):** ustalenia są gotowe, ale kod strony jeszcze nie powstał. Struktura, komendy i sposób aktualizacji treści opisane poniżej to przyjęty plan.

## Założenia

- **Strona statyczna w [Astro](https://astro.build).** Nie ma bazy danych ani panelu administracyjnego, więc strona jest szybka, bezpieczna i tania w utrzymaniu.
- **Dwie wersje językowe:** polska (domyślna) i angielska, zawsze z tą samą treścią.
- **Treści oddzielone od wyglądu.** Menu, ceny, aktualności i dane kontaktowe edytuje się w plikach tekstowych, bez ruszania kodu stron.
- **Kontakt tylko telefoniczny i mailowy.** Na razie strona nie ma formularza.
- **Wygląd zgodny z identyfikacją hotelu Gromada.**

## Podstrony

| Sekcja | Adres PL | Adres EN | Zawartość |
|---|---|---|---|
| Strona główna | `/` | `/en/` | restauracja i przyjęcia na równi |
| Menu | `/menu` | `/en/menu` | menu restauracji z cenami |
| Wesela | `/wesela` | `/en/weddings` | oferta weselna z cennikiem pakietów |
| Imprezy okolicznościowe | `/imprezy` | `/en/events` | przyjęcia okolicznościowe z cennikiem pakietów |
| Catering | `/catering` | `/en/catering` | catering i dania na wynos |
| Galeria | `/galeria` | `/en/gallery` | zdjęcia sal, dekoracji i potraw |
| Aktualności | `/aktualnosci` | `/en/news` | wydarzenia i oferty sezonowe |
| Kontakt | `/kontakt` | `/en/contact` | telefon, e-mail, adres, godziny, dojazd |

## Wymagania

- Node.js 22 (projekt przygotowywany na wersji 22.12.0) z npm
- git

## Komendy

```bash
npm install       # instalacja zależności (raz, po sklonowaniu repozytorium)
npm run dev       # serwer deweloperski: http://localhost:4321
npm run build     # wersja produkcyjna w katalogu dist/
npm run preview   # lokalny podgląd zbudowanej strony
npm run deploy    # wgranie dist/ na serwer (powstanie po otrzymaniu dostępu SFTP)
```

## Struktura projektu

```
src/
  content.config.ts     definicje kolekcji treści i ich schematy
  content/              wszystkie treści strony
    menu/               menu restauracji (YAML)
    przyjecia/          pakiety wesel i imprez okolicznościowych z cenami (YAML)
    catering/           catering i dania na wynos (YAML)
    aktualnosci/
      pl/               aktualności po polsku (Markdown)
      en/               te same aktualności po angielsku, pod tą samą nazwą pliku
    kontakt.yaml        telefon, e-mail, adres i godziny: jedno źródło dla całej strony
  assets/               logo i zdjęcia (Astro optymalizuje je przy buildzie)
  components/           wspólne elementy: nagłówek, stopka, karty menu itp.
  layouts/              szablony stron
  i18n/                 teksty interfejsu (nawigacja, przyciski) po polsku i angielsku
  pages/                podstrony polskie
    en/                 podstrony angielskie
public/                 pliki kopiowane bez zmian (favicon, robots.txt)
```

## Aktualizacja treści

### Menu, pakiety przyjęć, catering, kontakt

Dane są w plikach YAML, a każdy tekst ma wersję polską i angielską:

```yaml
- kategoria: "[kategoria]"
  nazwa:
    pl: "[nazwa dania po polsku]"
    en: "[nazwa dania po angielsku]"
  cena: 0
```

Schematy w `src/content.config.ts` wymagają obu wersji językowych. Jeśli brakuje tłumaczenia, `npm run build` zakończy się błędem, więc strona nie trafi na serwer z lukami w wersji angielskiej.

### Aktualności

Każda aktualność to dwa pliki Markdown o tej samej nazwie, np. `2026-12-01-menu-swiateczne.md`. Jeden leży w `src/content/aktualnosci/pl/`, a drugi w `src/content/aktualnosci/en/`.

### Zdjęcia

Zdjęcia trafiają do `src/assets/`, a Astro przy buildzie samo je zmniejsza i konwertuje do lżejszych formatów. Publikujemy tylko zdjęcia, do których restauracja ma prawa.

### Kolejność kroków przy każdej zmianie

1. Zmień treść w wersji polskiej i angielskiej.
2. Sprawdź obie wersje lokalnie: `npm run dev`.
3. Zrób commit i push na GitHub (kopia zapasowa).
4. Opublikuj: `npm run build`, a potem `npm run deploy`.

## Zasady dotyczące treści

- Godziny otwarcia, ceny, menu, pojemność sal i dane kontaktowe muszą pochodzić od restauracji. Goście traktują je jako wiążące, więc nie wpisujemy niczego „na oko”.
- Materiały od restauracji: logo, zdjęcia sal i potraw, menu z cenami.

## Kto za co odpowiada

| Obszar | Kto |
|---|---|
| Wygląd strony, cennik wesel i przyjęć | mama |
| Kod strony, aktualizacje treści, tłumaczenia na angielski | właściciel repozytorium z pomocą Claude Code |
| Hosting i serwer | AVENA Technologie |
| Zakup domeny (przez AVENA, na firmę restauracji) | właściciel repozytorium |

## Hosting i publikacja

- Strona jest hostowana przez **AVENA Technologie**. Na serwer trafiają gotowe pliki z `dist/`, wgrywane przez SFTP.
- Dane dostępowe do serwera są w pliku `.env` w katalogu głównym. Ten plik nigdy nie trafia do repozytorium.
- Domena: **arkakoszalin.pl** (wybrana 29.10.2026, jeszcze niekupiona). Kupujemy ją przez AVENA razem z hostingiem. Abonentem (właścicielem) jest firma prowadząca restaurację, a nie AVENA.
- Po zakupie domeny jej DNS kierujemy na serwer AVENA i włączamy HTTPS. Główny adres to `https://arkakoszalin.pl` (bez www); wersje z www i http przekierowują na niego.
- Poczty w domenie nie zakładamy. Na stronie podajemy obecny adres e-mail restauracji.

## Przed publikacją

- [ ] Utworzyć projekt Astro według struktury opisanej wyżej
- [ ] Kupić domenę arkakoszalin.pl przez AVENA (abonent: firma restauracji) i skierować ją na hosting AVENA
- [ ] Uzyskać od AVENA dostęp SFTP i włączyć HTTPS
- [ ] Założyć prywatne repozytorium na GitHubie i podpiąć je jako `origin`
- [ ] Zebrać materiały: logo (wektorowo: SVG, AI, EPS lub PDF; w wersji kolorowej i białej, plus sam znak bez napisu, jeśli istnieje), zdjęcia sal i potraw, aktualne menu z cenami
- [ ] Otrzymać cennik pakietów wesel i przyjęć
- [ ] Otrzymać wytyczne wyglądu
- [ ] Przygotować angielską wersję wszystkich treści

## Praca z Claude Code

Ustalenia projektu i zasady dla Claude są w [CLAUDE.md](CLAUDE.md). Każdą nową decyzję dopisujemy tam od razu.
