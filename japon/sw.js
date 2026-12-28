// Guarda la app en el celular para que abra sin señal. Responde de lo guardado y actualiza por detrás.
const CACHE = 'japon-1';
const BASE = ['./', 'estilo.css', 'escenas.js', 'app.js', 'manifest.webmanifest', 'icono-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('japon-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const propio = e.request.url.startsWith(self.registration.scope);
  const letra = /fonts\.(googleapis|gstatic)\.com/.test(e.request.url);
  if (!propio && !letra) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const guardado = await c.match(e.request);
    const red = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (guardado) { e.waitUntil(red.catch(() => {})); return guardado; }
    return red;
  }));
});
