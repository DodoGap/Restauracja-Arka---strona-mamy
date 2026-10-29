# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projekt

Strona internetowa restauracji **ARKA**, która działa w hotelu **Gromada** w Koszalinie. ARKA prowadzi codzienną działalność restauracyjną i organizuje wesela oraz imprezy okolicznościowe. Na stronie obie te części mają równą wagę. To osobna witryna, a nie część strony hotelu. Domena: **arkakoszalin.pl** (wybrana, jeszcze niekupiona).

Projekt jest na etapie ustaleń: aplikacja Astro nie została jeszcze utworzona.

## Ustalenia

- **Stack:** Astro, strona w pełni statyczna (build do `dist/`), bez CMS i panelu admina. Treści aktualizuje regularnie użytkownik z pomocą Claude. Dlatego treści (menu, cennik przyjęć, aktualności, catering, galeria, dane kontaktowe) trzymamy w plikach danych i Markdown (content collections), oddzielnie od komponentów. Zmiana menu czy nowa aktualność nie powinny wymagać zmian w układzie stron.
- **Języki:** polski (domyślny) i angielski, z pełną zgodnością treści. Każdą zmianę treści po polsku Claude od razu tłumaczy na angielski w tym samym zadaniu, więc wersja EN nigdy nie zostaje w tyle.
- **Sekcje:** menu restauracji, wesela, imprezy okolicznościowe (z pełnym cennikiem pakietów), catering i dania na wynos, galeria zdjęć, aktualności i wydarzenia, kontakt z dojazdem.
- **Kontakt:** na razie tylko telefon i e-mail, bez formularza. Na stronie podajemy obecny adres e-mail restauracji, a poczty w domenie arkakoszalin.pl nie zakładamy. Jeśli dojdzie formularz, potrzebne będą klauzula RODO i polityka prywatności.
- **Wygląd:** zgodny z identyfikacją hotelu Gromada. Szczegóły ustala mama użytkownika, więc przed pracą nad wyglądem zapytaj o jej wytyczne.
- **Hosting:** AVENA Technologie. Publikacja polega na wgraniu zawartości `dist/` przez FTP/SFTP. Dane dostępowe trzymaj w `.env` i nigdy nie dodawaj ich do repozytorium.
- **Domena:** arkakoszalin.pl. Mama użytkownika wybrała ją 2026-10-29 i wtedy była wolna w rejestrze NASK (WHOIS). Nie jest jeszcze kupiona. Kupuje ją użytkownik przez AVENA Technologie, razem z hostingiem. Abonentem (prawnym właścicielem) ma być firma prowadząca restaurację, a nie AVENA. Główny adres to `https://arkakoszalin.pl` bez „www”; wersje z www i http przekierowują na niego. Adres strony wpisuj tylko w opcji `site` w `astro.config`, a nie na sztywno w treściach. Adresy w `koszalin.pl` (np. restauracja.arka.koszalin.pl) odpadają, bo koszalin.pl nie jest domeną regionalną NASK, tylko prywatną domeną konkretnej organizacji. Nie da się ich kupić u rejestratora.
- **Repozytorium:** git z prywatnym repozytorium na GitHubie jako kopią zapasową.

## Planowana architektura

Pełne drzewo katalogów, adresy podstron i sposób aktualizacji treści są w [README.md](README.md). Najważniejsze:

- Wszystkie treści są w `src/content/` jako content collections. Menu, pakiety przyjęć, catering oraz kontakt i godziny to pliki YAML, w których każdy tekst ma pola `pl` i `en`. Schematy wymagają obu języków, więc brak tłumaczenia przerywa build.
- Aktualności to pliki Markdown w `src/content/aktualnosci/pl/` i `src/content/aktualnosci/en/`, w parach o tej samej nazwie.
- Dane kontaktowe i godziny są w jednym pliku `src/content/kontakt.yaml`, z którego korzysta cała strona.
- Logo i zdjęcia są w `src/assets/`, żeby Astro je optymalizowało.
- Routing korzysta z wbudowanego i18n Astro: polski pod `/`, angielski pod `/en/`.

## Zasady

- Nigdy niczego nie kupuj ani nie zamawiaj (domena, hosting, usługi). Zakupy robi użytkownik, a Claude doradza i przygotowuje instrukcje.
- Nie wymyślaj danych restauracji: godzin otwarcia, adresu, telefonu, cen, pozycji menu, pojemności sal, pakietów i menu weselnych, opinii gości ani zdjęć. To prawdziwy lokal, a goście będą traktować te informacje jako wiążące. Gdy danych brakuje, pytaj użytkownika.
- Materiały źródłowe: restauracja ma logo, zdjęcia sal i potraw oraz menu z cenami. Cennik pakietów wesel i przyjęć przygotowuje mama użytkownika.
- Gdy zmienia się struktura projektu, komendy albo sposób aktualizacji treści, zaktualizuj też README.md.

## Komendy

Standardowe komendy Astro (działają po utworzeniu projektu):

- `npm run dev` uruchamia serwer deweloperski na http://localhost:4321
- `npm run build` buduje stronę do `dist/`
- `npm run preview` pokazuje lokalny podgląd zbudowanej strony

Po otrzymaniu dostępu SFTP od AVENA powstanie `npm run deploy`, który jednym poleceniem wgrywa `dist/` na serwer.

## Środowisko

- Windows 11; dostępne są PowerShell i Git Bash.
- Node 22.12.0, npm 10.9.2, git 2.47.1. Nie ma GitHub CLI (`gh`), więc repozytorium na GitHubie użytkownik zakłada przez przeglądarkę.
- Lokalne repozytorium git na gałęzi `main`.
