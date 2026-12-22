// Garde la page elle-même pour l'ouvrir sans réseau. Les données, elles, viennent toujours d'Internet.
const CACHE = "ecran-3", PAGE = ["./", "icone.svg", "manifest.webmanifest", "recettes-modele.xlsx"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(PAGE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("ecran-") && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (new URL(e.request.url).origin !== location.origin || e.request.method !== "GET") return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
