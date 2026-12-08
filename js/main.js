try{if(sessionStorage.getItem('rotok'))document.body.classList.add('rotok')}catch(e){}
document.addEventListener('click',e=>{const t=e.target.closest('[data-rotok]');if(!t)return;document.body.classList.add('rotok');try{sessionStorage.setItem('rotok','1')}catch(err){}});
/* ---------- plein écran au premier clic ---------- */
(function(){const de=document.documentElement;document.addEventListener('click',function f(e){if(e.target&&e.target.id==='fs')return;document.removeEventListener('click',f);if(document.fullscreenElement||document.webkitFullscreenElement)return;try{const r=(de.requestFullscreen||de.webkitRequestFullscreen).call(de,{navigationUI:'hide'});r&&r.then&&r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}})})();
go('hub');showHome();
/* Pages légales */
document.getElementById('legalb')?.addEventListener('click',()=>window.open('legal/mentions.html','_blank','noopener'));
/* Version installable : service worker + bouton « Installer le jeu » */
(()=>{if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const b=document.getElementById('instb');if(!b)return;let ev=null;const solo=matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches||navigator.standalone;
const ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),fx=/firefox|fxios/i.test(ua),saf=/safari/i.test(ua)&&!/chrome|chromium|crios|edg|android|fxios/i.test(ua);
if(!solo)b.classList.remove('hide');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});
addEventListener('appinstalled',()=>{ev=null;b.classList.add('hide');try{toast('<b style="color:var(--gold)">Jeu installé</b> · retrouve-le sur ton écran d’accueil')}catch(e){}});
const help=()=>{const m=ios?'Sur iPhone/iPad : touche <b>Partager</b> puis <b>Sur l’écran d’accueil</b>':fx?'Firefox ne sait pas installer les jeux web. Ouvre le site dans <b>Chrome</b> ou <b>Edge</b> puis reviens sur ce bouton':saf?'Sur Mac : menu <b>Fichier</b> puis <b>Ajouter au Dock</b>':tx('Utilise l’icône d’installation à droite de la barre d’adresse, ou recharge la page et réessaie');try{toast(m)}catch(e){alert(m.replace(/<[^>]+>/g,''))}};
b.addEventListener('click',async()=>{if(ev){try{ev.prompt();await ev.userChoice}catch(e){help()}ev=null;return}help()})})();
