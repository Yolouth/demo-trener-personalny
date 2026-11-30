# KINETIK — Trening Personalny | część 2

Kompletny projekt demonstracyjny fikcyjnej marki treningowej: trzy publiczne podstrony i panel właściciela. Interfejs po polsku, ciemna stylistyka sportowa, czerwony akcent, układ responsywny. Astro 5, React 19, TypeScript, Tailwind CSS 4 i Lucide.

## Uruchomienie

1. Rozpakuj archiwum i otwórz katalog `kinetik` w terminalu. Zalecany Node.js 22 LTS (oraz npm).
2. Zainstaluj zależności i uruchom serwer:

```bash
npm install
npm run dev
```

Otwórz `http://localhost:4321`. Dostępne adresy:

- `/` — strona główna, porównanie zdjęć przed/po, oferta i metoda współpracy.
- `/rezerwacja` — wybór pakietu, dnia, godziny, zapis rezerwacji.
- `/kontakt` — dane studia, mapa, godziny i lokalny formularz zapytania.
- `/admin` — panel właściciela, pięć zakładek zarządzania.

```bash
npm run check    # kontrola typów Astro/TypeScript
npm test         # testy logiki magazynu
npm run build    # kompilacja produkcyjna
npm run preview  # podgląd kompilacji
```

## Logowanie demonstracyjne

Wejdź na `http://localhost:4321/admin`. Hasło: **trener123**. Możesz też kliknąć **Szybkie logowanie demo**. Sesja jest zapisywana w `sessionStorage`; **Wyloguj się** usuwa ją. Przycisk **Zobacz stronę na żywo** otwiera publiczną stronę w nowej karcie. **Przywróć dane demo** po potwierdzeniu zastępuje cały lokalny magazyn danymi przykładowymi (usuwa także nowe rezerwacje, klientów, plany, pomiary i zapytania). Nie wykonuj resetu, jeżeli chcesz zachować demonstracyjne zmiany.

**Ważne:** logowanie jest wyłącznie imitacją interfejsu uwierzytelniania, nie ochroną serwerową. Hasło i dane są dostępne w kodzie/przeglądarce. Nie wprowadzaj prawdziwych danych kontaktowych, informacji zdrowotnych, zdjęć podopiecznych ani innych danych osobowych.

## Scenariusz demonstracji — od strony do CRM

### 1. Suwak przed i po

Na stronie głównej przejdź do sekcji „Przemiany przed i po”. Przeciągnij czerwony uchwyt myszą lub palcem; można także ustawić fokus na suwaku i użyć strzałek klawiatury. Sprawdź filtry „Redukcja”, „Budowa masy” i „Rekompozycja”. W panelu wybierz „Przemiany przed i po”, edytuj statystykę, kategorię lub opis, zapisz i przełącz się do publicznej karty. Zmiana powinna pojawić się bez odświeżania. Możesz też dodać lub usunąć przemianę. Zdjęcia domyślne są ilustracyjne, nie dokumentują faktycznych efektów, a wyniki i cytaty są fikcyjne.

### 2. Rezerwacja i zwolnienie terminu

1. Na stronie głównej wybierz „Pakiet 4 treningów” i sprawdź, czy został wstępnie zaznaczony na `/rezerwacja`.
2. Wybierz wolny dzień z najbliższych 14 dni i godzinę. Wpisz fikcyjne dane, np. Jan Testowy, +48 000 000 123, jan@example.invalid, „Nauka techniki i budowa siły”. Potwierdź termin i zapisz kod `KIN-…`.
3. W drugiej karcie otwórz `/admin` → „Rezerwacje”. Wyszukaj kod. Rezerwacja powinna mieć status „Potwierdzona”, a wybrana godzina być zajęta na publicznej stronie.
4. Kliknij „Przenieś do podopiecznych”. Powstanie profil z danymi z rezerwacji, celem i pakietem (w przypadku konsultacji pakiet pozostaje do ustalenia). Waga i pomiary nie są zgadywane — uzupełnij je ręcznie. Kolejny transfer tej samej osoby otworzy istniejący profil zamiast tworzyć duplikat.
5. Wróć do rezerwacji, kliknij „Anuluj” i potwierdź. Godzina powinna znów być dostępna, jeśli jeszcze nie minęła i dzień nadal jest dniem pracy. Anulowanie nie usuwa profilu podopiecznego.

Rezerwacje z publicznej strony są od razu potwierdzone w demonstracji. Dodatkowo zasiano cztery rezerwacje przykładowe, m.in. oczekującą (można ją potwierdzić) i zakończoną. Oczekujące, potwierdzone i zakończone zajmują termin; anulowane go zwalniają. KPI „Szacowany przychód” sumuje zapisane ceny rezerwacji potwierdzonych i zakończonych, a nie rzeczywiste płatności. Zmiana cennika nie zmienia historycznej ceny rezerwacji.

### 3. Podopieczni — priorytetowa funkcja panelu

Cztery fikcyjne profile: Michał Kowalski, Aleksandra Wiśniewska, Jakub Nowak i Natalia Mazur. Na liście możesz szukać po nazwisku, telefonie lub adresie e-mail, filtrować według statusu i celu oraz dodawać nowych podopiecznych.

- **Edytuj dane:** pakiet, status, cel, waga początkowa, aktualna i docelowa; opcjonalne wartości początkowe obwodów. W przypadku nowego klienta wprowadź trzy wartości wagowe; po transferze rezerwacji brakujące dane można uzupełnić później.
- **Plan treningowy:** dodaj „Trening A”, „Trening B” albo dowolną jednostkę; w każdej dodaj ćwiczenia, serie i powtórzenia. Wpisz kalorie, białko, węglowodany, tłuszcze oraz wytyczne. Kliknij „Zapisz zmiany w planie”; pojawi się czas ostatniej aktualizacji. Niezapisane szkice nie są trwałe — przed opuszczeniem profilu zapisz zmiany.
- **Korekty i notatki:** dodawaj datowane wpisy, wybierz jedną z czterech kategorii, edytuj lub usuwaj wpisy. Historia jest uporządkowana od najnowszej daty.
- **Postępy i pomiary:** dodaj datę, wagę, obwód pasa, klatki lub bioder oraz wynik siłowy. Najnowszy pomiar aktualizuje wagę; pierwsze pomiary mogą uzupełnić brakujące wartości początkowe. Karty pokazują różnicę względem startu, a wykres pokazuje trend wagi. Możesz poprawić lub usunąć pomiar.

Wpisy, plany i pomiary są zapisywane lokalnie. Nie są prezentowane na publicznych podstronach.

### 4. Cennik i pakiety

Zmień cenę, tytuł, etykietę rozliczenia, opis, listę korzyści lub tekst przycisku. Przełącz „Najlepsze efekty” i niezależnie widoczność na stronie głównej oraz w rezerwacji. Zapisz, przełącz kartę i sprawdź efekt. Jeżeli pakiet jest widoczny na stronie głównej, lecz wyłączony w rezerwacji, przycisk prowadzi do kontaktu. Możesz dodać kolejne pakiety. Konsultacja jest domyślnie widoczna wyłącznie w rezerwacji.

### 5. Ustawienia strony i grafik

Zmień imię i biografię trenera, nazwę studia, miasto, adres, telefon, numer lub link WhatsApp i e-mail. Po zapisaniu strona kontaktowa, stopka i profil trenera odczytają nowe wartości; mapa i link trasy zostaną wygenerowane z adresu. Wyłącz dzień tygodnia — nowe rezerwacje tego dnia staną się niedostępne, a tabela godzin się zmieni. Istniejące rezerwacje nie są automatycznie anulowane. Włącz komunikat u góry strony, wpisz polski tekst i zapisz.

## Architektura i persystencja

```text
src/data/studio.ts             typy i dane demonstracyjne
src/lib/storage.ts             wspólny magazyn, migracja i operacje
src/components/admin/Admin.tsx  logowanie i powłoka panelu
src/components/admin/Clients.tsx  CRM, plan, notatki i postępy
src/components/admin/Appointments.tsx  rezerwacje i transfer
src/components/admin/Content.tsx  przemiany i pakiety
src/components/admin/Settings.tsx  ustawienia i dni pracy
src/components/admin/UI.tsx      formularze, dialogi, walidacja
src/pages/admin.astro           osobna strona panelu
src/styles/admin.css            responsywny panel
src/components/Home.tsx         publiczny odczyt przemian i pakietów
src/components/Booking.tsx      publiczna rezerwacja
src/components/Contact.tsx      publiczne dane kontaktowe
src/components/Shared.tsx       stopka, nawigacja i ogłoszenie
tests/store.cjs                 testy logiki magazynu
```

Wszystkie moduły korzystają z `useStudio()`, `readStudio()` i `updateStudio()` na wspólnym kluczu `kinetik.studio.v1`:

- `packages`, `transformations`, `trainerProfile`, `studioInfo`, `appointments`, `clients`, `inquiries`.
- Część 1 przechowywała `studio.trainer` i `bookings`. Migracja zachowuje zapisane dane, przenosi je do nowych nazw i dodaje przykładowe rezerwacje bez konfliktów; jeżeli poprzednia lista klientów była pusta, uzupełnia ją czterema profilami demo. Zapis po migracji używa nowej struktury pod tym samym kluczem.
- `useSyncExternalStore` reaguje na zdarzenie `kinetik:studio-change` w tej samej karcie i zdarzenie `storage` w innych kartach tego samego źródła (ten sam protokół, host i port).
- Zdjęcia wczytane z pliku (JPG, PNG, WEBP, GIF do 1 MB na zdjęcie) są przechowywane jako URL danych w `localStorage`. Dla wielu zdjęć preferuj adresy HTTPS; pojemność przeglądarki jest ograniczona. Błąd zapisu jest sygnalizowany w formularzu.
- Rezerwacje używają strefy `Europe/Warsaw`. Dane demo mają daty względne wobec dnia uruchomienia, zapisane terminy pozostają stałe.

## Ograniczenia wersji demo

- Brak serwera, bazy danych, prawdziwego uwierzytelniania, płatności i wysyłki wiadomości. Rezerwacje są lokalne i nie synchronizują się między urządzeniami ani odrębnymi profilami przeglądarki. Nie ma gwarancji atomowej blokady przy jednoczesnym zapisie z wielu kart. Dane nie są bezpiecznym miejscem dla prawdziwego CRM.
- Mapa, czcionki i niektóre zdjęcia pochodzą z zewnętrznych usług. Do pełnego wyglądu potrzebny jest dostęp do internetu; fotografie mają lokalny element zastępczy. Dane kontaktowe i wyniki są przykładowe.
- Przed rzeczywistym wdrożeniem konieczny jest backend z autoryzacją, bezpiecznym przechowywaniem danych, obsługą zgód, kontrolą dostępu, kopią zapasową, atomowym rezerwowaniem terminów oraz osobnym dostępem publicznym do wyłącznie publicznych danych.
- Testy logiki magazynu wykonano w Node z symulowaną pamięcią przeglądarki. Pełne `npm install`, `astro check`, `astro build` i testy w przeglądarce nie były możliwe w środowisku tworzenia z powodu niedostępności rejestru npm (DNS EAI_AGAIN). Wykonaj je lokalnie przed prezentacją.
