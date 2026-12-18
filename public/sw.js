const PAGE_CACHE = "warprime-pages-v1";
const ASSET_CACHE = "warprime-assets-v1";
const PRECACHE = ["/offline.html", "/manifest.webmanifest", "/icons/warprime-mark.svg", "/icons/warprime-mark-192.png", "/icons/warprime-mark-512.png", "/icons/warprime-mark-512-maskable.png", "/icons/apple-touch-icon.png"];
const MAX_PAGE_AGE = 5 * 60 * 1000;
const MAX_PAGES = 18;
const MAX_ASSETS = 90;
const NAVIGATION_NETWORK_TIMEOUT = 2200;

const STATIC_PAGES = new Set([
  "/", "/about", "/films", "/films/swarm", "/stories",
  "/stories/my-name-is-emotions",
  "/stories/my-boss-why-are-you-looking-at-me",
  "/videos", "/qcreate", "/qcreate/discover", "/ideas",
  "/community", "/forge", "/faq", "/contact", "/privacy",
  "/collaborations", "/updates", "/chat"
]);

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(PAGE_CACHE);
    await cache.addAll(PRECACHE);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keep = new Set([PAGE_CACHE, ASSET_CACHE]);
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("warprime-") && !keep.has(key)).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function trimCache(cache, limit) {
  const keys = await cache.keys();
  while (keys.length > limit) {
    await cache.delete(keys.shift());
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(ASSET_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok && response.type === "basic") {
    await cache.put(request, response.clone());
    await trimCache(cache, MAX_ASSETS);
  }
  return response;
}

async function getFreshPage(cache, key) {
  const cached = await cache.match(key);
  if (!cached) return null;
  const time = Number(cached.headers.get("x-warprime-cached-at") || 0);
  return time && Date.now() - time <= MAX_PAGE_AGE ? cached : null;
}

async function networkFirstWithFastFallback(request, key, event) {
  const networkPromise = fetch(request);

  // Keep the cache write alive without making the visitor wait for it.
  event.waitUntil(networkPromise.then(async (response) => {
    const type = response.headers.get("content-type") || "";
    if (response.ok && type.includes("text/html") && !response.headers.has("set-cookie")) {
      const headers = new Headers(response.headers);
      // Fetch exposes a decoded response body in the browser. Remove transfer
      // encoding/length metadata before constructing the cached wrapper.
      headers.delete("content-encoding");
      headers.delete("content-length");
      headers.delete("content-range");
      headers.set("x-warprime-cached-at", String(Date.now()));
      const copy = new Response(await response.clone().arrayBuffer(), {
        status: response.status,
        statusText: response.statusText,
        headers
      });
      const pageCache = await caches.open(PAGE_CACHE);
      await pageCache.put(key, copy);
      await trimCache(pageCache, MAX_PAGES);
    }
  }).catch(() => undefined));

  const cache = await caches.open(PAGE_CACHE);
  const freshCachedPromise = getFreshPage(cache, key);

  const quickResponse = await Promise.race([
    networkPromise,
    new Promise((resolve) => setTimeout(() => resolve(null), NAVIGATION_NETWORK_TIMEOUT))
  ]);

  if (quickResponse) return quickResponse;

  // A slow or stalled request must not hold navigation open indefinitely.
  // Prefer a recently cached page, then any previously cached page, and
  // finally the pre-cached offline screen. The network request may still
  // finish in the background and refresh the page cache for the next visit.
  const freshCached = await freshCachedPromise;
  if (freshCached) return freshCached;

  const stale = await cache.match(key);
  if (stale) return stale;

  return (await cache.match("/offline.html")) ||
    new Response("WarPrime is temporarily unavailable. Please try again.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/sw.js" || url.pathname.startsWith("/api/")) return;

  const isHashedStatic = url.pathname.startsWith("/_next/static/");
  const isOptimizedImage = url.pathname === "/_next/image";
  const isPublicImageOrIcon = /\.(?:svg|png|jpe?g|webp|avif|ico|woff2?)$/i.test(url.pathname);

  if (isHashedStatic || isOptimizedImage || isPublicImageOrIcon) {
    event.respondWith(cacheFirst(request).catch(async () => (await caches.match(request)) || new Response("", { status: 503 })));
    return;
  }

  if (request.mode === "navigate" && STATIC_PAGES.has(url.pathname)) {
    const key = new Request(url.origin + url.pathname, { method: "GET" });
    event.respondWith(networkFirstWithFastFallback(request, key, event));
  }
});
