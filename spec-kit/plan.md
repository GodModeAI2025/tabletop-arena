# Technischer Umsetzungsplan — SpielTisch Arena

## 1. Architektur
Einzeldatei `index.html` mit klarer Trennung:
- **Rollen-Schalter:** Umschaltbar zwischen *Host (Server)* und *Spieler (Client)* direkt in der Topbar.
- **Host-Engine:** Verwaltet kanonischen State (`figures`, `round`, `turnIndex`, `log`, `clients`), verarbeitet `ROLL_REQ`, führt `secureRoll()` aus, filtert `buildPublicView()` vor dem Versand und misst Client-RTTs per 2-Sekunden-`PING`/`PONG`.
- **Transport-Adapter:** Einheitliche `sendPacket()`-Schnittstelle über `BroadcastChannel` (sofort lokal) und `RTCDataChannel` (geräteübergreifend mit konfigurierbaren STUN/TURN-Servern).
- **Taktik-Canvas:** 12×8-Raster mit Token-Darstellung, Drag-and-Drop (nur im Host-Modus) und Live-Sync.

## 2. Verwendete Web-APIs
- `crypto.getRandomValues()` (CSPRNG)
- `BroadcastChannel`
- `RTCPeerConnection` & `RTCDataChannel`
- `HTMLCanvasElement` (2D Taktik-Raster)
- `IndexedDB` & `localStorage`
- `performance.now()` / `Date.now()` (Latenzmessung)
