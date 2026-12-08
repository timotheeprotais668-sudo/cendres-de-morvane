// Service worker des Cendres de Morvane : jeu installable et jouable hors ligne.
// La page est toujours prise sur le réseau d'abord (mises à jour immédiates),
// le code (css/, js/) aussi, pour que la page et ses scripts restent de la même version.
// Les images et polices viennent du cache puis sont rafraîchies en arrière-plan.
const V='morvane-v13',CORE=['./','./index.html','./manifest.json','./img/icon192.png','./img/icon512.png','./img/icon180.png','./img/awk_sceau.webp','./img/awk_onde.webp','./img/awk_banniere.webp',
 './css/base.css','./css/combat.css','./css/ecrans.css','./css/interface.css','./css/illustrations.css','./css/paysage.css','./css/telephone.css','./css/barre-haut.css','./css/campagne.css','./css/heros.css','./css/quete.css','./css/guildes.css','./css/boutons.css','./css/profil.css','./js/i18n.js','./js/en-competences.js','./js/en-interface.js','./js/donnees/personnages.js','./js/donnees/campagne.js','./js/etat.js','./js/dessins.js','./js/interface.js','./js/boutique.js','./js/carte.js','./js/heros.js','./js/codex.js','./js/inventaire.js','./js/semaine.js','./js/marchand.js','./js/evenements.js','./js/forge.js','./js/crypte.js','./js/arene.js','./js/defis.js','./js/tour.js','./js/invocation.js','./js/equipes.js','./js/preparation.js','./js/combat.js','./js/audio.js','./js/effets.js','./js/combat-actions.js','./js/histoire.js','./js/clics.js','./js/accueil.js','./js/guildes.js','./js/recompenses.js','./js/en-ligne.js','./js/profil.js','./js/main.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const same=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!same&&!font)return;
 if(r.mode==='navigate'||(same&&/(\/|\.html|\.css|\.js|manifest\.json)$/.test(u.pathname))){
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
 e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>m);return m||net})))});
