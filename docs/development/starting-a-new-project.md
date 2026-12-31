# Adaptacja

1. Skopiuj pliki wraz z .agents i .github. Pomiń .tools, node_modules, .expo, dist, lokalne .env, google-services.json, GoogleService-Info.plist oraz wygenerowane projekty android i ios.
2. Zmień nazwę pakietu npm, slug, schemat URI, identyfikatory aplikacji, appId Maestro i teksty marki w en.json. Odśwież lockfile przez npm install --package-lock-only.
3. Ustal paletę, ikonę, ekran startowy, wymagania dostępności i języki. Nowy język dodaj jako plik obok en.json i zarejestruj w src/i18n/index.ts. Uruchom test słowników.
4. Podłącz własną tożsamość i API przed dystrybucją. Skonfiguruj projekt Firebase dla każdego środowiska i sprawdź integrację zgodnie z firebase.md. Zdefiniuj oddzielne środowiska oraz identyfikatory kompilacji. Sprawdź konfigurację transportu release.
5. Dodaj moduł w src/features i trasę w app. Zaktualizuj dokumentację, testy oraz scenariusz Maestro. Uruchom kontrole z README, przetestuj oba systemy na urządzeniach. Zapisz decyzje i wyniki.

