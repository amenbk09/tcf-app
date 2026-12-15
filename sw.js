// Réseau d'abord, copie locale si le réseau manque.
const CACHE = "tcf-app-1", FICHIERS = ["./", "manifest.webmanifest", "icone-180.png", "icone-512.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("tcf-app-") && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || !(u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  e.respondWith(fetch(r).then((x) => { if (x.ok || x.type === "opaque") { const y = x.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(r, y))); } return x; }).catch(() => caches.match(r, { ignoreSearch: true }).then((x) => x || (r.mode === "navigate" ? caches.match("./") : Response.error()))));
});
