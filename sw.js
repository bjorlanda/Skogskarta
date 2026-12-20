const V='skogskarta-2.17.0',T='skogskarta-tiles';
const SHELL=['./','index.html','manifest.webmanifest','icon-180.png','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==T).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
let n=0;
async function trim(){const c=await caches.open(T);const ks=await c.keys();for(let i=0;i<ks.length-3000;i++)await c.delete(ks[i])}
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET')return;
  if(/tile\.open|arcgisonline/.test(u)){
    e.respondWith(caches.open(T).then(async c=>{const hit=await c.match(u);if(hit)return hit;const r=await fetch(e.request);if(r.ok||r.type==='opaque'){c.put(u,r.clone());if(++n%100===0)trim()}return r}));
    return;
  }
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cl=r.clone();caches.open(V).then(c=>c.put(e.request,cl))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
