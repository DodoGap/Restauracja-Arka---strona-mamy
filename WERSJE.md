# Wersje strony

Jedna wersja to jedna sesja zmian. Każda ma w gicie znacznik (tag) `v1`, `v2`… i opis poniżej. Najnowsza jest na górze.

## Jak wrócić do starszej wersji

Najprościej napisz Claude, np. „wróć do wersji 1”. Claude:

1. przywraca pliki z tej wersji jako nowy commit: `git revert --no-commit v1..HEAD`, a potem `git commit`. Historia zostaje cała, więc później można wrócić też do nowszej wersji;
2. buduje stronę i pokazuje ją lokalnie (`npm run build`, `npm run preview`);
3. po Twojej akceptacji publikuje ją (`npm run deploy`). Skrypt publikacji wgra zmienione pliki i usunie z serwera te, których w tej wersji nie było;
4. oznacza wynik jako kolejną wersję (np. `v3` z treścią `v1`) i dopisuje ją tutaj.

Samo podejrzenie starej wersji, bez zmieniania czegokolwiek: `git switch --detach v1`, `npm run build`, `npm run preview`, a na koniec powrót przez `git switch main`.

## v6 – 3.12.2026

- Sylwester: atrakcja wieczoru jako niespodzianka. Na środku nagłówka strony głównej złoty prezent z napisem „Atrakcja wieczoru” i „zajrzyj do środka”. Po kliknięciu wieczko się uchyla, a na prezencie pojawia się karteczka „Niespodzianka! Szczegółów nie zdradzamy – przekonaj się 31 grudnia. 😊”.
- Na liście „Co jest w cenie” nowy pierwszy punkt „Atrakcja wieczoru – niespodzianka”, złotymi literami ze złotą gwiazdką.

## v5 – 27.11.2026

- Galeria: 6 nowych zdjęć w albumie „Listopad 2026” (stoły w czerni i srebrze, długi stół w bieli, złocie i butelkowej zieleni, parkiet ze stanowiskiem DJ-a, bufet z podgrzewaczami bez napisu z nazwą klienta) i 2 nowe klipy bez dźwięku na początku sekcji filmów.
- Aktualność „Nowe zdjęcia w galerii”.
- Złota wstęga „Sylwester 2026/2027 · zapisy trwają” także na podstronach, nad tytułem w nagłówku ze zdjęciem (bez pojedynczych aktualności). Prowadzi do sekcji „Co jest w cenie” na stronie głównej.

## v4 – 24.11.2026

- Sylwester: przycisk „Zobacz menu sylwestrowe” w karcie z ceną otwiera menu sylwestrowe w oknie nad stroną (z pliku Word od restauracji, po polsku, angielsku i niemiecku), przy stole słodkim dopisek „między innymi”.
- Sylwester: złota wstęga „Sylwester 2026/2027 · zapisy trwają” (na górze strony i nad „Co jest w cenie”) też otwiera menu, a krzyżyk zamykający okno jest nad kartą, żeby nie zasłaniał ramki.
- Sylwester: „Szampan” zamiast „Lampka szampana”.

## v3 – 23.11.2026

- Sylwester: „Dania serwowane” jako osobny punkt, „Stół szwedzki:” z dopiskiem „dodatkowe 6 dań ciepłych”, „IMPREZĘ SYLWESTROWĄ” wielkimi literami (złote, z odstępami między literami, w czytelniejszym akapicie), „Zaczynamy o 19!” zamiast „od 19:00”.

## v2 – 23.11.2026

- Galeria podzielona na miesiące, z 4 nowymi zdjęciami z listopadowego przyjęcia (jedno wyprostowane).
- Pierwsza aktualność: relacja z listopadowego przyjęcia w bieli i złocie.
- Menu z karty restauracji, z cenami „od …” dla każdej kategorii i kartą w PDF do pobrania.
- Niemiecka wersja całej strony (`/de/`) i przełącznik trzech języków.
- Wektorowe logo zamiast wyciętego z wizytówki, nowe ikonki strony.
- Podstrony pod Google: nagłówki „… w Koszalinie”, sekcja „Sale i obsługa”, nowa treść podstrony Catering.
- Reklama Sylwestra 2026/2027 na stronie głównej: złota wstęga „zapisy trwają”, zielona sekcja z ceną i tym, co jest w cenie. Znika sama po 31.12.2026.
- `archiwum/` na przetworzone pliki z `input/`, w `dokumenty/` pusty wzór listy rezerwacji na Sylwestra.

## v1 – 6–7.11.2026

- Pierwsza publikacja pod https://arkakoszalin.pl (6.11.2026). Wersja polska i angielska.
- Strona główna, cztery podstrony przyjęć (wesela, bankiety, imprezy okolicznościowe, eventy firmowe) bez cenników, z prośbą o kontakt, i catering bez oferty.
- Galeria z 4 zdjęciami sal i 4 klipami wideo, pusta lista aktualności, kontakt z godzinami otwarcia.
- Logo wycięte z wizytówki, potwierdzenie strony w Google Search Console (7.11.2026).
- Tag `v1` wskazuje commit `e6c25e7` z 7.11.2026.
