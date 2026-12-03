# ARKA – strona restauracji

Strona internetowa restauracji **ARKA** w hotelu **Gromada** w Koszalinie. Pokazuje w równym stopniu restaurację na co dzień oraz przyjęcia: wesela, bankiety, imprezy okolicznościowe i eventy firmowe.

Adres strony: **arkakoszalin.pl** (domena kupiona, hosting w seohost.pl).

> **Stan projektu (23.11.2026):** wersja 1 jest opublikowana pod https://arkakoszalin.pl od 6.11.2026. 23.11.2026 doszły i zostały opublikowane: menu z karty restauracji (z kartą w PDF do pobrania), niemiecka wersja całej strony, wektorowe logo, pierwsza aktualność i podział galerii na miesiące. Tego samego dnia przy każdej kategorii menu pojawiła się cena „od …” (np. „Zupy od 15 zł”), jeszcze nieopublikowana. Ceny poszczególnych dań są w restauracji i przez telefon. Cenników pakietów i listy cateringu nadal nie ma, więc w ich miejscu podstrony przyjęć i cateringu proszą o kontakt.

## Założenia

- **Strona statyczna w [Astro](https://astro.build).** Nie ma bazy danych ani panelu administracyjnego, więc strona jest szybka, bezpieczna i tania w utrzymaniu.
- **Trzy wersje językowe:** polska (domyślna), angielska i niemiecka (od 23.11.2026), zawsze z tą samą treścią.
- **Treści oddzielone od wyglądu.** Menu, ceny, aktualności i dane kontaktowe edytuje się w plikach tekstowych w `src/content/`, bez ruszania kodu stron.
- **Kontakt tylko telefoniczny i mailowy.** Na razie strona nie ma formularza.
- **Wygląd w stylu wizytówki ARKI:** biel, złote ozdobniki i szeryfowe litery, akcenty butelkowej zieleni z dekoracji sal. Ostateczne wytyczne ustala mama.
- **Ruch w tle:** zdjęcia z powolnym przybliżaniem i zapętlone klipy zastawy stołów. Przy systemowym ustawieniu „ogranicz ruch” animacje i wideo są wyłączone.

## Podstrony

| Sekcja | Adres PL | Adres EN | Adres DE | Zawartość |
|---|---|---|---|---|
| Strona główna | `/` | `/en/` | `/de/` | restauracja i przyjęcia na równi |
| Menu | `/menu/` | `/en/menu/` | `/de/speisekarte/` | menu restauracji; przy każdej kategorii cena „od …”, a ceny poszczególnych dań w restauracji i przez telefon (adres powstaje dopiero, gdy jest menu) |
| Wesela | `/wesela/` | `/en/weddings/` | `/de/hochzeiten/` | oferta i cennik pakietów (bez nich: prośba o kontakt) |
| Bankiety | `/bankiety/` | `/en/banquets/` | `/de/bankette/` | oferta i cennik pakietów (bez nich: prośba o kontakt) |
| Imprezy okolicznościowe | `/imprezy-okolicznosciowe/` | `/en/celebrations/` | `/de/feierlichkeiten/` | oferta i cennik pakietów (bez nich: prośba o kontakt) |
| Eventy firmowe | `/eventy-firmowe/` | `/en/corporate-events/` | `/de/firmenveranstaltungen/` | oferta i cennik pakietów (bez nich: prośba o kontakt) |
| Catering | `/catering/` | `/en/catering/` | `/de/catering/` | zasady zamówień i oferta (bez nich: prośba o kontakt) |
| Galeria | `/galeria/` | `/en/gallery/` | `/de/galerie/` | zdjęcia w sekcjach według miesięcy (najnowszy na górze) oraz filmy |
| Aktualności | `/aktualnosci/` | `/en/news/` | `/de/aktuelles/` | wydarzenia i oferty sezonowe |
| Kontakt | `/kontakt/` | `/en/contact/` | `/de/kontakt/` | managerka, telefon, e-mail, adres, godziny, dojazd |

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
WERSJE.md                 historia wersji strony (tagi gita v1, v2…) i jak wrócić do starszej
docs/historia.md          szczegółowa historia ustaleń i rozwiązań technicznych (CLAUDE.md jest krótki)
dokumenty/                dokumenty dla restauracji spoza strony, np. pusty wzór listy rezerwacji na Sylwestra (Word, bez danych gości)
  facebook/               grafiki na Facebooka: źródło HTML (post.html) i gotowy PNG, każda w osobnym folderze
input/                    tu wrzucasz nowe pliki od restauracji dla Claude (menu, cenniki, zdjęcia)
archiwum/                 pliki z input/ już przejrzane przez Claude: wykorzystane albo odrzucone
photos_videos/            oryginalne materiały od restauracji (wizytówka, zdjęcia, filmy, logo)
  logo-arka.svg           wektorowe logo zamienione z „LOGO ARKA RESTAURANT.pdf” (źródło logo i ikonek)
scripts/
  przygotuj-media.mjs     obróbka oryginałów (npm run media)
  sprawdz-braki.mjs       lista placeholderów (npm run sprawdz)
  wgraj.mjs               publikacja dist/ na serwer przez FTPS (npm run deploy)
public/
  .htaccess               przekierowania na https bez www, strona błędu 404
  wideo/                  zapętlone klipy .mp4 i ich kadry startowe .jpg (generowane)
  favicon.png             ikonka strony ze znaku z logo (generowana)
  pliki/menu-arka.pdf     karta menu do pobrania (kopia „ARKA MENU.pdf” z poprawionymi metadanymi)
  google….html            plik weryfikacyjny Google Search Console (nie usuwać)
src/
  content.config.ts       kolekcje treści i ich schematy (każdy tekst w PL, EN i DE)
  content/
    kontakt.yaml          managerka, telefon, e-mail, adres, godziny otwarcia
    strony.yaml           tytuły, opisy dla wyszukiwarek i teksty wstępne podstron
    menu/                 jedna kategoria menu na plik (YAML)
    przyjecia/            wesela, bankiety, imprezy okolicznościowe, eventy firmowe (YAML)
    catering.yaml         zasady zamówień i oferta cateringu
    galeria.yaml          zdjęcia galerii z miesiącem i opisami
    wydarzenia/           wydarzenie reklamowane na stronie głównej (np. Sylwester), jeden plik YAML na wydarzenie
    aktualnosci/
      pl/                 aktualności po polsku (Markdown)
      en/                 te same aktualności po angielsku, pod tą samą nazwą pliku
      de/                 te same aktualności po niemiecku, pod tą samą nazwą pliku
  assets/
    zdjecia/              zdjęcia sal i przyjęć (generowane z photos_videos/)
    logo/                 logo do nagłówka i danych dla Google (generowane z logo-arka.svg)
  i18n/
    ui.ts                 teksty interfejsu (nawigacja, przyciski) w PL, EN i DE
    trasy.ts              adresy podstron w PL, EN i DE
  lib/                    pobieranie treści i lista klipów wideo
  components/             wspólne elementy: nagłówek, stopka, ozdobnik, wideo, karty
  layouts/Uklad.astro     szkielet strony, meta tagi, skrypty nawigacji i animacji
  widoki/                 treść podstron, wspólna dla wszystkich języków
  pages/                  krótkie pliki adresów: polskie w pages/, angielskie w pages/en/, niemieckie w pages/de/
    menu/                 adres Menu: powstaje tylko, gdy w content/menu/ jest kategoria (tak samo en/menu/ i de/speisekarte/)
    robots.txt.ts         robots.txt ze wskazaniem mapy witryny (adres z astro.config.mjs)
  styles/global.css       wszystkie style
```

## Aktualizacja treści

### Menu, oferta przyjęć, catering, kontakt

Dane są w plikach YAML, a każdy tekst ma wersję polską, angielską i niemiecką:

```yaml
pozycje:
  - nazwa:
      pl: "[nazwa dania po polsku]"
      en: "[nazwa dania po angielsku]"
      de: "[nazwa dania po niemiecku]"
    opis:              # opcjonalnie
      pl: "[opis po polsku]"
      en: "[opis po angielsku]"
      de: "[opis po niemiecku]"
    cena: 0            # w złotych; null = cena jeszcze nieznana
```

Schematy w `src/content.config.ts` wymagają wszystkich trzech wersji językowych. Jeśli brakuje tłumaczenia, `npm run build` kończy się błędem, więc strona nie trafi na serwer z lukami w wersji angielskiej ani niemieckiej.

Nową kategorię menu dodaje się jako nowy plik w `src/content/menu/` (np. `zupy.yaml` z polami `kolejnosc`, `nazwa`, `pozycje` i opcjonalnym `opis`), a jej miejsce w menu ustala pole `kolejnosc`. `opis` kategorii mówi, co dotyczy wszystkich jej dań, np. porcja albo dodatki. Pierwsza kategoria włącza menu w całej witrynie: podstronę, link w nawigacji i stopce oraz przycisk na stronie głównej. Kategoria może mieć pole `cenaOd` (w złotych, np. `cenaOd: 15`), czyli cenę najtańszego dania. Na stronie widać ją pod nagłówkiem kategorii jako „od 15 zł” (po angielsku „from 15 PLN”, po niemiecku „ab 15 zł”). Od 23.11.2026 każda kategoria ma taką cenę, a pojedyncze dania nie mają pola `cena`. Pozycja bez tego pola nie pokazuje ceny, a nad menu pojawia się informacja, że ceny poszczególnych dań są w restauracji i pod numerem telefonu. Gdy restauracja zechce pokazać ceny wszystkich dań, wystarczy dopisać każdej pozycji `cena: …`. Nieznana cena to `cena: null` albo `cenaOd: null`.

Na górze podstrony Menu jest przycisk do pobrania karty w PDF (`public/pliki/menu-arka.pdf`, ta sama karta dla wszystkich języków). Rozmiar pliku na przycisku liczy się sam przy buildzie. Gdy restauracja przyśle nową kartę, podmień plik, ale wcześniej popraw jego metadane: tytuł „Menu – Restauracja ARKA”, bez autora. Bez pliku przycisk znika.

Oferta przyjęć (`src/content/przyjecia/<oferta>.yaml`) ma krótki `tytul` (w menu nawigacji, stopce i na kartach, np. „Wesela”) i `naglowek` (nagłówek podstrony i tytuł w Google, np. „Wesela w Koszalinie”). Sekcja „Sale i obsługa” jest wspólna dla wszystkich ofert, a jej teksty leżą w `src/content/strony.yaml` (`glowna` → `sekcje` → `saleOpis` i `obslugaOpis`). Akapity podstrony Catering są w tym samym pliku (`catering` → `tresc`). Oferta ma też listę `oferta` („Co obejmuje oferta”) i listę `pakiety`:

```yaml
oferta:
  - pl: "[element oferty po polsku]"
    en: "[element oferty po angielsku]"
    de: "[element oferty po niemiecku]"
pakiety:
  - nazwa:
      pl: "[nazwa pakietu po polsku]"
      en: "[nazwa pakietu po angielsku]"
      de: "[nazwa pakietu po niemiecku]"
    cena: 0            # w złotych; null = cena jeszcze nieznana
    jednostka:         # za co jest cena
      pl: zł / os.
      en: PLN / person
      de: zł / Person
    zawiera:
      - pl: "[co zawiera pakiet, po polsku]"
        en: "[co zawiera pakiet, po angielsku]"
        de: "[co zawiera pakiet, po niemiecku]"
```

Pusta lista (`oferta: []` i `pakiety: []`, a w `catering.yaml` `zasady: []` i `pozycje: []`) ukrywa tę część podstrony, a w miejscu oferty pojawia się prośba o kontakt. Tak jest na start (od 6.11.2026), dopóki mama nie przekaże cennika.

### Wydarzenie na stronie głównej (np. Sylwester)

Wydarzenie z pliku w `src/content/wydarzenia/` (np. `sylwester-2026.yaml`) zastępuje zwykły nagłówek strony głównej. Pod nagłówkiem dostaje sekcję „Co jest w cenie” z ceną, datą i godziną, listą `zawiera` i przyciskami do kontaktu. Pola: `poczatek` (data i godzina), `reklamaDo` (do kiedy reklamować), `nadtytul`, `tytul`, `opis`, `cena` (null = do uzupełnienia), `jednostka`, `zawiera`, opcjonalnie `menu` (`przycisk`, `tytul`, `sekcje` z `naglowek`, `uwaga` i `pozycje`: menu w oknie nad stroną otwiera przycisk w karcie „Co jest w cenie” i złota wstęga z `nadtytul`), opcjonalnie `atrakcja` (`naglowek`, `podpis`, `zacheta`, `odslona` z `tytul` i `tekst`: złoty prezent na środku nagłówka strony głównej, pod nim `naglowek` i `zacheta`, po kliknięciu karteczka `odslona`; do tego pierwszy punkt listy „Co jest w cenie”, „`naglowek` – `podpis`”, ze złotą gwiazdką); każdy tekst w PL, EN i DE. Ta sama złota wstęga jest nad tytułem podstron z nagłówkiem ze zdjęciem (`components/NaglowekStrony.astro`, bez pojedynczych aktualności) i prowadzi do sekcji „Co jest w cenie” na stronie głównej (`#wydarzenie`). Po `reklamaDo` reklama znika sama: przy najbliższym buildzie, a w przeglądarce od razu, nawet bez nowej publikacji. Strona wystawia też dla Google dane wydarzenia (schema.org `Event`). Gdy zapisy się skończą, zmień `nadtytul` i `opis`.

### Placeholdery

Brakujące dane mają postać `[DO UZUPEŁNIENIA: …]` (po angielsku `[TO BE COMPLETED: …]`, po niemiecku `[ZU ERGÄNZEN: …]`), a nieznane ceny to `cena: null`. Na stronie są wyróżnione na żółto. `npm run sprawdz` wypisuje każde takie miejsce z nazwą pliku i numerem linii.

### Aktualności

Każda aktualność to trzy pliki Markdown o tej samej nazwie, np. `2026-12-01-menu-swiateczne.md`: w `src/content/aktualnosci/pl/`, `en/` i `de/`. Na górze pliku są pola `tytul`, `opublikowano` (data) i `zajawka`. Jeśli któregoś z trzech plików brakuje, build kończy się błędem. Gdy nie ma żadnej aktualności, strona Aktualności pokazuje komunikat „Wkrótce pojawią się tu aktualności”.

Zdjęcie we wpisie wstawia się zwykłą składnią Markdown ze ścieżką liczoną od pliku wpisu, np. `![co widać na zdjęciu](../../../assets/zdjecia/bufet-ciasta.jpg)`. Na stronie jest przycięte do kadru 4:3, tak jak w galerii. Do zdjęć z danego miesiąca w galerii prowadzi link `/galeria/#zdjecia-RRRR-MM` (po angielsku `/en/gallery/#zdjecia-RRRR-MM`, po niemiecku `/de/galerie/#zdjecia-RRRR-MM`).

### Zdjęcia i filmy

1. Oryginały wrzuć do `photos_videos/`.
2. W `scripts/przygotuj-media.mjs` dopisz je do listy `ZDJECIA` albo `KLIPY`. Dla klipu podaj początek i długość fragmentu w sekundach, a podpis klipu po polsku, angielsku i niemiecku dopisz na górze `src/lib/klipy.ts` (w tej kolejności galeria pokazuje filmy). Przechylone zdjęcie wyprostujesz, gdy jako trzeci element wpisu w `ZDJECIA` podasz kąt obrotu w stopniach (dodatni obraca zgodnie z ruchem wskazówek zegara). Skrypt odetnie wtedy puste rogi, a proporcje zdjęcia zostaną takie same. Trzeci element `{ odetnijGore: 290 }` odcina z kolei górny pasek zdjęcia o podanej wysokości w pikselach, np. napis z nazwą klienta.
3. Uruchom `npm run media`.
4. Żeby zdjęcie pojawiło się w galerii, dopisz je w `src/content/galeria.yaml` z miesiącem (`miesiac`, w postaci RRRR-MM), ścieżką i opisem we wszystkich trzech językach. Opis jest tekstem alternatywnym zdjęcia, więc mówi tylko o tym, co na nim widać. Galeria dzieli zdjęcia na miesiące, z najnowszym na górze, a w obrębie miesiąca zachowuje kolejność z pliku. Za miesiąc przyjmujemy miesiąc, w którym zdjęcie przyszło od restauracji, chyba że wiadomo, kiedy je zrobiono. Zdjęcie którejś z ofert przyjęć dodajesz polem `oferta` z nazwą pliku z `src/content/przyjecia/`. Zdjęcie i opis biorą się wtedy z oferty.

```yaml
galeria:
  zdjecia:
    - miesiac: "2026-12"
      zdjecie: ../assets/zdjecia/nazwa-pliku.jpg
      opis:
        pl: "[co widać na zdjęciu, po polsku]"
        en: "[co widać na zdjęciu, po angielsku]"
        de: "[co widać na zdjęciu, po niemiecku]"
    - miesiac: "2026-10"
      oferta: wesela   # zdjęcie i opis z src/content/przyjecia/wesela.yaml
```

Klipy są zwalniane dwukrotnie, nie mają dźwięku, a ich koniec płynnie przechodzi w początek, więc pętla jest niewidoczna. Strona pokazuje je w poziomym kadrze 16:9, dlatego klipy robimy tylko z poziomych filmów. Publikujemy tylko zdjęcia i filmy, do których restauracja ma prawa. Zdjęć, na których głównym tematem jest rozpoznawalna osoba, nie publikujemy bez jej zgody.

Logo w nagłówku, logo dla Google i ikonki (`favicon.png`, `apple-touch-icon.png`) powstają w `npm run media` z `photos_videos/logo-arka.svg`. To wektorowe logo z pliku „LOGO ARKA RESTAURANT.pdf” (oryginał też leży w `photos_videos/`), zamienione raz na SVG programem mupdf.

### Kolejność kroków przy każdej zmianie

1. Zmień treść w wersji polskiej, angielskiej i niemieckiej.
2. Sprawdź wszystkie wersje lokalnie (`npm run dev` albo `npm run build` i `npm run preview`). Przed publikacją właściciel ogląda stronę lokalnie i ją akceptuje.
3. Opublikuj: `npm run deploy` (sam sprawdza placeholdery i buduje stronę).
4. Zapisz wersję: commit, tag `vN` i wpis w [WERSJE.md](WERSJE.md). Jedna wersja to jedna sesja zmian. Potem push na GitHub („Sync Changes” w VS Code wysyła też tagi).

### Wersje

Historia wersji i sposób powrotu do starszej są w [WERSJE.md](WERSJE.md). Wersje to tagi gita `v1`, `v2`… W skrócie: napisz Claude „wróć do wersji N”, a Claude przywróci ją jako nowy commit, pokaże lokalnie i po akceptacji opublikuje.

## Zasady dotyczące treści

- Godziny otwarcia, ceny, menu, pojemność sal i dane kontaktowe muszą pochodzić od restauracji. Goście traktują je jako wiążące, więc nie wpisujemy niczego „na oko”.
- Dane kontaktowe pochodzą z wizytówki restauracji. Managerka jest podana z imienia, nazwiska i funkcji, za zgodą.
- Menu pochodzi z karty restauracji „ARKA MENU.pdf” (23.11.2026, w zipie w `archiwum/`). Karta jest po polsku, niemiecku i angielsku, więc niemieckie i angielskie nazwy dań są z karty, a poprawione są tylko oczywiste błędy (np. „Spagetti”, angielski opis pierogów z mięsem).

## Kto za co odpowiada

| Obszar | Kto |
|---|---|
| Wygląd strony, cennik wesel i przyjęć | mama |
| Kod strony, aktualizacje treści, tłumaczenia na angielski i niemiecki | właściciel repozytorium z pomocą Claude Code |
| Hosting i serwer | seohost.pl (pakiet HOSTING SH 1) |
| Domena i hosting: zakup i odnowienia (domena na firmę restauracji) | właściciel repozytorium |

## Hosting i publikacja

- Strona jest hostowana w **seohost.pl** (pakiet HOSTING SH 1, serwer `h110.seohost.pl`, panel DirectAdmin: https://h110.seohost.pl:2222). Pliki strony leżą na serwerze w `/domains/arkakoszalin.pl/public_html`.
- Domena **arkakoszalin.pl** jest kupiona przez seohost. Abonentem (właścicielem) jest firma prowadząca restaurację. DNS: `ns1.seohost.pl` i `ns2.seohost.pl`.
- HTTPS zapewnia certyfikat Let's Encrypt z panelu, który odnawia się sam. Główny adres to `https://arkakoszalin.pl` (bez www). Wersje z www i http przekierowują na niego (`public/.htaccess`).
- Publikacja: `npm run deploy`. Polecenie sprawdza placeholdery, buduje stronę i wgrywa `dist/` przez FTP z szyfrowaniem TLS (FTPS). SSH na tym hostingu jest zamknięty, więc SFTP nie działa. Wysyłane są tylko pliki zmienione od ostatniej publikacji. Spis wgranych plików (`wgrane.json`) leży na serwerze poza katalogiem strony. Z serwera znikają tylko pliki, które skrypt sam wcześniej wgrał. Przed pierwszą publikacją albo w razie wątpliwości uruchom `npm run deploy:proba`, które pokaże zmiany i niczego nie wgra.
- Dane dostępowe FTP są w pliku `.env` w katalogu głównym (wzór w `.env.example`). Ten plik nigdy nie trafia do repozytorium (jest w `.gitignore`). Na nowym komputerze skopiuj `.env.example` jako `.env` i wpisz login i hasło z panelu seohost. Gdy publikacja kończy się błędem „530 Login incorrect”, hasło w `.env` jest nieaktualne: ustaw nowe w DirectAdmin („Konta FTP”) i wpisz je do `.env`.
- Poczty w domenie nie zakładamy. Na stronie podajemy obecny adres e-mail restauracji.

## Widoczność w Google

- **Strona sama dostarcza Google dane.** Na każdej podstronie są dane strukturalne schema.org (`src/components/DaneStrukturalne.astro`): nazwa witryny oraz restauracja w Hotelu Gromada z adresem, telefonem, e-mailem, logo, zdjęciami i linkiem do menu (gdy menu jest na stronie). Wszystko pochodzi z `kontakt.yaml`, więc zmiana danych kontaktowych nie wymaga zmian w kodzie. Mapę witryny `/sitemap-index.xml` buduje `@astrojs/sitemap`, a wskazuje ją `/robots.txt`. Każda podstrona wskazuje swoje wersje językowe znacznikami hreflang (pl, en, de).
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
- [x] Otrzymać menu (23.11.2026, karta bez cen; tego samego dnia doszły ceny „od …” dla każdej kategorii)
- [x] Otrzymać logo w wersji wektorowej (23.11.2026, PDF)
- [x] Dodać niemiecką wersję strony (23.11.2026)
- [ ] Otrzymać ofertę cateringu
- [ ] Otrzymać cennik pakietów wesel, bankietów, imprez okolicznościowych i eventów firmowych
- [ ] Otrzymać od mamy wytyczne wyglądu albo akceptację stylu z wersji 1
- [ ] Założyć i zweryfikować Profil Firmy w Google (nazwa, adres, telefon jak w `kontakt.yaml`), a po publikacji dodać w nim adres strony
- [x] Potwierdzić stronę w Google Search Console (plik HTML w `public/`) i zgłosić mapę witryny (7.11.2026)

## Praca z Claude Code

Zasady dla Claude i najważniejsze ustalenia są w [CLAUDE.md](CLAUDE.md). Ten plik jest krótki, bo Claude wczytuje go przy każdej wiadomości. Szczegóły i historia ustaleń są w [docs/historia.md](docs/historia.md). Nową decyzję Claude zapisuje od razu: krótko w CLAUDE.md, a szczegóły w historii.
