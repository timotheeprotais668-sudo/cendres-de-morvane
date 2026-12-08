let cxF='all';
function vCodex(){setBg('img/bg1.jpg');const own={};S.heroes.forEach(h=>own[h.id]=h);const ids=Object.keys(H),n=ids.filter(id=>own[id]).length;
 const card=id=>{const b=H[id],o=own[id];return `<button class="cx ${o?'own':'miss'}" data-cx="${id}" style="border-color:${o?RAR[b.rar].c:'#3a2c34'}"><img src="${b.look.img}" alt="" loading="lazy">${o?'':'<span class="lock">Non obtenu</span>'}<span class="cxn">${rstars(b.rar)}<b>${b.n}</b><small>${o?`${tx('Niv.')} ${o.lvl}${o.ev?` · Éveil ${o.ev}`:''}`:`${RAR[b.rar].n} · ${b.role}`}</small></span></button>`};
 $('#view').innerHTML=`<div class="cxhead"><div><h2 style="font-size:clamp(28px,4vw,44px)">${cxF==='best'?'Bestiaire':'Codex des héros'}</h2><p class="lore" style="margin:6px 0 0">Tous les héros de Morvane. Ceux qui manquent attendent au fond du Puits aux âmes.</p></div>
  <div style="min-width:220px"><div class="sbar"><span>${n}/${ids.length}</span><div class="tr"><i style="width:${n/ids.length*100}%;background:var(--gold)"></i></div><b>${Math.round(n/ids.length*100)} %</b></div></div></div>
  <div class="pills" style="margin-top:14px">${[['all','Tous'],['own','Obtenus'],['miss','Manquants'],['best','Bestiaire']].map(([k,t])=>`<button data-cxf="${k}" class="${cxF===k?'on':''} ${k==='best'?'cxbest':''}">${t}</button>`).join('')}</div>
  ${cxF==='best'?bestiary():''}
  ${cxF==='best'?'':FAMS.map(f=>{const list=ids.filter(id=>H[id].fac===f&&(cxF==='all'||(cxF==='own')===!!own[id])).sort((a,b)=>RAR[H[b].rar].i-RAR[H[a].rar].i);if(!list.length)return '';
   return `<section class="cxfam"><h3 style="color:${FAMC[f]}">${famI(f)}${FAC[f]}</h3><p>${FDESC[f]} <span class="syn">Synergie : ${SYNT[f](.1)} avec 2 héros, jusqu’à ${SYNT[f](.28)} avec 4.</span></p><div class="cxgrid">${list.map(card).join('')}</div></section>`}).join('')}`}

function enSeen(){const o={};STG.forEach((st,i)=>{if(i<=(S.prog||0))st.e.forEach(e=>o[e]=1)});return o}
function bestiary(){const seen=enSeen(),boss=new Set(STG.filter(x=>x.boss).map(x=>x.e[0])),tot=Object.keys(EN).length,n=Object.keys(EN).filter(k=>seen[k]).length;
 const card=k=>{const e=EN[k],ok=seen[k];return `<button class="cx ${ok?'own':'miss'} ${boss.has(k)?'cxboss':''}" ${ok?`data-en="${k}"`:''} style="border-color:${ok?(boss.has(k)?'#d04558':'#5a4a52'):'#2a2026'}"><img src="${e.look.img}" alt="" style="${ok?'':'filter:brightness(.18) blur(5px) saturate(0)'}">${ok?'':'<span class="lock">Pas encore rencontré</span>'}<span class="cxn"><b>${ok?e.n:'???'}</b><small>${ok?`${boss.has(k)?'Boss · ':''}<span style="color:${AFF[e.aff].c}">${AFF[e.aff].n}</span>`:'Inconnu'}</small></span></button>`};
 return `<p class="lore" style="margin:12px 0 0">Les créatures croisées sur ta route. Chaque nouveau chapitre en révèle d’autres. <b style="color:var(--gold)">${n}/${tot}</b> rencontrées.</p>`+CH.map((c,ci)=>{const ks=[...new Set(c.s.flatMap(x=>x[1]))].sort((a,b)=>boss.has(a)-boss.has(b));return `<section class="cxfam"><h3 style="color:#d9b98a">Chapitre ${ci+1} · ${c.n}</h3><div class="cxgrid">${ks.map(card).join('')}</div></section>`}).join('')}
function openEnemy(k){const e=EN[k],boss=STG.some(x=>x.boss&&x.e[0]===k),SBn=[['PV','hp','#5fae6e'],['ATQ','atk','#d04558'],['DÉF','def','#b8b2a4'],['VIT','spd','#86c3cf']],mx={hp:1500,atk:130,def:150,spd:130};
 const ch=CH.findIndex(c=>c.s.some(x=>x[1].includes(k)));
 $('#mbox').className='mbox cxm';$('#mbox').innerHTML=`<button class="xclose" data-closem="1" aria-label="Fermer">×</button><div class="cxd" style="--rc:${boss?'#d04558':'#8a7a80'};--fc:${AFF[e.aff].c}"><div class="art"><img src="${e.look.img}" alt=""><div class="artcap"><span class="fam">${boss?'Boss de chapitre':'Créature'}</span></div></div>
  <div><div class="badges"><span class="badge" style="color:${AFF[e.aff].c}">◆ ${AFF[e.aff].n}</span>${boss?'<span class="badge" style="color:#e05666">Boss</span>':''}${ch>=0?`<span class="badge">Chapitre ${ch+1}</span>`:''}</div>
  <h2 class="hname" style="font-size:clamp(26px,3.4vw,38px)">${e.n}</h2>
  <div class="sbars">${SBn.map(([n,kk,c])=>`<div class="sbar"><span>${n}</span><div class="tr"><i style="width:${Math.min(100,e[kk]/mx[kk]*100)}%;background:${c}"></i></div><b>${e[kk]}</b></div>`).join('')}</div>
  <p class="small muted" style="margin:6px 0 0">Statistiques de base, avant le niveau du combat et la difficulté.</p>
  <h3 class="sect" style="margin-top:14px">Capacités</h3><p>${e.sk.map(x=>`<span class="badge" style="margin:0 6px 6px 0;display:inline-block">${x.n}</span>`).join('')}</p>
  ${e.tip?`<p class="syn">${e.tip}</p>`:''}</div></div>`;$('#modal').classList.remove('hide')}
function openCodex(id){const b=H[id],o=S.heroes.find(h=>h.id===id);
 $('#mbox').className='mbox cxm';$('#mbox').innerHTML=`<button class="xclose" data-closem="1" aria-label="Fermer">×</button><div class="cxd" style="--rc:${RAR[b.rar].c};--fc:${FAMC[b.fac]}"><div class="art"><img src="${b.look.img}" alt="" style="${o?'':'filter:grayscale(.85) brightness(.6)'}"><div class="artcap">${rstars(b.rar)}<span class="fam">${FAC[b.fac]}</span></div></div>
  <div><div class="badges"><span class="badge" style="color:${RAR[b.rar].c}">${RAR[b.rar].n}</span><span class="badge" style="color:${AFF[b.aff].c}">◆ ${AFF[b.aff].n}</span><span class="badge">${b.role}</span></div>
  <h2 class="hname" style="font-size:clamp(26px,3.4vw,38px)">${b.n}</h2><p class="lore">${LORE[id][0]}</p><p class="quote">${LORE[id][1]}</p>
  <p class="small ${o?'syn':'muted'}">${o?`Obtenu · niveau ${o.lvl}${o.ev?`, éveil ${o.ev}/5`:''}`:b.rar==='c'?'Non obtenu · invocable avec un éclat terne.':`Non obtenu · invocable avec un éclat terne ou, plus souvent, un éclat sanglant.`}</p></div></div>
  <h3 class="sect" style="margin-top:18px">Compétences</h3>${skCards(id)}
  <div class="row-btn" style="margin-top:14px">${o?`<button class="prim" data-uid="${o.uid}" data-closem="1">Voir sa fiche</button>`:`<button class="prim" data-go="inv">Aller au Puits aux âmes</button>`}</div>`;
 $('#modal').classList.remove('hide')}
