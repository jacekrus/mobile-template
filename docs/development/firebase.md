# Konfiguracja Firebase Authentication

## Ustawienia wspólne

1. W [Firebase Console](https://console.firebase.google.com/) wybierz projekt dla aplikacji i backendu. W **Authentication → Sign-in method** włącz **Email/Password** i zapisz. Opcję Email link pozostaw wyłączoną. Włącz też **Google** i ustaw adres wsparcia.
2. W **Authentication → Settings → Password policy** ustaw wymuszanie polityki przy tworzeniu kont, minimum 12 i maksimum 128 znaków. Formularz rejestracji sprawdza te długości. Włącz ochronę przed ujawnianiem istniejących adresów. Zachowaj jedno konto na adres e-mail.
3. W **Authentication → Templates** sprawdź wiadomości **Email address verification** i **Password reset**. Domyślna strona obsługi akcji Firebase wystarcza. Potwierdzenie adresu i zmiana hasła odbywają się w przeglądarce. Nie trzeba ustawiać deep linków.
4. W backendowym .env ustaw FIREBASE_PROJECT_ID z **Project settings → General**. Użyj identyfikatora projektu wspólnego z aplikacją. Po zmianie uruchom ponownie Spring. Backend pobiera publiczne klucze Google i nie potrzebuje prywatnych kluczy.

## Android i Windows

1. Upewnij się, że masz emulator z usługami Google Play. Do testów Google zaloguj konto testowe na urządzeniu.
2. W **Project settings → General → Your apps → Add app → Android** wpisz domyślny pakiet `com.example.luma`. Jeśli korzystasz z aplikacji już zarejestrowanej pod inną nazwą pakietu, w pliku `frontend-template/.env` ustaw `ANDROID_PACKAGE` zgodnie z wartością `package_name` w google-services.json. Nazwa wyświetlana może pozostać bez zmian. Nie edytuj pobranego pliku JSON.
3. W ustawieniach aplikacji dodaj odciski certyfikatu debug. Poniższe wartości odczytano z android/app/debug.keystore wygenerowanego dla tego projektu i SDK 56.

```text
SHA-1    5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25
SHA-256  FA:C6:17:45:DC:09:03:78:6F:B9:ED:E6:2A:96:2B:39:9F:73:48:F0:BB:6F:89:9B:83:32:66:75:91:03:3B:9C
```

Po wygenerowaniu własnego katalogu android porównaj je z wynikiem `keytool -list -v -keystore android/app/debug.keystore -alias androiddebugkey -storepass android`. Przy innym kluczu użyj jego odcisków. W produkcji skonfiguruj osobne odciski dla rzeczywistego klucza podpisującego, w tym Google Play App Signing. Nie publikuj kompilacji debug.

4. Pobierz **google-services.json** po skonfigurowaniu Google i certyfikatu. Zapisz plik w katalogu głównym frontend-template, obok package.json. Nie pobieraj prywatnego klucza Firebase Admin. Nie kopiuj pliku do repozytorium backendu.
5. Expo odczyta identyfikator klienta OAuth typu Web z oauth_client o client_type równym 3. Jeżeli go brakuje, pobierz aktualny plik ponownie. Alternatywnie ustaw w .env `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=...apps.googleusercontent.com` na wartość **Web client ID** z ustawień Google w Firebase Authentication. Nie używaj Android client ID ani client secret.
6. W Android Studio otwórz **Tools → SDK Manager**. W **SDK Platforms** doinstaluj Android 16 (API 36). W **SDK Tools → Show Package Details** sprawdź Android SDK Build-Tools 36.0.0, NDK (Side by side) 27.1.12297006, CMake 3.22.1, Platform-Tools i Command-line Tools. Jeżeli nie widzisz API 36, zaktualizuj Android Studio. Emulator może mieć wcześniejszy system z aktualnymi usługami Google Play. W razie problemów wybierz obraz Google Play x86_64 i zaloguj konto testowe.
7. Uruchom backend przez jego dev-start.ps1. W frontend-template uruchom `.\scripts\android-dev.ps1`. Wtyczka plugins/withKotlin.js oraz expo-build-properties ustawiają wersję Kotlina zgodną z Firebase Auth i kompilatorem Pika w Expo SDK 56. Zmieniając wersję Expo, sprawdź ponownie kompilację.

## iOS

W tym samym projekcie dodaj aplikację o bundle ID z app.config.js. Umieść GoogleService-Info.plist obok package.json i ustaw EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID dla Google. Zbuduj na macOS z Xcode. Przy budowaniu obu platform potrzebne są oba pliki.

## Scenariusze ręczne

- Załóż konto, sprawdź ekran potwierdzenia, ponowną wysyłkę wiadomości i blokadę przed weryfikacją. Otwórz link, wróć do aplikacji i wybierz **I verified my email**. Uruchom ponownie aplikację. Profil powinien być ten sam.
- Po wylogowaniu użyj **Forgot password?**. Ustaw nowe hasło w przeglądarce, zaloguj się i sprawdź profil.
- Połącz Google przez **Link Google account**, używając tego samego adresu. Wyloguj się i wybierz **Continue with Google**. Sprawdź to samo UID w Firebase i UUID w API.
- Brak przycisku Google oznacza zwykle brak konfiguracji dla platformy, brak Web client ID lub tryb emulatora Firebase. Przy DEVELOPER_ERROR sprawdź zgodność pakietu, odcisku SHA-1, projektu i identyfikatora klienta OAuth.

## Opcjonalny lokalny emulator Firebase Auth

Jest niezależny od emulatora urządzenia Android. Przy zwykłych testach Firebase w chmurze pomiń tę sekcję.

1. Użyj odrębnego urządzenia testowego lub wyloguj się przed zmianą środowiska. W frontend-template uruchom `npx firebase-tools emulators:start --only auth --project demo-luma`. Używaj tylko sztucznych danych. Emulator wypisuje jednorazowe linki w terminalu.
2. W backendzie włącz profile local,auth-emulator zgodnie z docs/development/local-setup.md. Serwer odczytuje testowe konta z portu 9099 i używa osobnego schematu.
3. W mobilnym .env wpisz EXPO_PUBLIC_USE_AUTH_EMULATOR=true. Uruchom ponownie Metro i klienta developerskiego. Google jest w tym trybie ukryte. Po testach wyloguj się, wyłącz flagę, zakończ procesy i uruchom ponownie aplikację i zwykły backend.

[Hasła](https://firebase.google.com/docs/auth/android/password-auth) · [Google](https://firebase.google.com/docs/auth/android/google-signin) · [Zarządzanie użytkownikami](https://firebase.google.com/docs/auth/android/manage-users) · [Emulator](https://firebase.google.com/docs/emulator-suite/connect_auth)
