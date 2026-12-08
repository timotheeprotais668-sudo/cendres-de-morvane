/* ---------- sauvegarde en ligne ---------- */
var CL={st:'idle',at:0,err:'',t:null,busy:false};
const genCode=()=>{const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint8Array(12));return [...r].map(x=>A[x%31]).join('').replace(/(.{4})(?=.)/g,'$1-')};
function pRow(){const tm=defTeam().map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean),a=ACH&&S.title&&ACH.find(x=>x[0]===S.title);
 return {nick:(S.name||tx('Commandant')).slice(0,18)||tx('Commandant'),title:a?a[5]:'',av:S.avatar&&H[S.avatar]?S.avatar:(tm[0]&&tm[0].id)||null,pow:tm.reduce((x,h)=>x+power(h),0),glory:S.glory||0,tower:S.tower||0,
  camp:(S.prog||0)+((S.pd||[])[1]||0)+((S.pd||[])[2]||0),crypt:Object.values(S.dfloor||{}).reduce((x,y)=>x+(y||0),0),clan_dmg:S.clan&&S.clan.week===wk()?Math.round(S.clan.dmg||0):0,clan_week:wk(),
  heroes:new Set(S.heroes.map(h=>h.id)).size,leg:new Set(S.heroes.filter(h=>H[h.id]&&H[h.id].rar==='l').map(h=>h.id)).size,
  team:tm.map(h=>({id:h.id,lvl:h.lvl,ev:h.ev||0,asc:h.asc||0,its:S.inv.filter(i=>i.on===h.uid).map(i=>({...i,uid:undefined,on:undefined}))}))}}
async function clStart(){if(CL.st!=='idle'||window.__NET_MOCK)return;CL.st='loading';try{await NET.init();S.cloud=S.cloud||{};const r=await NET.saveGet();
  if(r&&r.data&&r.data.heroes&&(r.data.last||0)>(S.last||0)+60000){S=r.data;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}location.reload();return}
  if(r&&r.code)S.cloud.code=r.code;if(!S.cloud.code)S.cloud.code=genCode();CL.st='on';await clPush()}catch(e){CL.st='off';CL.err=(e&&(e.message||e.code))||String(e);console.warn('sauvegarde',e)}clDraw()}
function clSoon(){if(CL.st!=='on')return;clearTimeout(CL.t);CL.t=setTimeout(clPush,20000)}
async function clPush(){if(CL.st!=='on'||CL.busy)return;CL.busy=true;clearTimeout(CL.t);try{try{await NET.savePut(S.cloud.code,S)}catch(e){if(e&&e.code==='23505'){S.cloud.code=genCode();await NET.savePut(S.cloud.code,S)}else throw e}
  CL.at=Date.now();CL.err='';try{await NET.playerPut(pRow())}catch(e){console.warn('profil',e)}}catch(e){CL.err=(e&&(e.message||e.code))||String(e);console.warn('sauvegarde',e)}CL.busy=false;clDraw()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&CL.st==='on')clPush()});
setTimeout(clStart,2500);
const ago=t=>{const d=(Date.now()-t)/1000;return d<60?tx('à l’instant'):d<3600?`il y a ${Math.round(d/60)} ${tx('min')}`:`il y a ${Math.round(d/3600)} h`};
function clModal(){$('#mbox').className='mbox clm';$('#mbox').innerHTML=`<button class="xclose" data-closem="1" aria-label="${tx('Fermer')}">×</button><h2>${tx('Sauvegarde en ligne')}</h2><div id="clbody"></div>`;clDraw();$('#modal').classList.remove('hide')}
function clDraw(){const b=document.getElementById('clbody');if(!b)return;const code=S.cloud&&S.cloud.code;
 const st=CL.st==='on'?(CL.err?`<span class="clst ko">${tx('Erreur de synchronisation')}</span>`:`<span class="clst ok">${tx('Synchronisée')} ${CL.at?ago(CL.at):''}</span>`):CL.st==='loading'?'<span class="clst">Connexion…</span>':`<span class="clst ko">${tx('Hors ligne')}</span>`;
 b.innerHTML=`<p>${st}</p>${CL.st==='on'&&code?`<div class="clcode"><small>${tx('Ton code de récupération')}</small><b id="clc">${code}</b><button data-clcopy="1">${tx('Copier')}</button></div>
 <p class="muted small">${tx('Note ce code quelque part. Sur un autre téléphone, ou si ton navigateur est vidé, entre-le ci-dessous pour retrouver ta partie, ta guilde et ton classement.')}</p>`:CL.st==='off'?`<p class="muted small">${/saves|players|relation|schema/i.test(CL.err)?tx('Le serveur n’a pas encore les tables de sauvegarde.'):tx('Impossible de joindre le serveur. Ta partie reste enregistrée sur cet appareil.')}</p><div class="row-btn"><button data-clretry="1">${tx('Réessayer')}</button></div>`:''}
 ${CL.st==='on'?`<h3 class="clh">${tx('Récupérer une partie')}</h3><div class="clrest"><input id="clin" placeholder="XXXX-XXXX-XXXX" maxlength="14" autocomplete="off" spellcheck="false"><button data-clrest="1">${tx('Restaurer')}</button></div><p id="clmsg" class="small muted">${tx('Ta partie actuelle sur cet appareil sera remplacée.')}</p>
 <div class="row-btn"><button class="prim" data-clsync="1">${tx('Synchroniser maintenant')}</button></div>`:''}`}
let clConf=null;
document.addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(t.id==='cloudb'){const sp=document.getElementById('setp');if(sp)sp.classList.add('hide');return clModal()}
 if(d.clcopy){try{await navigator.clipboard.writeText(S.cloud.code);t.textContent=tx('Copié')}catch(err){}return}
 if(d.clretry){CL.st='idle';clDraw();return clStart()}
 if(d.clsync){t.disabled=true;await clPush();return}
 if(d.clrest){const i=document.getElementById('clin'),m=document.getElementById('clmsg'),c=(i.value||'').toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/(.{4})(?=.)/g,'$1-');
  if(!/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(c)){m.textContent=tx('Le code a 12 caractères, par exemple K7QM-2PZX-9RTA.');return}
  if(c===S.cloud.code){m.textContent=tx('C’est déjà le code de cette partie.');return}
  if(clConf!==c){clConf=c;m.innerHTML='<b style="color:#e06a5a">Ta partie actuelle sera remplacée. Clique encore sur Restaurer pour confirmer.</b>';return}
  t.disabled=true;m.textContent=tx('Récupération…');try{const data=await NET.restore(c);if(!data||!data.heroes){m.textContent=tx('Aucune partie avec ce code.');t.disabled=false;clConf=null;return}
   CL.st='idle';clearTimeout(CL.t);S=data;S.cloud={code:c};S.last=Date.now();localStorage.setItem(KEY,JSON.stringify(S));m.textContent=tx('Partie récupérée. Rechargement…');setTimeout(()=>location.reload(),700)}catch(err){m.textContent=tx('Erreur : ')+(err.message||err);t.disabled=false}return}
});

/* ---------- classement ---------- */
const RKC=[['pow',tx('Puissance'),tx('puissance d’équipe')],['glory',tx('Arène'),'gloire'],['tower',tx('Tour'),tx('étage')],['camp',tx('Campagne'),tx('étapes')],['crypt',tx('Crypte'),tx('étages cumulés')],['clan_dmg',tx('Boss de clan'),tx('dégâts cette semaine')],['leg',tx('Collection'),tx('légendaires')],['guild',tx('Guildes'),'points de la semaine']];
let rkTab='pow';const RK={};
async function rkLoad(k,force){const c=RK[k];if(c&&!force&&(c.loading||Date.now()-c.t<60000))return;RK[k]={...(c||{}),loading:true};
 try{await NET.init();if(CL.st==='on')await clPush();let rows,me=null,pos=null;
  if(k==='guild'){rows=(await NET.guildTop(wk())).map(g=>({nick:g.name,v:+g.pts,sub:`${g.n} ${tx('membre')}${g.n>1?'s':''}${g.lvl?tx(' · niv. ')+g.lvl:''}`,gid:g.id,banner:g.banner}))}
  else{const flt=k==='clan_dmg'?['clan_week',wk()]:null;rows=(await NET.top(k,flt)).map(r=>({...r,v:+r[k]}));const mine=pRow(),mv=k==='clan_dmg'?mine.clan_dmg:mine[k];me={nick:mine.nick,v:mv,av:mine.av};pos=await NET.rankOf(k,mv,flt)}
  RK[k]={t:Date.now(),rows,me,pos}}catch(e){RK[k]={t:Date.now(),err:(e&&(e.message||e.code))||String(e),rows:[]}}if(view==='rank'&&rkTab===k)vRank()}
function vRank(){setBg('img/bg5.jpg');const c=RK[rkTab],K=RKC.find(x=>x[0]===rkTab),uid=NET.uid&&NET.uid();if(!c||(!c.rows&&!c.err))rkLoad(rkTab);
 const img=r=>r.av&&H[r.av]?H[r.av].look.img:'img/i_gem.webp',val=r=>fmt(r.v||0),isMe=r=>uid&&r.user_id===uid;
 const rows=c&&c.rows||[],pod=rows.slice(0,3),rest=rows.slice(3);
 const podH=[1,0,2].filter(i=>pod[i]).map(i=>{const r=pod[i];return `<div class="rkp p${i+1} ${isMe(r)?'me':''}"><div class="rkpi">${rkTab==='guild'?`<img class="rkgb" src="${gbi(r.banner)}" alt="">`:`<img src="${img(r)}" alt="">`}<span class="rkn">${i+1}</span></div><b>${esc(r.nick)}</b>${r.title?`<small class="rkt">${esc(r.title)}</small>`:''}<em>${val(r)}</em><small>${r.sub||K[2]}</small></div>`}).join('');
 const list=rest.map((r,k)=>`<div class="rkr ${isMe(r)?'me':''}"><span class="rkk">${k+4}</span>${rkTab==='guild'?`<img class="rkgb sm" src="${gbi(r.banner)}" alt="">`:`<img src="${img(r)}" alt="">`}<span class="rkm"><b>${esc(r.nick)}</b>${r.title?`<small>${esc(r.title)}</small>`:r.sub?`<small>${r.sub}</small>`:''}</span><em>${val(r)}</em></div>`).join('');
 const meBar=c&&c.me&&c.pos?`<div class="rkme"><span class="rkk">${c.pos}</span><img src="${img(c.me)}" alt=""><span class="rkm"><b>${esc(c.me.nick)}</b><small>${tx('Ta place')}</small></span><em>${fmt(c.me.v||0)}</em><button data-prof="1" class="ghost">${tx('Modifier mon profil')}</button></div>`:'';
 $('#view').innerHTML=`<section class="rkw"><div class="rkhead"><h2>${tx('Classement de Morvane')}</h2><p class="muted small">${rkTab==='clan_dmg'||rkTab==='guild'?tx('Remis à zéro chaque lundi.'):tx('Mis à jour à chaque synchronisation.')}</p></div>
 <div class="pills rktabs">${RKC.map(x=>`<button data-rktab="${x[0]}" class="${x[0]===rkTab?'on':''}">${x[1]}</button>`).join('')}</div>
 ${!c||c.loading&&!c.rows?'<p class="lore">Les crieurs comptent les noms…</p>':c.err?`<section class="panel"><p>${tx('Le classement n’est pas joignable pour l’instant.')}</p><p class="muted small">${/players|guild_top|relation|schema|function/i.test(c.err)?tx('Le serveur n’a pas encore les tables du classement.'):tx('Vérifie ta connexion internet.')}</p><div class="row-btn"><button data-rkre="1">${tx('Réessayer')}</button></div></section>`:!rows.length?'<p class="lore">Personne n’est encore inscrit ici. Sois le premier.</p>':`<div class="rkpod">${podH}</div><div class="rklist">${list}</div>`}
 ${meBar}</section>`}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.rktab){rkTab=d.rktab;vRank();return}
 if(d.rkre){rkLoad(rkTab,true);return}
});

/* ---------- arène : vrais joueurs ---------- */
async function arReal(){if(window.__NET_MOCK)return;const mine=arenaOpp;try{await NET.init();const all=(await NET.opps(S.glory||0)).filter(o=>Array.isArray(o.team)&&o.team.length&&o.team.every(h=>H[h.id]));if(!all.length||arenaOpp!==mine)return;
  const myP=S.team.map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean).reduce((x,h)=>x+power(h),0)||1,used=new Set();
  const pick=(lo,hi)=>{const c=all.filter(o=>!used.has(o.user_id)&&o.pow>=myP*lo&&o.pow<myP*hi);if(!c.length)return null;const o=c[Math.floor(Math.random()*c.length)];used.add(o.user_id);return o};
  [[0,.55,.92],[1,.92,1.12],[2,1.12,1.6]].forEach(([k,lo,hi])=>{const o=pick(lo,hi);if(!o)return;const lvl=Math.round(o.team.reduce((x,h)=>x+h.lvl,0)/o.team.length);
   mine[k]={n:o.nick,k,lvl,g:[12,20,30][k],om:[150,250,400][k],real:1,gl:o.glory,pow:o.pow,team:o.team.slice(0,4).map((h,j)=>({uid:-(k*10+j+1),id:h.id,lvl:h.lvl,xp:0,ev:h.ev||0,asc:h.asc||0,_its:(h.its||[]).filter(i=>i&&i.slot&&i.st)}))}});
  if(view==='fosse'&&fosTab==='arena'&&!B)vFosse()}catch(e){console.warn(tx('arène'),e)}}

