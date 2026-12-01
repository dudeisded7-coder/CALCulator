const cacheName = "calculator-course-v12";
const appFiles = [
  "/",
  "/styles.css",
  "/content.js",
  "/toolkits.js",
  "/vendor/anime.min.js",
  "/app.js",
  "/install.js",
  "/manifest.webmanifest",
  "/icon.svg",
  "/physics/index.html",
  "/physics/css/style.css",
  "/physics/js/app.js"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(appFiles)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(name => name.startsWith("fieldnotes-course-") || name.startsWith("calculator-course-")).filter(name => name !== cacheName).map(name => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const requestUrl = new URL(event.request.url);
  if (event.request.method !== "GET" || requestUrl.origin !== self.location.origin || requestUrl.pathname.startsWith("/api/")) return;

  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).catch(() => caches.match("/")));
    return;
  }

  event.respondWith(
    caches.match(event.request).then(async cached => {
      if (cached) return cached;
      const response = await fetch(event.request);
      if (response.ok) {
        const cache = await caches.open(cacheName);
        await cache.put(event.request, response.clone());
      }
      return response;
    })
  );
});
