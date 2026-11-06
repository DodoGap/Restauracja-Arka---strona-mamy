# Zadania dla właściciela strony

Rzeczy, których Claude nie zrobi sam: dane od restauracji, konta w Google i ustalenia z mamą.
Pliki od restauracji (cenniki, menu, zdjęcia, logo) wrzucaj do katalogu [`input/`](../input/), a potem napisz Claude, co tam jest.
Claude odhacza zadania i dopisuje nowe. Stan na 6.11.2026.

## Dane od mamy (bez nich strona nie zostanie opublikowana)

`npm run sprawdz` pokazuje 138 brakujących miejsc. Wszystkie znikną po uzupełnieniu poniższych danych.

- [ ] **Godziny otwarcia** restauracji. Na stronie hotelu jest „poniedziałek–niedziela 7:00–23:00”. Zapytaj, czy to aktualne godziny.
- [ ] **Menu z cenami**: kategorie (np. zupy, dania główne), nazwy dań, krótkie opisy (nieobowiązkowe) i ceny. Wystarczy zdjęcie albo PDF karty menu.
- [ ] **Krótki opis restauracji** na stronę główną: 2–3 zdania o kuchni i charakterze lokalu.
- [ ] **Wstęp do menu**: 1–2 zdania (nieobowiązkowe, Claude może zaproponować tekst do akceptacji).
- [ ] **Oferta i cennik pakietów** dla każdej z czterech ofert: wesela, bankiety, imprezy okolicznościowe, eventy firmowe. Dla każdego pakietu potrzebne są nazwa, cena (za osobę czy za całość) i to, co zawiera.
- [ ] **Catering i dania na wynos**: jak zamówić, odbiór czy dowóz, z jakim wyprzedzeniem, lista pozycji z cenami.
- [ ] **Pierwsza aktualność**, np. menu świąteczne albo wydarzenie. Można ją też usunąć, jeśli na start nie ma żadnej.
- [ ] **Logo w wersji wektorowej** (SVG, AI, EPS lub PDF), jeśli istnieje: kolorowe i białe, plus sam znak bez napisu.
- [ ] **Akceptacja wyglądu strony** albo wytyczne mamy, co zmienić.
- [ ] (nieobowiązkowe) Więcej zdjęć i filmów: sale, dania, przyjęcia. Tylko takie, do których restauracja ma prawa.

## Google: wizytówka i pozycjonowanie

- [ ] **Profil Firmy w Google** (business.google.com):
  1. Wyszukaj „Restauracja ARKA”. Jeśli wpis już istnieje, przejmij go („Zarządzaj tym profilem”), zamiast zakładać nowy.
  2. Nazwa: **Restauracja ARKA**, bez dopisków typu „Koszalin”.
  3. Adres: **ul. Zwycięstwa 20-24, 75-035 Koszalin**. Pinezkę ustaw na wejściu do restauracji.
  4. Telefon: **+48 601 652 642**.
  5. Kategoria główna: Restauracja. Dodatkowe wybierz z listy Google, np. sala bankietowa albo catering.
  6. Potwierdź firmę metodą, którą zaproponuje Google: SMS, telefon, pocztówka albo nagranie wideo w lokalu.
- [ ] Po weryfikacji profilu dodaj:
  - godziny, te same co na stronie;
  - zdjęcia sal i logo;
  - link do menu: `https://arkakoszalin.pl/menu/`;
  - opis:
    > Restauracja ARKA działa w Hotelu Gromada w Koszalinie. Prowadzimy restaurację na co dzień, organizujemy wesela, bankiety, imprezy okolicznościowe i eventy firmowe, a także przygotowujemy catering i dania na wynos. Zadbamy o wyjątkową atmosferę i niezapomniane wspomnienia z każdej uroczystości.
- [ ] Wyślij Claude link do profilu w Mapach Google. Podepnie go pod przycisk „Wyznacz trasę” na stronie.
- [ ] **Google Search Console** (search.google.com/search-console):
  1. Dodaj usługę typu „Domena” dla `arkakoszalin.pl`.
  2. Rekord TXT od Google wpisz w panelu DirectAdmin (https://h110.seohost.pl:2222) → DNS Management.
- [ ] **Hotel Gromada**: poproś, żeby na stronie hotelu przy Restauracji ARKA podał Wasz telefon (+48 601 652 642) i e-mail oraz dodał link do arkakoszalin.pl. Teraz są tam dane hotelu.

## Po pierwszej publikacji

- [ ] W Profilu Firmy w Google dodaj adres strony `https://arkakoszalin.pl`.
- [ ] W Search Console zgłoś mapę witryny: `https://arkakoszalin.pl/sitemap-index.xml`.
- [ ] Sprawdź, czy adresy `http://arkakoszalin.pl` i `https://www.arkakoszalin.pl` przekierowują na `https://arkakoszalin.pl`.

## Na stałe

- Gdy zmieniają się godziny, telefon albo adres, zmień je na stronie (z Claude) **i** w Profilu Firmy w Google. W obu miejscach muszą być takie same.
