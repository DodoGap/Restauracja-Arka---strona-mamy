# CLAUDE.md

Wskazówki dla Claude Code w tym repozytorium. Struktura projektu i edycja treści: [README.md](README.md). Wersje strony i powrót do starszej: [WERSJE.md](WERSJE.md). Szczegóły i historia ustaleń (hosting i FTP, Google, menu, media, logo, karta PDF): [docs/historia.md](docs/historia.md); czytaj, gdy zadanie dotyczy tych tematów. Zadania po stronie użytkownika (Google, Search Console): [todo/zadania.md](todo/zadania.md).

## Projekt

Strona restauracji **ARKA** w Hotelu Gromada w Koszalinie: https://arkakoszalin.pl. Restauracja na co dzień i przyjęcia mają na stronie równą wagę. Astro 7, strona w pełni statyczna, po polsku (domyślnie), angielsku i niemiecku. Treści są w `src/content/` (YAML i Markdown), oddzielnie od wyglądu. Hosting: seohost (serwer `h110.seohost.pl`, konto `srv128616`), publikacja przez FTPS. Na co dzień dochodzą drobne poprawki i aktualności.

## Zasady

- Nie wymyślaj danych restauracji: godzin, cen, pozycji menu, pakietów, pojemności sal, opinii ani zdjęć. Opisy pisz tylko z faktów od użytkownika i z tego, co widać na zdjęciach. Gdy czegoś brakuje, pytaj.
- Każdą zmianę treści rób od razu po polsku, angielsku i niemiecku (pola `pl`, `en`, `de`). Braki oznaczaj `[DO UZUPEŁNIENIA: …]` / `[TO BE COMPLETED: …]` / `[ZU ERGÄNZEN: …]`, nieznane ceny `cena: null`.
- Pliki od restauracji przychodzą do `input/`. Przejrzyj go na początku zadania o treści, a po wykorzystaniu albo odrzuceniu pliku przenieś go do `archiwum/`.
- Nie publikuj zdjęć, na których głównym tematem jest rozpoznawalna osoba, bez jej zgody.
- Dane dostępowe są tylko w `.env` (poza gitem). Nie proś o hasła w czacie i nie powtarzaj ich.
- W `dokumenty/` w gicie są tylko pusty wzór listy rezerwacji i grafiki na Facebooka. Wypełnionych list (dane gości, RODO) nie commituj ani nie publikuj.
- Niczego nie kupuj ani nie zamawiaj. Przed większymi zmianami wyglądu pytaj: wygląd zatwierdza mama użytkownika (styl: biel, złoto, szeryfowe litery, butelkowa zieleń).
- Gdy zmieniają się godziny, adres albo telefon, przypomnij użytkownikowi o zmianie w Profilu Firmy w Google.
- Nie usuwaj `public/google….html` (weryfikacja Search Console). Adresów podstron (`src/i18n/trasy.ts`) nie zmieniaj bez zgody użytkownika, bo są w Google. Adres strony jest w kodzie tylko w `site` w `astro.config.mjs`.
- Ustalenia z użytkownikiem zapisuj od razu: krótko tutaj, szczegóły w `docs/historia.md` (sekcja „Później”). Gdy zmienia się struktura, komendy albo sposób edycji treści, popraw README.md.
- Oszczędzaj limit: tekst sprawdzaj w HTML (`grep`), zrzut ekranu rób tylko przy zmianie wyglądu, wyniki poleceń skracaj.

## Cykl zmiany

1. Zmień treść (zob. „Typowe zadania”).
2. Sprawdź: `npm run sprawdz`, `npm run build`, `grep -rl undefined dist` (wynik ma być pusty).
3. Pokaż podgląd: `npm run preview` (http://localhost:4321) z linkami do zmienionych podstron. Czekaj na akceptację, chyba że użytkownik od razu napisał „publikuj”.
4. Opublikuj: `npm run deploy` tylko po zgodzie. Jedna zgoda to jedna publikacja.
5. Sprawdź stronę na żywo z kilkusekundowymi przerwami (LiteSpeed odpowiada 429 na serię zapytań).
6. Zamknij procesy, które uruchomiłeś (zob. „Pułapki”).
7. Zapisz wersję: commit, adnotowany tag `vN`, wpis w `WERSJE.md`. Jedna wersja na sesję zmian. W tej samej sesji tag możesz przesunąć (`git tag -f -a vN`), dopóki nie jest wypchnięty.
8. Push tylko na prośbę: `git -c credential.helper=manager push --follow-tags origin main`.

## Typowe zadania

- **Aktualność:** trzy pliki o tej samej nazwie `RRRR-MM-DD-tytul.md` w `src/content/aktualnosci/pl/`, `en/` i `de/`, pola `tytul`, `opublikowano`, `zajawka`. Zdjęcie: `![opis](../../../assets/zdjecia/plik.jpg)` (kadr 4:3). Link do albumu miesiąca: `/galeria/#zdjecia-RRRR-MM` (EN `/en/gallery/…`, DE `/de/galerie/…`).
- **Treści** w `src/content/`:
  - kontakt i godziny: `kontakt.yaml`;
  - teksty podstron: `strony.yaml`;
  - przyjęcia: `przyjecia/*.yaml` (`tytul` do menu, `naglowek` „… w Koszalinie” do nagłówka strony);
  - catering: `catering.yaml`;
  - menu: `menu/*.yaml` (kategoria ma `cenaOd`, pozycje są bez `cena`);
  - galeria: `galeria.yaml` (`miesiac` i albo `zdjecie` z `opis`, albo `oferta`, czyli zdjęcie z oferty przyjęć);
  - reklama na stronie głównej: `wydarzenia/*.yaml` (znika po `reklamaDo`; `**…**` wyróżnia fragment opisu, `pod` to dopisek pod punktem, opcjonalne `menu` to menu w oknie, otwierane przyciskiem w karcie i złotą wstęgą, opcjonalna `atrakcja` to złoty prezent do odsłonięcia na środku nagłówka i pierwszy punkt listy w cenie). Złota wstęga jest też nad tytułem podstron (bez pojedynczych aktualności) i prowadzi do `#wydarzenie` na stronie głównej.
- **Grafika na Facebooka:** folder w `dokumenty/facebook/` z `post.html` (1080×1350, styl reklamy Sylwestra, kremowe logo z `logo-krem.mjs`) i PNG renderowanym przez puppeteer-core ze scratchpadu. Fakty tylko z `wydarzenia/` i `kontakt.yaml`; szczegóły w historii.
- **Teksty interfejsu:** `src/i18n/ui.ts`, adresy: `src/i18n/trasy.ts`.
- **Zdjęcia:** oryginał do `photos_videos/`, wpis w `ZDJECIA` w `scripts/przygotuj-media.mjs` (oryginał, plik w `src/assets/zdjecia/`, opcjonalnie kąt obrotu albo `{ odetnijGore: px }`), `npm run media`, wpis w `galeria.yaml`. Klip: wpis w `KLIPY` (tylko z poziomego filmu; zawsze bez dźwięku, życzenie użytkownika) i podpis PL/EN/DE na górze `src/lib/klipy.ts`. Napis z nazwą klienta na zdjęciu odcinamy.
- **Karta menu PDF:** `public/pliki/menu-arka.pdf`. Nową oczyść z metadanych (tytuł „Menu – Restauracja ARKA”, bez autora); jak to zrobić, opisuje historia.
- **Twarda spacja** (znak U+00A0, w YAML w podwójnym cudzysłowie także `\u00A0`): po jednoliterowym „w” i przed „–”.

## Pułapki

- Build nie sprawdza typów: brak `de` w mapach w `src/i18n/ui.ts`, `src/i18n/trasy.ts` albo `src/lib/klipy.ts` daje na stronie `undefined`. Ostrzeżenia Astro o pustej kolekcji są w porządku.
- `npm run deploy` sam uruchamia `sprawdz` (znalezione braki zatrzymują publikację) i `build`, wgrywa zmienione pliki według spisu `wgrane.json` (na serwerze, poza `public_html`) i usuwa z serwera wgrane wcześniej pliki, których nie ma już w `dist`. `npm run deploy:proba` buduje i pokazuje, co by się zmieniło, bez zmian na serwerze.
- „530 Login incorrect”: hasło FTP rozjechało się z hasłem panelu. Użytkownik robi „Resetuj Hasło” w panelu seohost i sam wpisuje nowe do `.env`. Nie ponawiaj logowania w pętli (blokada IP).
- Podgląd: Astro pozwala na jeden na projekt (port 4321). Na Windowsie zatrzymane zadanie zostawia proces `node … astro.mjs preview`: znajdź go (`Get-NetTCPConnection -LocalPort 4321`) i zamknij `Stop-Process`, jeśli czas startu zgadza się z Twoim uruchomieniem. Cudzych procesów nie zamykaj bez pytania.
- Astro 7: `z` importuj z `astro/zod`, a ścieżki `image()` w YAML liczą się od położenia pliku YAML.

## Środowisko

- Windows 11 (PowerShell i Git Bash), Node 22.12.0 (ostrzeżenie npm EBADENGINE od `undici` jest w porządku), bez `gh`.
- Zrzuty ekranu: `puppeteer-core` instaluj w scratchpadzie, nie w projekcie. Chrome: `C:/Program Files/Google/Chrome/Application/chrome.exe`. Telefon sprawdzaj przez emulację.
