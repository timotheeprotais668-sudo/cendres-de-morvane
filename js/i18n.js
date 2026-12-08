/* Internationalisation FR/EN. Chargé en premier. Usage : tx('cle', {n:3}) ; HTML statique : data-i18n="cle" */
const LANGS={fr:'Français',en:'English'};
let LANG='fr';
try{LANG=localStorage.getItem('cendres-lang')||''}catch(e){}
if(!LANGS[LANG])LANG=/^fr/i.test(navigator.language||'fr')?'fr':'en';
const DICT={
 fr:{
  'set.profile':'Mon profil','set.music':'Musique : {v}','set.on':'oui','set.off':'non','set.sound':'Son : {v}','set.sound.on':'activé','set.sound.off':'coupé',
  'set.fs':'Plein écran','set.fs.exit':'Quitter le plein écran','set.install':'Installer le jeu','set.cloud':'Sauvegarde en ligne','set.legal':'Mentions légales et CGV','set.reset':'Recommencer la partie','set.lang':'Langue : {v}','set.title':'Réglages'
 },
 en:{
  'set.profile':'My profile','set.music':'Music: {v}','set.on':'on','set.off':'off','set.sound':'Sound: {v}','set.sound.on':'on','set.sound.off':'off',
  'set.fs':'Fullscreen','set.fs.exit':'Exit fullscreen','set.install':'Install the game','set.cloud':'Online save','set.legal':'Legal notice and terms (French)','set.reset':'Restart the game','set.lang':'Language: {v}','set.title':'Settings'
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
