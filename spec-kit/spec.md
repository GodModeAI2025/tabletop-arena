# Produktspezifikation — SpielTisch Arena

## 1. Zielsetzung
Bereitstellung eines manipulationssicheren, serverlosen Browser-Spieltisches mit sauberer Trennung zwischen Host-Autorität (Spielleiter) und Spieler-Ansicht.

## 2. User Stories
- **US-01 (Host):** Als Spielleiter möchte ich Figuren mit sichtbaren (Name, LP, Status) und geheimen (Ini-Bonus, SL-Notiz, Sichtbarkeit) Eigenschaften pflegen.
- **US-02 (Spieler):** Als Spieler möchte ich einem Raum beitreten, meine Figur wählen und per Knopfdruck „Ini würfeln“ oder beliebige Würfel (`W4–W100`) beim Host anfordern.
- **US-03 (Host):** Als Spielleiter möchte ich, dass alle Würfe kryptografisch sauber im Host-Tab laufen, die Initiative-Liste automatisch sortiert wird und geheime Werte nie beim Spieler ankommen.
- **US-04 (Alle):** Als Teilnehmender möchte ich die Live-Verbindungslatenz in Millisekunden (`ms`) sehen.
- **US-05 (Host):** Als Spielleiter möchte ich Figuren auf einem gemeinsamen taktischen 12×8-Raster verschieben, während verdeckte Gegner unsichtbar bleiben.

## 3. Nachrichtenprotokoll (JSON über BroadcastChannel / WebRTC DataChannel)
- Client → Host:
  - `HELLO`: `{ clientId, playerName, figureId }`
  - `ROLL_REQ`: `{ clientId, reqId, kind: "init"|"custom", figureId, sides, count, bonus }`
  - `PONG`: `{ clientId, sentAt }`
- Host → Client (gefiltert):
  - `STATE_VIEW`: `{ room, round, turnIndex, publicFigures[], publicLog[], gridTokens[] }` (ohne geheime Felder!)
  - `ROLL_RESULT`: `{ targetClientId, text, total, rolls[], kind }`
  - `PING`: `{ sentAt }`

## 4. Zufallszahlengenerierung
Unverzerrte Ganzzahlen im Bereich `[1..sides]` mittels `crypto.getRandomValues(new Uint32Array(1))` und Rejection-Sampling gegen Modulo-Bias.
