const CACHE_VER = "medmola-v5";
const ASSETS = [
    "./", "./index.html", "./style.css", "./script.js", "./manifest.json",
    "./js/model-viewer.min.js",
    "./images/unikin.png", "./images/unikin2.png", "./images/stestho.png",
    "./images/coeur3d.png", "./images/crane3d.png", "./images/thorax3d.png",
    "./models/cerveau.glb", "./models/cerveau et vaisseaux.glb",
    "./models/corps.glb", "./models/ les lobes du cerveau.glb"
];

self.addEventListener("install", e => {
    self.skipWaiting();
    e.waitUntil(caches.open(CACHE_VER).then(c => c.addAll(ASSETS)));
});

self.addEventListener("activate", e => {
    e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => k !== CACHE_VER && caches.delete(k)))));
    return self.clients.claim();
});

self.addEventListener("fetch", e => {
    if (e.request.method !== "GET") return;
    e.respondWith(
        caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
            if (res && res.status === 200 && res.type === "basic") {
                caches.open(CACHE_VER).then(c => c.put(e.request, res.clone()));
            }
            return res;
        }))
    );
});
