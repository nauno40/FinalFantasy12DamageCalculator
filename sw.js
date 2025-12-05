const CACHE_NAME = 'ff12-calc-v1';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.json',
    './assets/icon.png',
    './assets/icon-512.png',
    './data/weapons.json',
    './data/ammo.json',
    './data/magic.json',
    './data/technicks.json',
    './data/categories.json'
];

// Install Event - Cache Assets
self.addEventListener('install', (event) => {
    self.skipWaiting(); // Force waiting service worker to become active
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[Service Worker] Caching all: app shell and content');
                return cache.addAll(ASSETS_TO_CACHE);
            })
            .catch(err => console.error('[Service Worker] Cache failed:', err))
    );
});

// Fetch Event - Serve from Cache
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Cache hit - return response
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});

// Activate Event - Cleanup Old Caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keyList) => {
            return Promise.all(keyList.map((key) => {
                if (key !== CACHE_NAME) {
                    console.log('[Service Worker] Removing old cache', key);
                    return caches.delete(key);
                }
            }));
        }).then(() => self.clients.claim()) // Take control of all clients immediately
    );
});
