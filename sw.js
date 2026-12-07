// Service worker des Cendres de Morvane : jeu installable et jouable hors ligne.
// La page est toujours prise sur le réseau d'abord (mises à jour immédiates),
// les images et polices viennent du cache puis sont rafraîchies en arrière-plan.
const V='morvane-v1',CORE=['./','./index.html','./manifest.json','./img/icon192.png','./img/icon512.png','./img/icon180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const same=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!same&&!font)return;
 if(r.mode==='navigate'||(same&&/(\/|\.html|manifest\.json|sw\.js)$/.test(u.pathname))){
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
 e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>m);return m||net})))});
