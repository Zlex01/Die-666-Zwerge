# Die 666 Zwerge

Ein interaktives Augmented-Reality-Spiel, entwickelt im Rahmen des Moduls **Advanced Web Development**.

Das Projekt untersucht die Möglichkeiten der **WebXR Device API** und kombiniert diese mit der **Web Audio API** und **Three.js**, um ein AR-Spiel direkt im mobilen Browser umzusetzen.

## Live-Demo

**Spiel starten:**  
https://alexpa.uber.space/die-666-zwerge/

Die Anwendung kann direkt im Browser geöffnet werden. Für den AR-Modus wird ein kompatibles Smartphone mit WebXR-Unterstützung benötigt.

**Erfolgreich getestet:** Samsung Galaxy S23 mit Google Chrome unter Android.

## Spielbeschreibung

In *Die 666 Zwerge* greifen insgesamt 666 dämonische Gartenzwerge den Spieler an. Die Gegner erscheinen als virtuelle 3D-Objekte in der realen Umgebung und bewegen sich auf den Spieler zu.

Ziel ist es, möglichst viele Zwerge zu besiegen, bevor alle drei Leben verloren gehen. Gelingt es, alle 666 Zwerge zu besiegen, ist das Spiel gewonnen.

**Spielfunktionen:**

- Augmented Reality über die Smartphone-Kamera
- Dreidimensionale, animierte Gartenzwerge
- Zielen durch Bewegen des Smartphones und Schießen per Touchscreen
- Treffererkennung mittels Raycasting
- Lebens- und Punktesystem
- Angriffswellen und steigender Schwierigkeitsgrad
- Synthetische Schussgeräusche und Partikelexplosionen
- Game-Over- und Siegbedingungen

## Verwendete Technologien

| Technologie | Verwendung |
|---|---|
| JavaScript | Spiellogik und Interaktionen |
| WebXR Device API | AR-Sitzung sowie Positions- und Orientierungsverfolgung |
| Three.js | 3D-Modelle, Rendering, Animation und Raycasting |
| Web Audio API | Erzeugung synthetischer Schussgeräusche |
| HTML und CSS | Benutzeroberfläche und Bedienelemente |
| Vite | Entwicklungsserver und Build-Tool |

## Installation und Start

### Lokale Installation

Voraussetzung ist eine installierte Version von **Node.js mit npm**.

Repository klonen und Abhängigkeiten installieren:

```bash
git clone https://github.com/Zlex01/Die-666-Zwerge.git
cd Die-666-Zwerge
npm install
```

Entwicklungsserver starten:

```bash
npm run dev -- --host 0.0.0.0
```

Anschließend kann die Anwendung lokal über die vom Entwicklungsserver angezeigte Adresse geöffnet werden, standardmäßig:

http://localhost:5173/

### AR-Modus auf dem Smartphone testen

Für den AR-Modus auf dem Smartphone wird ein sicherer HTTPS-Kontext benötigt. Während der lokalen Entwicklung kann dafür beispielsweise ein **Cloudflare Quick Tunnel** verwendet werden.

Unter Windows mit installiertem Cloudflared:

```powershell
& "C:\Program Files (x86)\cloudflared\cloudflared.exe" tunnel --url http://localhost:5173
```

Die erzeugte HTTPS-Adresse anschließend auf dem Smartphone öffnen und die AR-Sitzung starten.

**Hinweis:** Der angegebene Cloudflare-Pfad gilt für die verwendete Windows-Entwicklungsumgebung. Auf anderen Systemen muss Cloudflared entsprechend installiert und gestartet werden.

Die öffentliche Live-Demo auf Uberspace benötigt weder einen Cloudflare-Tunnel noch einen lokal laufenden Entwicklungsserver.

## Browser- und Geräteanforderungen

Die AR-Funktion benötigt einen Browser und ein Gerät, die den WebXR-Modus `immersive-ar` unterstützen.

**Erfolgreich getestet:**

- Samsung Galaxy S23
- Google Chrome unter Android

**Weitere Geräte und Browser:**

- **Android:** Die Nutzung ist auf weiteren kompatiblen Smartphones mit einem geeigneten WebXR-fähigen Browser möglich.
- **iPhone und iPad:** Safari und Chrome bieten keine reguläre Unterstützung für immersive AR-Sitzungen über WebXR.
- **Desktop:** Gewöhnliche PCs ohne geeignete XR-Hardware können den AR-Modus in der Regel nicht starten.

Die Verfügbarkeit hängt von der jeweiligen Browser-Version, dem Betriebssystem und den Fähigkeiten des Geräts ab.

## Verwendete Dokumentation

Für die Recherche und Umsetzung wurden insbesondere folgende Dokumentationen verwendet:

- [MDN – WebXR Device API](https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API)
- [MDN – Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Three.js – Dokumentation](https://threejs.org/docs/)
- [Three.js – WebXR-Beispiele](https://threejs.org/examples/?q=webxr)
- [Vite – Dokumentation](https://vite.dev/guide/)

## Möglichkeiten und Grenzen

Die Kombination aus WebXR, Three.js und Web Audio ermöglicht die Entwicklung interaktiver Augmented-Reality-Anwendungen direkt im Browser.

**Möglichkeiten:**

- Virtuelle 3D-Objekte in der realen Umgebung darstellen
- Bewegungen und Ausrichtung des Smartphones zur Interaktion nutzen
- Interaktive Spielmechaniken mit Raycasting umsetzen
- Audioeffekte direkt in JavaScript erzeugen und verändern
- Webanwendungen ohne Installation einer nativen App bereitstellen

**Einschränkungen:**

- WebXR wird nicht von allen Browsern und Geräten unterstützt.
- Insbesondere auf iPhones und gewöhnlichen Desktop-Systemen ist der benötigte Modus `immersive-ar` nicht regulär verfügbar.
- Für den AR-Betrieb ist ein sicherer HTTPS-Kontext erforderlich.
- Die Qualität und Stabilität der AR-Darstellung hängen von der Geräteunterstützung und den Umgebungsbedingungen ab.
- Die Anwendung muss auf kompatibler Hardware getestet werden, da die AR-Funktion nicht auf jedem Gerät verfügbar ist.

Die eingeschränkte Browser- und Gerätekompatibilität ist eine wesentliche Grenze beim Einsatz von WebXR für öffentlich zugängliche Webanwendungen.

## Sinnvolle Einsatzmöglichkeiten

Die verwendeten Technologien eignen sich nicht nur für Spiele, sondern auch für andere interaktive Anwendungen.

Mögliche Einsatzbereiche sind:

- **Produktvisualisierung:** Virtuelle Produkte in der realen Umgebung betrachten
- **Bildung:** Interaktive 3D-Lerninhalte räumlich darstellen
- **Technische Visualisierung:** Maschinen und technische Modelle als AR-Objekte präsentieren
- **Unterhaltung:** Browserbasierte AR-Spiele ohne Installation einer nativen Anwendung

*Die 666 Zwerge* demonstriert anhand eines Spiels, wie sich WebXR, 3D-Rendering, räumliche Interaktion und synthetische Audioeffekte zu einer interaktiven Browseranwendung kombinieren lassen.

## Projektkontext

**Modul:** Advanced Web Development  
**Aufgabe:** Exploration – Das Web jenseits von SPAs und CRUDs  
**Schwerpunkt:** WebXR Device API und Web Audio API
