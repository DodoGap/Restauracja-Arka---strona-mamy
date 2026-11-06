# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projekt

Strona internetowa restauracji **ARKA**, która działa w hotelu **Gromada** w Koszalinie. ARKA prowadzi codzienną działalność restauracyjną i organizuje wesela oraz imprezy okolicznościowe. Na stronie obie te części mają równą wagę. To osobna witryna, a nie część strony hotelu. Domena: **arkakoszalin.pl** (kupiona, hosting w seohost).

Stan na 2026-11-06: wersja 1 (Astro 7) jest opublikowana pod https://arkakoszalin.pl (pierwsza publikacja 2026-11-06), a dane FTP są w `.env`. Użytkownik zdecydował, że strona wychodzi od razu, na razie bez menu, cenników pakietów i listy cateringu. Te części wrócą, gdy mama przekaże dane (punkt „Sekcje”).

## Ustalenia

- **Stack:** Astro, strona w pełni statyczna (build do `dist/`), bez CMS i panelu admina. Treści aktualizuje regularnie użytkownik z pomocą Claude. Dlatego treści (menu, cennik przyjęć, aktualności, catering, galeria, dane kontaktowe) trzymamy w plikach danych i Markdown (content collections), oddzielnie od komponentów. Zmiana menu czy nowa aktualność nie powinny wymagać zmian w układzie stron.
- **Języki:** polski (domyślny) i angielski, z pełną zgodnością treści. Każdą zmianę treści po polsku Claude od razu tłumaczy na angielski w tym samym zadaniu, więc wersja EN nigdy nie zostaje w tyle.
- **Sekcje:** menu restauracji, cztery osobne podstrony oferty przyjęć zgodnie z wizytówką (wesela, bankiety, imprezy okolicznościowe, eventy firmowe), każda z pełnym cennikiem pakietów, a także catering i dania na wynos, galeria zdjęć, aktualności i wydarzenia oraz kontakt z dojazdem. Na start (decyzja użytkownika z 2026-11-06) strona wychodzi bez menu, cenników pakietów i listy cateringu. Podstrona Menu i wszystkie linki do niej pojawiają się same, gdy w `src/content/menu/` jest co najmniej jedna kategoria. Podstrony przyjęć bez pakietów i catering bez pozycji pokazują w ich miejscu prośbę o kontakt.
- **Brakujące dane:** braki oznaczamy widocznymi placeholderami `[DO UZUPEŁNIENIA: …]` (w wersji EN `[TO BE COMPLETED: …]`), a nieznane ceny to `cena: null`. Przed publikacją trzeba je wszystkie wypełnić albo usunąć, czyli `npm run sprawdz` musi kończyć się bez błędów.
- **Kontakt:** na razie tylko telefon i e-mail, bez formularza. Na stronie podajemy obecny adres e-mail restauracji, a poczty w domenie arkakoszalin.pl nie zakładamy. Dane kontaktowe pochodzą z wizytówki. Managerkę podajemy z imienia, nazwiska i funkcji, tak jak na wizytówce (zgoda użytkownika z 2026-10-30). Jeśli dojdzie formularz, potrzebne będą klauzula RODO i polityka prywatności.
- **Wygląd:** wersja 1 korzysta ze stylu wizytówki ARKI: biel, złote ornamenty, czarne szeryfowe litery i akcenty butelkowej zieleni z dekoracji sal. Ostateczne wytyczne ustala mama użytkownika, więc przed większymi zmianami wyglądu zapytaj o nie. Mamie podobają się ujęcia zastawy stołów (2026-10-30), dlatego w tłach sekcji są krótkie, zapętlone klipy z filmów restauracji, bez dźwięku, oraz delikatne animacje. Przy ustawieniu systemowym „ogranicz ruch” (`prefers-reduced-motion`) wideo i animacje są wyłączone.
- **Hosting:** seohost.pl, pakiet HOSTING SH 1 (zamiast planowanej wcześniej AVENA Technologie). Hosting jest opłacony (informacja od użytkownika z 2026-11-06), choć w e-mailu powitalnym jest data wygaśnięcia 2026-11-17. Serwer `h110.seohost.pl` (IP 213.239.134.20) to LiteSpeed z panelem DirectAdmin pod adresem https://h110.seohost.pl:2222. Katalog strony to `/domains/arkakoszalin.pl/public_html`. SSH (port 22) jest zamknięty, więc publikacja odbywa się przez FTP z szyfrowaniem TLS (FTPS, serwer ProFTPD) za pomocą `npm run deploy`, a nie przez SFTP. Dane dostępowe trzymaj w `.env` (wzór w `.env.example`) i nigdy nie dodawaj ich do repozytorium. HTTPS daje certyfikat Let's Encrypt z panelu, wystawiony 2026-11-04 dla `arkakoszalin.pl` i `*.arkakoszalin.pl`, który odnawia się automatycznie.
- **Domena:** arkakoszalin.pl. Mama użytkownika wybrała ją 2026-10-29, a użytkownik kupił ją przez seohost razem z hostingiem. Abonentem (prawnym właścicielem) jest firma prowadząca restaurację (potwierdzone 2026-11-06). DNS: `ns1.seohost.pl` i `ns2.seohost.pl`, a rekordy A dla domeny i www wskazują na 213.239.134.20. Główny adres to `https://arkakoszalin.pl` bez „www”; wersje z www i http przekierowują na niego. Adres strony wpisuj tylko w opcji `site` w `astro.config.mjs`, a nie na sztywno w treściach. Adresy w `koszalin.pl` (np. restauracja.arka.koszalin.pl) odpadają, bo koszalin.pl nie jest domeną regionalną NASK, tylko prywatną domeną konkretnej organizacji. Nie da się ich kupić u rejestratora.
- **Google:** mapę, adres, telefon i godziny w wynikach wyszukiwania Google bierze z Profilu Firmy w Google, a nie ze strony. Profil zakłada i weryfikuje użytkownik na swoim koncie Google (ustalenie z 2026-11-06), a Claude przygotowuje dla niego instrukcje. Nazwę („Restauracja ARKA”), adres i telefon wpisujemy w profilu dokładnie tak jak w `kontakt.yaml`, a godziny tak jak na stronie. Gdy te dane zmieniają się na stronie, zmieniamy je też w profilu. Search Console zakładamy jako własność typu „Domena”, potwierdzoną rekordem TXT w DNS w DirectAdmin. Hotel nazywa się „Hotel Gromada Arka”, więc na hasło „Arka Koszalin” Google może pokazywać hotel zamiast restauracji. Restaurację „Sztuka Smaku”, o której wspominają strony hotelu, pomijamy (decyzja użytkownika z 2026-11-06). Godziny restauracji to poniedziałek–piątek 13:00–20:00, a w soboty i niedziele jest nieczynna (od użytkownika z 2026-11-06, mogą się jeszcze zmienić). Godzin ze strony hotelu (pn–nd 7:00–23:00) nie używamy.
- **Zadania i materiały (ustalenie z 2026-11-06):** `todo/zadania.md` to lista zadań dla użytkownika, czyli rzeczy, których Claude nie zrobi sam (dane od mamy, konta Google, rozmowy z hotelem). Claude odhacza w niej wykonane zadania i od razu dopisuje nowe. `input/` to katalog, do którego użytkownik wrzuca pliki od restauracji (menu, cenniki, zdjęcia, teksty). Na początku zadania dotyczącego treści przejrzyj `input/`. Dane z plików przenoś do `src/content/` (PL i EN), zdjęcia i filmy kopiuj do `photos_videos/` i przetwarzaj przez `npm run media`. Pliki zostają w `input/` jako archiwum w repozytorium.
- **Repozytorium:** git, z prywatnym repozytorium GitHub `DodoGap/Restauracja-Arka---strona-mamy` jako `origin` (kopia zapasowa).

## Architektura

Pełne drzewo katalogów i sposób aktualizacji treści są w [README.md](README.md). Najważniejsze zależności między plikami:

- **Treści** są w `src/content/` (schematy w `src/content.config.ts`). Każdy tekst ma pola `pl` i `en`, a brak któregoś przerywa build. `kontakt.yaml`, `strony.yaml` i `catering.yaml` używają loadera `file()` z wpisami pod kluczami (`arka`, `glowna`…, `oferta`). `menu/` i `przyjecia/` to po jednym pliku YAML na wpis. Aktualności to pary plików Markdown w `aktualnosci/pl/` i `aktualnosci/en/` o tej samej nazwie; `src/lib/tresci.ts` (`aktualnosci()`) przerywa build, gdy brakuje pary. Puste katalogi `menu/` i `aktualnosci/pl|en/` trzymają w gicie pliki `.gitkeep`. Ostrzeżenie Astro „No files found matching…” przy buildzie oznacza wtedy tylko brak wpisów i jest w porządku.
- **Widoki i adresy:** podstrona to widok w `src/widoki/` z propem `jezyk`, wywoływany z dwóch krótkich plików: `src/pages/<adres-pl>.astro` i `src/pages/en/<adres-en>.astro`. Adresy obu wersji są w `src/i18n/trasy.ts`; korzystają z nich nawigacja, przełącznik języka i `hreflang`. Nowa oferta przyjęć wymaga więc trzech rzeczy: pliku w `src/content/przyjecia/`, wpisu w `trasy.ts` pod tym samym kluczem i dwóch plików w `pages/`. Wyjątkiem jest Menu: `pages/menu/[...indeks].astro` i `pages/en/menu/[...indeks].astro` budują adres tylko wtedy, gdy `jestMenu()` z `src/lib/tresci.ts` znajdzie kategorię w `src/content/menu/`. Z tej samej funkcji korzystają nawigacja, stopka, strona główna i dane strukturalne, więc dodanie pierwszej kategorii włącza menu w całej witrynie. Widoki ofert przyjęć i cateringu ukrywają puste listy (`oferta`, `pakiety`, `zasady`, `pozycje`), a w miejscu oferty pokazują prośbę o kontakt.
- **Placeholdery:** każdy tekst z treści, który może być brakiem, wyświetlaj przez `components/Tekst.astro`, a ceny przez `components/Cena.astro`. Oba wyróżniają braki na żółto. `npm run sprawdz` (`scripts/sprawdz-braki.mjs`) wylicza je w plikach.
- **Media:** `photos_videos/` to oryginały od restauracji (archiwum). `npm run media` (`scripts/przygotuj-media.mjs`, ffmpeg z pakietu `ffmpeg-static`, sharp) generuje z nich `src/assets/zdjecia/`, logo i ikonki wycięte z wizytówki oraz klipy w `public/wideo/`: zwolnione 2×, bez dźwięku, z przenikaniem końca w początek. Wygenerowanych plików nie edytuj ręcznie, tylko zmień skrypt i uruchom go ponownie. Nazwy klipów są w `src/lib/klipy.ts`.
- **Animacje:** wideo wstawiaj tylko przez `components/Wideo.astro`, bez atrybutu `autoplay`. Skrypt w `layouts/Uklad.astro` odtwarza klipy, gdy są na ekranie, i nie odtwarza ich przy „ogranicz ruch”. Bloki z klasą `.pojaw` wjeżdżają przy przewijaniu. Pokaz zdjęć na stronie głównej (`PokazZdjec.astro`) ma animację w `global.css` rozpisaną na dokładnie 3 zdjęcia.
- **SEO:** `components/DaneStrukturalne.astro` (w `<head>` każdej strony, przez `Uklad.astro`) wystawia JSON-LD schema.org: `WebSite` i `Restaurant` z `containedInPlace` = hotel, wyłącznie z `kontakt.yaml`, `strony.yaml` i `ui.ts`. Godzin, cen, kuchni ani współrzędnych tam nie dopisujemy: godziny są na stronie wolnym tekstem, a Google bierze je z Profilu Firmy. Mapę witryny `/sitemap-index.xml` buduje `@astrojs/sitemap` (pomija 404, bez opcji i18n, bo adresy PL i EN się różnią, a hreflang jest w `<head>`). `robots.txt` powstaje w `src/pages/robots.txt.ts` z adresu `site`.
- **Publikacja:** `scripts/wgraj.mjs` (basic-ftp, FTPS) porównuje skróty plików z `dist/` ze spisem `wgrane.json`, który leży na serwerze w `/domains/arkakoszalin.pl/`, poza `public_html`. Wysyła tylko zmienione pliki, strony HTML na końcu, i usuwa wyłącznie pliki ze spisu. Domyślne strony błędów DirectAdmin (`*.shtml`) w `public_html` zostają na serwerze. ProFTPD zrywa połączenie danych (ECONNRESET), gdy pobiera się brakujący plik, dlatego istnienie pliku sprawdzamy najpierw przez `size()`. `public/.htaccess` przekierowuje na https bez www, a nazwy domeny w nim nie wpisujemy.

## Zasady

- Nigdy niczego nie kupuj ani nie zamawiaj (domena, hosting, usługi). Zakupy robi użytkownik, a Claude doradza i przygotowuje instrukcje.
- Nie wymyślaj danych restauracji: godzin otwarcia, adresu, telefonu, cen, pozycji menu, pojemności sal, pakietów i menu weselnych, opinii gości ani zdjęć. To prawdziwy lokal, a goście będą traktować te informacje jako wiążące. Gdy danych brakuje, pytaj użytkownika. Opisowe teksty piszemy tylko na podstawie faktów z wizytówki i tego, co widać na zdjęciach.
- Materiały źródłowe: wizytówka (logo, dane kontaktowe, lista ofert, hasło „Zadbamy o wyjątkową atmosferę i niezapomniane wspomnienia z każdej uroczystości”), 4 zdjęcia sal i 2 filmy (sala z nakrytym stołem; bufet z przekąskami i deserami) w `photos_videos/`. Logo jest dostępne tylko jako raster z wizytówki, więc plik wektorowy trzeba dopiero zdobyć. Cennik pakietów wesel i przyjęć przygotowuje mama użytkownika.
- Gdy zmienia się struktura projektu, komendy albo sposób aktualizacji treści, zaktualizuj też README.md.

## Komendy

- `npm run dev` uruchamia serwer deweloperski na http://localhost:4321
- `npm run build` buduje stronę do `dist/`
- `npm run preview` pokazuje lokalny podgląd zbudowanej strony
- `npm run media` przygotowuje zdjęcia, logo, ikonki i klipy z `photos_videos/`
- `npm run sprawdz` wylicza placeholdery i nieznane ceny (kod wyjścia 1, gdy coś zostało)

- `npm run deploy` uruchamia `sprawdz` i `build`, a potem wgrywa `dist/` na serwer (`scripts/wgraj.mjs`). Przy pozostałych placeholderach zatrzymuje się, zanim coś wyśle.
- `npm run deploy:proba` buduje stronę, łączy się z serwerem i pokazuje, co zostałoby wgrane i usunięte, niczego nie zmieniając (działa też z placeholderami)

## Astro 7: różnice względem starszych wersji

- `z` importuj z `astro/zod` (zod 4); import z `astro:content` jest przestarzały.
- Ścieżki w loaderze `file()` liczą się od katalogu projektu (`src/content/kontakt.yaml`), a ścieżki `image()` w plikach YAML od położenia samego pliku YAML.
- npm ostrzega (EBADENGINE), że zależność `undici` wymaga Node 22.19+. Build i podgląd działają na Node 22.12.0.

## Środowisko

- Windows 11; dostępne są PowerShell i Git Bash.
- Node 22.12.0, npm 10.9.2, git 2.47.1. Nie ma GitHub CLI (`gh`) ani systemowego ffmpeg; ffmpeg jest w projekcie przez `ffmpeg-static`.
- Do zrzutów ekranu jest Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`). Chrome w trybie bez okna nie układa strony węższej niż około 500 px, więc widok telefonu (390 px) sprawdzaj przez emulację w `puppeteer-core`, zainstalowanym poza projektem.
