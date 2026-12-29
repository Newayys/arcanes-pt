/* Arcanes hors connexion : toute l'appli est gardée en cache, puis remplacée d'un bloc à chaque version. */
const CACHE = "arcanes2-43478f3abf";
const FICHIERS = ["./", "manifest.webmanifest", "data.js", "epreuves.js", "jury.js", "longs.js", "recit.js", "lieux.js", "coeur.js", "pourquoi.js", "avant.js", "histoire.js", "persos.js", "lecons.js", "chapitres.js", "film.js", "app.js", "fonts/4577a257.woff2", "fonts/4feb3ad8.woff2", "fonts/50207189.woff2", "fonts/54a74383.woff2", "fonts/a01093ba.woff2", "fonts/d57ede3e.woff2", "fonts/dc4fa2c8.woff2", "fonts/faea23b1.woff2", "fonts/fonts.css", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "img/atelier.webp", "img/christine.webp", "img/claude.webp", "img/dort.webp", "img/dos.webp", "img/escalier.webp", "img/fiacre.webp", "img/fusain.webp", "img/manet.webp", "img/pastel.webp", "img/pleinair.webp", "img/pluie.webp", "img/porte.webp", "img/quai.webp", "img/seine.webp", "img/train.webp"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => {
  let vieux = false; // anciennes versions, qui ne savent pas se recharger seules
  e.waitUntil(caches.keys().then(l => { vieux = l.some(k => k.startsWith("arcanes-")); return Promise.all(l.filter(k => /^arcanes2?-/.test(k) && k !== CACHE).map(k => caches.delete(k))); }).then(() => self.clients.claim())
    .then(() => { if (vieux) self.clients.matchAll({ type: "window" }).then(l => l.forEach(c => c.navigate(c.url).catch(() => {}))); }));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const cle = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(cle)).then(r => r || fetch(e.request)));
});
