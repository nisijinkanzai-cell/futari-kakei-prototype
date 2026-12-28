const CACHE='couple-ledger-prototype-v1';
const FILES=['./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!FILES.some(p=>new URL(p,self.registration.scope).href===e.request.url))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
