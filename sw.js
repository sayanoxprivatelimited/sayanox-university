// Bump this cache version whenever any listed static asset changes.
// Large practice runtimes under vendor/ are NOT precached: they download on
// first use and are cached then, so a first visit stays light on mobile data.
const CACHE = 'sayanox-static-v23';
const FILES = ['./', 'index.html', 'assets/learning-hero.jpg', 'assets/campus-showcase.jpg', 'learning-paths/', 'courses.html', 'advanced/', 'advanced/styles.css', 'advanced/app.js', 'advanced/catalog.js', 'course-reading.js', 'styles.css', 'favicon.svg', 'social-card.png', 'manifest.webmanifest', 'theme.js', 'course-details.js', 'quizzes.js', 'projects.js', 'challenges.js', 'lesson-extras.js', 'curriculum-expansion.js', 'lesson-material.js', 'app.js', 'study.js', 'backup.js', 'offline.js', 'runner-worker.js', 'preview.html', 'verify/', 'verify.js', 'roadmap/', 'about/', 'contact/', 'privacy/', 'terms/', 'enhancements.js', 'daily-challenge.js', 'a11y.js', 'certificate-themes.js', 'assets/icon-192.png', 'assets/icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('sayanox-static-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  const url = new URL(event.request.url);
  event.respondWith(caches.match(event.request).then(response => {
    if (response) return response;
    // Cache practice runtimes (Pyodide, sql.js) on first use for later offline runs.
    if (url.pathname.includes('/vendor/')) {
      return fetch(event.request).then(network => {
        if (network && network.ok) { const copy = network.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); }
        return network;
      });
    }
    if (event.request.mode === 'navigate' && /\/(verify|roadmap|about|contact|privacy|terms)$/.test(url.pathname)) return caches.match(`${url.origin}${url.pathname}/`).then(cached => cached || fetch(event.request));
    return fetch(event.request);
  }));
});
