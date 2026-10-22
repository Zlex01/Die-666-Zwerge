# Die 666 Zwerge

Ein interaktives Augmented-Reality-Spiel, entwickelt im Rahmen des Moduls **Advanced Web Development**.

Das Projekt untersucht die Möglichkeiten der **WebXR Device API** und kombiniert diese mit **Web Audio** und **Three.js**, um ein AR-Spiel direkt im mobilen Browser umzusetzen.

## Spielbeschreibung

In *Die 666 Zwerge* greifen insgesamt 666 dämonische Gartenzwerge den Spieler an. Die Gegner erscheinen in der realen Umgebung und bewegen sich auf den Spieler zu.

Ziel ist es, möglichst viele Zwerge zu besiegen, bevor alle drei Leben verloren gehen.

**Spielfunktionen:**
- Augmented Reality über die Smartphone-Kamera
- Dreidimensionale, animierte Gartenzwerge
- Zielen durch Bewegen des Smartphones und Schießen per Touchscreen
- Treffererkennung mittels Raycasting
- Lebens- und Punktesystem
- Angriffswellen und steigender Schwierigkeitsgrad
- Soundeffekte und Partikelexplosionen
- Game-Over- und Siegbedingungen

## Verwendete Technologien

| Technologie | Verwendung |
|---|---|
| JavaScript | Spiellogik |
| WebXR Device API | Darstellung und Positionsverfolgung in AR |
| Three.js | 3D-Modelle, Animation und Raycasting |
| Web Audio API | Erzeugung von Schussgeräuschen |
| HTML und CSS | Benutzeroberfläche |
| Vite | Entwicklungsserver und Build-Tool |
## Installation und Start

**Live-Demo:**  
https://alexpa.uber.space/die-666-zwerge/

Die Anwendung kann direkt im Browser geöffnet werden. Für den AR-Modus wird ein kompatibles Smartphone mit WebXR-Unterstützung benötigt.

### Lokale Installation

Voraussetzung ist eine installierte Version von Node.js mit npm.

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

Für den Zugriff auf einem Smartphone über das Internet wird eine HTTPS-Verbindung benötigt. Während der Entwicklung kann beispielsweise ein Cloudflare Quick Tunnel verwendet werden:

```powershell
& "C:\Program Files (x86)\cloudflared\cloudflared.exe" tunnel --url http://localhost:5173
```

Die erzeugte HTTPS-Adresse anschließend auf dem Smartphone öffnen und die AR-Sitzung starten.

**Hinweis:** Der angegebene Cloudflare-Pfad gilt für die verwendete Windows-Entwicklungsumgebung. Auf anderen Systemen muss Cloudflared entsprechend installiert und gestartet werden. Die öffentliche Live-Demo benötigt keinen Cloudflare-Tunnel und keinen lokalen Entwicklungsserver.

## Browser- und Geräteanforderungen

Die AR-Funktion benötigt einen Browser und ein Gerät, die `immersive-ar` über WebXR unterstützen.

**Erfolgreich getestet:**
- Samsung Galaxy S23
- Google Chrome unter Android

Nicht jeder Browser oder Computer unterstützt immersive WebXR-AR-Sitzungen. Insbesondere auf Desktop-Systemen kann die AR-Funktion fehlen.

## Verwendete Dokumentation

- [MDN – WebXR Device API](https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API)
- [MDN – Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Three.js – Dokumentation](https://threejs.org/docs/)
- [Three.js – WebXR-Beispiele](https://threejs.org/examples/?q=webxr)
- [Vite – Dokumentation](https://vite.dev/guide/)

**Browser- und Geräteunterstützung:**

Die Anwendung benötigt einen Browser und ein Gerät, die den WebXR-Modus `immersive-ar` unterstützen.

- **Unterstützt und getestet:** Samsung Galaxy S23 mit Google Chrome unter Android.
- **Weitere Android-Geräte:** Nutzung mit Chrome möglich, sofern das Gerät WebXR und die erforderlichen AR-Funktionen unterstützt.
- **iPhone und iPad:** Safari und Chrome bieten keine reguläre Unterstützung für immersive WebXR-AR.
- **Desktop-Browser:** Der AR-Modus ist auf gewöhnlichen PCs ohne geeignete XR-Hardware nicht verfügbar.

Die eingeschränkte Browser- und Gerätekompatibilität ist eine wesentliche Grenze der WebXR Device API.

## Sinnvolle Einsatzmöglichkeiten

Die verwendeten Technologien eignen sich nicht nur für Spiele, sondern beispielsweise auch für interaktive Produktvisualisierungen, Lernanwendungen oder die räumliche Darstellung technischer Modelle.

Das Projekt demonstriert insbesondere, wie WebXR, 3D-Rendering und Audio zu einer interaktiven Browseranwendung kombiniert werden können.

## Projektkontext

**Modul:** Advanced Web Development  
**Aufgabe:** Exploration – Das Web jenseits von SPAs und CRUDs  
**Schwerpunkt:** WebXR Device API und Web Audio API
