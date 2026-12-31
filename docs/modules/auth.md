# Sesja i granice zaufania

Firebase SDK przechowuje i odnawia sesję. src/api/firebase.ts inicjalizuje klienta. src/features/auth/firebase.ts obsługuje rejestrację, hasło, potwierdzanie adresu i reset. google.ts przekazuje poświadczenie Google do Firebase. Łączenie kont stosuje linkWithCredential na bieżącym koncie po sprawdzeniu zgodności e-maila.

app/_layout.tsx obserwuje zmiany przez onAuthStateChanged. Zustand w store.ts przechowuje stan ładowania, etap weryfikacji lub ponowienia oraz profil użytkownika. Przy braku potwierdzenia adresu aplikacja oferuje ponowną wysyłkę i sprawdzenie. Po potwierdzeniu wymusza odświeżenie tokenu. Dopiero synchronizacja profilu odblokowuje ekran główny. Wylogowanie usuwa lokalną sesję Firebase oraz dane Query. SecureStore jest używane przy starcie do usunięcia dawnego klucza sesji Spring.

src/api/authorized.ts pobiera ID token w SDK, dodaje Bearer i po 401 raz wymusza odświeżenie dla tego samego UID. POST /users/me/sync nie wysyła body. GET /users/me zwraca profil z bazy. Oba zwracają id (UUID), email, displayName, avatarUrl i emailVerified. Modele i Zod utrzymujemy ręcznie. Dostęp do profilu wymaga potwierdzonego adresu i aktywnego konta. Przy 409 konieczna jest kontrola istniejącego powiązania przez administratora.

[Konfiguracja i scenariusze testowe](../development/firebase.md)
