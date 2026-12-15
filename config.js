// ============================================================
//  KONFIGŪRACIJA  —  pakeisk bet ką ir perkrauk puslapį
//  (daryk Ctrl+Shift+R / hard-refresh, kad naršyklė neužkrautu seno)
// ============================================================

window.CONFIG = {

  // ---------- PUSLAPIS ----------
  page: {
    title: "Pranešimai",           // Naršyklės skirtuko pavadinimas
    lang: "lt",                    // Kalba (lt, en, ...)
  },

  // ---------- PROGRAMĖLĖ (PWA) ----------
  // Šie duomenys naudojami automatiškai sugeneruotam manifest.json
  app: {
    name: "Pranešimų programa",              // Pilnas pavadinimas
    shortName: "Pranešimai",                 // Trumpas (po Home Screen ikona)
    description: "Siunčia priminimus kas nustatytą laiką",
    themeColor: "#ffffff",                   // Viršutinės juostos spalva
    backgroundColor: "#ffffff",              // Fonas paleidžiant
    display: "standalone",                   // "standalone" | "fullscreen" | "minimal-ui" | "browser"

    // Gali turėti kelias skirtingo dydžio ikonas. Jei neturi paveikslėlių,
    // palik tuščią masyvą [] — viskas veiks, tik nebus ikonos.
    icons: [
      { src: "./icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "./icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }
    ]
  },

  // ---------- PRANEŠIMO TURINYS IR ELGSENA ----------
  notification: {
    title: "Pranešimas",                     // Pranešimo antraštė
    body:  "Labas, kaip tau sekasi?",        // Pranešimo tekstas

    icon:  "./icon-192.png",                 // Didelė ikona pranešime ("" = nebus)
    badge: "./badge-96.png",                 // Maža ikona Android status bar'e ("" = nebus)
    image: "",                               // Didelė nuotrauka po tekstu (Chrome) ("" = nebus)

    // tag:
    //   null  → kiekvienas pranešimas atskiras (rekomenduojama)
    //   bet koks tekstas → naujas pakeičia seną su tuo pačiu tag'u
    tag: null,

    requireInteraction: true,                // true = nelaukia, kol pats išnyks
    renotify: false,                         // true = vėl signalizuoja, kai tas pats tag
    silent: false,                           // true = be garso
    vibrate: [200, 100, 200],                // Android vibracija (ms); null = ne
    dir: "ltr",                              // "ltr" | "rtl" | "auto"
    lang: "lt",
    timestamp: undefined,                    // Date'os laikas (ms); undefined = dabar

    // Mygtukai pranešime (nebūtina). Pvz:
    // actions: [
    //   { action: "ok",   title: "Gerai" },
    //   { action: "open", title: "Atidaryti" }
    // ]
    actions: [],

    // Laisvi duomenys, kurie perduodami į notificationclick įvykį (sw.js)
    data: { url: "./" }
  },

  // ---------- FORMOS NUMATYTOSIOS REIKŠMĖS ----------
  defaults: {
    interval: 5,       // intervalas sekundėmis
    count:    3,       // kiek pranešimų siųsti
  },

  // ---------- MYGTUKŲ IR TEKSTŲ VERTIMAI ----------
  texts: {
    intervalLabel: "Interval (seconds)",
    countLabel:    "Number of messages",
    startButton:   "Start",
    stopButton:    "Stop",
    testButton:    "Test one notification",
    statusStopped: "Status: stopped",
    statusRunning: "Status: running",
    statusReady:   "Status: ready (permission granted)",
    statusNotReq:  "Status: permission not requested yet — click Start",
    statusDenied:  "Status: permission denied — enable it in browser site settings",
    statusNoApi:   "Status: Notification API unavailable in this browser",
    statusInsecure:"Status: not a secure context — must be https://",
  }
};