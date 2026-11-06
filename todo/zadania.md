# Zadania dla właściciela strony

Rzeczy, których Claude nie zrobi sam: dane od restauracji, konta w Google i ustalenia z mamą.
Pliki od restauracji (cenniki, menu, zdjęcia, logo) wrzucaj do katalogu [`input/`](../input/), a potem napisz Claude, co tam jest.
Claude odhacza zadania i dopisuje nowe. Stan na 6.11.2026.

## Dane od mamy

Strona działa pod https://arkakoszalin.pl od 6.11.2026, na razie bez menu, cenników pakietów i listy cateringu. W ich miejscu podstrony proszą o kontakt telefoniczny albo mailowy. Gdy dostaniesz poniższe dane, Claude dopisze je na stronę.

- [x] **Godziny otwarcia**: poniedziałek–piątek 13:00–20:00, sobota i niedziela nieczynne (od Ciebie, 6.11.2026). Jeśli się zmienią, napisz Claude i popraw je też w Profilu Firmy w Google.
- [ ] **Menu z cenami**: kategorie (np. zupy, dania główne), nazwy dań, krótkie opisy (nieobowiązkowe) i ceny. Wystarczy zdjęcie albo PDF karty menu. Podstrona Menu pojawi się na stronie, gdy Claude je dopisze. Przyda się też 1–2 zdania wstępu do menu (nieobowiązkowe, Claude może zaproponować tekst do akceptacji).
- [x] **Krótki opis restauracji** na stronie głównej: na start tekst oparty na wizytówce (6.11.2026). Jeśli mama chce napisać coś o kuchni i charakterze lokalu, wyślij Claude 2–3 zdania.
- [ ] **Oferta i cennik pakietów** dla każdej z czterech ofert: wesela, bankiety, imprezy okolicznościowe, eventy firmowe. Dla każdej oferty potrzebna jest krótka lista tego, co obejmuje (np. menu, dekoracje, napoje), a dla każdego pakietu nazwa, cena (za osobę czy za całość) i to, co zawiera.
- [ ] **Catering i dania na wynos**: jak zamówić, odbiór czy dowóz, z jakim wyprzedzeniem, lista pozycji z cenami.
- [x] **Pierwsza aktualność**: pusty wpis usunięty na start (6.11.2026). Gdy będzie o czym napisać (np. menu świąteczne albo wydarzenie), wyślij Claude treść.
- [ ] **Logo w wersji wektorowej** (SVG, AI, EPS lub PDF), jeśli istnieje: kolorowe i białe, plus sam znak bez napisu.
- [ ] **Akceptacja wyglądu strony** albo wytyczne mamy, co zmienić. Strona jest już pod https://arkakoszalin.pl, więc mama może ją obejrzeć na swoim telefonie.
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
  - godziny, te same co na stronie: poniedziałek–piątek 13:00–20:00, sobota i niedziela zamknięte;
  - zdjęcia sal i logo;
  - link do menu (`https://arkakoszalin.pl/menu/`), ale dopiero wtedy, gdy menu pojawi się na stronie;
  - opis:
    > Restauracja ARKA działa w Hotelu Gromada w Koszalinie. Prowadzimy restaurację na co dzień, organizujemy wesela, bankiety, imprezy okolicznościowe i eventy firmowe, a także przygotowujemy catering i dania na wynos. Zadbamy o wyjątkową atmosferę i niezapomniane wspomnienia z każdej uroczystości.
- [ ] Wyślij Claude link do profilu w Mapach Google. Podepnie go pod przycisk „Wyznacz trasę” na stronie.
- [ ] **Google Search Console** (search.google.com/search-console):
  1. Dodaj usługę typu „Domena” dla `arkakoszalin.pl`.
  2. Rekord TXT od Google wpisz w panelu DirectAdmin (https://h110.seohost.pl:2222) → DNS Management.
- [ ] **Hotel Gromada**: poproś, żeby na stronie hotelu przy Restauracji ARKA podał Wasz telefon (+48 601 652 642) i e-mail oraz dodał link do arkakoszalin.pl. Teraz są tam dane hotelu.

## Po pierwszej publikacji (strona działa od 6.11.2026)

- [ ] W Profilu Firmy w Google dodaj adres strony `https://arkakoszalin.pl`.
- [ ] W Search Console zgłoś mapę witryny: `https://arkakoszalin.pl/sitemap-index.xml`.
- [x] Adresy `http://arkakoszalin.pl` i `https://www.arkakoszalin.pl` przekierowują na `https://arkakoszalin.pl` (Claude sprawdził 6.11.2026).

## Na stałe

- Gdy zmieniają się godziny, telefon albo adres, zmień je na stronie (z Claude) **i** w Profilu Firmy w Google. W obu miejscach muszą być takie same.
