const CACHE_NAME = 'fashion-assistant-v2';
const APP_SHELL = [
  './',
  './index.html',
  './auth.html',
  './mix-match.html',
  './style-finder.html',
  './head-to-toe.html',
  './occasion-filter.html',
  './styles.css',
  './manifest.webmanifest',
  './icons/fashion-assistant-icon.svg',
  './js/app.js',
  './js/auth.js',
  './js/navigation.js',
  './js/mix-match.js',
  './js/style-finder.js',
  './js/occasion.js',
  './js/storage.js',
  './js/data.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys
      .filter((key) => key !== CACHE_NAME)
      .map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const isLocalRequest = new URL(event.request.url).origin === self.location.origin;
  if (!isLocalRequest) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
