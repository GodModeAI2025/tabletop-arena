# Architektur & Datenfluss — SpielTisch Arena

## Host-Autoritatives Sicherheitsmodell
1. **Zustandshoheit:** Der vollständige Zustand (inkl. `secretIniBonus`, `secretNotes`, `hiddenFromPlayers`) existiert ausschließlich im Speicher und in der `IndexedDB` des Host-Tabs.
2. **Anfrage-Antwort-Fluss:**
   - Spieler klickt *Ini würfeln* → Client sendet `{ type: "ROLL_REQ", kind: "init", figureId }`.
   - Host empfängt Anfrage → berechnet `raw = secureDie(20)` + geheimen `secretIniBonus` der Figur → trägt Ergebnis in die Initiative-Tabelle ein → sendet `ROLL_RESULT` und `STATE_VIEW` (ohne geheime Felder) zurück.
3. **Latenzmessung:** Der Host sendet alle 2,5 Sekunden ein `PING` mit Zeitstempel `sentAt`; jeder Client antwortet sofort mit `PONG`. Der Host berechnet `rtt = Date.now() - sentAt` und publiziert die gemessenen Latenzen.
4. **Transport:**
   - *Lokal / Demo:* `BroadcastChannel("spieltisch_<room>")` ohne Konfiguration.
   - *Internet / LAN:* Natives WebRTC `RTCDataChannel` mit frei konfigurierbaren STUN/TURN-Servern (`iceServers`) sowie optionaler WebSocket-Signalisierungs-URL.
