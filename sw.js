const CACHE_NAME = 'offline-demo-v1';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './style.css',
    './offline.html',
    './app.js', // It's good practice to cache the registering script too if needed, though usually not strictly necessary for the SW itself to run.
    './script.js'
];

// Install Event: Cache critical assets
self.addEventListener('install', (event) => {
    console.log('[Service Worker] Installing Service Worker ...', event);
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[Service Worker] Caching all: app shell and content');
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
    // Force the waiting service worker to become the active service worker.
    self.skipWaiting();
});

// Activate Event: Clean up old caches
self.addEventListener('activate', (event) => {
    console.log('[Service Worker] Activating Service Worker ....', event);
    event.waitUntil(
        caches.keys().then((keyList) => {
            return Promise.all(keyList.map((key) => {
                if (key !== CACHE_NAME) {
                    console.log('[Service Worker] Removing old cache.', key);
                    return caches.delete(key);
                }
            }));
        })
    );
    // Tell the active service worker to take control of the page immediately.
    return self.clients.claim();
});

// Fetch Event: Network First, then Cache, then Offline Fallback
self.addEventListener('fetch', (event) => {
    // We only want to handle GET requests
    if (event.request.method !== 'GET') return;

    event.respondWith(
        fetch(event.request)
            .then((response) => {
                // If it's a valid network response, return it.
                // Optionally, we could cache it here for dynamic caching.
                return response;
            })
            .catch(() => {
                // Network failed, try the cache.
                return caches.match(event.request)
                    .then((cachedResponse) => {
                        if (cachedResponse) {
                            return cachedResponse;
                        }

                        // If not in cache, and it's a navigation request (HTML page), return the offline page.
                        if (event.request.mode === 'navigate') {
                            return caches.match('./offline.html');
                        }
                    });
            })
    );
});
