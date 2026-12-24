const C="meta-radar-v5-2";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./deals.html","./manifest.json"])));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",e=>{e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request).then(cached=>{self.clients.matchAll().then(cs=>cs.forEach(c=>c.postMessage({type:"SERVED_FROM_CACHE"})));if(!cached)return new Response("Offline",{status:503});const h=new Headers(cached.headers);h.set("X-Offline-Cache","1");return new Response(cached.body,{status:cached.status,statusText:cached.statusText,headers:h});})));});
