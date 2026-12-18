const CACHE_NAME = "plot-to-port-v15";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/app.js",
  "./js/utils.js",
  "./js/i18n.js",
  "./js/content_en.js",
  "./js/content_fr.js",
  "./js/content_es.js",
  "./js/cases_en.js",
  "./js/cases_fr.js",
  "./js/cases_es.js",
  "./js/views_part1.js",
  "./js/views_part2.js",
  "./js/views_part3.js",
  "./js/views_support.js",
  "./js/hero_icons.js",
  "./assets/team/andres.jpg",
  "./assets/team/iryna.jpg",
  "./assets/team/klas.jpg",
  "./assets/team/olman.jpg",
  "./data/africa_overview.json",
  "./data/africa_eu_map.json",
  "./data/official_links.json"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS)));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
        }
        return resp;
      })
      .catch(() => caches.match(e.request))
  );
});
