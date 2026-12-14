// rede primeiro (recebe atualizações); sem internet, usa a cópia salva
const C='arena';
const FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const key=r.mode==='navigate'?'./':r;
  const own=new URL(r.url).origin===location.origin;
  e.respondWith(fetch(r,own?{cache:'no-cache'}:{}).then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,copy)))}
    return res;
  }).catch(()=>caches.match(key)));
});
