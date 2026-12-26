# SpielTisch Arena

Die Spielleitung würfelt für Teilnehmer. Die letzten 2048 Anfragen werden dedupliziert. Exportiert wird die öffentliche Ansicht ohne SL-Werte. Die lokale Host-Sitzung bleibt vertraulich zu behandeln. Kein Schutz vor veränderten Hosts.

[Jetzt spielen](https://godmodeai2025.github.io/tabletop-arena/) · [**Spielszene als GIF** · 3,8 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

## Bedienung

Die Leitung öffnet den Tisch und koordiniert die Figurenwahl mit den Spielern. Die Initiative verwendet die gewählte Figur. Die lokale Exklusivität des Host-Tabs setzt Web Locks voraus. Die JSON-Datei für Teilnehmer ersetzt keine private Sicherung. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Geheime und öffentliche Würfe werden erst nach Bestätigung geleert. Verdeckte Figuren bleiben für die Spielleitung lesbar.

Die Rollenwahl benennt die Spielleitung und den Zugang zum Mitspielen.

Die Spielleitung teilt für sichtbare Spielerfiguren den Namen und das Ergebnis der Initiative. Der geheime Bonus bleibt im lokalen Protokoll. Ein Zweitfenster prüft die Anzeige nach einem Raumwechsel.

Das Spielfeld zeigt passende Kurzzeichen und einen Hinweis zur Bewegung per Pfeiltasten. Die Würfel erklären die Seitenzahl und die Anfrage an die Spielleitung. Ohne Web Locks ist vor einer Spielleitung eine ausdrückliche Bestätigung nötig.

## Browser testen

Wähle oben **Browser testen**. Der Test prüft die Zeichenfläche, die Zufallsfunktion für die Würfel und die Möglichkeit, die Spielleitung auf einen Tab zu beschränken. Er eröffnet keine Runde und löst keinen Wurf aus.

Der WebRTC-Test verbindet zwei Endpunkte im selben Browser. Prüfe die Verbindung mit anderen Geräten und Netzwerken vor der gemeinsamen Sitzung separat.

**Bestanden** bedeutet, dass ein kurzer Funktionstest gelungen ist. Bei Einschränkungen findest du neben dem Ergebnis einen Hinweis. Nach einer Änderung der Einstellungen kannst du **Erneut testen** wählen. Die Speicherprobe nutzt eine eigene temporäre Datenbank.

Mit Node.js und Playwright lässt sich der Dialog in Chromium und WebKit über `node tests/browser-check.cjs` prüfen.

## Lokal öffnen

Die Datei `index.html` herunterladen und direkt in einem aktuellen Browser öffnen. Für den Start wird kein Server benötigt. Die Browserdaten hängen vom Profil und vom Speicherort ab. Dateistart und Website können getrennte Bestände haben. Vor einem Browserwechsel wichtige Daten separat sichern.

## Zusammenarbeit

Lokale Tabs und WebRTC sind getrennte Übertragungswege. Für WebRTC werden Verbindungsdaten manuell mit der Gegenstelle ausgetauscht. Je nach Netz sind ICE-Dienste erforderlich. Inhalte von Freigabelinks und Verbindungsdaten nur an die vorgesehenen Personen weitergeben. Das gemeinsame Website-Hosting bietet keine Isolation nach Unterverzeichnis.

## WebMCP nutzen

Wähle oben **WebMCP**. Dort siehst du, ob dein Browser die Werkzeuge dieser App registriert hat. WebMCP ist eine experimentelle Schnittstelle für KI-Assistenten. Die App funktioniert auch ohne sie.

1. Öffne diese Seite in einem Browser mit WebMCP und nutze einen kompatiblen Assistenten für den aktuellen Tab.
2. Wähle **Beispiel kopieren**, schließe die Hilfe und füge den Text beim Assistenten ein. Je nach Anbieter können Anfragen und Ergebnisse verarbeitet werden.
3. Falls **Hier testen** angezeigt wird, kannst du die Leseabfrage direkt im Browser ohne KI-Assistenten ausführen. Die Schaltfläche ruft nur das registrierte Werkzeug dieser Seite auf.

- **Spielstand abfragen** (`get_initiative_order`) – „In welcher Runde sind wir und wie viele Figuren sind öffentlich sichtbar?“ Das Werkzeug meldet die Runde und die Zahl der sichtbaren Figuren. Es verrät keine verdeckten Figuren oder geheimen Werte.
- **W20 anfragen** (`request_dice_roll`) – „Bitte die Spielleitung für mich um einen W20-Wurf.“ Als verbundener Spieler bestätigst du die Anfrage. Die Spielleitung würfelt mit der eingestellten Anzahl und dem Bonus. Das Ergebnis erscheint im Spielprotokoll.

[WebMCP in Chrome testen](https://developer.chrome.com/docs/ai/webmcp?hl=de#local_webmcp) · [WebMCP-Spezifikation](https://webmachinelearning.github.io/webmcp/)

Mit Node.js und Playwright prüft `node tests/webmcp-help.cjs` die Hilfe in Chromium und WebKit. Der Test simuliert die WebMCP-Schnittstellen und die Zwischenablage.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).

## Nach einem Tab-Absturz

Öffne dieselbe Seite im selben Browserprofil. Bei einer lokalen HTML-Datei verwende den bisherigen Speicherort. Die App vergleicht die lokale Kopie mit der IndexedDB und lädt den neueren gespeicherten Stand. Kontrolliere nach dem Öffnen als Spielleitung die Begegnung und das Wurfprotokoll. Die Verbindung zu den Spielern muss neu hergestellt werden. Die lokale Speicherung enthält auch die privaten Werte der Spielleitung. Nutze dafür ein vertrauenswürdiges Browserprofil. Der öffentliche Export lässt private Werte aus. Noch unbestätigte Eingaben können fehlen. Die Wiederherstellung setzt voraus, dass die Website-Daten noch vorhanden sind.

## Quellen und Lizenzen

Über **Quellen & Lizenzen** findest du die Lizenztexte auch in der heruntergeladenen HTML-Datei. Das [Quellenverzeichnis](docs/QUELLEN.md) trennt eingebettete Bestandteile, Referenzen, Dienste und Prüfwerkzeuge. Die [Testanleitung](docs/TESTS.md) erklärt die Prüfungen zur Wiederherstellung und zur Offline-Ansicht.
