# ADR 003 · Firebase Authentication

Zastępuje ADR 002. Natywne SDK odpowiada za obie metody logowania, powiązanie Google, stan sesji, potwierdzenie e-maila i reset hasła. Aplikacja potrzebuje natywnego klienta także do testów logowania hasłem. Expo Go nie jest obsługiwane.

API otrzymuje Firebase ID token przy każdym chronionym żądaniu. Profil biznesowy i uprawnienia pozostają w PostgreSQL. Stare sesje wymagają ponownego logowania. Konta lokalne wymagają migracji zgodnie z instrukcją backendu.
