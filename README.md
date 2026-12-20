# SpielTisch Arena

Die Spielleitung würfelt für Teilnehmer. Die letzten 2048 Anfragen werden dedupliziert. Exportiert wird die öffentliche Ansicht ohne SL-Werte. Die lokale Host-Sitzung bleibt vertraulich zu behandeln. Kein Schutz vor veränderten Hosts.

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

WebMCP wird abhängig von der Browserunterstützung registriert. Die Offline-Funktionen arbeiten auch ohne diese Schnittstelle.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).
