// === KIDSDESK v67 FAST OFFLINE BASE DESK + MODULAR "PACK MY DESK" SERVICE WORKER ===
const CACHE_NAME = "kidsdesk-pwa-v67-packdesk";
const BASE_SHELL_ASSETS = [
  "/",
  "/index.html",
  "/manifest.json",
  "/icon-192.png",
  "/icon-512.png",
  "/catalog.json",
  "/books/catalog-index.json"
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
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((clients) => {
        clients.forEach((c) => {
          try { c.postMessage({ type: "KD_SW_HEALED", ver: "67" }); } catch (_e) {}
        });
      })
  );
});

self.addEventListener("message", (event) => {
  const msg = (event && event.data) || {};
  if (msg.type === "KD_PURGE_URLS" && Array.isArray(msg.urls)) {
    event.waitUntil(
      caches.open(CACHE_NAME).then((cache) =>
        Promise.allSettled(
          msg.urls.map((rawUrl) => {
            try {
              const u = new URL(rawUrl, self.location.origin);
              return Promise.all([
                cache.delete(rawUrl),
                cache.delete(u.pathname, { ignoreSearch: true })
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

  const isMedia = u.pathname.startsWith("/api/kids/r2-media/");
  if (u.pathname.startsWith("/api/") && !isMedia) return;

  const isHtmlNav = req.mode === "navigate" || u.pathname === "/" || u.pathname === "/index.html";
  const isCatalogOrChunk = u.pathname === "/catalog.json" ||
    u.pathname === "/books/catalog-index.json" ||
    u.pathname.startsWith("/books/shelf-") ||
    u.pathname.startsWith("/packs/");

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const lookupCached = async () => {
      if (isHtmlNav) {
        return (await cache.match("/index.html", { ignoreSearch: true })) ||
          (await cache.match("/", { ignoreSearch: true }));
      }
      return (await cache.match(req)) || (await cache.match(u.pathname, { ignoreSearch: true }));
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
        if (u.pathname === "/catalog.json" || u.pathname === "/books/catalog-index.json") {
          event.waitUntil(
            fetchWithTimeout(req, { cache: "no-cache", credentials: "same-origin" }, 3500)
              .then((fresh) => {
                if (fresh && fresh.status === 200) return cache.put(u.pathname, fresh.clone());
              })
              .catch(() => {})
          );
        }
        return cachedHit;
      }
    }

    // 3) Fast 2,200ms network race for HTML & uncached assets so spotty signal never stalls desk boot
    try {
      const netRes = await fetchWithTimeout(
        req,
        {
          cache: isHtmlNav ? "no-cache" : (isMedia ? "default" : "no-cache"),
          credentials: "same-origin"
        },
        isHtmlNav ? 2200 : 6500
      );
      if (netRes && netRes.status === 200) {
        const keyToStore = isHtmlNav ? "/index.html" : (isCatalogOrChunk ? u.pathname : req);
        cache.put(keyToStore, netRes.clone()).catch(() => {});
      }
      return netRes;
    } catch (_err) {
      const hit = await lookupCached();
      return hit || new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
  })());
});
