---
name: integrate-rest-api
description: Połączenie aplikacji z API Spring
---
# Połączenie aplikacji z API Spring

1. Porównaj OpenAPI backendu i wymagane scope z kodem kontrolera. Sprawdź profil i adres hosta.
2. Umieść transport w src/api. Waliduj odpowiedź na granicy, obsłuż 401, 403, timeout. Nie loguj danych uwierzytelniających.
3. Testuj poprawne i niepoprawne odpowiedzi. Aktualizuj ręcznie typy, schematy Zod i testy w src/api zgodnie z kontraktem Spring. Żądania chronione wysyłaj przez src/api/authorized.ts.

