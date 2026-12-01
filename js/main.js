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
            if (gewischt) return;               // nach einem Wischen keinen zusätzlichen Klick auslösen
            if (eintrag.dataset.position !== "mitte") {   // !== = ist NICHT gleich
                zeigeBild(i);
            }
        });
    });

    // --- Wischen: mit dem Finger UND mit der Maus ---
    // pointer… = «Zeiger»-Ereignisse. Sie funktionieren für Finger, Maus und Stift gleichzeitig.
    const liste = karussell.querySelector(".karussell-liste");
    let startX = 0;                             // wo der Finger / die Maus angefangen hat
    let gewischt = false;                       // merkt sich, ob gerade gewischt wurde

    // pointerdown = Finger berührt den Bildschirm bzw. Maustaste wird gedrückt
    liste.addEventListener("pointerdown", (event) => {
        startX = event.clientX;                 // waagrechte Position merken
        gewischt = false;
    });

    // pointerup = Finger wird losgelassen bzw. Maustaste losgelassen
    liste.addEventListener("pointerup", (event) => {
        const strecke = event.clientX - startX; // positiv = nach rechts gewischt, negativ = nach links

        if (strecke < -50) {                    // mehr als 50px nach links → nächstes Bild
            zeigeBild(aktiv + 1);
            gewischt = true;
        }
        if (strecke > 50) {                     // mehr als 50px nach rechts → vorheriges Bild
            zeigeBild(aktiv - 1);
            gewischt = true;
        }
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


// =========================================================
// KONTAKTFORMULAR: prüfen, Fehler zeigen, Danke-Fenster öffnen
// Es gibt keinen Server: Die Daten werden nicht verschickt.
// Das Formular zeigt nur, wie es sich für Besuchende anfühlen würde.
// =========================================================
document.addEventListener("DOMContentLoaded", () => {

    const formular = document.querySelector(".formular");
    if (!formular) return;                      // nur auf der Kontaktseite

    const fehler = formular.querySelector(".formular-fehler");
    const danke = document.querySelector(".danke");
    // alle Felder mit dem Attribut required (Name, E-Mail, Ort, Checkbox)
    const pflichtfelder = formular.querySelectorAll("[required]");

    // submit = das Formular wird abgeschickt (Klick auf «Absenden» oder Enter)
    formular.addEventListener("submit", (event) => {
        event.preventDefault();                 // Standardverhalten stoppen: Seite nicht neu laden / nicht wegschicken

        let alleOk = true;                      // wir gehen davon aus, dass alles stimmt …

        pflichtfelder.forEach((feld) => {
            // checkValidity() = fragt den Browser: Erfüllt dieses Feld seine Regeln?
            // (required = nicht leer, type="email" = mit @ usw., Checkbox = angehakt)
            if (feld.checkValidity()) {
                feld.setAttribute("aria-invalid", "false");
            } else {
                feld.setAttribute("aria-invalid", "true");   // → CSS zeigt roten Rahmen, Screenreader sagen «ungültig»
                alleOk = false;                 // … bis ein Feld nicht stimmt
            }
        });

        if (!alleOk) {
            fehler.hidden = false;              // Fehlermeldung anzeigen
            // erstes falsches Feld anspringen, damit man direkt korrigieren kann
            formular.querySelector('[aria-invalid="true"]').focus();
            return;                             // hier aufhören, kein Danke-Fenster
        }

        // Alles korrekt:
        fehler.hidden = true;                   // Fehlermeldung ausblenden (falls sie vorher sichtbar war)
        formular.reset();                       // reset() = alle Felder leeren
        pflichtfelder.forEach((feld) => feld.removeAttribute("aria-invalid"));
        danke.showModal();                      // Danke-Fenster öffnen (Modal = Rest der Seite ist gesperrt)
    });

    // Sobald man ein rot markiertes Feld korrigiert, verschwindet die Markierung
    pflichtfelder.forEach((feld) => {
        // input = bei jeder Eingabe; change = bei der Checkbox (anhaken)
        ["input", "change"].forEach((ereignis) => {
            feld.addEventListener(ereignis, () => {
                if (feld.checkValidity()) {
                    feld.setAttribute("aria-invalid", "false");
                }
            });
        });
    });

    // Klick auf den dunklen Hintergrund schliesst das Danke-Fenster (wie im Figma).
    // getBoundingClientRect() = Position und Grösse der Karte auf dem Bildschirm.
    // Liegt der Klick ausserhalb dieser Fläche, war es der Hintergrund.
    danke.addEventListener("click", (event) => {
        const karte = danke.getBoundingClientRect();
        const aussen =
            event.clientX < karte.left || event.clientX > karte.right ||   // links oder rechts daneben
            event.clientY < karte.top  || event.clientY > karte.bottom;    // oberhalb oder unterhalb

        if (aussen) {
            danke.close();                      // close() = Fenster schliessen
        }
    });
});


// =========================================================
// MOBILE-MENÜ (Hamburger)
// Klick auf den Hamburger öffnet das Vollbild-Menü, nochmals Klick (jetzt ein X) schliesst es.
// Das Aussehen macht das CSS über die Klasse «menue-offen» am body.
// =========================================================
document.addEventListener("DOMContentLoaded", () => {

    const menuButton = document.querySelector(".menu-button");
    if (!menuButton) return;

    let schliessTimer;                          // merkt sich den laufenden setTimeout, damit man ihn abbrechen kann

    // Funktion: Menü öffnen (offen = true) oder schliessen (offen = false)
    function setzeMenue(offen) {
        const body = document.body;

        if (offen) {
            clearTimeout(schliessTimer);        // falls das Menü gerade am Schliessen war: abbrechen
            body.classList.remove("menue-schliesst");
            body.classList.add("menue-offen");  // CSS: Menü gleitet herein
        } else if (body.classList.contains("menue-offen")) {   // nur schliessen, wenn es wirklich offen ist
            // Zuerst die Klasse «menue-schliesst» setzen → CSS spielt die Animation «menue-raus» ab …
            body.classList.add("menue-schliesst");
            // … und erst nach 400 ms (Dauer der Animation) das Menü wirklich entfernen
            schliessTimer = setTimeout(() => {
                body.classList.remove("menue-offen", "menue-schliesst");
            }, 400);
        }

        menuButton.setAttribute("aria-expanded", offen ? "true" : "false");   // für Screenreader und fürs CSS (X)
        menuButton.setAttribute("aria-label", offen ? "Menü schliessen" : "Menü öffnen");
    }

    // Klick auf Hamburger bzw. X
    menuButton.addEventListener("click", () => {
        const istOffen = menuButton.getAttribute("aria-expanded") === "true";
        setzeMenue(!istOffen);                  // ! = umkehren: offen → zu, zu → offen
    });

    // Klick auf einen Link im offenen Menü: zuerst hinausgleiten, dann die neue Seite öffnen
    const menueLinks = document.querySelectorAll(".nav-link, .header .logo");   // die drei Links + das Logo im Menü
    menueLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            if (!document.body.classList.contains("menue-offen")) return;   // Menü zu (z. B. Desktop) → normal weiter

            event.preventDefault();             // Seitenwechsel kurz zurückhalten …
            setzeMenue(false);                  // … Menü gleitet hinaus (0.4 s) …
            // Neue Seite schon nach 150 ms anfordern, nicht erst am Ende der Animation (400 ms).
            // Der Browser zeigt die alte Seite (mit dem hinausgleitenden Menü) so lange weiter,
            // bis die neue Seite geladen ist → Laden und Animation laufen gleichzeitig.
            setTimeout(() => {
                window.location.href = link.href;
            }, 150);
        });
    });

    // Esc-Taste schliesst das Menü
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setzeMenue(false);
        }
    });

    // Wird das Fenster auf Desktop-Grösse gezogen, Menü schliessen (dort gibt es kein Overlay)
    window.addEventListener("resize", () => {
        if (window.innerWidth >= 1512) {       // gleicher Breakpoint wie im CSS
            setzeMenue(false);
        }
    });
});
