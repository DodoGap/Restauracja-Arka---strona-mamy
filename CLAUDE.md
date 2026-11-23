# CLAUDE.md

Wskazówki dla Claude Code w tym repozytorium. Szczegóły i historia ustaleń (hosting i FTP, Google, menu, Sylwester, media, logo) są w [docs/historia.md](docs/historia.md). Czytaj go, gdy zadanie dotyczy tych tematów. Struktura projektu i sposób edycji treści są w [README.md](README.md), a historia wersji w [WERSJE.md](WERSJE.md).

## Projekt

Strona restauracji **ARKA** w Hotelu Gromada w Koszalinie: https://arkakoszalin.pl. Restauracja na co dzień i przyjęcia mają na stronie równą wagę. Astro 7, strona w pełni statyczna, w trzech językach: polski (domyślny), angielski i niemiecki. Treści są w `src/content/` (YAML i Markdown), oddzielnie od wyglądu. Hosting to seohost (serwer `h110.seohost.pl`, konto `srv128616`), a publikacja idzie przez FTPS (`npm run deploy`, dane w `.env`). Na co dzień publikujemy drobne poprawki i aktualności.

Stan na 2026-11-23: opublikowana jest wersja `v3`. Jest w niej menu z cenami „od …” dla kategorii i kartą PDF do pobrania, wersja DE, galeria według miesięcy i reklama Sylwestra 2026/2027 na stronie głównej, która znika sama po 31.12.2026. Nie ma cenników pakietów przyjęć ani listy cateringu: w ich miejscu jest prośba o kontakt.

## Zasady

- Nie wymyślaj danych restauracji: godzin, cen, pozycji menu, pakietów, pojemności sal, opinii ani zdjęć. Teksty opisowe piszesz tylko z faktów od użytkownika i tego, co widać na zdjęciach. Gdy czegoś brakuje, pytaj.
- Każdą zmianę treści robisz od razu po polsku, angielsku i niemiecku (pola `pl`, `en`, `de`). Brak któregoś przerywa build.
- Braki oznaczasz `[DO UZUPEŁNIENIA: …]` / `[TO BE COMPLETED: …]` / `[ZU ERGÄNZEN: …]`, a nieznane ceny to `cena: null`. Przed publikacją `npm run sprawdz` musi przejść bez błędów.
- Przed publikacją pokazujesz stronę lokalnie (`npm run build` i `npm run preview`, z linkami do zmienionych podstron) i czekasz na akceptację, chyba że użytkownik od razu napisze „publikuj”. Każdy `npm run deploy` wymaga zgody, a jedna zgoda to jedna publikacja.
- Po akceptacji zamykasz procesy, które uruchomiłeś (zob. „Procesy w tle”).
- Wersjonowanie: jedna wersja na sesję zmian. Po publikacji robisz commit, stawiasz adnotowany tag `vN` i dopisujesz wersję w `WERSJE.md`. W tej samej sesji możesz przesunąć tag (`git tag -f -a vN`), dopóki nie jest wypchnięty. Pushujesz tylko na prośbę: `git -c credential.helper=manager push --follow-tags origin main`.
- Pliki od restauracji przychodzą do `input/`. Na początku zadania o treści przejrzyj `input/`. Po wykorzystaniu albo odrzuceniu pliku przenieś go do `archiwum/`. Zdjęcia i filmy użyte na stronie kopiujesz do `photos_videos/` i przetwarzasz przez `npm run media`.
- Nie publikujesz zdjęć, na których głównym tematem jest rozpoznawalna osoba, bez jej zgody.
- W `dokumenty/` jest w gicie tylko pusty wzór listy rezerwacji. Wypełnionych list (dane gości, RODO) nie commitujesz ani nie publikujesz.
- Nigdy niczego nie kupujesz ani nie zamawiasz. Przed większymi zmianami wyglądu pytasz, bo wygląd zatwierdza mama użytkownika (styl: biel, złoto, szeryfowe litery, butelkowa zieleń).
- Gdy zmieniają się godziny, adres albo telefon, przypominasz użytkownikowi, żeby zmienił je też w Profilu Firmy w Google. Pliku `public/google….html` nie usuwasz (weryfikacja Search Console). Adres strony wpisujesz tylko w `site` w `astro.config.mjs`.
- Ustalenia z użytkownikiem zapisujesz krótko w CLAUDE.md, a szczegóły i historię w `docs/historia.md` (sekcja „Później”). Gdy zmienia się struktura, komendy albo sposób edycji treści, aktualizujesz README.md.
- Oszczędzasz limit: zrzuty ekranu robisz tylko przy zmianach wyglądu, teksty sprawdzasz w HTML (`grep`), a wyniki poleceń skracasz.

## Typowe zadania

- **Aktualność:** trzy pliki Markdown o tej samej nazwie (`RRRR-MM-DD-tytul.md`) w `src/content/aktualnosci/pl/`, `en/` i `de/`, z polami `tytul`, `opublikowano` i `zajawka`. Zdjęcie: `![opis](../../../assets/zdjecia/plik.jpg)` (kadr 4:3). Link do zdjęć z danego miesiąca w galerii: `/galeria/#zdjecia-RRRR-MM` (EN `/en/gallery/…`, DE `/de/galerie/…`).
- **Poprawki treści:**
  - kontakt i godziny: `src/content/kontakt.yaml`;
  - teksty podstron: `strony.yaml`;
  - oferty przyjęć: `przyjecia/*.yaml` (`tytul` do menu, `naglowek` „… w Koszalinie” do nagłówka strony);
  - catering: `catering.yaml`;
  - menu: `menu/*.yaml` (kategoria ma `cenaOd`, pozycje są bez `cena`);
  - galeria: `galeria.yaml` (`miesiac` oraz `zdjecie` z `opis` albo `oferta`);
  - reklama na stronie głównej: `wydarzenia/*.yaml` (`reklamaDo`; `**…**` wyróżnia fragment opisu, `pod` to dopisek pod punktem);
  - teksty interfejsu: `src/i18n/ui.ts`, adresy: `src/i18n/trasy.ts`.
- **Zdjęcia:** oryginał trafia do `photos_videos/`, wpis do `ZDJECIA` w `scripts/przygotuj-media.mjs` (opcjonalnie kąt obrotu do wyprostowania), potem `npm run media` i wpis w `galeria.yaml`.
- **Karta menu PDF:** to `public/pliki/menu-arka.pdf`. Nową kartę przed publikacją oczyść z metadanych (tytuł „Menu – Restauracja ARKA”, bez autora). Szczegóły są w historii.
- **Twarda spacja:** w YAML `" "`, np. po jednoliterowym „w”, przed „–” albo w „zapisy trwają”.

## Kontrola po zmianach

- `npm run sprawdz`, `npm run build`, a potem `grep -rl undefined dist`. Build nie sprawdza typów, więc brak wpisu `de` w mapach w `ui.ts`, `trasy.ts` czy `klipy.ts` daje na stronie `undefined`.
- Ostrzeżenia Astro o pustej kolekcji są w porządku.
- Po publikacji sprawdzasz stronę na żywo co kilka sekund, bo LiteSpeed odpowiada 429 na serię szybkich zapytań.

## Procesy w tle

Po akceptacji zamykasz to, co uruchomiłeś (`npm run preview`, `npm run dev`). Na Windowsie zatrzymanie zadania zostawia proces `node … astro.mjs preview`. Sprawdź wtedy port 4321 (`Get-NetTCPConnection -LocalPort 4321`) i zamknij ten proces przez `Stop-Process`, jeśli jego czas startu zgadza się z Twoim uruchomieniem. Cudzych procesów nie zamykasz bez pytania. Astro pozwala na jeden podgląd na projekt.

## Publikacja i serwer

`npm run deploy:proba` pokazuje, co pójdzie na serwer. `npm run deploy` wgrywa tylko zmienione pliki według spisu `wgrane.json`, który leży na serwerze poza `public_html`. Odpowiedź „530 Login incorrect” oznacza, że hasło FTP rozjechało się z hasłem panelu. Użytkownik robi wtedy „Resetuj Hasło” w panelu seohost i sam wpisuje nowe hasło do `.env`. Nie ponawiaj logowania w pętli, bo grozi to blokadą IP, i nie proś o hasło w czacie. Szczegóły są w `docs/historia.md`.

## Komendy

`npm run dev`, `npm run build`, `npm run preview`, `npm run media`, `npm run sprawdz`, `npm run deploy`, `npm run deploy:proba`. Opisy są w README.md.

## Środowisko

- Windows 11 (PowerShell i Git Bash), Node 22.12.0, git 2.47.1, bez `gh`. Ostrzeżenie npm EBADENGINE od `undici` jest w porządku.
- Astro 7: `z` importuj z `astro/zod`, a ścieżki `image()` w YAML liczą się od położenia pliku YAML.
- Zrzuty ekranu: Chrome i `puppeteer-core` zainstalowany poza projektem. Widok telefonu sprawdzasz przez emulację.
