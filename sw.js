/* Guarda la app dentro del móvil/Mac para que abra al instante y funcione
   sin conexión en el taller. Los pedidos NO pasan por aquí: viven en el
   navegador de cada dispositivo. */
const VERSION = "cortes-v10";   // súbelo (v2, v3…) cada vez que cambies la app
const ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "iconos/icono-180.png", "iconos/icono-192.png", "iconos/icono-512.png", "fuentes/ibm-plex-sans-latin-400-normal.woff2", "fuentes/ibm-plex-sans-latin-600-normal.woff2", "fuentes/ibm-plex-sans-latin-700-normal.woff2", "fuentes/ibm-plex-mono-latin-500-normal.woff2", "fuentes/ibm-plex-mono-latin-600-normal.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Primero internet, sin la caché del navegador (GitHub guarda 10 min), para tener siempre la última versión; sin conexión, lo guardado.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: "no-cache"}).then(r => {
    if (r.ok){ const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request).then(g => g || caches.match("index.html"))));
});
