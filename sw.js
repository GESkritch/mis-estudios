// Permite abrir la app sin internet: red primero, y lo guardado si no hay señal o está muy lenta.
const PREFIX = "mis-estudios-", CACHE = PREFIX + "v2", WAIT = 3500;
const FILES = ["./", "index.html", "calendario.html", "manifest.webmanifest", "assets/icon-192.png", "assets/icon-512.png", "assets/apple-touch-icon.png"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache:"reload" })))));
});

// La dirección se comparte con otras páginas: solo se borran las cachés de esta app.
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(all => Promise.all(all.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  const key = url.origin + url.pathname;
  const network = fetch(url.href, { cache:"no-cache" }).then(async res => {
    if (res.ok) await caches.open(CACHE).then(c => c.put(key, res.clone())).catch(() => {});
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(key) || (e.request.mode === "navigate" ? await cache.match("./") : undefined);
    if (!saved) return network;
    const slow = new Promise(done => setTimeout(done, WAIT));
    const res = await Promise.race([network, slow]).catch(() => null);
    return res && (res.ok || res.status === 404) ? res : saved;
  })());
});
