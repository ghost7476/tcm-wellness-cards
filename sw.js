// TCM Wellness & Acupressure Mindmap Cards Offline Service Worker (PWA)
const CACHE_NAME = "tcm-wellness-cards-pwa-v20261229-2-callout-spacing";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./constitution.html",
  "./acupoints.html",
  "./herbs.html",
  "./cases.html",
  "./reference.html",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./styles.css",
  "./visuals.css",
  "./site_ux.css",
  "./home.css",
  "./app.js",
  "./visuals.js",
  "./site_ux.js",
  "./home.js",
  "./data/constitution_cards.js",
  "./data/acupoint_cards.js",
  "./data/acupoint_svg_overlay.js",
  "./data/herbs_db.js",
  "./data/tea_recipes.js",
  "./data/visuals_overlay.js",
  "./data/cases_data.js",
  "./data/reference_db.js",
  "./images/body_head_top.jpg",
  "./images/body_face_front.jpg",
  "./images/body_head_back.jpg",
  "./images/body_ear_pinna.jpg",
  "./images/body_torso_front.jpg",
  "./images/body_hand_back.jpg",
  "./images/body_forearm_inner.jpg",
  "./images/body_arm_outer.jpg",
  "./images/body_leg_outer.jpg",
  "./images/body_leg_inner.jpg",
  "./images/body_foot_top.jpg",
  "./images/body_foot_sole.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML pages so fresh updates show immediately (fallback to cache when offline)
  if (req.mode === "navigate" || url.pathname.endsWith(".html")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          const cacheKey = new Request(url.origin + url.pathname);
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
