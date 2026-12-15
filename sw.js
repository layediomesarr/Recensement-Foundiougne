// Service worker du registre DMWM : permet d'ouvrir l'application sans internet.
// Les fichiers de l'application sont gardés sur l'appareil ; les données passent
// toujours par Supabase (jamais mises en cache ici).
const VERSION = "dmwm-2026-12-15";
const LOCAL = ["./", "./index.html", "./config.js", "./logo.png", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
const CDN = [
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm",
  "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/+esm",
  "https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap"
];
const EXT = ["cdn.jsdelivr.net", "fonts.googleapis.com", "fonts.gstatic.com"];

// Récupère un module et, récursivement, les modules qu'il importe (bundles jsDelivr).
async function garder(cache, url, vus) {
  if (vus.has(url) || vus.size > 60) return;
  vus.add(url);
  const r = await fetch(url, { mode: "cors" });
  if (!r.ok) return;
  await cache.put(url, r.clone());
  const type = r.headers.get("content-type") || "";
  if (!/javascript|css/.test(type)) return;
  const txt = await r.text();
  const liens = new Set();
  for (const m of txt.matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)) liens.add(new URL(m[1], url).href);
  for (const m of txt.matchAll(/url\((https:[^)]+)\)/g)) liens.add(m[1].replace(/["']/g, ""));
  await Promise.all([...liens].filter(u => EXT.includes(new URL(u).hostname)).map(u => garder(cache, u, vus).catch(() => {})));
}

self.addEventListener("install", ev => {
  ev.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(LOCAL);
    const vus = new Set();
    for (const u of CDN) await garder(c, u, vus).catch(() => {});
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", ev => {
  ev.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // Réseau d'abord (pour avoir la dernière version), copie locale si pas d'internet.
    ev.respondWith((async () => {
      const c = await caches.open(VERSION);
      try {
        const r = await fetch(req);
        if (r.ok) c.put(req, r.clone());
        return r;
      } catch (e) {
        return (await c.match(req, { ignoreSearch: true })) ||
               (req.mode === "navigate" ? await c.match("./index.html") : undefined) ||
               Response.error();
      }
    })());
  } else if (EXT.includes(url.hostname)) {
    // Bibliothèques et polices : copie locale d'abord.
    ev.respondWith((async () => {
      const c = await caches.open(VERSION);
      const hit = await c.match(req);
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok || r.type === "opaque") c.put(req, r.clone());
      return r;
    })());
  }
  // Tout le reste (Supabase) : directement au réseau.
});
