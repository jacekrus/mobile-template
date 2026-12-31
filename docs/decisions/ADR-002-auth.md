# ADR 002 · Sesje Spring

Decyzja historyczna, zastąpiona przez ADR 003. Zastępuje ADR 001. Właścicielem kont jest moduł auth backendu. Firebase uczestniczy tylko w logowaniu przez Google i łączeniu kont. Własne JWT i rotacja tokenów pozwalają utrzymać jeden cykl sesji. Koszt to potrzeba natywnej kompilacji dla Google i aktywnego API przy starcie aplikacji. Znika serwer deweloperski 8090. Modele aktualizujemy ręcznie.
