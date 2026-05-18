/* ============================================
   SERVICE WORKER
   Offline caching strategy — Cache First
   ============================================ */

const CACHE_NAME = 'quran-v1.0.0';
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/styles/main.css',
    '/styles/animations.css',
    '/styles/responsive.css',
    '/js/config.js',
    '/js/utils.js',
    '/js/quran-data.js',
    '/js/storage.js',
    '/js/pwa.js',
    '/js/ui.js',
    '/js/reader.js',
    '/js/search.js',
    '/js/audio.js',
    '/js/app.js',
    '/manifest.json',
    'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Lora:wght@400;500;600&family=Cairo:wght@400;500;600;700&display=swap'
];

// Install — cache static assets
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(STATIC_ASSETS.filter(url => !url.startsWith('http') || url.includes('fonts.googleapis')));
        }).catch(err => console.warn('Cache install error:', err))
    );
    self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        )
    );
    self.clients.claim();
});

// Fetch — Cache First for static, Network First for API
self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);

    // API calls — Network First with cache fallback
    if (url.hostname.includes('alquran.cloud') || url.hostname.includes('islamic.network')) {
        event.respondWith(
            fetch(event.request).then(response => {
                const clone = response.clone();
                caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                return response;
            }).catch(() => caches.match(event.request))
        );
        return;
    }

    // Fonts — Cache First
    if (url.hostname.includes('fonts.g')) {
        event.respondWith(
            caches.match(event.request).then(cached => cached || fetch(event.request))
        );
        return;
    }

    // Static assets — Cache First
    event.respondWith(
        caches.match(event.request).then(cached => {
            if (cached) return cached;
            return fetch(event.request).then(response => {
                if (response.ok) {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                }
                return response;
            }).catch(() => {
                // Offline fallback
                if (event.request.destination === 'document') {
                    return caches.match('/index.html');
                }
            });
        })
    );
});

// Background sync
self.addEventListener('sync', event => {
    if (event.tag === 'sync-bookmarks') {
        console.log('Background sync: bookmarks');
    }
});

// Push notifications
self.addEventListener('push', event => {
    const data = event.data?.json() || {};
    const options = {
        body: data.body || 'Daily Quran reminder',
        icon: '/icon-192.png',
        badge: '/badge.png',
        tag: 'quran-reminder',
        data: { url: data.url || '/' }
    };
    event.waitUntil(
        self.registration.showNotification(data.title || '📖 Quran', options)
    );
});

self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        clients.openWindow(event.notification.data?.url || '/')
    );
});