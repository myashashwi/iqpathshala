// ─────────────────────────────────────────────────────
//  IQ Pathshala — Service Worker (sw.js)
//  PWA offline caching
// ─────────────────────────────────────────────────────

const CACHE_NAME  = 'iq-pathshala-v1';
const STATIC_URLS = [
  '/',
  '/index.html',
  '/study-material.html',
  '/tutor-apply.html',
  '/404.html',
  '/privacy.html',
  '/terms.html',
  '/manifest.json',
  '/favicon.svg',
  '/assets/logo.svg',
];

// Install — pre-cache core pages
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_URLS).catch(err => console.warn('SW cache:', err));
    })
  );
});

// Activate — clear old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch — network first, fallback to cache
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET, API, and external requests
  if (request.method !== 'GET') return;
  if (url.pathname.startsWith('/api/')) return;
  if (!url.origin.includes(self.location.origin) &&
      !url.hostname.includes('fonts.googleapis.com') &&
      !url.hostname.includes('fonts.gstatic.com')) return;

  event.respondWith(
    fetch(request)
      .then(response => {
        // Cache successful responses
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, clone));
        }
        return response;
      })
      .catch(() => {
        // Offline fallback
        return caches.match(request).then(cached => {
          if (cached) return cached;
          if (request.destination === 'document') {
            return caches.match('/404.html');
          }
        });
      })
  );
});
