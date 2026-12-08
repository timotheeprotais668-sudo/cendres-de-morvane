/* ---------- interface ---------- */
let view='camp',selHero=null,heroOpen=false,slotPick=null,lastSum=[];
function renderRes(){const pt=document.getElementById('ptitle');if(pt){const a=ACH&&S.title&&ACH.find(x=>x[0]===S.title);pt.textContent=(S.name?S.name+(a?' · ':''):'')+(a?a[5]:'')}try{nrgTick()}catch(e){}const rsNow={en:S.en||0,om:S.om||0,te:S.te||0,sa:S.sa||0,ess:S.ess||0,gem:S.gem||0};$('#res').innerHTML=`<span class="nrg" data-r="en" title="${tx('res.en')}">${ICO.en}${S.en}<small>/${NRG_MAX}</small></span><span data-r="om" title="${tx('res.om')}">${ICO.om}${fmt(S.om)}</span><span data-r="te" title="${tx('res.te')}">${ICO.te}${S.te}</span><span data-r="sa" title="${tx('res.sa')}">${ICO.sa}${S.sa}</span><span data-r="ess" title="${tx('res.ess')}">${ICO.ess}${fmt(S.ess||0)}</span><span data-r="gem" title="${tx('res.gem')}">${ICO.gem}${fmt(S.gem||0)}</span>`;try{rwFly(rsNow)}catch(e){}}
{const own=()=>new Set(S.heroes.map(h=>h.id)),nr=r=>S.heroes.filter(h=>H[h.id]&&H[h.id].rar===r).length,L=k=>(S.life||{})[k]||0,mx=a=>a.length?Math.max(...a):0,N=STG.length;
ACH=[
['w1','Premier sang','Gagner un combat.',()=>[L('win'),1],{om:300}],
['w50','Vétéran','Gagner 50 combats.',()=>[L('win'),50],{gem:50}],
['w250','Fléau de Morvane','Gagner 250 combats.',()=>[L('win'),250],{gem:100},'Fléau de Morvane'],
['c1','Les tombes refermées','Terminer le chapitre 1 en Normal.',()=>[Math.min(pg(0),8),8],{om:500}],
['c3','Fin du premier acte','Terminer le chapitre 3 en Normal.',()=>[Math.min(pg(0),24),24],{gem:75}],
['cn','Libérateur','Terminer la campagne en Normal.',()=>[pg(0),N],{gem:100},'Libérateur'],
['cc','Sans peur','Terminer la campagne en Cauchemar.',()=>[pg(1),N],{gem:200},'Sans peur'],
['ce','Revenu des Enfers','Terminer la campagne en Enfer.',()=>[pg(2),N],{gem:300},'Revenu des Enfers'],
['h10','Une petite troupe','Posséder 10 héros différents.',()=>[own().size,10],{om:500}],
['h25','Une compagnie','Posséder 25 héros différents.',()=>[own().size,25],{gem:75}],
['h50','Collectionneur','Posséder 50 héros différents.',()=>[own().size,50],{gem:100},'Collectionneur'],
['h100','Gardien du Codex','Posséder les 100 héros.',()=>[own().size,Object.keys(H).length],{gem:500},'Gardien du Codex'],
['l1','Une légende s’éveille','Obtenir un héros légendaire.',()=>[nr('l'),1],{gem:50}],
['l5','Maître des légendes','Obtenir 5 héros légendaires.',()=>[nr('l'),5],{gem:200},'Maître des légendes'],
['fam','Chef de famille','Réunir les 10 héros d’une même famille.',()=>{const o=own();return [mx(FAMS.map(f=>Object.keys(H).filter(id=>H[id].fac===f&&o.has(id)).length)),10]},{gem:100},'Chef de famille'],
['lv40','Aguerri','Monter un héros au niveau 40.',()=>[mx(S.heroes.map(h=>h.lvl)),40],{om:1000}],
['as1','Au-delà des limites','Faire une ascension.',()=>[mx(S.heroes.map(h=>h.asc||0)),1],{ess:10}],
['as5','Transcendé','Ascensionner un héros 5 fois.',()=>[mx(S.heroes.map(h=>h.asc||0)),5],{gem:200},'Transcendé'],
['s10','Premier vœu','Faire 10 invocations.',()=>[L('sum'),10],{om:300}],
['s100','Puisatier','Faire 100 invocations.',()=>[L('sum'),100],{gem:100},'Puisatier'],
['up','Forgé dans le sang','Améliorer un objet à +10.',()=>[mx(S.inv.map(i=>i.up||0)),10],{gem:50}],
['il','Relique sacrée','Obtenir un objet légendaire.',()=>[S.inv.filter(i=>i.rar==='l').length,1],{om:800}],
['d10','Pilleur','Atteindre l’étage 10 d’une aile de la Crypte.',()=>[mx(Object.values(S.dfloor||{})),10],{gem:50}],
['d20','Pilleur de cryptes','Vaincre l’étage 20 d’une aile de la Crypte.',()=>[mx(Object.values(S.dfloor||{})),20],{gem:100},'Pilleur de cryptes'],
['t10','Ascension de la Tour','Vaincre l’étage 10 de la Tour des Damnés.',()=>[S.tower||0,10],{gem:50}],
['t50','Seigneur de la Tour','Vaincre l’étage 50 de la Tour des Damnés.',()=>[S.tower||0,50],{gem:300},'Seigneur de la Tour'],
['a1','Gladiateur','Atteindre le rang Fer en arène.',()=>[S.glory||0,100],{om:500}],
['a3','Champion de l’Arène','Atteindre le rang Os en arène.',()=>[S.glory||0,500],{gem:200},'Champion de l’Arène'],
['k1','Tueur de bêtes','Infliger 100 000 dégâts au boss de clan en un combat.',()=>[(S.clan&&S.clan.best)||0,1e5],{gem:50}],
['k2','Tueur de titans','Infliger 1 000 000 de dégâts au boss de clan en un combat.',()=>[(S.clan&&S.clan.best)||0,1e6],{gem:200},'Tueur de titans'],
['lg7','Fidèle','Se connecter 7 jours de suite.',()=>[(S.login&&S.login.streak)||0,7],{gem:100},'Fidèle']]}
const ACHL='malgrave';
const achT=id=>/^(w|k)/.test(id)?'skull':/^(a|t|d)\d/.test(id)?'sword':/^(c|l\d)/.test(id)?'crown':/^(h|fam|lv|as)/.test(id)?'book':'flame';
function vAch(){setBg('img/bg1.jpg');S.ach=S.ach||{};const done=ACH.filter(a=>S.ach[a[0]]).length,tl=ACH.filter(a=>a[5]&&S.ach[a[0]]===2),got=ACH.filter(a=>S.ach[a[0]]===2).length,lb=H[ACHL];
 $('#view').innerHTML=trTabs('ach')+`<div class="cxhead"><div><h2 style="font-size:clamp(28px,4vw,44px)">Succès</h2><p class="lore" style="margin:6px 0 0">Chaque exploit rapporte une récompense. Certains donnent un titre à afficher sous le nom du jeu.</p></div>
 <div style="min-width:220px"><div class="sbar"><span>${done}/${ACH.length}</span><div class="tr"><i style="width:${done/ACH.length*100}%;background:var(--gold)"></i></div><b>${Math.round(done/ACH.length*100)} %</b></div></div></div>
 <section class="panel achl" style="--rc:${RAR.l.c}"><img src="${lb.look.img}" alt=""><div><small>Récompense ultime</small><h3>${lb.n}</h3><p class="muted small" style="margin:2px 0 8px">Récupère tous les succès pour réveiller ce légendaire. ${got}/${ACH.length} récupérés.</p><div class="xp"><i style="width:${got/ACH.length*100}%;background:var(--gold)"></i></div>${S.achL?'<p class="small" style="color:var(--gold);margin:8px 0 0">Déjà réclamé.</p>':`<button class="prim" data-achl="1" ${got>=ACH.length?'':'disabled'} style="margin-top:10px">Réclamer la légende</button>`}</div></section>
 <h3 class="sect" style="margin-top:14px">Titre</h3><div class="pills"><button data-ptitle="" class="${!S.title?'on':''}">Aucun</button>${tl.map(a=>`<button data-ptitle="${a[0]}" class="${S.title===a[0]?'on':''}">${a[5]}</button>`).join('')}${tl.length?'':'<span class="small muted" style="align-self:center">Récupère un succès qui donne un titre pour le débloquer.</span>'}</div>
 <div class="achg">${ACH.map(a=>{const st=S.ach[a[0]]||0,[c,m]=a[3](),p=Math.min(1,c/m);return `<div class="ach ${st===1?'done':''} ${st===2?'got':''}"><div class="achp"><img class="achm" src="img/med_${achT(a[0])}_${st?'on':'off'}.webp" alt=""><div class="acht"><h4>${a[1]}</h4><p class="small">${a[2]}</p></div></div>${a[5]?`<span class="tl">Titre : ${a[5]}</span>`:''}<div class="xp" style="margin:4px 0"><i style="width:${p*100}%;${st?'background:var(--gold)':''}"></i></div><div class="small" style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span>${fmt(Math.min(c,m))} / ${fmt(m)} · ${rwTxt(a[4])}</span><button class="mini-b" data-achc="${a[0]}" ${st!==1?'disabled':''}>${st===2?'Récupéré':st===1?'Récupérer':'En cours'}</button></div></div>`}).join('')}</div>`}



/* ---------- infobulle de combat ---------- */
let utipU=null,utipEl=null;
function utipDraw(){if(!utipEl||!utipU||!B){if(utipEl)utipEl.style.display='none';return}const u=utipU,sh=u.fx.filter(f=>f.t==='shield').reduce((a,f)=>a+f.v,0),hp=Math.max(0,Math.round(u.hp));
 utipEl.innerHTML=`<div class="ut-h"><b>${u.n}</b><span style="color:${AFF[u.aff].c}">◆ ${AFF[u.aff].n}</span></div><small>${tx('Niv.')} ${u.lvl}${u.boss?' · Boss':''}${u.side==='a'?'':' · ennemi'}</small>
 <div class="ut-hp"><i style="width:${hp/u.maxhp*100}%"></i>${sh?`<em style="width:${Math.min(100,sh/u.maxhp*100)}%"></em>`:''}</div><div class="ut-row"><span>PV</span><b>${fmt(hp)} / ${fmt(u.maxhp)}${sh?` <span style="color:#9fd0ff">+${fmt(sh)}</span>`:''}</b></div>
 <div class="ut-row"><span>ATQ</span><b>${fmt(Math.round(u.atk))}</b><span>DÉF</span><b>${fmt(Math.round(u.def))}</b><span>VIT</span><b>${Math.round(u.spd)}</b></div>
 <div class="ut-row"><span>Jauge</span><b>${Math.min(100,Math.round(u.tm/10))} %</b></div>
 <div class="ut-sk">${u.sk.map((k,i)=>`<div><span class="ut-a">A${i+1}</span>${k.n}<b class="${u.cd[i]?'cd':'ok'}">${u.cd[i]?`recharge ${u.cd[i]}`:'prête'}</b></div>`).join('')}</div>
 ${u.fx.length?`<div class="ut-fx">${u.fx.map(f=>`<span class="${BAD.includes(f.t)?'bad':'good'}">${FXN[f.t]?FXN[f.t][1]:f.t}${f.d&&f.d<90?` · ${f.d} t.`:''}</span>`).join('')}</div>`:''}
 ${u.mech?`<p class="ut-m">${MECHT[u.mech]||''}</p>`:''}`;utipEl.style.display='block'}
document.addEventListener('mousemove',e=>{if(view!=='combat'||!B){if(utipEl)utipEl.style.display='none';utipU=null;return}const c=e.target.closest&&e.target.closest('#field .uc');
 if(!c){if(utipU){utipU=null;utipEl.style.display='none'}return}if(!utipEl){utipEl=document.createElement('div');utipEl.id='utip';document.body.appendChild(utipEl)}
 const u=B.units.find(x=>'u'+x.i===c.id);if(!u)return;if(u!==utipU){utipU=u;utipDraw()}const w=utipEl.offsetWidth,h=utipEl.offsetHeight;let x=e.clientX+18,y=e.clientY+18;if(x+w>innerWidth-8)x=e.clientX-w-18;if(y+h>innerHeight-8)y=e.clientY-h-18;utipEl.style.left=x+'px';utipEl.style.top=y+'px'},{passive:true});

/* ---------- réglages ---------- */
document.addEventListener('click',e=>{const sp=document.getElementById('setp');if(!sp)return;if(e.target.closest('#setb')){sp.classList.toggle('hide');return}if(!e.target.closest('.setw'))sp.classList.add('hide')});
/* ---------- défis + succès ---------- */
function trTabs(cur){const dd=claimable(),da=!!(ACH&&ACH.some(x=>(S.ach||{})[x[0]]===1));return `<div class="pills ttabs"><button data-v="daily" class="${cur==='daily'?'on':''}">Défis du jour${dd?'<i class="tdot"></i>':''}</button><button data-v="ach" class="${cur==='ach'?'on':''}">Succès${da?'<i class="tdot"></i>':''}</button><button data-v="event" class="${cur==='event'?'on':''}">Événement${evClaim()?'<i class="tdot"></i>':''}</button></div>`}
