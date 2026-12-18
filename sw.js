const C='larissa-demo-v10';const F=['./','index.html','instalar.html','manifest.webmanifest','icon-192.png','icon-512.png','larissa.jpg','studio.jpg','shadow2.jpg','labial1.jpg','brow1.jpg','design.jpg','henna.jpg','shadow1.jpg','curso1.jpg','curso2.jpg','labial2.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request))));
