# ARKA – strona restauracji

Strona internetowa restauracji **ARKA** w hotelu **Gromada** w Koszalinie. Pokazuje w równym stopniu restaurację na co dzień oraz przyjęcia: wesela, bankiety, imprezy okolicznościowe i eventy firmowe.

Adres strony: **arkakoszalin.pl** (domena wybrana, jeszcze niekupiona).

> **Stan projektu (30.10.2026):** gotowa wersja 1, działająca lokalnie. Brakujące dane restauracji (godziny otwarcia, menu, cenniki pakietów, catering, aktualności) są na stronie widocznymi, żółtymi placeholderami `[DO UZUPEŁNIENIA: …]`. Przed publikacją wszystkie trzeba wypełnić (`npm run sprawdz`).

## Założenia

- **Strona statyczna w [Astro](https://astro.build).** Nie ma bazy danych ani panelu administracyjnego, więc strona jest szybka, bezpieczna i tania w utrzymaniu.
- **Dwie wersje językowe:** polska (domyślna) i angielska, zawsze z tą samą treścią.
- **Treści oddzielone od wyglądu.** Menu, ceny, aktualności i dane kontaktowe edytuje się w plikach tekstowych w `src/content/`, bez ruszania kodu stron.
- **Kontakt tylko telefoniczny i mailowy.** Na razie strona nie ma formularza.
- **Wygląd w stylu wizytówki ARKI:** biel, złote ozdobniki i szeryfowe litery, akcenty butelkowej zieleni z dekoracji sal. Ostateczne wytyczne ustala mama.
- **Ruch w tle:** zdjęcia z powolnym przybliżaniem i zapętlone klipy zastawy stołów. Przy systemowym ustawieniu „ogranicz ruch” animacje i wideo są wyłączone.

## Podstrony

| Sekcja | Adres PL | Adres EN | Zawartość |
|---|---|---|---|
| Strona główna | `/` | `/en/` | restauracja i przyjęcia na równi |
| Menu | `/menu/` | `/en/menu/` | menu restauracji z cenami |
| Wesela | `/wesela/` | `/en/weddings/` | oferta i cennik pakietów |
| Bankiety | `/bankiety/` | `/en/banquets/` | oferta i cennik pakietów |
| Imprezy okolicznościowe | `/imprezy-okolicznosciowe/` | `/en/celebrations/` | oferta i cennik pakietów |
| Eventy firmowe | `/eventy-firmowe/` | `/en/corporate-events/` | oferta i cennik pakietów |
| Catering | `/catering/` | `/en/catering/` | zasady zamówień i oferta |
| Galeria | `/galeria/` | `/en/gallery/` | zdjęcia i filmy z sal |
| Aktualności | `/aktualnosci/` | `/en/news/` | wydarzenia i oferty sezonowe |
| Kontakt | `/kontakt/` | `/en/contact/` | managerka, telefon, e-mail, adres, godziny, dojazd |

## Wymagania

- Node.js 22.12 lub nowszy, z npm. Przy instalacji npm ostrzega, że zależność `undici` wymaga Node 22.19+. Build i podgląd działają na 22.12.0, ale przy okazji warto zaktualizować Node.
- git

## Komendy

```bash
npm install       # instalacja zależności (raz, po sklonowaniu repozytorium)
npm run dev       # serwer deweloperski z odświeżaniem: http://localhost:4321
npm run build     # wersja produkcyjna w katalogu dist/
npm run preview   # lokalny podgląd zbudowanej strony
npm run media     # zdjęcia, logo, ikonki i klipy wideo z oryginałów w photos_videos/
npm run sprawdz   # lista treści do uzupełnienia; kończy się błędem, gdy coś zostało
npm run deploy    # wgranie dist/ na serwer (powstanie po otrzymaniu dostępu SFTP)
```

## Struktura projektu

```
photos_videos/            oryginalne materiały od restauracji (wizytówka, zdjęcia, filmy)
scripts/
  przygotuj-media.mjs     obróbka oryginałów (npm run media)
  sprawdz-braki.mjs       lista placeholderów (npm run sprawdz)
public/
  wideo/                  zapętlone klipy .mp4 i ich kadry startowe .jpg (generowane)
  favicon.png             ikonka strony wycięta z logo (generowana)
src/
  content.config.ts       kolekcje treści i ich schematy (każdy tekst w PL i EN)
  content/
    kontakt.yaml          managerka, telefon, e-mail, adres, godziny otwarcia
    strony.yaml           tytuły, opisy dla wyszukiwarek i teksty wstępne podstron
    menu/                 jedna kategoria menu na plik (YAML)
    przyjecia/            wesela, bankiety, imprezy okolicznościowe, eventy firmowe (YAML)
    catering.yaml         zasady zamówień i oferta cateringu
    aktualnosci/
      pl/                 aktualności po polsku (Markdown)
      en/                 te same aktualności po angielsku, pod tą samą nazwą pliku
  assets/
    zdjecia/              zdjęcia sal (generowane z photos_videos/)
    logo/                 logo wycięte z wizytówki (generowane)
  i18n/
    ui.ts                 teksty interfejsu (nawigacja, przyciski) PL i EN
    trasy.ts              adresy podstron PL i EN
  lib/                    pobieranie treści i lista klipów wideo
  components/             wspólne elementy: nagłówek, stopka, ozdobnik, wideo, karty
  layouts/Uklad.astro     szkielet strony, meta tagi, skrypty nawigacji i animacji
  widoki/                 treść podstron, wspólna dla obu języków
  pages/                  krótkie pliki adresów: polskie w pages/, angielskie w pages/en/
  styles/global.css       wszystkie style
```

## Aktualizacja treści

### Menu, oferta przyjęć, catering, kontakt

Dane są w plikach YAML, a każdy tekst ma wersję polską i angielską:

```yaml
pozycje:
  - nazwa:
      pl: "[nazwa dania po polsku]"
      en: "[nazwa dania po angielsku]"
    opis:              # opcjonalnie
      pl: "[opis po polsku]"
      en: "[opis po angielsku]"
    cena: 0            # w złotych; null = cena jeszcze nieznana
```

Schematy w `src/content.config.ts` wymagają obu wersji językowych. Jeśli brakuje tłumaczenia, `npm run build` kończy się błędem, więc strona nie trafi na serwer z lukami w wersji angielskiej. Nową kategorię menu dodaje się jako nowy plik w `src/content/menu/`, a jej miejsce w menu ustala pole `kolejnosc`.

### Placeholdery

Brakujące dane mają postać `[DO UZUPEŁNIENIA: …]` (po angielsku `[TO BE COMPLETED: …]`), a nieznane ceny to `cena: null`. Na stronie są wyróżnione na żółto. `npm run sprawdz` wypisuje każde takie miejsce z nazwą pliku i numerem linii.

### Aktualności

Każda aktualność to dwa pliki Markdown o tej samej nazwie, np. `2026-12-01-menu-swiateczne.md`. Jeden leży w `src/content/aktualnosci/pl/`, a drugi w `src/content/aktualnosci/en/`. Na górze pliku są pola `tytul`, `opublikowano` (data) i `zajawka`. Jeśli któregoś z pary brakuje, build kończy się błędem.

### Zdjęcia i filmy

1. Oryginały wrzuć do `photos_videos/`.
2. W `scripts/przygotuj-media.mjs` dopisz je do listy `ZDJECIA` albo `KLIPY`. Dla klipu podaj początek i długość fragmentu w sekundach.
3. Uruchom `npm run media`.

Klipy są zwalniane dwukrotnie, nie mają dźwięku, a ich koniec płynnie przechodzi w początek, więc pętla jest niewidoczna. Publikujemy tylko zdjęcia i filmy, do których restauracja ma prawa.

### Kolejność kroków przy każdej zmianie

1. Zmień treść w wersji polskiej i angielskiej.
2. Sprawdź obie wersje lokalnie: `npm run dev`.
3. Zrób commit i push na GitHub (kopia zapasowa).
4. Opublikuj: `npm run build`, a potem `npm run deploy`.

## Zasady dotyczące treści

- Godziny otwarcia, ceny, menu, pojemność sal i dane kontaktowe muszą pochodzić od restauracji. Goście traktują je jako wiążące, więc nie wpisujemy niczego „na oko”.
- Dane kontaktowe pochodzą z wizytówki restauracji. Managerka jest podana z imienia, nazwiska i funkcji, za zgodą.
- Logo jest na razie wycięte z wizytówki (247 px wysokości), więc do druku i dużych formatów potrzebny jest plik wektorowy.

## Kto za co odpowiada

| Obszar | Kto |
|---|---|
| Wygląd strony, cennik wesel i przyjęć | mama |
| Kod strony, aktualizacje treści, tłumaczenia na angielski | właściciel repozytorium z pomocą Claude Code |
| Hosting i serwer | AVENA Technologie |
| Zakup domeny (przez AVENA, na firmę restauracji) | właściciel repozytorium |

## Hosting i publikacja

- Strona jest hostowana przez **AVENA Technologie**. Na serwer trafiają gotowe pliki z `dist/`, wgrywane przez SFTP.
- Dane dostępowe do serwera są w pliku `.env` w katalogu głównym. Ten plik nigdy nie trafia do repozytorium (jest w `.gitignore`).
- Domena: **arkakoszalin.pl** (wybrana 29.10.2026, jeszcze niekupiona). Kupujemy ją przez AVENA razem z hostingiem. Abonentem (właścicielem) jest firma prowadząca restaurację, a nie AVENA.
- Po zakupie domeny jej DNS kierujemy na serwer AVENA i włączamy HTTPS. Główny adres to `https://arkakoszalin.pl` (bez www); wersje z www i http przekierowują na niego.
- Poczty w domenie nie zakładamy. Na stronie podajemy obecny adres e-mail restauracji.

## Przed publikacją

- [x] Utworzyć projekt Astro (wersja 1, 30.10.2026)
- [x] Założyć prywatne repozytorium na GitHubie i podpiąć je jako `origin`
- [ ] Kupić domenę arkakoszalin.pl przez AVENA (abonent: firma restauracji) i skierować ją na hosting AVENA
- [ ] Uzyskać od AVENA dostęp SFTP i włączyć HTTPS, potem przygotować `npm run deploy`
- [ ] Wypełnić wszystkie placeholdery: `npm run sprawdz` ma kończyć się bez błędów
- [ ] Otrzymać menu z cenami, godziny otwarcia i opis oferty cateringu
- [ ] Otrzymać cennik pakietów wesel, bankietów, imprez okolicznościowych i eventów firmowych
- [ ] Otrzymać logo w wersji wektorowej (SVG, AI, EPS lub PDF; w wersji kolorowej i białej, plus sam znak bez napisu, jeśli istnieje)
- [ ] Otrzymać od mamy wytyczne wyglądu albo akceptację stylu z wersji 1

## Praca z Claude Code

Ustalenia projektu i zasady dla Claude są w [CLAUDE.md](CLAUDE.md). Każdą nową decyzję dopisujemy tam od razu.
