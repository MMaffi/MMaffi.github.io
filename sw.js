/* ==========================================================================
   MMaffi Portfolio — Lightweight Network-First Service Worker
   - Always fetches fresh HTML/CSS/JS from network so GitHub Pages deploys
     appear immediately; falls back to cache seamlessly when offline.
   ========================================================================== */

const CACHE_NAME = 'mmaffi-portfolio-v3';
const CORE_ASSETS = [
    './',
    './index.html',
    './manifest.webmanifest',
    './css/tokens.css',
    './css/base.css',
    './css/layout.css',
    './css/sections.css',
    './js/i18n.js',
    './js/projects-data.js',
    './js/app.js',
    './images/icon-192.png',
    './images/projeto_essencial.svg',
    './images/projeto_fx_compras.svg',
    './images/projeto_fx_imoveis.svg',
    './images/projeto_fx_ouvidoria.svg'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(CACHE_NAME)
            .then((cache) => cache.addAll(CORE_ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
            )
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(req)
            .then((response) => {
                if (response && response.status === 200 && response.type === 'basic') {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
                }
                return response;
            })
            .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
    );
});
