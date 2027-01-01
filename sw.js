/* keeps a copy of the app on the phone, so it opens without signal; fetches updates in the background */
const C='coach-3',FILES=['./','index.html','app.js','draw.js','figures.js','moves.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||!(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
    const net=fetch(r).then(n=>{if(n.ok||n.type==='opaque')c.put(r,n.clone());return n});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
