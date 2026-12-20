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

## Spieleransicht und Würfe trennen

Die Spielleitung würfelt für Teilnehmer. Die letzten 2048 Anfragen werden dedupliziert. Exportiert wird die öffentliche Ansicht ohne SL-Werte. Die lokale Host-Sitzung bleibt vertraulich zu behandeln. Kein Schutz vor veränderten Hosts.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Speicherfehler in SpielTisch sichtbar machen

Die Anwendung meldet fehlgeschlagene Schreibvorgänge und weist vor dem Verlassen auf ungesicherte Änderungen hin. Ein Testdouble simuliert die gleichzeitige Verweigerung von IndexedDB und localStorage.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Ausgabeschema der öffentlichen Tischstatistik prüfen

Die WebMCP-Registrierung beschreibt Eingabe und Ausgabe. Testdoubles prüfen beide API-Profile, Vorrang bei gleichzeitiger Verfügbarkeit und Betrieb ohne Schnittstelle.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Figuren bewusst zuordnen und öffentlichen Export erklären

Die Leitung öffnet den Tisch und koordiniert die Figurenwahl mit den Spielern. Die Initiative verwendet die gewählte Figur. Die lokale Exklusivität des Host-Tabs setzt Web Locks voraus. Die JSON-Datei für Teilnehmer ersetzt keine private Sicherung. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Rollen und Verbindungszustände im WebRTC-Dialog erklären

Die Leitung öffnet den Tisch und koordiniert die Figurenwahl mit den Spielern. Die Initiative verwendet die gewählte Figur. Die lokale Exklusivität des Host-Tabs setzt Web Locks voraus. Die JSON-Datei für Teilnehmer ersetzt keine private Sicherung. Nur „Nachrichtenkanal offen“ bestätigt eine aufgebaute Direktverbindung. Für ein neues Angebot zuerst die alte Verbindung beenden. Im lokalen Chromium-Test werden die Daten manuell ohne externen STUN-Server ausgetauscht. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Wurfprotokoll vor versehentlichem Leeren schützen

Geheime und öffentliche Würfe werden erst nach Bestätigung geleert. Verdeckte Figuren bleiben für die Spielleitung lesbar.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Spielleitung und Teilnahme unterscheiden

Die Rollenwahl benennt die Spielleitung und den Zugang zum Mitspielen.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Öffentliches Initiativergebnis im Wurfprotokoll zeigen

Die Spielleitung teilt für sichtbare Spielerfiguren den Namen und das Ergebnis der Initiative. Der geheime Bonus bleibt im lokalen Protokoll. Ein Zweitfenster prüft die Anzeige nach einem Raumwechsel.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Figuren und Bedienung auch auf schmalen Spielfeldern erklären

Das Spielfeld zeigt passende Kurzzeichen und einen Hinweis zur Bewegung per Pfeiltasten. Die Würfel erklären die Seitenzahl und die Anfrage an die Spielleitung. Ohne Web Locks ist vor einer Spielleitung eine ausdrückliche Bestätigung nötig.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Der Chromium-Test koppelt zwei isolierte Browserkontexte per WebRTC ohne externe ICE-Server. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Lokale Spielrunde auch bei getrennten Tabkanälen verbinden

Die Dateiprobe nutzt kurzlebige, begrenzte Postfächer mit öffentlichem Spielstand und Spieleranfragen. Geprüft sind Host und Spieler, eigene Raumwahl, erneuter Beitritt, genau ein Wurf pro Aktion und der öffentliche Export. Ein gemeinsam zugänglicher Browserspeicher ist für diesen Ersatzweg erforderlich. Beide Browser öffnen die App direkt als Datei und an einem vollständig lokal abgefangenen gemeinsamen HTTPS-Ursprung.

## Öffentliches Raster und Aktionen beim Raumwechsel zurücksetzen

Der Spielertest verbindet zwei Tabs und prüft vor und nach einem Wechsel in einen leeren Raum die Pixel des Spielfelds, die Figurenliste, die Anzeige und die verfügbaren Würfelaktionen. Getrennte Eingaben lösen keinen Wurf aus. Nach erneutem Beitritt ist für die Initiative eine neue Auswahl nötig. Wurf und Initiative erreichen die Leitung jeweils einmal. Beide Browser öffnen die App direkt als Datei und an einem vollständig lokal abgefangenen gemeinsamen HTTPS-Ursprung.

## Lokaler Raum und Direktverbindung

Der lokale Raum behält seine eigene Anzeige. Zwei getrennte Browserkontexte tauschen zweimal Angebot und Antwort ohne externe ICE-Server aus. Geprüft werden beide Anzeigen bei Antwort, Übernahme, Abbruch und erneutem Aufbau. Chromium muss den echten Nachrichtenkanal öffnen. In WebKit belegt diese Probe den Signalaustausch und den manuellen Abbruch, keine erfolgreiche Datenübertragung.
Zusätzlich prüft der Test, dass der Gast nach dem Trennen nur das Angebot der Leitung beantworten kann und die Hilfe zu Schritt 2 führt.

## Wiederherstellung prüfen

Mit Node.js, Playwright und Chromium in einem frischen, isolierten Browserprofil ausführen. `CHROMIUM_PATH` kann auf eine lokale Chrome-Anwendung zeigen. Der Test lädt die echte HTML-Datei über einen abgefangenen Testursprung, betätigt die Bedienelemente, beendet den Renderer über `Page.crash` und öffnet die App in demselben Profil erneut.

```sh
node tests/session-crash.cjs
node tests/session-crash.cjs --webkit
```

Geprüft wird die Wiederherstellung für die neu angelegte Figur. In WebKit wird der Tab geschlossen. Mit der Option `--pages` wird die veröffentlichte Seite abgerufen und mit der lokalen Datei verglichen. Ein zweiter Lauf hält die Datenbank bis zum Absturz in einem neutralen Tab besetzt. So prüft er auch das Zeitfenster vor Abschluss der normalen Speicherung.

## Quellen und Lizenztexte prüfen

Die beiden folgenden Läufe öffnen die Offline-Ansicht mit Touch beziehungsweise Tastatur, vergleichen die aufgeklappten Texte mit den Projektdateien und prüfen Escape, Fokusrückkehr und Linkziel. Das externe Ziel wird lokal abgefangen. Mit `--pages` als letztem Argument prüft der Test die öffentliche Seite und vergleicht die HTML-Datei byteweise.

```sh
node tests/licenses.cjs chromium
node tests/licenses.cjs webkit
```
