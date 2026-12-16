// Rede primeiro; sem internet, usa a cópia guardada. Só mexe nos caches deste app,
// porque o domínio é compartilhado com outros apps.
const C="ryodoraku-3",ARQ=["./","index.html","manifest.webmanifest","icone-192.png","icone-512.png","logo-perdomo.png","logo-mevcor.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("ryodoraku-")&&n!==C&&n!=="ryodoraku-fig").map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope)||e.request.url.includes("/fig/"))return; // as figuras são guardadas pelo app
  e.respondWith((async()=>{
    const c=await caches.open(C);
    try{const r=await fetch(e.request,{signal:AbortSignal.timeout(4000)});if(r.ok)e.waitUntil(c.put(e.request,r.clone()));return r}
    catch(x){return await c.match(e.request,{ignoreSearch:true})||Response.error()}
  })());
});
