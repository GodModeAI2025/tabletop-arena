# Architektur & Datenfluss — SpielTisch Arena

## Host-Autoritatives Sicherheitsmodell
1. **Zustandshoheit:** Der vollständige Zustand (inkl. `secretIniBonus`, `secretNotes`, `hiddenFromPlayers`) liegt auf dem Gerät der Spielleitung im Arbeitsspeicher sowie in IndexedDB und im lokalen Browserspeicher.
2. **Anfrage-Antwort-Fluss:**
   - Spieler klickt *Ini würfeln* → Client sendet `{ type: "ROLL_REQ", kind: "init", figureId }`.
   - Host empfängt Anfrage → berechnet `raw = secureDie(20)` + geheimen `secretIniBonus` der Figur → trägt Ergebnis in die Initiative-Tabelle ein → sendet `ROLL_RESULT` und `STATE_VIEW` (ohne geheime Felder) zurück.
3. **Latenzmessung:** Der Host sendet alle 2,5 Sekunden ein `PING` mit Zeitstempel `sentAt`; jeder Client antwortet sofort mit `PONG`. Der Host berechnet `rtt = Date.now() - sentAt` und publiziert die gemessenen Latenzen.
4. **Transport:**
   - *Lokal / Demo:* `BroadcastChannel("spieltisch_<room>")` ohne Konfiguration.
   - *Internet / LAN:* Natives WebRTC `RTCDataChannel` mit frei konfigurierbaren STUN/TURN-Servern (`iceServers`) sowie optionaler WebSocket-Signalisierungs-URL.

## Speicherprüfung nach einem Tab-Abbruch

Die App schreibt für den schnellen Wiederanlauf zuerst eine lokale Kopie und zusätzlich eine Fassung in IndexedDB. Beim Laden wird der jüngere Stand anhand von `storedAt` gewählt. Der synchrone Speicher ist begrenzt. Ist er voll, kann der zuletzt noch ausstehende Schreibvorgang unterbrochen werden. Keine der beiden Kopien ersetzt eine getrennt aufbewahrte Sicherung.

Für die Spielleitung ist auch der lokale Speicher vertraulich. Wer auf das Browserprofil zugreifen kann, kann die Daten lesen. Der öffentliche Export und Teilnehmernachrichten erhalten die hierfür bestimmte reduzierte Ansicht.

## Grafik und Steuerung · 26. Dezember 2026

Die Schaltflächen bilden eine Gruppe mit genau einer gedrückten Rolle. Canvas zeichnet während der Geste einen Entwurf. Die Spielleitung übernimmt erst die fertige Bewegung. Geheime Würfe bleiben von der öffentlichen Ansicht getrennt.

Während des Ziehens bleibt die Position lokal. Erst beim Loslassen wird sie im Spielstand gespeichert und geteilt. Ein zweiter Finger oder der Wechsel aus dem Fenster darf keine Figur versetzen.

Die Umsetzung liegt in [`index.html`](../index.html), [`tests/verify.cjs`](../tests/verify.cjs).

Die [Vergleichsbilder und die Prüfschritte](../PROMPT.md#bildvergleich) gehören zur Dokumentation. Das Spiel lädt das GIF nie. Die Tests öffneten die HTML-Datei lokal und über HTTP in Chromium, Firefox und WebKit. Die schmale Ansicht ist eine Simulation.

Die Hinweise aus [Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) und [GameDev Skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) wurden für die Reihenfolge der Prüfung genutzt. Erst eine Spielaktion ausführen, dann Eingabe und Rückmeldung getrennt beurteilen. Die vorhandenen Browserprüfungen übernehmen die Wiederholung. Dafür braucht die Spielseite keinen zusätzlichen Dienst.
