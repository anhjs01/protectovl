const CACHE_NAME = "para-ti-pwa-v107";
const base = self.registration.scope;
const asset = path => new URL(path, base).href;

// Solo se precarga lo necesario para abrir la portada y el calendario.
// Biblioteca, Lienzo, chat, instantáneas y juegos se guardan al visitarlos,
// evitando descargar todas esas secciones durante la instalación/actualización.
const CORE = [
  asset("./"),
  asset("index.html"),
  asset("cuenta.html"),
  asset("auth.js"),
  asset("guia-uso.js"),
  asset("inspiracion-serie.js"),
  asset("calendario.html"),
  asset("script-calendario.js"),
  asset("contenido-calendario.js"),
  asset("dias-extra-366-400.js"),
  asset("dias-extra-401-600.js"),
  asset("palabras-del-dia.js"),
  asset("comun.js"),
  asset("catalogo-canciones.js"),
  asset("reproductor.js"),
  asset("contenido-portada.js"),
  asset("script-portada.js"),
  asset("style.css"),
  asset("app.webmanifest"),
  asset("icon-192.png"),
  asset("icon-512.png"),
  asset("apple-touch-icon.png"),
  asset("instalacion.js")
];
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy).catch(() => {}));
      }
      return response;
    }).catch(async () => {
      const cached = await caches.match(event.request);
      if (cached) return cached;
      if (event.request.mode === "navigate") {
        return new Response("No hay conexión disponible. Vuelve a intentarlo.", {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
      return Response.error();
    })
  );
});
