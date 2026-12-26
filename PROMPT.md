# Projektauftrag für SpielTisch Arena

Leite die Begegnung auf einem Raster mit zwölf Spalten und acht Reihen. Bewege Figuren, verwalte die Zugfolge und halte geheime Würfe zurück. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung.

## Bedienung

Pfeile auf dem Raster bewegen die aktive Figur · Esc bricht den Zug ab

Figur ins Zielfeld ziehen. Außerhalb loslassen zum Abbrechen. Die vier Tasten bewegen die Figur im goldenen Ring jeweils um ein Feld.

## Was sich im Spiel gezeigt hat

Während des Ziehens bleibt die Position lokal. Erst beim Loslassen wird sie im Spielstand gespeichert und geteilt. Ein zweiter Finger oder der Wechsel aus dem Fenster darf keine Figur versetzen.

Lichtkanten und ein goldener Ring heben die aktive Figur vom dunklen Raster ab. Eine gestrichelte Verbindung zeigt den Weg zum gewünschten Feld.

## Wiederholbare Prüfung

Die Kobra nach H5 ziehen, mit dem nächsten Zug ein Feld weitergehen und einen geheimen und einen offenen Wurf durchführen. Runde zwei nach dem Neuladen und die Sicht der Mitspielenden prüfen.

Mit eingerichteter Testumgebung laufen `node tests/verify.cjs chromium`, `node tests/verify.cjs webkit`, `node tests/session-crash.cjs`. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

## Bildvergleich

Bild 4 von 12 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![SpielTisch Arena vor der Änderung](bilder/steuerung-vorher.jpg) | ![SpielTisch Arena nach der Änderung](bilder/steuerung-nachher.jpg) |
