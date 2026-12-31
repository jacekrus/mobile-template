# Architektura

Expo Router montuje wspólny QueryClient i chronione trasy w app/_layout.tsx. Stan gotowości oddziela odtworzenie sesji Firebase i synchronizację profilu od wyboru ekranu. Po zmianie sesji router usuwa niedostępną trasę z historii. Przycisk Wstecz nie przywraca formularza z hasłem.

| Obszar | Odpowiedzialność |
| --- | --- |
| app | trasy i globalni dostawcy kontekstu |
| src/features | formularze, logika i widoki poszczególnych funkcji |
| src/api | HTTP, walidacja odpowiedzi i ręczne modele z kontraktu Spring |
| src/components/ui | współdzielone kontrolki i ilustracja SVG |
| src/theme, src/animations, src/i18n | motywy, ruch i teksty |
| scripts | narzędzia developerskie poza pakietem aplikacji |

Zustand przechowuje stan sesji i preferencję motywu. TanStack Query zarządza mutacją logowania, dane formularza należą do React Hook Form. Zod sprawdza poprawność danych wejściowych i struktury odpowiedzi. Przy kolejnych funkcjach trzymaj dane serwera w Query, zwalniaj je po wylogowaniu i nie duplikuj ich w Zustand.

[Sesja i granice zaufania](docs/modules/auth.md) · [Decyzje](docs/decisions/ADR-003-firebase-auth.md)

