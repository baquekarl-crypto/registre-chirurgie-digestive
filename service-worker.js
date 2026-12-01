const cachePrefix = 'digestive-register-shell-';
// Advance this version whenever an asset in the app shell changes.
const cacheName = cachePrefix + 'v23';
const shell = [
  'registre/pdf/memo-asbo.pdf', 'registre/pdf/memo-abces.pdf', 'registre/pdf/memo-fissure.pdf', 'registre/pdf/memo-rectorragie.pdf', 'registre/pdf/memo-bypass.pdf', 'registre/pdf/memo-fuite.pdf', 'registre/pdf/memo-stomie.pdf', 'registre/pdf/memo-dpc.pdf', 'registre/pdf/memo-nutrition.pdf', 'registre/pdf/memo-antibioprophylaxie.pdf', 'registre/pdf/memo-checklist.pdf', 'registre/pdf/memo-degradation.pdf', 'registre/pdf/memo-hemorragie.pdf', 'registre/pdf/memo-hepatectomie.pdf', 'registre/pdf/memo-thrombose.pdf',
  'registre/index.html', 'registre/registre.js', 'registre/coffre.js', 'registre/parcours.js', 'registre/photos.js',
  'registre/connaissances.js', 'atlas/index.html', 'atlas/atlas.js',
  'navigation.css', 'app-install.js', 'manifest.webmanifest',
  'icons/registre-180.png', 'icons/registre-192.png', 'icons/registre-512.png',
];
const appUrls = new Set(shell.map((path) => new URL(path, self.registration.scope).href));

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) =>
    cache.addAll([...appUrls].map((url) => new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys
    .filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
    .map((name) => caches.delete(name)))));
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || !appUrls.has(url.href)) return;
  event.respondWith(caches.open(cacheName).then(async (cache) =>
    await cache.match(event.request) ?? fetch(event.request)));
});
