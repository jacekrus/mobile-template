# Kierunek wizualny Luma

Projektuj wokół jednej czynności. Na ekranie startowym uwagę prowadzą ilustracja krajobrazu, nagłówek, podpisane pola oraz przycisk. W widokach roboczych oszczędzaj miejsce na treść. Ilustracja jest elementem powitania i nie musi otwierać każdej listy.

## System

- Dobieraj kolory semantyczne przez useTheme. Tło jest złamaną bielą lub granatem. Fiolet prowadzi do głównej akcji, osobny kolor oznacza błąd. Nigdy nie przekazuj stanu wyłącznie kolorem.
- Font systemowy, nagłówek 36/800, tekst pomocniczy 17, etykieta 15/600, pola 16. Pozwól użytkownikowi skalować tekst. Ogranicz szerokość formularza do 460, używaj marginesu 26 i przerwy 20 między polami.
- Użyj Field, Button, Screen i Heading. Zachowuj minimum 44 punkty dla celu dotykowego na iOS i preferuj 48 dp na Androidzie. Zadbaj o stan wciśnięty, nieaktywny, oczekiwanie i fokus.
- Domyślne tło SVG wykorzystuje wspólny horyzont i osobne palety dzienne i nocne. Pozostaw miejsce na pasek stanu i wcięcie urządzenia.

## Ocena bez Figmy

Opisz pierwszą akcję i ułóż kolejność czytania. Sprawdź widok przy szerokości 320, 390 i 430, w poziomie oraz z dużym tekstem. Przejdź go z klawiaturą ekranową, TalkBack lub VoiceOver. Obejrzyj oba motywy w stanie poprawnym, z błędem oraz przy długiej nazwie. Przed przekazaniem zapisz, które kombinacje oceniono na urządzeniu.
