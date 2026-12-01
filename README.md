# IM1 – Mein Lieblingsobjekt: Fujifilm X100VI

Website für den Leistungsnachweis in Interaktive Medien I (Multimedia Production, FHGR).
Design: Figma-Datei «IM 1 – Konzeption» (Desktop & Mobile, Light & Dark Mode).

## Ordnerstruktur

```
im1/
├── index.html              → Startseite (Home)
├── ueber-mich.html         → (folgt) Seite «Über mich» inkl. Impressum
├── kontakt.html            → (folgt) Seite «Kontakt» mit Formular
│
├── css/                    → alle Gestaltungs-Dateien (Cascading Style Sheets)
│   ├── resets.css          → entfernt Browser-Standardabstände, damit alle Browser gleich starten
│   ├── fonts.css           → bindet die Schriften ein (@font-face)
│   └── style.css           → das eigentliche Design (Variablen, Layout, Komponenten)
│
├── js/                     → JavaScript (Verhalten/Interaktion)
│   └── main.js             → Dark Mode, Mobile-Menü, Karussell usw.
│
├── fonts/                  → Schriftdateien, lokal gespeichert
│
└── img/                    → alle Bilder, nach Seite bzw. Typ sortiert
    ├── home/               → Startseite
    │   ├── kamera-x100vi.png
    │   ├── karussell-big-ben.jpg
    │   ├── karussell-butter-rock.jpg
    │   ├── karussell-pilatus.jpg
    │   ├── karussell-strand.jpg
    │   └── karussell-velo.jpg
    ├── ueber-mich/         → Seite «Über mich»
    │   ├── impressum.jpg
    │   ├── moment-bungee.jpg
    │   ├── moment-swissskills.jpg
    │   ├── moment-weihnachten.jpg
    │   └── portrait.png
    └── icons/              → kleine Grafiken als SVG
        └── stern.svg
```

## Warum so?

**Warum heisst die Startseite `index.html`?**
Ruft man nur einen Ordner oder eine Domain auf, öffnet der Server automatisch die Datei `index.html`.

**Warum drei Ordner (css, js, img)?**
Inhalt, Gestaltung und Verhalten sind getrennt. HTML sagt, *was* auf der Seite steht. CSS sagt, *wie*
es aussieht. JavaScript sagt, *was passiert*, wenn man etwas anklickt. So findet man alles schneller,
und eine CSS-Datei kann für alle drei Seiten gelten.

**Warum diese Dateinamen?**
Nur Kleinbuchstaben, keine Umlaute und keine Leerzeichen. Server unterscheiden oft Gross- und
Kleinschreibung, und ein «ü» oder ein Leerzeichen wird in einer URL zu `%C3%BC` oder `%20`.

**Warum relative Pfade?**
Alle Links sind relativ (z. B. `./img/home/kamera-x100vi.jpg`), damit die Website überall funktioniert,
egal ob lokal auf dem Computer oder auf einem Server.

**Warum Schriften lokal?**
Werden Schriften direkt von Google geladen, wird die IP-Adresse der Besucher:innen an Google übertragen
(Datenschutz). Lokal gespeichert passiert das nicht.

**Warum JPG, PNG und SVG?**
- **JPG** für Fotos: kleine Dateien, viele Farben.
- **PNG** wenn ein Bild einen transparenten Hintergrund braucht.
- **SVG** für Icons: Vektorgrafik, bleibt in jeder Grösse scharf und lässt sich mit CSS einfärben.

## Schriften (aus dem Figma)

| Verwendung              | Schrift              |
|-------------------------|----------------------|
| Titel (H1–H3)           | Lilita One           |
| Text, H4                | DM Sans              |
| Handschrift-Akzente     | Nothing You Could Do |
