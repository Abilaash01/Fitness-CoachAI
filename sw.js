/* keeps a copy of the app on the phone, so it opens without signal; fetches updates in the background */
const C='coach-5',FILES=['./','index.html','css/styles.css','js/app.js','js/draw.js','js/figures.js','js/moves.js','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('coach-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||!(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
    const net=fetch(r,u.origin===location.origin?{cache:'no-cache'}:{}).then(n=>{if(n.ok||n.type==='opaque')c.put(r,n.clone());return n});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
