const CACHE='deep-space-reader-v1';
const SHELL=['./','./index.html','./icon.svg','./manifest.webmanifest'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim())});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(response=>{
   if(response.ok||response.type==='opaque'){
     const copy=response.clone();caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});
   }return response;
 }).catch(()=>req.mode==='navigate'?caches.match('./index.html'):Response.error())));
});
