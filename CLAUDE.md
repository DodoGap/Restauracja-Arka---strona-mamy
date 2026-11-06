# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projekt

Strona internetowa restauracji **ARKA**, która działa w hotelu **Gromada** w Koszalinie. ARKA prowadzi codzienną działalność restauracyjną i organizuje wesela oraz imprezy okolicznościowe. Na stronie obie te części mają równą wagę. To osobna witryna, a nie część strony hotelu. Domena: **arkakoszalin.pl** (wybrana, jeszcze niekupiona).

Stan na 2026-10-30: gotowa wersja 1, działająca lokalnie (Astro 7). Brakujące dane restauracji są na stronie widocznymi placeholderami, a publikacja czeka na dostęp SFTP od AVENA.

## Ustalenia

- **Stack:** Astro, strona w pełni statyczna (build do `dist/`), bez CMS i panelu admina. Treści aktualizuje regularnie użytkownik z pomocą Claude. Dlatego treści (menu, cennik przyjęć, aktualności, catering, galeria, dane kontaktowe) trzymamy w plikach danych i Markdown (content collections), oddzielnie od komponentów. Zmiana menu czy nowa aktualność nie powinny wymagać zmian w układzie stron.
- **Języki:** polski (domyślny) i angielski, z pełną zgodnością treści. Każdą zmianę treści po polsku Claude od razu tłumaczy na angielski w tym samym zadaniu, więc wersja EN nigdy nie zostaje w tyle.
- **Sekcje:** menu restauracji, cztery osobne podstrony oferty przyjęć zgodnie z wizytówką (wesela, bankiety, imprezy okolicznościowe, eventy firmowe), każda z pełnym cennikiem pakietów, a także catering i dania na wynos, galeria zdjęć, aktualności i wydarzenia oraz kontakt z dojazdem.
- **Brakujące dane:** w wersji 1 godziny otwarcia, menu, cenniki pakietów i catering to widoczne placeholdery `[DO UZUPEŁNIENIA: …]` (w wersji EN `[TO BE COMPLETED: …]`), a nieznane ceny to `cena: null`. Przed publikacją trzeba je wszystkie wypełnić, czyli `npm run sprawdz` musi kończyć się bez błędów.
- **Kontakt:** na razie tylko telefon i e-mail, bez formularza. Na stronie podajemy obecny adres e-mail restauracji, a poczty w domenie arkakoszalin.pl nie zakładamy. Dane kontaktowe pochodzą z wizytówki. Managerkę podajemy z imienia, nazwiska i funkcji, tak jak na wizytówce (zgoda użytkownika z 2026-10-30). Jeśli dojdzie formularz, potrzebne będą klauzula RODO i polityka prywatności.
- **Wygląd:** wersja 1 korzysta ze stylu wizytówki ARKI: biel, złote ornamenty, czarne szeryfowe litery i akcenty butelkowej zieleni z dekoracji sal. Ostateczne wytyczne ustala mama użytkownika, więc przed większymi zmianami wyglądu zapytaj o nie. Mamie podobają się ujęcia zastawy stołów (2026-10-30), dlatego w tłach sekcji są krótkie, zapętlone klipy z filmów restauracji, bez dźwięku, oraz delikatne animacje. Przy ustawieniu systemowym „ogranicz ruch” (`prefers-reduced-motion`) wideo i animacje są wyłączone.
- **Hosting:** AVENA Technologie. Publikacja polega na wgraniu zawartości `dist/` przez FTP/SFTP. Dane dostępowe trzymaj w `.env` i nigdy nie dodawaj ich do repozytorium.
- **Domena:** arkakoszalin.pl. Mama użytkownika wybrała ją 2026-10-29 i wtedy była wolna w rejestrze NASK (WHOIS). Nie jest jeszcze kupiona. Kupuje ją użytkownik przez AVENA Technologie, razem z hostingiem. Abonentem (prawnym właścicielem) ma być firma prowadząca restaurację, a nie AVENA. Główny adres to `https://arkakoszalin.pl` bez „www”; wersje z www i http przekierowują na niego. Adres strony wpisuj tylko w opcji `site` w `astro.config.mjs`, a nie na sztywno w treściach. Adresy w `koszalin.pl` (np. restauracja.arka.koszalin.pl) odpadają, bo koszalin.pl nie jest domeną regionalną NASK, tylko prywatną domeną konkretnej organizacji. Nie da się ich kupić u rejestratora.
- **Repozytorium:** git, z prywatnym repozytorium GitHub `DodoGap/Restauracja-Arka---strona-mamy` jako `origin` (kopia zapasowa).

## Architektura

Pełne drzewo katalogów i sposób aktualizacji treści są w [README.md](README.md). Najważniejsze zależności między plikami:

- **Treści** są w `src/content/` (schematy w `src/content.config.ts`). Każdy tekst ma pola `pl` i `en`, a brak któregoś przerywa build. `kontakt.yaml`, `strony.yaml` i `catering.yaml` używają loadera `file()` z wpisami pod kluczami (`arka`, `glowna`…, `oferta`). `menu/` i `przyjecia/` to po jednym pliku YAML na wpis. Aktualności to pary plików Markdown w `aktualnosci/pl/` i `aktualnosci/en/` o tej samej nazwie; `src/lib/tresci.ts` (`aktualnosci()`) przerywa build, gdy brakuje pary.
- **Widoki i adresy:** podstrona to widok w `src/widoki/` z propem `jezyk`, wywoływany z dwóch krótkich plików: `src/pages/<adres-pl>.astro` i `src/pages/en/<adres-en>.astro`. Adresy obu wersji są w `src/i18n/trasy.ts`; korzystają z nich nawigacja, przełącznik języka i `hreflang`. Nowa oferta przyjęć wymaga więc trzech rzeczy: pliku w `src/content/przyjecia/`, wpisu w `trasy.ts` pod tym samym kluczem i dwóch plików w `pages/`.
- **Placeholdery:** każdy tekst z treści, który może być brakiem, wyświetlaj przez `components/Tekst.astro`, a ceny przez `components/Cena.astro`. Oba wyróżniają braki na żółto. `npm run sprawdz` (`scripts/sprawdz-braki.mjs`) wylicza je w plikach.
- **Media:** `photos_videos/` to oryginały od restauracji (archiwum). `npm run media` (`scripts/przygotuj-media.mjs`, ffmpeg z pakietu `ffmpeg-static`, sharp) generuje z nich `src/assets/zdjecia/`, logo i ikonki wycięte z wizytówki oraz klipy w `public/wideo/`: zwolnione 2×, bez dźwięku, z przenikaniem końca w początek. Wygenerowanych plików nie edytuj ręcznie, tylko zmień skrypt i uruchom go ponownie. Nazwy klipów są w `src/lib/klipy.ts`.
- **Animacje:** wideo wstawiaj tylko przez `components/Wideo.astro`, bez atrybutu `autoplay`. Skrypt w `layouts/Uklad.astro` odtwarza klipy, gdy są na ekranie, i nie odtwarza ich przy „ogranicz ruch”. Bloki z klasą `.pojaw` wjeżdżają przy przewijaniu. Pokaz zdjęć na stronie głównej (`PokazZdjec.astro`) ma animację w `global.css` rozpisaną na dokładnie 3 zdjęcia.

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

Po otrzymaniu dostępu SFTP od AVENA powstanie `npm run deploy`, który jednym poleceniem wgrywa `dist/` na serwer. Powinien najpierw uruchamiać `npm run sprawdz`.

## Astro 7: różnice względem starszych wersji

- `z` importuj z `astro/zod` (zod 4); import z `astro:content` jest przestarzały.
- Ścieżki w loaderze `file()` liczą się od katalogu projektu (`src/content/kontakt.yaml`), a ścieżki `image()` w plikach YAML od położenia samego pliku YAML.
- npm ostrzega (EBADENGINE), że zależność `undici` wymaga Node 22.19+. Build i podgląd działają na Node 22.12.0.

## Środowisko

- Windows 11; dostępne są PowerShell i Git Bash.
- Node 22.12.0, npm 10.9.2, git 2.47.1. Nie ma GitHub CLI (`gh`) ani systemowego ffmpeg; ffmpeg jest w projekcie przez `ffmpeg-static`.
- Do zrzutów ekranu jest Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`). Chrome w trybie bez okna nie układa strony węższej niż około 500 px, więc widok telefonu (390 px) sprawdzaj przez emulację w `puppeteer-core`, zainstalowanym poza projektem.
