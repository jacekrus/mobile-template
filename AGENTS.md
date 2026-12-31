# Praca w repozytorium

Zacznij od README.md, kryteriów zadania i dokumentacji modułu. Przy zmianach wizualnych przeczytaj DESIGN.md i ANIMATIONS.md. Sprawdź aktualny kod, kryteria odbioru i testy. Dla istotnych zmian omów wpływ na API, przechowywanie danych i platformy, opisz decyzję w docs/decisions.

Pisz kod i teksty interfejsu po angielsku, dokumentację projektową po polsku. Dodaj teksty do src/i18n/locales/en.json, łącznie z walidacją i etykietami czytnika. Użyj tokenów motywu oraz komponentów w src/components/ui. Utrzymuj minimalne pliki tras w app i logikę w src/features. Po zmianie kontraktu ręcznie zaktualizuj typy i schematy Zod w src/api oraz testy. Do chronionych żądań używaj klienta authorized.ts.

Instrukcje powtarzalnych zadań są w .agents/skills. Zacznij od odpowiadającego zadaniu skilla projektowego. Dla ruchu na urządzeniach stosuj animate-expo. Zalecenia dotyczące DOM, CSS przeglądarki, Next.js i View Transition API mają zastosowanie wyłącznie w środowisku web. Zachowuj wzorce interakcji platformy. Nie dodawaj pakietów webowych do natywnych ekranów na podstawie przykładów ze skilli.

Uruchom npm run verify. Dla UI sprawdź mały ekran, oba motywy, powiększenie fontu, klawiaturę i ograniczony ruch. Przejrzyj diff i zaktualizuj dokumentację. Podaj wykonane testy oraz pominięte scenariusze. Nie umieszczaj tokenów, haseł ani danych osobowych w logach, zrzutach lub repozytorium. Commit, push, publikacja PR, merge i wdrożenie wymagają polecenia użytkownika.

