# ARKA – strona restauracji

Strona internetowa restauracji **ARKA** w hotelu **Gromada** w Koszalinie. Pokazuje w równym stopniu restaurację na co dzień oraz przyjęcia: wesela, bankiety, imprezy okolicznościowe i eventy firmowe.

Adres strony: **arkakoszalin.pl** (domena kupiona, hosting w seohost.pl).

> **Stan projektu (6.11.2026):** wersja 1 jest opublikowana pod https://arkakoszalin.pl. Na start strona nie ma menu, cenników pakietów ani listy cateringu. W ich miejscu podstrony przyjęć i cateringu proszą o kontakt, a podstrona Menu pojawi się sama, gdy dopiszemy menu. Aktualności na razie nie ma.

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
| Menu | `/menu/` | `/en/menu/` | menu restauracji z cenami (adres powstaje dopiero, gdy jest menu) |
| Wesela | `/wesela/` | `/en/weddings/` | oferta i cennik pakietów (bez nich: prośba o kontakt) |
| Bankiety | `/bankiety/` | `/en/banquets/` | oferta i cennik pakietów (bez nich: prośba o kontakt) |
| Imprezy okolicznościowe | `/imprezy-okolicznosciowe/` | `/en/celebrations/` | oferta i cennik pakietów (bez nich: prośba o kontakt) |
| Eventy firmowe | `/eventy-firmowe/` | `/en/corporate-events/` | oferta i cennik pakietów (bez nich: prośba o kontakt) |
| Catering | `/catering/` | `/en/catering/` | zasady zamówień i oferta (bez nich: prośba o kontakt) |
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
npm run deploy        # sprawdz + build + wgranie dist/ na serwer (przy placeholderach zatrzymuje się)
npm run deploy:proba  # build + lista plików do wgrania i usunięcia, bez zmian na serwerze
```

## Struktura projektu

```
todo/zadania.md           zadania dla właściciela strony (dane od mamy, Google, hotel)
input/                    tu wrzucasz nowe pliki od restauracji dla Claude (menu, cenniki, zdjęcia)
photos_videos/            oryginalne materiały od restauracji (wizytówka, zdjęcia, filmy)
scripts/
  przygotuj-media.mjs     obróbka oryginałów (npm run media)
  sprawdz-braki.mjs       lista placeholderów (npm run sprawdz)
  wgraj.mjs               publikacja dist/ na serwer przez FTPS (npm run deploy)
public/
  .htaccess               przekierowania na https bez www, strona błędu 404
  wideo/                  zapętlone klipy .mp4 i ich kadry startowe .jpg (generowane)
  favicon.png             ikonka strony wycięta z logo (generowana)
  google….html            plik weryfikacyjny Google Search Console (nie usuwać)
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
    menu/                 adres Menu: powstaje tylko, gdy w content/menu/ jest kategoria
    robots.txt.ts         robots.txt ze wskazaniem mapy witryny (adres z astro.config.mjs)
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

Schematy w `src/content.config.ts` wymagają obu wersji językowych. Jeśli brakuje tłumaczenia, `npm run build` kończy się błędem, więc strona nie trafi na serwer z lukami w wersji angielskiej. Nową kategorię menu dodaje się jako nowy plik w `src/content/menu/` (np. `zupy.yaml` z polami `kolejnosc`, `nazwa` i `pozycje`), a jej miejsce w menu ustala pole `kolejnosc`. Pierwsza kategoria włącza menu w całej witrynie: podstronę, link w nawigacji i stopce oraz przycisk na stronie głównej.

Oferta przyjęć (`src/content/przyjecia/<oferta>.yaml`) ma listę `oferta` („Co obejmuje oferta”) i listę `pakiety`:

```yaml
oferta:
  - pl: "[element oferty po polsku]"
    en: "[element oferty po angielsku]"
pakiety:
  - nazwa:
      pl: "[nazwa pakietu po polsku]"
      en: "[nazwa pakietu po angielsku]"
    cena: 0            # w złotych; null = cena jeszcze nieznana
    jednostka:         # za co jest cena
      pl: zł / os.
      en: PLN / person
    zawiera:
      - pl: "[co zawiera pakiet, po polsku]"
        en: "[co zawiera pakiet, po angielsku]"
```

Pusta lista (`oferta: []` i `pakiety: []`, a w `catering.yaml` `zasady: []` i `pozycje: []`) ukrywa tę część podstrony, a w miejscu oferty pojawia się prośba o kontakt. Tak jest na start (od 6.11.2026), dopóki mama nie przekaże cennika.

### Placeholdery

Brakujące dane mają postać `[DO UZUPEŁNIENIA: …]` (po angielsku `[TO BE COMPLETED: …]`), a nieznane ceny to `cena: null`. Na stronie są wyróżnione na żółto. `npm run sprawdz` wypisuje każde takie miejsce z nazwą pliku i numerem linii.

### Aktualności

Każda aktualność to dwa pliki Markdown o tej samej nazwie, np. `2026-12-01-menu-swiateczne.md`. Jeden leży w `src/content/aktualnosci/pl/`, a drugi w `src/content/aktualnosci/en/`. Na górze pliku są pola `tytul`, `opublikowano` (data) i `zajawka`. Jeśli któregoś z pary brakuje, build kończy się błędem. Gdy nie ma żadnej aktualności, strona Aktualności pokazuje komunikat „Wkrótce pojawią się tu aktualności”.

### Zdjęcia i filmy

1. Oryginały wrzuć do `photos_videos/`.
2. W `scripts/przygotuj-media.mjs` dopisz je do listy `ZDJECIA` albo `KLIPY`. Dla klipu podaj początek i długość fragmentu w sekundach.
3. Uruchom `npm run media`.

Klipy są zwalniane dwukrotnie, nie mają dźwięku, a ich koniec płynnie przechodzi w początek, więc pętla jest niewidoczna. Publikujemy tylko zdjęcia i filmy, do których restauracja ma prawa.

### Kolejność kroków przy każdej zmianie

1. Zmień treść w wersji polskiej i angielskiej.
2. Sprawdź obie wersje lokalnie: `npm run dev`.
3. Zrób commit i push na GitHub (kopia zapasowa).
4. Opublikuj: `npm run deploy` (sam sprawdza placeholdery i buduje stronę).

## Zasady dotyczące treści

- Godziny otwarcia, ceny, menu, pojemność sal i dane kontaktowe muszą pochodzić od restauracji. Goście traktują je jako wiążące, więc nie wpisujemy niczego „na oko”.
- Dane kontaktowe pochodzą z wizytówki restauracji. Managerka jest podana z imienia, nazwiska i funkcji, za zgodą.
- Logo jest na razie wycięte z wizytówki (247 px wysokości), więc do druku i dużych formatów potrzebny jest plik wektorowy.

## Kto za co odpowiada

| Obszar | Kto |
|---|---|
| Wygląd strony, cennik wesel i przyjęć | mama |
| Kod strony, aktualizacje treści, tłumaczenia na angielski | właściciel repozytorium z pomocą Claude Code |
| Hosting i serwer | seohost.pl (pakiet HOSTING SH 1) |
| Domena i hosting: zakup i odnowienia (domena na firmę restauracji) | właściciel repozytorium |

## Hosting i publikacja

- Strona jest hostowana w **seohost.pl** (pakiet HOSTING SH 1, serwer `h110.seohost.pl`, panel DirectAdmin: https://h110.seohost.pl:2222). Pliki strony leżą na serwerze w `/domains/arkakoszalin.pl/public_html`.
- Domena **arkakoszalin.pl** jest kupiona przez seohost. Abonentem (właścicielem) jest firma prowadząca restaurację. DNS: `ns1.seohost.pl` i `ns2.seohost.pl`.
- HTTPS zapewnia certyfikat Let's Encrypt z panelu, który odnawia się sam. Główny adres to `https://arkakoszalin.pl` (bez www). Wersje z www i http przekierowują na niego (`public/.htaccess`).
- Publikacja: `npm run deploy`. Polecenie sprawdza placeholdery, buduje stronę i wgrywa `dist/` przez FTP z szyfrowaniem TLS (FTPS). SSH na tym hostingu jest zamknięty, więc SFTP nie działa. Wysyłane są tylko pliki zmienione od ostatniej publikacji. Spis wgranych plików (`wgrane.json`) leży na serwerze poza katalogiem strony. Z serwera znikają tylko pliki, które skrypt sam wcześniej wgrał. Przed pierwszą publikacją albo w razie wątpliwości uruchom `npm run deploy:proba`, które pokaże zmiany i niczego nie wgra.
- Dane dostępowe FTP są w pliku `.env` w katalogu głównym (wzór w `.env.example`). Ten plik nigdy nie trafia do repozytorium (jest w `.gitignore`). Na nowym komputerze skopiuj `.env.example` jako `.env` i wpisz login i hasło z panelu seohost.
- Poczty w domenie nie zakładamy. Na stronie podajemy obecny adres e-mail restauracji.

## Widoczność w Google

- **Strona sama dostarcza Google dane.** Na każdej podstronie są dane strukturalne schema.org (`src/components/DaneStrukturalne.astro`): nazwa witryny oraz restauracja w Hotelu Gromada z adresem, telefonem, e-mailem, logo, zdjęciami i linkiem do menu (gdy menu jest na stronie). Wszystko pochodzi z `kontakt.yaml`, więc zmiana danych kontaktowych nie wymaga zmian w kodzie. Mapę witryny `/sitemap-index.xml` buduje `@astrojs/sitemap`, a wskazuje ją `/robots.txt`.
- **Mapa, godziny, zdjęcia i opinie w wynikach Google pochodzą z Profilu Firmy w Google** (business.google.com), a nie ze strony. Profil prowadzi właściciel repozytorium. Nazwa („Restauracja ARKA”), adres i telefon muszą w nim być dokładnie takie jak w `kontakt.yaml`, a godziny takie jak na stronie. Gdy zmieniasz je na stronie, zmień je też w profilu.
- **Google Search Console** (search.google.com/search-console) to usługa typu „Prefiks URL” dla `https://arkakoszalin.pl/`, potwierdzona plikiem HTML od Google w `public/` (pliku nie usuwamy). Zgłasza się w niej mapę witryny: `https://arkakoszalin.pl/sitemap-index.xml`.

## Postęp prac

- [x] Utworzyć projekt Astro (wersja 1, 30.10.2026)
- [x] Założyć prywatne repozytorium na GitHubie i podpiąć je jako `origin`
- [x] Kupić domenę arkakoszalin.pl (seohost, abonent: firma restauracji) i skierować ją na hosting
- [x] Uruchomić hosting z HTTPS i przygotować `npm run deploy` (6.11.2026)
- [x] Uzupełnić albo usunąć placeholdery (`npm run sprawdz` bez błędów) i opublikować stronę (6.11.2026)
- [x] Sprawdzić przekierowania z http i www na `https://arkakoszalin.pl` (6.11.2026)
- [x] Otrzymać godziny otwarcia (6.11.2026)
- [ ] Otrzymać menu z cenami i ofertę cateringu
- [ ] Otrzymać cennik pakietów wesel, bankietów, imprez okolicznościowych i eventów firmowych
- [ ] Otrzymać logo w wersji wektorowej (SVG, AI, EPS lub PDF; w wersji kolorowej i białej, plus sam znak bez napisu, jeśli istnieje)
- [ ] Otrzymać od mamy wytyczne wyglądu albo akceptację stylu z wersji 1
- [ ] Założyć i zweryfikować Profil Firmy w Google (nazwa, adres, telefon jak w `kontakt.yaml`), a po publikacji dodać w nim adres strony
- [x] Potwierdzić stronę w Google Search Console (plik HTML w `public/`) i zgłosić mapę witryny (7.11.2026)

## Praca z Claude Code

Ustalenia projektu i zasady dla Claude są w [CLAUDE.md](CLAUDE.md). Każdą nową decyzję dopisujemy tam od razu.
