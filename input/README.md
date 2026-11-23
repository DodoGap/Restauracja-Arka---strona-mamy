# input/

Tu wrzucaj pliki od restauracji do wykorzystania na stronie: menu, cenniki pakietów, godziny, teksty, zdjęcia, filmy, logo.
Format nie ma znaczenia (zdjęcie kartki, PDF, Word, e-mail zapisany jako tekst). Potem napisz Claude, co dorzuciłeś.

- Claude przenosi dane z tych plików do `src/content/` (po polsku, angielsku i niemiecku) i odhacza zadania w [`todo/zadania.md`](../todo/zadania.md).
- Zdjęcia i filmy, które trafiają na stronę, Claude kopiuje do `photos_videos/` i przetwarza przez `npm run media`.
- Gdy plik zostanie wykorzystany albo zapadnie decyzja, że nie będzie użyty, Claude przenosi go do [`archiwum/`](../archiwum/). Tutaj leżą więc tylko pliki, których Claude jeszcze nie przejrzał.
- Archiwum trafia do prywatnego repozytorium na GitHubie. Nie wrzucaj haseł ani danych dostępowych.
