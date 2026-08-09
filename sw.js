/* Promptly service worker — network-first for the shell so updates reach users fast. */
const CACHE = 'promptly-v1';
const SHELL = ['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./favicon.png'];

self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', (e)=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(
    keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', (e)=>{
  const req = e.request;
  if(req.method!=='GET') return;
  const url = new URL(req.url);
  // Network-first for the app shell (HTML) so updates propagate; cache as fallback offline.
  if(url.origin===location.origin && req.mode==='navigate'){
    e.respondWith(fetch(req).then(res=>{
      const clone = res.clone();
      caches.open(CACHE).then(c=>c.put(req, clone));
      return res;
    }).catch(()=>caches.match(req).then(r=>r||caches.match('./index.html'))));
    return;
  }
  // Cache-first for static assets.
  e.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(res=>{
    if(res && res.ok && url.origin===location.origin){
      const clone = res.clone();
      caches.open(CACHE).then(c=>c.put(req, clone));
    }
    return res;
  }).catch(()=>caches.match('./index.html'))));
});
