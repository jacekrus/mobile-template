# Luma · React Native i Expo

Szablon dla Androida i iOS. Firebase Authentication obsługuje Google oraz e-mail i hasło. Spring przechowuje profil i uprawnienia. Modele API aktualizujemy ręcznie. Obie metody logowania wymagają natywnego klienta developerskiego. Expo Go nie zawiera modułów React Native Firebase.

## Pierwsze uruchomienie na Windows

1. Przygotuj Node 24.12+, JDK 25 do backendu, JDK 17 lub 21 do Androida, Docker Desktop i emulator z Google Play. Po pobraniu projektu uruchom `npm ci`. Skrypty PowerShell preferują lokalny Node z .tools, jeśli istnieje.
   Skrypt Androida szuka JDK 17 lub 21 w ANDROID_JAVA_HOME, JAVA_HOME, PATH oraz Android Studio. Jeśli w wybranym JDK brakuje cacerts, Gradle korzysta z magazynu certyfikatów JDK z PATH.
2. Przejdź przez [konfigurację Firebase](docs/development/firebase.md). Domyślny pakiet to com.example.luma. Ustaw ANDROID_PACKAGE w .env zgodnie z package_name z google-services.json. Dopasuj też appId Maestro.
3. Uruchom w katalogu backendu `template` skrypt `.\scripts\dev-start.ps1`. Pierwszy start zastosuje migrację V3. Przed aktualizacją zrób kopię wartościowych danych i przeczytaj docs/modules/auth.md w backendzie. Sprawdź [health](http://127.0.0.1:8080/actuator/health).
4. W osobnym terminalu w katalogu frontend-template uruchom `.\scripts\android-dev.ps1`. Po zmianie plików Firebase lub konfiguracji natywnej powtórz ten krok. Gdy klient jest już zainstalowany, do uruchomienia samego Metro wystarczy `.\scripts\dev-start.ps1` i klawisz **a**.
5. Wybierz **New here? Create an account**, potwierdź adres linkiem z wiadomości, wróć do aplikacji i wybierz **I verified my email**. Sprawdź ekran powitania, wylogowanie i ponowne logowanie. Google można połączyć po zalogowaniu kontem z tym samym adresem.

Do kontroli ręcznych w PowerShell na komputerze z lokalnym Node wczytaj `. .\scripts\node-env.ps1`. Zatrzymaj Metro i backend przez Ctrl+C. W katalogu backendu `docker compose stop` zatrzymuje bazę.

## macOS / Linux

W katalogu backendu uruchom `sh scripts/dev-start.sh`. W tym projekcie wykonaj `npm ci`, skonfiguruj Firebase i ustaw APP_VARIANT=development. Zbuduj klienta przez `npm run android` lub na macOS z Xcode `npm run ios`. Potem `sh scripts/dev-start.sh` uruchamia samo Metro.

## Adresy i środowiska

Android Emulator używa 10.0.2.2:8080, symulator iOS 127.0.0.1:8080. Dla fizycznego Androida przez USB wykonaj `adb reverse tcp:8080 tcp:8080` i wpisz w .env `EXPO_PUBLIC_API_URL=http://127.0.0.1:8080/api/v1`. Profil local Springa nasłuchuje na pętli zwrotnej. Dla produkcji wymagany jest adres HTTPS kończący się /api/v1 oraz osobny projekt Firebase. Nie umieszczaj sekretów w EXPO_PUBLIC.

## Kontrole

| Polecenie | Zakres |
| --- | --- |
| `npm run verify` | TypeScript, ESLint, Jest, słowniki, Prettier |
| `npm run format` | formatowanie aplikacji i skryptów |
| `npx expo export --platform android --platform ios` | pakiety JS i zasoby |
| `maestro test -e TEST_EMAIL=... -e TEST_PASSWORD=... .maestro/login.yaml` | zweryfikowane konto Firebase, zainstalowana aplikacja debug com.example.luma, uruchomione Metro i API |

## Rozwój

[Architektura](ARCHITECTURE.md) · [AGENTS.md](AGENTS.md) · [Nowy projekt](docs/development/starting-a-new-project.md) · [Wygląd](DESIGN.md) · [Ruch](ANIMATIONS.md) · [Skille](docs/development/skills.md) · [Sesja](docs/modules/auth.md)
