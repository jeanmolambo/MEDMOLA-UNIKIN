const NOM_CACHE = "medmola-unikin-v8";

const FICHIERS_A_CACHER = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./images/unikin.png",
    "./images/unikin2.png",
    "./images/stestho.png",
    "./images/coeur3d.png",
    "./images/crane3d.png",
    "./images/thorax3d.png",
    "./models/cerveau.glb",
    "./models/cerveau et vaisseaux.glb",
    "./models/corps.glb",
    "./models/les lobes du cerveau.glb"
];

self.addEventListener("install", function(event) {
    self.skipWaiting();
    event.waitUntil(
        caches.open(NOM_CACHE).then(function(cache) {
            return cache.addAll(FICHIERS_A_CACHER);
        })
    );
});

self.addEventListener("activate", function(event) {
    event.waitUntil(
        caches.keys().then(function(cles) {
            return Promise.all(
                cles.map(function(cle) {
                    if (cle !== NOM_CACHE) {
                        return caches.delete(cle);
                    }
                })
            );
        })
    );
    return self.clients.claim();
});

self.addEventListener("fetch", function(event) {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(function(reponseCache) {
            if (reponseCache) {
                return reponseCache;
            }
            return fetch(event.request).then(function(reponseReseau) {
                if (reponseReseau && reponseReseau.status === 200) {
                    const copieReponse = reponseReseau.clone();
                    caches.open(NOM_CACHE).then(function(cache) {
                        cache.put(event.request, copieReponse);
                    });
                }
                return reponseReseau;
            });
        })
    );
});
