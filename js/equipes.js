const famI=(f,c='fico')=>`<img class="${c}" src="img/fam_${f}.webp" alt="">`;
const SHI={pass:'pass',p_nov:'p_nov',p_vei:'p_vei',p_sei:'p_sei',g80:'g80',g500:'g500',g1200:'g1200',g2600:'g2600',g7000:'g7000',te10:'te10',sa1:'sa1',sa5:'sa5',om20:'om20',om100:'om100',es100:'es100',es500:'es500'};
function skIco(s){const f=t=>(s.fx||[]).some(x=>x.t===t),ally=s.tg==='aa'||s.tg==='s';
 if(s.rez)return 'soin_g';if(s.heal)return s.tg==='aa'?'soin_g':'soin';if(s.cleanse&&ally)return 'cleanse';if(s.shield||f('shield'))return 'bouclier';
 if(ally){if(f('atkup'))return 'atkup';if(f('spdup'))return 'spdup';if(f('regen'))return 'regen';if(s.cleanse)return 'cleanse';return 'atkup'}
 if(f('stun'))return 'stun';if(f('taunt'))return 'taunt';if(f('poison'))return 'poison';if(s.ls)return 'vol';if(f('weak'))return 'weak';if(f('defdown'))return 'defdown';
 if(s.tg==='ae')return 'zone';if((s.m||0)*(s.hits||1)>=1.8)return 'lourde';return 'frappe'}
const skI=(s,c='skico')=>`<img class="${c}" src="img/sk_${skIco(s)}.webp" alt="">`;
const topB=h=>{const e=h.ev||0,a=h.asc||0;return e||a?`<div class="topb">${a?`<span class="tba">${'<i></i>'.repeat(a)}</span>`:''}${e?`<span class="tbe">${'<i></i>'.repeat(e)}</span>`:''}</div>`:''};

const tmBtn=()=>{const t=S.team.map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean);return `<button class="tmb" data-tmopen="1" title="${tx('Composer l’équipe')}"><span>${t.map(h=>`<img src="${H[h.id].look.img}" alt="" style="border-color:${RAR[H[h.id].rar].c}">`).join('')}</span>${tx('Équipe')}</button>`};
let tmSel=[],tmFam='all',tmTarget=null;
const NPRE=5,preN=k=>((S.presetN||[])[k])||(tx('Équipe ')+(k+1)),preH=k=>((S.presets||[])[k]||[]).map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean);
function openTeam(target){tmTarget=Number.isInteger(target)||target==='def'?target:null;const src=tmTarget===null?S.team:tmTarget==='def'?defTeam():((S.presets||[])[tmTarget]||[]);tmSel=src.filter(u=>S.heroes.some(h=>h.uid===u));tmFam='all';rTeam();$('#modal').classList.remove('hide')}
function rTeam(){const sel=tmSel.map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean),fams=[...new Set(S.heroes.map(h=>H[h.id]&&H[h.id].fac).filter(Boolean))];
 const hs=S.heroes.filter(h=>H[h.id]&&(tmFam==='all'||H[h.id].fac===tmFam)).sort((a,b)=>power(b)-power(a)),syn=synTxt(sel.map(h=>h.id));
 const sc=$('#mbox').querySelector('.tmgrid'),st=sc?sc.scrollTop:0;
 $('#mbox').className='mbox tmm';
 $('#mbox').innerHTML=`<button class="xclose" data-closem="1" aria-label="${tx('Fermer')}">×</button><h2>${tmTarget===null?tx('Composer l’équipe'):tmTarget==='def'?tx('Équipe de défense (arène)'):tx('Modifier : ')+esc(preN(tmTarget))}</h2><p class="muted small" style="margin:0 0 10px">${tx('Touche un héros pour l’ajouter ou le retirer. 4 au maximum, l’ordre compte peu.')}</p>
 <div class="tmslots">${[0,1,2,3].map(k=>{const h=sel[k];if(!h)return `<div class="tms vide"><span>+</span></div>`;const b=H[h.id];return `<button class="tms" data-tmx="${h.uid}" style="--rc:${RAR[b.rar].c}" title="Retirer ${b.n}"><img src="${hImg(h)}" alt=""><b>${b.n.split(/[ ,]/)[0]}</b><i>×</i></button>`}).join('')}</div>
 <div class="tminfo"><span>${tx('Puissance')} <b>${fmt(sel.reduce((a,h)=>a+power(h),0))}</b></span><span class="${syn?'syn':'muted'}">${syn?tx('Synergies : ')+syn:tx('Aucune synergie (2 héros d’une même famille)')}</span></div>
 <div class="pills tmf"><button data-tmf="all" class="${tmFam==='all'?'on':''}">${tx('Tous')}</button>${fams.map(f=>`<button data-tmf="${f}" class="${tmFam===f?'on':''}" title="${FAC[f]}">${famI(f)}</button>`).join('')}</div>
 <div class="tmgrid">${hs.map(h=>{const b=H[h.id],k=tmSel.indexOf(h.uid);return `<button class="tmh ${k>=0?'on':''}" data-tmh="${h.uid}" style="--rc:${RAR[b.rar].c};--ac:${AFF[b.aff].c}"><img src="${hImg(h)}" alt="" loading="lazy">${k>=0?`<em>${k+1}</em>`:''}<u title="${AFF[b.aff].n}"></u><b>${b.n}</b><small>${tx('Niv.')} ${h.lvl} · ${fmt(power(h))}</small></button>`}).join('')}</div>
 <div class="row-btn tmok"><button class="prim" data-tmok="1" ${sel.length?'':'disabled'}>${tmTarget===null?tx('Valider l’équipe'):tx('Enregistrer')} (${sel.length}/4)</button><button data-closem="1">${tx('Annuler')}</button></div>`;
 const g=$('#mbox').querySelector('.tmgrid');if(g)g.scrollTop=st}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.tmopen!==undefined){e.stopImmediatePropagation();return openTeam()}
 if(d.tmh){const u=+d.tmh,k=tmSel.indexOf(u);if(k>=0)tmSel.splice(k,1);else if(tmSel.length<4){tmSel.push(u);play('shield')}else{toast(tx('4 héros au maximum, retires-en un'));return}return rTeam()}
 if(d.tmx){tmSel=tmSel.filter(u=>u!==+d.tmx);return rTeam()}
 if(d.tmf){tmFam=d.tmf;return rTeam()}
 if(d.finfo){const f=t.closest('.fwk');if(f)f.classList.toggle('open');return}
 if(d.tmok){if(!tmSel.length)return;if(tmTarget==='def'){S.defTeam=[...tmSel];toast(tx('Défense enregistrée'));try{clSoon()}catch(e){}}else if(tmTarget!==null){S.presets=S.presets||[];S.presets[tmTarget]=[...tmSel];toast(preN(tmTarget)+tx(' enregistrée'))}else{S.team=[...tmSel];toast(tx('Équipe prête'))}save();$('#modal').classList.add('hide');play('heal');return go(view)}
},true);

