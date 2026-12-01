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
