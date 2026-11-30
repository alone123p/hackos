// Generated at build time.
const CACHE = 'brain-boss-mx3fpnca';
const PRECACHE = ["/","/index.html","/manifest.webmanifest","/icons/icon-192.png","/icons/icon-512.png","/icons/icon.svg","/assets/index-JRODk7PI.js","/assets/CanvasPool-q8st8nNX.js","/assets/CanvasRenderer-CgNWtTaA.js","/assets/RenderTargetSystem-CSIHJUkL.js","/assets/WebGLRenderer-Be-vAjOh.js","/assets/WebGPURenderer-BWe3r7R3.js","/assets/browserAll-BP8KDC3c.js","/assets/getTexelRangeRects-BHWCDb2g.js","/assets/init-COwYgBZa.js","/assets/webworkerAll-Bfv7-23M.js","/assets/baloo-2-devanagari-600-normal-CuT_xCk5.woff2","/assets/baloo-2-devanagari-700-normal-D37Te3iF.woff2","/assets/baloo-2-devanagari-800-normal-BURIY0wZ.woff2","/assets/baloo-2-latin-600-normal-tIfxVoAe.woff2","/assets/baloo-2-latin-700-normal-CqTg7A15.woff2","/assets/baloo-2-latin-800-normal-BbF3Etk1.woff2","/assets/baloo-2-latin-ext-600-normal-DiVeaYrH.woff2","/assets/baloo-2-latin-ext-700-normal-Mlh7kdab.woff2","/assets/baloo-2-latin-ext-800-normal-C_Iwmf1s.woff2","/assets/baloo-2-vietnamese-600-normal-C5EqHgu0.woff2","/assets/baloo-2-vietnamese-700-normal-h4tlcePq.woff2","/assets/baloo-2-vietnamese-800-normal-ConLnEgt.woff2","/assets/index-xJKx-QxD.css","/assets/mukta-devanagari-600-normal-ZwIvxXFD.woff2","/assets/mukta-devanagari-700-normal-D240QxyY.woff2","/assets/mukta-latin-600-normal-5TtPlXMC.woff2","/assets/mukta-latin-700-normal-CI4CvK0O.woff2","/assets/mukta-latin-ext-600-normal-Ct5yuVjv.woff2","/assets/mukta-latin-ext-700-normal-Cf5rBHCJ.woff2"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(PRECACHE.map((u) => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('/index.html', copy)); return r; }).catch(() => caches.match('/index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })));
});
