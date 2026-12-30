const cacheName = 'go-rust-handbook-v1';
const home = new URL('./', self.registration.scope).href;
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const res=await fetch(home,{cache:'reload'});
    if(!res.ok || !(await res.clone().text()).includes('Production engineering • lab index')) throw new Error('Reader incomplete');
    const cache=await caches.open(cacheName);
    await cache.put(home,res);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()) if(key.startsWith('go-rust-handbook-')&&key!==cacheName) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const u = new URL(event.request.url);
  if(event.request.mode!=='navigate'||![home,home+'index.html'].includes(u.origin+u.pathname))return;
  event.respondWith((async()=>{
    const cached=await (await caches.open(cacheName)).match(home);
    return cached||fetch(event.request);
  })());
});
