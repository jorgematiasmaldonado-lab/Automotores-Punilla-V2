/* Service worker: permite instalar la app y abrirla sin conexión (los datos en la nube se sincronizan solos al volver internet).
   Desarrollado por Maldonado Jorge Matias · JMM Gestiones y Tecnologías. */
const VERSION = 'punilla-v3';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/jmm-logo.png', './icons/apple-touch-icon.png'];
const CDNS = ['cdn.tailwindcss.com', 'cdn.jsdelivr.net', 'cdn.sheetjs.com', 'www.gstatic.com'];     // librerías: se guardan para uso sin conexión

self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url), propio = url.origin === self.location.origin;
  if (!propio && !CDNS.includes(url.hostname)) return;                    // Firestore, login, etc.: siempre directo a internet
  if (propio) {                                                            // la app: primero internet (para recibir actualizaciones), si no hay, la copia guardada
    e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then(ch => ch.put(req, c)); } return r; })
      .catch(() => caches.match(req, {ignoreSearch:true}).then(r => r || caches.match('./index.html'))));
  } else {                                                                 // librerías: copia guardada y se refresca por detrás
    e.respondWith(caches.match(req).then(hit => { const red = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(VERSION).then(ch => ch.put(req, c)); } return r; }).catch(() => hit); return hit || red; }));
  }
});
