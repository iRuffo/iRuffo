// Guarda o app inteiro no aparelho. Mude a versão ao publicar alterações.
const PRE = "receita-", CACHE = PRE + "84ecd92a19";
const ARQUIVOS = [
  "./",
  "app.js",
  "data/aduana.js",
  "data/base.js",
  "data/basicas1.js",
  "data/basicas2.js",
  "data/complemento.js",
  "data/contab.js",
  "data/enderecos.js",
  "data/estilo.js",
  "data/fgv.js",
  "data/fgvdicas.js",
  "data/legtrib.js",
  "data/tributario.js",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "icons.js",
  "index.html",
  "manifest.webmanifest",
  "siglas.js",
  "style.css",
  "visuals.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PRE) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Aparelho primeiro: abre na hora, mesmo com sinal ruim.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE)
    .then((c) => c.match(e.request, { ignoreSearch: true }))
    .then((r) => r || fetch(e.request)));
});
