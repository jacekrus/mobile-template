# Ruch

Reanimated obsługuje animacje ekranów. Reveal wprowadza nagłówek i treść przez 280 ms z wyhamowaniem. Odstęp 60–70 ms sugeruje kolejność czytania. Krajobraz pojawia się przez 320 ms. Przycisk zmniejsza skalę do 0,98 w 120 ms. Pomyślne logowanie daje jedną odpowiedź haptyczną.

Używaj opacity i transform. Animacja nie może opóźniać wywołania API ani zasłaniać błędu. Nie nakładaj animacji całej trasy na wejście jej dzieci. Zrezygnuj z pętli ozdobnych. Po włączeniu ograniczenia ruchu pokaż stan końcowy od razu i zachowaj wizualną reakcję na dotyk.

Sprawdź na urządzeniu przerwanie gestu, dwukrotne dotknięcie, wolne połączenie, ponowne wejście i powrót z tła. Testy komponentów używają statycznego widoku, więc płynność oceniaj w kompilacji natywnej.
