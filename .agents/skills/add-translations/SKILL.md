---
name: add-translations
description: Dodawanie języka lub tekstów UI
---
# Dodawanie języka lub tekstów UI

1. Porównaj nowe teksty z en.json. Uwzględnij etykiety dostępności i błędy.
2. Użyj pełnych zdań, nazwanych parametrów i odmiany liczby i18next. Nowy plik zarejestruj w src/i18n/index.ts.
3. Uruchom node --test scripts/locales.test.mjs. Sprawdź język zastępczy, długość tekstów i przepełnienie w obu motywach.
