// === KIDSDESK v66b NETWORK-FIRST SELF-HEALING HOMESCREEN SERVICE WORKER ===
const CACHE_NAME = "kidsdesk-pwa-v66c-netfirst";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : Promise.resolve()))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((clients) => {
        clients.forEach((c) => {
          try { c.postMessage({ type: "KD_SW_HEALED", ver: "66c" }); } catch (_e) {}
        });
      })
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  const isMedia = u.pathname.startsWith("/api/kids/r2-media/");
  if (u.pathname.startsWith("/api/") && !isMedia) return;
  const isHtmlNav = req.mode === "navigate" || u.pathname === "/" || u.pathname === "/index.html";

  event.respondWith((async () => {
    try {
      const netRes = await fetch(req, {
        cache: isHtmlNav ? "no-store" : (isMedia ? "default" : "no-cache"),
        credentials: "same-origin"
      });
      if (netRes && netRes.status === 200) {
        const clone = netRes.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(isHtmlNav ? "/index.html" : req, clone).catch(() => {});
        }).catch(() => {});
      }
      return netRes;
    } catch (_err) {
      const hit = (isHtmlNav ? await caches.match("/index.html", { ignoreSearch: true }) : null)
        || await caches.match(req)
        || await caches.match(u.pathname, { ignoreSearch: true });
      return hit || new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    }
  })());
});
