# Verfassung (Constitution) — SpielTisch Arena

1. **Host-Autorität & Anti-Cheat:** Nur der Host-Tab berechnet Zufallszahlen (`crypto.getRandomValues`), wendet geheime Modifikatoren an und verwaltet den kanonischen Spielzustand.
2. **Privatsphäre-Isolation:** Geheime SL-Werte, verdeckte NSCs und geheime SL-Würfe werden niemals an Spieler-Clients übertragen.
3. **Zero-Dependency:** Kein Backend-Zwang, keine CDNs, keine externen Frameworks — reine Web-Standards in einer `index.html`.
4. **Local-First:** Begegnungen, Figuren und Protokolle werden lokal in `IndexedDB` (`localStorage`-Fallback) gespeichert.
5. **Lizenz- & Regelwerk-Hygiene:** 100 % eigenständiger Code unter MIT-Lizenz, systemagnostisch ohne urheberrechtlich geschützte Regelwerkstexte.
