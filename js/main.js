// ===== JavaScript =====
// Hier kommt später das Verhalten der Website hinein:
// Dark-Mode-Umschalter, Mobile-Menü, Karussell usw.


// =========================================================
// THEME-TOGGLE (Light/Dark Mode)
// Aufbau wie im Unterricht (Museum-Projekt, theme-toggle.js)
// =========================================================

// DOMContentLoaded = warten, bis das ganze HTML geladen ist.
// Erst dann gibt es alle Elemente, die wir mit querySelector suchen.
document.addEventListener("DOMContentLoaded", () => {

    // Button über seine id suchen (# = id, wie im CSS)
    const toggle = document.querySelector("#toggle-theme");

    // Falls es auf einer Seite keinen Toggle gibt: hier aufhören, sonst gäbe es einen Fehler
    if (!toggle) return;

    // localStorage = kleiner Speicher im Browser, der auch nach dem Schliessen bleibt.
    // So bleibt der gewählte Modus auf allen Seiten und beim nächsten Besuch erhalten.
    // || "light" = falls noch nichts gespeichert ist, Light Mode nehmen.
    const saved = localStorage.getItem("theme") || "light";
    setTheme(saved);

    // Bei jedem Klick auf den Button:
    toggle.addEventListener("click", () => {
        // ? : = Kurzform von if/else: Ist es gerade "light", dann "dark", sonst "light"
        const next = document.body.dataset.theme === "light" ? "dark" : "light";

        // Weicher Übergang: Klasse kurz setzen (CSS .theme-uebergang) …
        document.body.classList.add("theme-uebergang");
        setTheme(next);
        localStorage.setItem("theme", next);    // Wahl speichern

        // … und nach 400 ms (so lange dauert der Übergang) wieder entfernen
        setTimeout(() => {
            document.body.classList.remove("theme-uebergang");
        }, 400);
    });

    // Funktion: setzt das Theme und hält den Button für Screenreader aktuell
    function setTheme(theme) {
        document.body.dataset.theme = theme;    // ändert <body data-theme="…"> → CSS tauscht die Farb-Variablen
        // aria-pressed = "true", wenn der Dark Mode an ist
        toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
});


// =========================================================
// KARUSSELL (Startseite, «Meine Bilder»)
// Das JavaScript merkt sich nur, welches Bild in der Mitte ist (Variable «aktiv»).
// Daraus berechnet es für jedes Bild eine Position und schreibt sie ins Attribut
// data-position. Wie die Positionen aussehen, bestimmt das CSS.
// =========================================================
document.addEventListener("DOMContentLoaded", () => {

    const karussell = document.querySelector(".karussell");
    if (!karussell) return;                     // nur auf Seiten mit Karussell weitermachen

    // querySelectorAll = ALLE passenden Elemente (als Liste), nicht nur das erste
    const eintraege = karussell.querySelectorAll(".karussell-eintrag");
    const punkte = karussell.querySelectorAll(".karussell-punkt");
    const zurueck = karussell.querySelector(".karussell-zurueck");
    const weiter = karussell.querySelector(".karussell-weiter");
    const anzahl = eintraege.length;            // .length = Anzahl Elemente in der Liste (hier 5)

    let aktiv = 1;                              // Start: Bild 2 (Big Ben) in der Mitte, wie im Figma. Zählen beginnt bei 0!

    // Abstand zur Mitte → Name der Position
    const positionen = {
        "-2": "weg-links",
        "-1": "links",
        "0": "mitte",
        "1": "rechts",
        "2": "weg-rechts"
    };

    // Funktion: zeigt das Bild mit der Nummer «index» in der Mitte
    function zeigeBild(index) {
        // % = Rest einer Division. So wird aus -1 die 4 und aus 5 die 0 → Endlosschleife
        aktiv = (index + anzahl) % anzahl;

        // forEach = für jedes Element der Liste einmal ausführen (eintrag = Element, i = Nummer)
        eintraege.forEach((eintrag, i) => {
            let abstand = i - aktiv;            // wie weit ist dieses Bild von der Mitte entfernt?

            // Im Kreis denken: mehr als 2 Schritte nach rechts ist dasselbe wie links herum
            if (abstand > 2) abstand -= anzahl;
            if (abstand < -2) abstand += anzahl;

            eintrag.dataset.position = positionen[abstand];   // dataset.position = Attribut data-position

            // Unsichtbare Bilder für Screenreader ausblenden
            eintrag.setAttribute("aria-hidden", Math.abs(abstand) === 2 ? "true" : "false");
        });

        // Punkte aktualisieren: nur der Punkt des aktiven Bildes bekommt aria-current="true"
        punkte.forEach((punkt, i) => {
            punkt.setAttribute("aria-current", i === aktiv ? "true" : "false");
        });
    }

    // --- Pfeile ---
    weiter.addEventListener("click", () => {
        zeigeBild(aktiv + 1);
    });

    zurueck.addEventListener("click", () => {
        zeigeBild(aktiv - 1);
    });

    // --- Punkte: direkt zu einem Bild springen ---
    punkte.forEach((punkt, i) => {
        punkt.addEventListener("click", () => {
            zeigeBild(i);
        });
    });

    // --- Klick auf ein Nachbarbild: dieses Bild in die Mitte holen ---
    eintraege.forEach((eintrag, i) => {
        eintrag.addEventListener("click", () => {
            if (eintrag.dataset.position !== "mitte") {   // !== = ist NICHT gleich
                zeigeBild(i);
            }
        });
    });

    // --- Wischen auf dem Handy ---
    const liste = karussell.querySelector(".karussell-liste");
    let startX = 0;                             // wo der Finger den Bildschirm berührt hat

    // touchstart = Finger berührt den Bildschirm
    liste.addEventListener("touchstart", (event) => {
        startX = event.touches[0].clientX;      // waagrechte Position des Fingers merken
    });

    // touchend = Finger wird losgelassen
    liste.addEventListener("touchend", (event) => {
        const endX = event.changedTouches[0].clientX;
        const strecke = endX - startX;          // positiv = nach rechts gewischt, negativ = nach links

        if (strecke < -50) zeigeBild(aktiv + 1);  // mehr als 50px nach links → nächstes Bild
        if (strecke > 50) zeigeBild(aktiv - 1);   // mehr als 50px nach rechts → vorheriges Bild
    });

    // Start: Positionen einmal setzen
    zeigeBild(aktiv);
});


// =========================================================
// DREH-KARTEN («Mehr über mich»)
// Desktop dreht die Karten mit CSS :hover.
// Hier: Antippen auf dem Handy und Bedienung mit der Tastatur.
// =========================================================
document.addEventListener("DOMContentLoaded", () => {

    const karten = document.querySelectorAll(".dreh-karte");
    if (karten.length === 0) return;            // keine Karten auf dieser Seite → nichts tun

    // matchMedia prüft eine Media Query in JavaScript (wie @media im CSS).
    // (hover: hover) = Gerät hat eine Maus. Dann dreht schon das CSS beim Hovern.
    const hatMaus = window.matchMedia("(hover: hover)").matches;

    karten.forEach((karte) => {

        // Antippen (nur ohne Maus, sonst würde Klick + Hover sich in die Quere kommen)
        karte.addEventListener("click", () => {
            if (!hatMaus) {                     // ! = «nicht»
                // classList.toggle = Klasse hinzufügen, wenn sie fehlt, sonst entfernen → Karte dreht hin und zurück
                karte.classList.toggle("ist-gedreht");
            }
        });

        // Tastatur: Enter oder Leertaste dreht die Karte (sie ist dank tabindex="0" erreichbar)
        karte.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {   // || = «oder»
                event.preventDefault();         // verhindert, dass die Leertaste die Seite nach unten scrollt
                karte.classList.toggle("ist-gedreht");
            }
        });
    });
});
