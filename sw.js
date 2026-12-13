// Offline support for Lead Well: network first (so updates show up), cache as offline fallback.
const VERSION = 'lw-1797120612539';
const FILES = ['./', './index.html', './app.js', './content.js', './tasks.js', './sub.js', './dynamics.js', './tools.js', './ideas.js', './negotiation.js', './styles.css', './partner.html', './safety.js', './pair.js', './sub-ideas.js', './idea-examples.js', './manifest-notes.json', './notes.svg', './notes-180.png', './notes-192.png', './notes-512.png', './manifest.json', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    // no-cache: always check with the server, so a new version shows up straight away instead of after the browser's 10-minute cache
    fetch(new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
