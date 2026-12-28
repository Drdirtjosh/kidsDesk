// === KIDSDESK v82 FAST OFFLINE BASE DESK + MODULAR "PACK MY DESK" SERVICE WORKER ===
const CACHE_NAME = "kidsdesk-pwa-v199-stable";
const BASE_SHELL_ASSETS = [
  "./",
  "./index.html",
  "./playrug-library.js",
  "./meet-josh.html",
  "./orbie-calculator.html",
  "./orbie-munch.html",
  "./orbie-crossword.html",
  "./orbie-clock.html",
  "./orbie-map.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./parent-icon-192.png",
  "./parent-icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        BASE_SHELL_ASSETS.map((assetUrl) =>
          fetch(assetUrl, { cache: "reload", credentials: "same-origin" })
            .then((res) => (res && res.status === 200 ? cache.put(assetUrl, res) : null))
            .catch(() => null)
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : Promise.resolve()))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  const msg = (event && event.data) || {};
  if (msg.type === "KD_SKIP_WAITING") {
    self.skipWaiting();
    return;
  }
  if (msg.type === "KD_PURGE_URLS" && Array.isArray(msg.urls)) {
    event.waitUntil(
      caches.open(CACHE_NAME).then((cache) =>
        Promise.allSettled(
          msg.urls.map((rawUrl) => {
            try {
              const u = new URL(rawUrl, self.location.origin);
              return Promise.all([
                cache.delete(rawUrl),
                u.pathname.startsWith("/api/") ? Promise.resolve(false) : cache.delete(u.pathname, { ignoreSearch: true })
              ]);
            } catch (_e) {
              return cache.delete(rawUrl);
            }
          })
        )
      )
    );
  }
});

async function fetchWithTimeout(req, init, timeoutMs) {
  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(req, Object.assign({}, init || {}, { signal: ctrl.signal }));
    clearTimeout(tid);
    return res;
  } catch (err) {
    clearTimeout(tid);
    throw err;
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;

  const isMedia = u.pathname.startsWith("/api/kids/r2-media/") || u.pathname === "/api/book-art" || u.pathname === "./playrug-art.bin" || u.pathname === "./core-art.bin";
  if (u.pathname.startsWith("/api/") && !isMedia) return;
  if (u.pathname === "/r" || u.pathname.startsWith("/r/") || u.pathname === "/parent-remote" || u.pathname.startsWith("/parent-remote/") || u.pathname.startsWith("/p/")) return;

  const isDeskPath = u.pathname === "./" || u.pathname === "./index.html" || /^\/(?:@[^\/]+|(?:for|d|desk)\/[^\/]+)\/?$/i.test(u.pathname);
  const isHtmlNav = isDeskPath;
  const isCatalogOrChunk = u.pathname === "./catalog.json" ||
    u.pathname === "/books/catalog-index.json" ||
    u.pathname.startsWith("/books/shelf-") ||
    u.pathname.startsWith("/packs/");

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const lookupCached = async () => {
      if (isHtmlNav) {
        return (await cache.match("./index.html", { ignoreSearch: true })) ||
          (await cache.match("./", { ignoreSearch: true }));
      }
      const exactHit = await cache.match(req);
      if (exactHit) return exactHit;
      if (u.pathname.startsWith("/api/")) return undefined;
      return await cache.match(u.pathname, { ignoreSearch: true });
    };

    // 1) Instant 0ms offline response when device has Wi-Fi/Cellular turned off
    if (self.navigator && self.navigator.onLine === false) {
      const hit = await lookupCached();
      if (hit) return hit;
    }

    // 2) R2 book art & static pack/book JSONs: Cache-First with background refresh on catalog indexes
    if (isMedia || isCatalogOrChunk) {
      const cachedHit = await lookupCached();
      if (cachedHit) {
        if (u.pathname === "./catalog.json" || u.pathname === "/books/catalog-index.json") {
          event.waitUntil(
            fetchWithTimeout(req, { cache: "no-cache", credentials: "same-origin" }, 4500)
              .then((fresh) => {
                if (fresh && fresh.status === 200) return cache.put(u.pathname, fresh.clone());
              })
              .catch(() => {})
          );
        }
        return cachedHit;
      }
    }

    // 3) Generous 15,000ms network window for full 13 MB HTML updates so mobile Wi-Fi/5G NEVER aborts into stale cached HTML!
    try {
      const netRes = await fetchWithTimeout(
        req,
        {
          cache: isHtmlNav ? "no-store" : (isMedia ? "default" : "no-cache"),
          credentials: "same-origin"
        },
        isHtmlNav ? 15000 : 8000
      );
      if (netRes && netRes.status === 200) {
        const keyToStore = isHtmlNav ? "./index.html" : (isCatalogOrChunk ? u.pathname : req);
        cache.put(keyToStore, netRes.clone()).catch(() => {});
      }
      return netRes;
    } catch (_err) {
      const hit = await lookupCached();
      return hit || new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
  })());
});
