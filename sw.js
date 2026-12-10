const NOM_CACHE = "medmola-unikin-v4";
const FICHIERS_BASE = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./images/unikin.png",
    "./images/unikin2.png",
    "./images/stestho.png"
];

self.addEventListener("install", function(event) {
    self.skipWaiting();
    event.waitUntil(
        caches.open(NOM_CACHE).then(function(cache) {
            return cache.addAll(FICHIERS_BASE);
        })
    );
});

self.addEventListener("activate", function(event) {
    event.waitUntil(
        caches.keys().then(function(cles) {
            return Promise.all(
                cles.map(function(cle) {
                    if (cle !== NOM_CACHE) return caches.delete(cle);
                })
            );
        })
    );
    return self.clients.claim();
});

// Cache dynamique : tout PDF ou ressource locale ouvert est sauvegardé hors ligne
self.addEventListener("fetch", function(event) {
    if (event.request.method !== "GET") return;
    event.respondWith(
        caches.match(event.request).then(function(reponseCache) {
            if (reponseCache) return reponseCache;
            return fetch(event.request).then(function(reponseReseau) {
                if (!reponseReseau || reponseReseau.status !== 200 || reponseReseau.type !== "basic") {
                    return reponseReseau;
                }
                return caches.open(NOM_CACHE).then(function(cache) {
                    cache.put(event.request, reponseReseau.clone());
                    return reponseReseau;
                });
            });
        })
    );
});
