// Smoke Shack app helper. It lets phones install the game as an app.
// It always fetches the newest game when online, so updates show straight away.
// It only keeps a copy of the main page so the app can still open with no signal.
const KEEP = 'smoke-shack-page-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  if (r.mode !== 'navigate') return; // models, icons and everything else load normally
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(KEEP).then(c => c.put(r, copy)); }
      return res;
    }).catch(async () => (await caches.match(r)) || (await caches.match(new URL('./', self.registration.scope))) || Response.error())
  );
});
