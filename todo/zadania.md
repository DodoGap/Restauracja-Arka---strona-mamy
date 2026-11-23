# Zadania dla właściciela strony

Rzeczy, których Claude nie zrobi sam: dane od restauracji, konta w Google i ustalenia z mamą.
Pliki od restauracji (cenniki, menu, zdjęcia, logo) wrzucaj do katalogu [`input/`](../input/), a potem napisz Claude, co tam jest.
Claude odhacza zadania i dopisuje nowe. Stan na 23.11.2026.

## Pilne

- [x] **Hasło FTP w `.env`**: załatwione 23.11.2026 przez „Resetuj Hasło”, a strona jest opublikowana. Opis problemu zostawiam na wypadek powtórki. serwer FTP odrzuca hasło z `.env` („530 Login incorrect”), choć tym samym hasłem logujesz się do DirectAdmin. Po nocnej operacji na koncie (23.11, 00:27) hasło FTP rozjechało się z hasłem panelu, więc `npm run deploy` nie może opublikować zmian.
  1. W panelu klienta seohost (panel.seohost.pl → Serwery → srv128616) kliknij „Resetuj Hasło”. Nowe hasło obejmie DirectAdmin i FTP. Zamiast tego możesz w DirectAdmin otworzyć „Konta FTP” i ustawić hasło kontu srv128616.
  2. Wpisz nowe hasło w `.env` jako `FTP_HASLO='nowe hasło'` (w apostrofach). Nie wysyłaj hasła w czacie.
  3. Napisz Claude, że hasło jest poprawione. Claude raz sprawdzi logowanie i opublikuje zmiany.
  4. Jeśli to nie pomoże, napisz na Live Chat seohost: „FTP konta srv128616 na h110.seohost.pl zwraca 530 Login incorrect, a logowanie do DirectAdmin tym samym hasłem działa. Do 7.11 FTP działało”.

## Dane od mamy

Strona działa pod https://arkakoszalin.pl od 6.11.2026, na razie bez cenników pakietów i listy cateringu. W ich miejscu podstrony proszą o kontakt telefoniczny albo mailowy. Gdy dostaniesz poniższe dane, Claude dopisze je na stronę.

- [x] **Godziny otwarcia**: codziennie 14:00–21:00 (od Ciebie, 7.11.2026). Jeśli się zmienią, napisz Claude i popraw je też w Profilu Firmy w Google.
- [x] **Menu**: karta „ARKA MENU.pdf” (23.11.2026) jest na stronie w trzech językach. Każda kategoria ma cenę „od …” (np. „Zupy od 15 zł”, 23.11.2026), a przy menu jest informacja, że ceny poszczególnych dań są w restauracji i przez telefon. Gdy zmienią się ceny „od”, napisz Claude nowe. Jeśli zechcecie pokazać ceny wszystkich dań, wyślij Claude cennik (np. zdjęcie karty z cenami). Gdy zmieni się karta, wyślij nową.
- [x] **Krótki opis restauracji** na stronie głównej: na start tekst oparty na wizytówce (6.11.2026). Jeśli mama chce napisać coś o kuchni i charakterze lokalu, wyślij Claude 2–3 zdania.
- [ ] **Oferta i cennik pakietów** dla każdej z czterech ofert: wesela, bankiety, imprezy okolicznościowe, eventy firmowe. Dla każdej oferty potrzebna jest krótka lista tego, co obejmuje (np. menu, dekoracje, napoje), a dla każdego pakietu nazwa, cena (za osobę czy za całość) i to, co zawiera.
- [ ] **Catering i dania na wynos**: jak zamówić, odbiór czy dowóz, z jakim wyprzedzeniem, lista pozycji z cenami.
- [x] **Pierwsza aktualność**: relacja z listopadowego przyjęcia w bieli i złocie (23.11.2026). Gdy będzie o czym napisać (np. menu świąteczne albo kolejne przyjęcie), wyślij Claude treść albo zdjęcia z krótką informacją, co to było i co przygotowała ARKA.
- [ ] **Fakty o salach i restauracji** do dłuższych opisów podstron, bo pomagają w wynikach na hasła typu „sala weselna Koszalin”: ile jest sal i ile osób mieszczą, czy jest parking, czy goście przyjęć mogą nocować w hotelu i jaka to kuchnia.
- [x] **Logo w wersji wektorowej**: „LOGO ARKA RESTAURANT.pdf” (23.11.2026). Z niego są teraz logo na stronie i ikonki. Jeśli istnieje też wersja biała (do ciemnego tła), też się przyda.
- [ ] (nieobowiązkowe) **Wersja niemiecka**: strona ma ją od 23.11.2026. Nazwy dań pochodzą z niemieckiej części karty menu, a resztę przetłumaczył Claude. Jeśli znacie kogoś, kto dobrze zna niemiecki, poproś o przejrzenie https://arkakoszalin.pl/de/ i wyślij Claude uwagi.
- [ ] **Akceptacja wyglądu strony** albo wytyczne mamy, co zmienić. Strona jest już pod https://arkakoszalin.pl, więc mama może ją obejrzeć na swoim telefonie.
- [ ] (nieobowiązkowe) Więcej zdjęć i filmów: sale, dania, przyjęcia. Tylko takie, do których restauracja ma prawa. Jeśli głównym tematem zdjęcia jest rozpoznawalna osoba (np. DJ albo gość), potrzebna jest jej zgoda na publikację. 20.11.2026 przyszły zdjęcia przyjęcia ze złotą zastawą. 4 z nich są w galerii (sekcja „Listopad 2026”) i w pierwszej aktualności (23.11.2026). Nadal nie ma zdjęć dań z karty restauracji.

## Google: wizytówka i pozycjonowanie

- [ ] **Profil Firmy w Google** (business.google.com), na tym samym koncie Google co Search Console:
  1. Kliknij „Zarządzaj teraz” (albo „Rozpocznij”) i wpisz nazwę **Restauracja ARKA**, bez dopisków typu „Koszalin”.
  2. Jeśli Google podpowie istniejący wpis Restauracji ARKA w Koszalinie, wybierz go i przejmij, zamiast zakładać nowy. Nie wybieraj wpisu hotelu („Hotel Gromada Arka”). Jeśli podpowiedzi nie ma, utwórz nową firmę o tej nazwie.
  3. Rodzaj firmy: lokal, do którego przychodzą klienci (nie sklep internetowy ani firma, która dojeżdża do klientów).
  4. Kategoria główna: **Restauracja**. Kategorie dodatkowe dodasz po weryfikacji (punkt niżej).
  5. Adres: **ul. Zwycięstwa 20-24, 75-035 Koszalin**. Jeśli Google zapyta, czy to któraś z firm pod tym adresem (np. hotel), odpowiedz, że nie. Pinezkę ustaw na wejściu do restauracji.
  6. Pytanie o obsługę klientów poza lokalem (np. dowóz): na razie „Nie”. Zmienisz to, gdy będzie wiadomo, czy catering dowozi.
  7. Telefon: **+48 601 652 642**, strona: **https://arkakoszalin.pl**.
  8. Potwierdź firmę metodą, którą zaproponuje Google: SMS, telefon, e-mail, pocztówka albo nagranie wideo. Nagranie robi się w restauracji jednym ujęciem, bez montażu: szyld albo wejście z otoczeniem, wnętrze i coś, co pokazuje, że prowadzicie lokal (np. zaplecze, kasa albo otwieranie drzwi kluczem).
- [ ] Po weryfikacji profilu ustaw go pod hasła „wesela koszalin”, „imprezy okolicznościowe koszalin” i „catering koszalin”. Na mapie nad wynikami Google pokazuje wizytówki firm z pasującymi kategoriami, usługami i opiniami, a nie samą stronę:
  - **Kategorie dodatkowe** (Edytuj profil → Kategoria firmy → Dodaj kolejną kategorię): wpisz po kolei „sala weselna”, „sala bankietowa”, „catering” i „sala na imprezy” i z podpowiedzi Google wybierz te, które najlepiej pasują. Google podpowiada tylko własne nazwy kategorii, więc wybierz z listy, a nie wpisuj własnych. Kategorią główną zostaje „Restauracja”.
  - **Usługi** (Edytuj usługi): dodaj „Wesela”, „Imprezy okolicznościowe”, „Bankiety”, „Eventy firmowe” i „Catering”. Przy każdej usłudze wpisz krótki opis, np. „Przyjęcia weselne w salach Restauracji ARKA w Hotelu Gromada w Koszalinie”.
  - **Godziny**, te same co na stronie: codziennie 14:00–21:00.
  - **Zdjęcia**: logo, sale, nakryte stoły i słodki bufet. Wszystkie są w `photos_videos/`, a do profilu dodawaj wersje z galerii strony (np. wyprostowane zdjęcie sali). Pierwsze zdjęcie powinno pokazywać salę, a nie logo.
  - **Linki**: strona `https://arkakoszalin.pl`, menu `https://arkakoszalin.pl/menu/`.
  - **Opis**:
    > Restauracja ARKA działa w Hotelu Gromada w Koszalinie. Prowadzimy restaurację na co dzień, organizujemy wesela, imprezy okolicznościowe, bankiety i eventy firmowe w jasnych salach, a także przygotowujemy catering i dania na wynos. Na przyjęcia przygotowujemy dania z naszej kuchni z obsługą kelnerską, słodki bufet, kawę i herbatę oraz nakrycie i dekorację stołów. Zadbamy o wyjątkową atmosferę i niezapomniane wspomnienia z każdej uroczystości.
  - **Opinie**: po każdym weselu i przyjęciu poproś gości o opinię linkiem z profilu („Poproś o opinie”). Na mapę najmocniej wpływa liczba świeżych opinii, a w ich treści same pojawiają się słowa „wesele” czy „catering”. Nic nie dawaj w zamian za opinię i nie dopisuj opinii sam.
  - **Posty** (Dodaj aktualizację): wstawiaj w profilu to samo, co w Aktualnościach na stronie, np. relację z przyjęcia ze zdjęciami.
- [ ] Po najbliższej publikacji, w Search Console („Sprawdź dowolny URL” → „Poproś o zindeksowanie”), zgłoś: `https://arkakoszalin.pl/wesela/`, `https://arkakoszalin.pl/imprezy-okolicznosciowe/` i `https://arkakoszalin.pl/catering/`. Google szybciej zobaczy wtedy nowe nagłówki „… w Koszalinie”.
- [ ] Wyślij Claude link do profilu w Mapach Google. Podepnie go pod przycisk „Wyznacz trasę” na stronie.
- [x] **Google Search Console** (search.google.com/search-console), zrobione 7.11.2026:
  1. Kliknij „Dodaj usługę” i wybierz typ „Prefiks URL”. Wpisz `https://arkakoszalin.pl/` i kliknij „Dalej”.
  2. Przy metodzie „Plik HTML” pobierz plik. Jego nazwa zaczyna się od `google` i kończy na `.html`. Nie zamykaj okna Search Console.
  3. Wrzuć pobrany plik do `input/` i napisz Claude. Claude wgra go na serwer i sprawdzi, czy się otwiera. Zrobione 7.11.2026: plik `googlef154d1518d3f628f.html` jest na serwerze.
  4. Wróć do okna Search Console i kliknij „Zweryfikuj”. Zrobione 7.11.2026.
  5. W menu po lewej wybierz „Mapy witryn”, wpisz `sitemap-index.xml` i kliknij „Prześlij”. Zrobione 7.11.2026 (stan: Sukces).
  6. W polu wyszukiwania na górze („Sprawdź dowolny URL…”) wpisz `https://arkakoszalin.pl/`, a po sprawdzeniu kliknij „Poproś o zindeksowanie”. Dzięki temu Google szybciej doda stronę do wyników. Zrobione 7.11.2026 dla strony głównej.
- [ ] **Hotel Gromada**: poproś, żeby na stronie hotelu przy Restauracji ARKA podał Wasz telefon (+48 601 652 642) i e-mail oraz dodał link do arkakoszalin.pl. Teraz są tam dane hotelu.
- [ ] **Opinie w Google**: po weryfikacji profilu proś zadowolonych gości o opinię. Link do wystawienia opinii znajdziesz w profilu („Poproś o opinie”). Możesz go wydrukować jako kod QR przy kasie albo wysłać gościom po przyjęciu. Nie dawaj nic w zamian za opinię i nie wpisuj opinii sam, bo Google je usuwa i może zawiesić profil. Odpowiadaj na opinie, także na krytyczne.
- [ ] **Wpisy w innych serwisach**: Facebook i Instagram restauracji (jeśli są), Panorama Firm, pkt.pl, TripAdvisor i portale ślubne z bazą sal weselnych. W każdym wpisie podaj link do `https://arkakoszalin.pl` oraz tę samą nazwę, adres i telefon co na stronie. Linki do tych profili wyślij Claude, a dopisze je do danych strukturalnych strony.
- [ ] (nieobowiązkowe) **Bing Webmaster Tools** (bing.com/webmasters): zaloguj się i zaimportuj stronę z Google Search Console. Z wyników Binga korzysta m.in. DuckDuckGo.

## Po pierwszej publikacji (strona działa od 6.11.2026)

- [ ] Około 14.11.2026 sprawdź w Search Console, ile stron Google już zaindeksował (punkt A w sekcji „Jak sprawdzać pozycjonowanie” na końcu pliku).
- [x] Adresy `http://arkakoszalin.pl` i `https://www.arkakoszalin.pl` przekierowują na `https://arkakoszalin.pl` (Claude sprawdził 6.11.2026).

## Sylwester 2026/2027

- [ ] Gdy skończą się miejsca albo zmieni się cena lub program, napisz Claude. Teraz strona główna pisze „zapisy trwają”, a Google dostaje informację, że bilety są dostępne. Po 31.12.2026 reklama zniknie ze strony sama.
- [ ] (nieobowiązkowe) Gdy założysz Profil Firmy w Google, dodaj w nim post o Sylwestrze (Dodaj aktualizację → Wydarzenie) z tymi samymi danymi co na stronie.

## Na stałe

- Gdy zmieniają się godziny, telefon albo adres, zmień je na stronie (z Claude) **i** w Profilu Firmy w Google. W obu miejscach muszą być takie same.
- Raz w miesiącu sprawdź wyniki według punktów B i C z sekcji „Jak sprawdzać pozycjonowanie” poniżej, a po założeniu Profilu Firmy także według punktu D.
- Co jakiś czas wysyłaj Claude krótką aktualność, np. menu świąteczne, walentynki, przyjęcia komunijne albo Dzień Matki. Nowe treści i sezonowe hasła pomagają w wynikach wyszukiwania.

## Jak sprawdzać pozycjonowanie

### A. Czy strony są w Google (Search Console → Strony)

1. Otwórz https://search.google.com/search-console. W lewym górnym rogu musi być wybrana usługa `https://arkakoszalin.pl/`.
2. W menu po lewej, w grupie „Indeksowanie”, kliknij „Strony”.
3. Na górze są dwa kafelki: „Zindeksowane” i „Niezindeksowane”. Liczba przy „Zindeksowane” to strony, które są w Google. Docelowo będzie ich około 18 (polskie i angielskie podstrony).
4. Pod wykresem jest tabela „Dlaczego strony nie są indeksowane”. Powody „Strona zawiera przekierowanie” (adresy z http i www) i „Nie znaleziono (404)” są w porządku. W pierwszych tygodniach normalne jest też „Strona wykryta – obecnie nie zindeksowana”. Każdy inny powód wyślij Claude jako zrzut ekranu.

### B. Na jakie hasła strona się pokazuje (Search Console → Skuteczność)

1. W menu po lewej kliknij „Skuteczność”.
2. Na górze zostaw zakres dat „3 miesiące”.
3. Kliknij kafelki „Średni CTR” i „Średnia pozycja”, żeby były kolorowe tak jak „Łączna liczba kliknięć” i „Łączna liczba wyświetleń”. Tabela pokaże wtedy wszystkie cztery wartości.
4. Pod wykresem, w zakładce „Zapytania”, jest lista haseł, po których strona pojawiła się w Google. Sprawdź, czy są tam hasła z nazwą (np. „restauracja arka koszalin”) i jaką mają pozycję.
5. W zakładce „Strony” widać, które podstrony Google pokazuje najczęściej.
6. Żeby porównać z poprzednim okresem, kliknij zakres dat, wybierz „Porównaj” i np. „Ostatnie 28 dni z poprzednim okresem”.
7. Żeby wysłać dane Claude, kliknij „Eksportuj” w prawym górnym rogu i pobierz plik CSV, a potem wrzuć go do `input/`.

Jak czytać liczby: wyświetlenia to liczba pokazań strony w wynikach, a kliknięcia to liczba wejść. Pozycja 1–3 to czołówka, 4–10 to reszta pierwszej strony wyników, a powyżej 10 to dalsze strony. Na początku liczby są małe. Ważne, żeby rosły z miesiąca na miesiąc.

### C. Szybki test w wyszukiwarce

1. Otwórz okno incognito (w Chrome: Ctrl+Shift+N), żeby wyniki nie zależały od Twojej historii.
2. Na google.pl wpisz `site:arkakoszalin.pl`. Zobaczysz strony, które Google już ma. Brak wyników oznacza, że jeszcze ich nie zaindeksował.
3. Wpisz „restauracja arka koszalin”. Sprawdź, na którym miejscu jest arkakoszalin.pl i czy obok pojawia się wizytówka z mapą (po założeniu Profilu Firmy). Google bierze pod uwagę lokalizację, więc w Koszalinie kolejność może być trochę inna.

### D. Profil Firmy w Google (po założeniu)

1. Zaloguj się na konto Google, na którym jest profil, i wejdź na business.google.com albo wpisz w Google „Restauracja ARKA”.
2. W panelu profilu kliknij „Skuteczność”. Zobaczysz, ile osób zobaczyło wizytówkę, kliknęło „Witryna”, zadzwoniło albo wyznaczyło trasę, oraz po jakich hasłach ją znalazło.
