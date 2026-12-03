/* Offline: app shell is cached; network first so updates arrive, cache as fallback. Bump VERSION on release. */
const VERSION = "ms-v10";
const SHELL = ["./", "index.html", "styles.css", "app.js", "data.js", "lessons2.js", "lessons3.js", "grammar.js", "grammar2.js", "manifest.webmanifest", "fonts/fonts.css", "fonts/inter-400.woff2", "fonts/inter-600.woff2", "fonts/oswald-500.woff2", "icons/icon-192.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { if (!r.ok || r.type !== "basic" || r.redirected) return caches.match(e.request, { ignoreSearch: true }).then(c => c || r); const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
