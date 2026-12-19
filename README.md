# SpielTisch Arena — Host-Autoritativer Browser-Spieltisch & Ini-Board

**SpielTisch Arena** ist eine eigenständige HTML-Only-Anwendung für gemeinsame Tabletop-, Rollenspiel-, Planspiel- und Workshop-Runden nach dem Prinzip **„Host-Tab ist der Server“**. Spieler senden ausschließlich Würfel-Anfragen; der Host-Browser berechnet alle Würfe manipulationssicher per `crypto.getRandomValues()` und verteilt gefilterte, rollenbasierte Ansichten.

## Abgedeckte Anwendungskategorien (Top 100 / Kollaboration)
- Interaktive Gruppen- & Planspiel-Moderation
- Host-autoritative Echtzeit-Kollaboration im Browser (Serverless)
- Taktisches Whiteboard / Grid & Runden-Steuerung

## Hauptfunktionen
- **Host-Modus (Spielleiter = Server):**
  - Raum-Verwaltung mit `BroadcastChannel` (sofortiges Multi-Tab-Testing) sowie nativem WebRTC DataChannel (SDP Copy/Paste + konfigurierbare STUN/TURN-Server + optionaler WebSocket-Signalisierungs-URL).
  - Figuren- & Begegnungsverwaltung mit **geheimen SL-Werten** (geheimer Ini-Bonus, geheime Notizen, Sichtbarkeits-Schalter für verdeckte NSCs) — diese verlassen niemals den Host-Browser.
  - Automatisch sortierte **Initiative-Reihenfolge** mit Zug-Steuerung, Runden-Zähler und LP/Status-Tracking.
  - **Geheimer SL-Würfler** (privat im Host-Log oder öffentlich für den Tisch).
  - **Live-Latenzmessung (`ms`)** aller verbundenen Spieler per Ping/Pong-Zeitstempel.
  - **Taktisches Raster (HTML5 Canvas):** Figuren per Klick/Drag positionieren; verdeckte Figuren bleiben für Spieler unsichtbar.
- **Spieler-Modus (Client):**
  - Beitritt per Raum-Code (Multi-Tab) oder WebRTC-Handshake.
  - Auswahl der eigenen Figur und 1-Klick **„Ini würfeln“** sowie freie Würfel (`W4, W6, W8, W10, W12, W20, W100`).
  - Der Client würfelt niemals selbst, sondern sendet nur eine Anfrage an den Host und erhält seine individuelle, gefilterte Tischansicht plus eigene Live-Latenz.

## In einer Minute ausprobieren
1. `index.html` im ersten Tab öffnen (startet im **Host-Modus** im Raum `ARENA-2026`).
2. Dieselbe `index.html` in einem **zweiten Tab** öffnen und oben auf **Spieler-Modus** umschalten.
3. Im Spieler-Tab eine Figur wählen, auf **Ini würfeln** klicken — der Host-Tab berechnet den Wurf kryptografisch sauber, sortiert die Initiative und aktualisiert beide Tabs live inkl. Latenz in `ms`.

## Datenschutz & Lizenz
100 % eigenständiger Vanilla-Code, null Fremdbibliotheken, `IndexedDB`-Persistenz, **MIT-Lizenz** (siehe `LICENSE`).
