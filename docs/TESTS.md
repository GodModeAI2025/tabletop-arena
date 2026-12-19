# Testplan — SpielTisch Arena

## 1. Automatisierte Vorabprüfung
- `new Function(code)` Syntax-Validierung des `<script>`-Blocks (0 Fehler).
- Prüfung auf 0 externe `http://`/`https://`-Skript-/Stylesheet-Referenzen.

## 2. Manuelle Funktions- & Akzeptanztests
| ID | Szenario | Erwartetes Ergebnis |
|---|---|---|
| F-01 | Zwei Tabs öffnen (Tab 1 = Host, Tab 2 = Spieler) | Spieler erscheint im Host-Panel „Verbundene Spieler“ inkl. Latenz in `ms`. |
| F-02 | Spieler wählt Figur und klickt „Ini würfeln“ | Host würfelt autoritativ, addiert geheimen Ini-Bonus, sortiert Initiative-Tabelle und sendet Ergebnis an Spieler. |
| F-03 | Privatsphäre-Prüfung | Verdeckte Figur (`hidden: true`) und geheime SL-Würfe erscheinen NICHT im Spieler-Tab. |
| F-04 | Taktik-Raster (Host) | Token auf anderes Feld ziehen synchronisiert Position live in den Spieler-Tab. |
| F-05 | STUN/TURN & WebRTC-Dialog | ICE-Server-JSON konfigurierbar; Offer/Answer-SDP lassen sich erzeugen und übernehmen. |
| F-06 | Persistenz | Nach Neuladen des Host-Tabs bleiben Figuren, Runde und Protokoll erhalten. |
