/* Internationalisation FR/EN. Chargé en premier. Usage : tx('cle', {n:3}) ; HTML statique : data-i18n="cle" */
const LANGS={fr:'Français',en:'English'};
let LANG='fr';
try{LANG=localStorage.getItem('cendres-lang')||''}catch(e){}
if(!LANGS[LANG])LANG=/^fr/i.test(navigator.language||'fr')?'fr':'en';
const DICT={
 fr:{
  'set.profile':'Mon profil','set.music':'Musique : {v}','set.on':'oui','set.off':'non','set.sound':'Son : {v}','set.sound.on':'activé','set.sound.off':'coupé',
  'set.fs':'Plein écran','set.fs.exit':'Quitter le plein écran','set.install':'Installer le jeu','set.cloud':'Sauvegarde en ligne','set.legal':'Mentions légales et CGV','set.reset':'Recommencer la partie','set.lang':'Langue : {v}','set.title':'Réglages',
  'hub.camp':'Porte des Brumes','hub.camp.sub':'Campagne','hub.tower':'La Tour sans fin','hub.tower.sub':'Tour','hub.fosse':'Fosse aux serments','hub.fosse.sub':'Donjons et arène','hub.heros':'Le Feu de camp','hub.heros.sub':'Héros','hub.inv':'Puits aux âmes','hub.inv.sub':'Invocation','hub.invent':'L’Enclume noire','hub.invent.sub':'Inventaire','hub.codex':'Bibliothèque engloutie','hub.codex.sub':'Codex','hub.shop':'Autel des offrandes','hub.shop.sub':'Boutique','hub.daily':'Jardin des stèles','hub.daily.sub':'Défis, succès, événement','hub.combat':'Combat','hub.rank':'Classement','hub.guild':'Quartier des guildes','hub.event':'Jardin des stèles','hub.ach':'Jardin des stèles','nav.map':'Carte','nav.guild':'Guilde','nav.rank':'Classement','nav.maptitle':'Carte de Morvane','nav.menu':'Menu principal','res.en':'Braises : cliquer pour les raviver','res.om':'Ombres','res.te':'Éclats ternes','res.sa':'Éclats sanglants','res.ess':'Essences d’ascension','res.gem':'Gemmes','prof.default':'Commandant','prof.edit':'Modifier le profil','prof.editt':'Modifier mon profil'
 },
 en:{
  'set.profile':'My profile','set.music':'Music: {v}','set.on':'on','set.off':'off','set.sound':'Sound: {v}','set.sound.on':'on','set.sound.off':'off',
  'set.fs':'Fullscreen','set.fs.exit':'Exit fullscreen','set.install':'Install the game','set.cloud':'Online save','set.legal':'Legal notice and terms (French)','set.reset':'Restart the game','set.lang':'Language: {v}','set.title':'Settings',
  'hub.camp':'Gate of Mists','hub.camp.sub':'Campaign','hub.tower':'The Endless Tower','hub.tower.sub':'Tower','hub.fosse':'Pit of Oaths','hub.fosse.sub':'Dungeons and arena','hub.heros':'The Campfire','hub.heros.sub':'Heroes','hub.inv':'Well of Souls','hub.inv.sub':'Summoning','hub.invent':'The Black Anvil','hub.invent.sub':'Inventory','hub.codex':'Sunken Library','hub.codex.sub':'Codex','hub.shop':'Altar of Offerings','hub.shop.sub':'Shop','hub.daily':'Garden of Steles','hub.daily.sub':'Quests, achievements, event','hub.combat':'Battle','hub.rank':'Rankings','hub.guild':'Guild Quarter','hub.event':'Garden of Steles','hub.ach':'Garden of Steles','nav.map':'Map','nav.guild':'Guild','nav.rank':'Rankings','nav.maptitle':'Map of Morvane','nav.menu':'Main menu','res.en':'Embers: tap to rekindle','res.om':'Shadows','res.te':'Dull shards','res.sa':'Blood shards','res.ess':'Ascension essences','res.gem':'Gems','prof.default':'Commander','prof.edit':'Edit profile','prof.editt':'Edit my profile'
 }
};
/* Si une clé manque en EN, on retombe sur le FR, puis sur la clé. */
function tx(k,p){let s=(DICT[LANG]&&DICT[LANG][k])||DICT.fr[k]||k;if(p)for(const x in p)s=s.split('{'+x+'}').join(p[x]);return s}
function applyLang(){
 document.documentElement.lang=LANG;
 document.querySelectorAll('[data-i18n]').forEach(e=>{e.textContent=tx(e.dataset.i18n)});
 document.querySelectorAll('[data-i18n-title]').forEach(e=>{const v=tx(e.dataset.i18nTitle);e.title=v;e.setAttribute('aria-label',v)});
 const m=document.getElementById('mute'),mu=document.getElementById('music'),l=document.getElementById('lang'),fs=document.getElementById('fs');
 if(m)m.textContent=tx('set.sound',{v:tx(typeof muted!=='undefined'&&muted?'set.sound.off':'set.sound.on')});
 if(mu)mu.textContent=tx('set.music',{v:tx(typeof musicOn!=='undefined'&&!musicOn?'set.off':'set.on')});
 if(fs)fs.textContent=tx(document.fullscreenElement?'set.fs.exit':'set.fs');
 if(l)l.textContent=tx('set.lang',{v:LANGS[LANG]});
}
function setLang(c){if(!LANGS[c])return;LANG=c;try{localStorage.setItem('cendres-lang',c)}catch(e){}applyLang();try{if(typeof go==='function'&&typeof view!=='undefined'&&view&&view!=='combat')go(view)}catch(e){}}
document.addEventListener('DOMContentLoaded',applyLang);
document.addEventListener('click',e=>{if(e.target.closest('#lang'))setLang(LANG==='fr'?'en':'fr')});
