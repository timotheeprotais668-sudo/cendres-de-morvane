/* ---------- combat ---------- */
let B=null,bid=0;
const has=(u,t)=>u.fx.some(f=>f.t===t);
function mkU(side,base,lvl,mod,i){const m=1+.07*(lvl-1);return {ph:mod.boss&&base.ph?base.ph.map(x=>({...x})):null,i,side,n:base.n,aff:base.aff,look:base.look,lvl,maxhp:Math.round(base.hp*m*mod.hp),atk:base.atk*m*mod.atk,def:base.def*m*mod.def,spd:base.spd+mod.spd,sk:base.sk,cd:base.sk.map(()=>0),fx:[],tm:Math.random()*200,boss:mod.boss,id:base.id,mech:mod.boss?base.mech:null,mt:0,acc:lvl*.8,res:lvl*.8+(mod.boss?15:0)}}
function heroUnit(h,side,i){const s=stats(h,h._its);const u=mkU(side,H[h.id],1,{hp:1,atk:1,def:1,spd:0},i);if(isAw(h))u.look=hLook(h);Object.assign(u,{lvl:h.lvl,maxhp:s.hp,atk:s.atk,def:s.def,spd:s.spd,uid:h.uid,xcrit:s.x.crit||0,xls:s.x.ls||0,acc:s.x.acc||0,res:s.x.res||0});u.tm+=s.x.tm||0;u.pas=h.id;u.pt=(PAS[h.id]||[])[2];if(u.pt==='start_tm')u.tm+=300;if(u.pt==='leech')u.xls+=.15;if(u.pt==='crit')u.xcrit+=.15;return u}
function startFight(cfg){const team=S.team.map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean);if(!team.length)return false;
 const units=[];team.forEach(h=>units.push(heroUnit(h,'a',units.length)));applySyn(units);
 const foes=[];cfg.foes.forEach(f=>{const u=f.hero?heroUnit(f.hero,'e',units.length+foes.length):mkU('e',f.base,f.lvl,f.mod||{hp:1,atk:1,def:1,spd:0},units.length+foes.length);foes.push(u)});applySyn(foes);units.push(...foes);
 units.forEach(u=>{u.hp=u.maxhp;if(u.pas==='rhoska')u.fx.push({t:'atkup',d:2})});
 B={id:++bid,cfg,si:cfg.si,units,saved:{},counters:[],inCounter:0,auto:B0.auto,speed:B0.speed,sel:0,wait:null,cur:null,log:[]};view='combat';document.querySelectorAll('#nav button').forEach(b=>b.classList.remove('on'));if(S.tut===0)S.tut=1;renderBattle();showTut();loop(B);return true}
function startBattle(si,noStory){const st=STG[si],dd=S.diff||0,D=DIF[dd];S.seen=S.seen||{};nrgTick();const ncost=campCost(si,dd);if(S.en<ncost){nrgModal(ncost);return false}
 if(!noStory&&dd===0&&sto(si)&&sto(si).i&&!S.seen['i'+stk(si)]){S.seen['i'+stk(si)]=1;save();showStory(sto(si).i,`img/bg${st.ch+1}.jpg`,()=>startBattle(si,1));return true}
 const ok=startFight({kind:'camp',si,diff:dd,title:`${st.ch+1}-${st.k+1} ${st.n}${dd?` · ${D.n}`:''}`,sub:`${CH[st.ch].n}${st.boss?` · ${tx('boss')} : ${EN[st.e[0]].tip||''}`:''}`,bg:st.ch+1,
  foes:st.e.map((id,k)=>{const boss=st.boss&&k===0;return {base:EN[id],lvl:dlvl(si,dd)+(boss?2:0),mod:boss?{hp:2.8*D.m*ENM,atk:1.15*D.m*ENM,def:1.05*D.m,spd:5+dd*3,boss:1}:{hp:D.m*ENM,atk:D.m*ENM,def:D.m,spd:2+dd*2}}})});if(ok){nrgPay(ncost);renderRes();if(dd&&st.boss){const bu=B.units.find(u=>u.side==='e'&&u.boss);if(bu&&!bu.mech)bu.mech=['reflect','curse','timer'][st.ch%3]}}return ok}
const REG=['goule','acolyte','creux','noye','molosse'],BOSSES=['prevot','nebreuse','azhrak'];
let dunFam='suaire',dunFloor=1,arenaOpp=null;
const flvl=f=>4+Math.round(f*2.6);
const dayN=()=>{const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5)};
const crOpenSet=(d=dayN())=>[0,1,2].map(k=>FAMS[(d*3+k)%FAMS.length]);
const crOpen=f=>crOpenSet().includes(f);
const crNext=f=>{for(let k=1;k<=10;k++)if(crOpenSet(dayN()+k).includes(f))return k;return 10};
const crLeft=()=>{const n=new Date(),e=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),m=Math.max(1,Math.round((e-n)/6e4));return m>=60?Math.floor(m/60)+' h '+String(m%60).padStart(2,'0'):m+' min'};
function dunFoes(fam,f){const r=trand(f*31+FAMS.indexOf(fam)*7+3),n=f%5===0?3:Math.min(4,2+Math.ceil(f/4)),sc={hp:1.2+f*.03,atk:1.15+f*.015,def:1.05+f*.01,spd:2+Math.floor(f/8)};
 return Array.from({length:n},(_,k)=>f%5===0&&k===0?{base:EN[BOSSES[(f/5-1)%3]],lvl:flvl(f)+2,mod:{hp:2.6*sc.hp,atk:1.1*sc.atk,def:1.05*sc.def,spd:4+Math.floor(f/5),boss:1}}:{base:EN[REG[Math.floor(r()*REG.length)]],lvl:flvl(f),mod:sc})}
const dunRw=(fam,f)=>[[ICO.om,fmt(80+30*f)+tx(' ombres')],['<img class="rwi" src="img/r_xp.webp" alt="">',fmt(50+30*f)+tx(' XP par héros')],['<img class="rwi" src="img/r_objet.webp" alt="">',tx('1 à 2 objets du set ')+FAMS_N[fam]],[ICO.ess,(2+Math.floor(f/6))+' essences']];
function prepDun(fam,f){const done=S.dfloor[fam]||0;prepOpen({kicker:tx('Crypte des reliques · aile {f}',{f:FAMS_N[fam]}),title:`${tx('Étage')} ${f}${f%5===0?tx(' · étage de garde'):''}`,bg:`img/cb_${fam}.jpg`,
 foes:dunFoes(fam,f).map(x=>({img:x.base.look.img,n:x.base.n,lvl:x.lvl,boss:!!(x.mod&&x.mod.boss),tip:x.base.tip||''})),rule:f%5===0&&f>=10?`<b>${tx('Garde éveillée')}</b> : ${MECHT[CMECH[(f/5)%CMECH.length]]}`:'',
 rw:dunRw(fam,f),cost:`${dunCost(f)} ${ICO.en}`,btn:tx('Entrer'),lock:crOpen(fam)?'':tx('L’aile {f} est scellée aujourd’hui. Elle rouvre dans {n} jour{s}.',{f:FAMS_N[fam],n:crNext(fam),s:crNext(fam)>1?'s':''}),go:()=>startDungeon(fam,f),back:'fosse',ft:'dun'})}
function startDungeon(fam,f){nrgTick();const ncost=dunCost(f);if(S.en<ncost){nrgModal(ncost);if(FARM)farmEnd(tx('Plus assez de braises.'));return false}
 if(!crOpen(fam)&&!FARM){toast(tx('Cette aile est scellée aujourd’hui'));return false}const foes=dunFoes(fam,f);
 if(startFight({kind:'dun',fam,f,title:tx('Crypte des reliques, étage {f}',{f}),bgx:`img/cb_${fam}.jpg`,sub:`${tx('Aile {f} · objets du set {f}',{f:FAMS_N[fam]})}${f%5===0?tx(' · étage de garde'):''}`,bg:3,foes})){nrgPay(ncost);const bu=B.units.find(u=>u.side==='e'&&u.boss);if(bu&&f>=10)bu.mech=CMECH[(f/5)%CMECH.length];if(FARM)B.cfg.sub=`Farm ${FARM.done+1}/${FARM.n} · `+B.cfg.sub,renderBattle();save();renderRes();return true}}
function prepClan(){const id=clanId(),e=EN[id],team=S.team.map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean),avg=team.length?team.reduce((a,h)=>a+h.lvl,0)/team.length:1,nm=e.n.split(',')[0]+tx(' l’Ancien');gPlace='gouffre';
 prepOpen({kicker:tx('Boss de clan · cette semaine'),title:nm,sub:tx('Il ne peut pas mourir. Inflige le plus de dégâts possible en 15 de ses tours.'),bg:`img/cb_gouffre_${id}.jpg`,
  foes:[{img:e.look.img,n:nm,lvl:Math.round(avg+5),boss:true,tip:e.tip||''}],rule:tx('Dégâts cette semaine : <b>{d}</b> · meilleur combat {b}',{d:fmt(S.clan.dmg),b:fmt(S.clan.best||0)}),
  rw:[[ICO.om,tx('Ombres selon tes dégâts')],[ICO.ess,'Essences'],['<img class="rwi" src="img/r_coffre.webp" alt="">',tx('Coffres de la semaine')]],
  btn:tx('Affronter'),cost:`${S.ckeys||0}/3 ${tx('essais')}`,lock:(S.ckeys||0)<1?tx('Plus d’essai aujourd’hui. Reviens demain.'):'',go:()=>startClan(),back:'guild'})}
function startClan(){if((S.ckeys||0)<1)return;const id=clanId(),e=EN[id],team=S.team.map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean),avg=team.length?team.reduce((a,h)=>a+h.lvl,0)/team.length:1,lvl=Math.round(avg+5);
 const base={...e,n:e.n.split(',')[0]+tx(' l’Ancien')};
 if(startFight({kind:'clan',bgx:`img/cb_gouffre_${id}.jpg`,title:`Boss de clan : ${base.n}`,sub:tx('15 tours du boss. Chaque point de dégât compte pour la semaine.'),bg:3,foes:[{base,lvl,mod:{hp:1,atk:1.05,def:.85,spd:8,boss:1}}]})){
  const u=B.units.find(x=>x.side==='e');u.vhp=u.maxhp*25;u.maxhp=u.hp=2e7;u.anc=1;u.res+=40;u.ph=null;B.bt=0;S.ckeys--;save();renderRes();renderBattle()}}
function genArena(){const team=S.team.map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean);const avg=team.length?team.reduce((a,h)=>a+h.lvl,0)/team.length:1;const ids=Object.keys(H);
 const names=['Seigneur Vosk','Dame Ilse','Le Banni','Hrolf Cendre-Noire','Sœur Agathe','Mordrek','La Tisseuse','Corvin le Pâle','Baronne Sel','Ulric Fend-Tombe'];
 const nm=[...names].sort(()=>Math.random()-.5);arenaOpp=[0,1,2].map(k=>{const lvl=Math.max(1,Math.round(avg+[-3,-1,1][k]));const tm=[...ids].sort(()=>Math.random()-.5).slice(0,k?4:3).map((id,j)=>({uid:-(k*10+j+1),id,lvl,xp:0,ev:k===2?Math.floor(Math.random()*3):0}));
  return {n:nm[k],k,lvl,g:[12,20,30][k],om:[150,250,400][k],team:tm}});arReal()}
function prepArena(k){if(!arenaOpp)return go('fosse');const o=arenaOpp[k];prepOpen({kicker:`${tx('Arène')} · ${[tx('Facile'),tx('Moyen'),tx('Difficile')][k]}${o.real?tx(' · vrai joueur'):''}`,title:o.n,sub:o.real?`${fmt(o.gl)} ${tx('gloire')} · ${fmt(o.pow)} ${tx('puissance')}`:'',bg:'img/arene.jpg',
 foes:o.team.map(h=>({img:hImg(h),n:H[h.id].n,lvl:h.lvl})),rw:[['<img class="rwi" src="img/r_gloire.webp" alt="">',`+${o.g} ${tx('gloire')}`],[ICO.om,fmt(o.om)+tx(' ombres')]],rule:tx('Défaite : −5 points de gloire.'),cost:`1 ${ICO.tix}`,lock:(S.tix||0)<1?tx('Plus de tickets. Ils reviennent avec le temps.'):'',go:()=>startArena(k),back:'fosse',ft:'arena'})}
function startArena(k){if((S.tix||0)<1||!arenaOpp)return;const o=arenaOpp[k];
 arVs(o,()=>{if(startFight({kind:'arena',k,o,title:`${tx('Arène')} : ${o.n}`,sub:tx('Équipe niv. {l} · {g} points de gloire en jeu',{l:o.lvl,g:o.g}),bg:'img/arene.jpg',foes:o.team.map(h=>({hero:h}))})){S.tix--;save();renderRes()}})}
const RANKS=[[0,'Cendre'],[100,'Fer'],[250,'Sang'],[500,'Os'],[900,'Couronne']];RANKS.forEach(r=>{const v=r[1];Object.defineProperty(r,1,{get(){return tx(v)},enumerable:true})});
const rkDiv=g=>{const ri=RANKS.filter(r=>g>=r[0]).length-1,r=RANKS[ri],nx=RANKS[ri+1],span=nx?nx[0]-r[0]:750,st=span/5,dv=Math.min(5,1+Math.floor((g-r[0])/st)),lo=r[0]+(dv-1)*st,hi=dv<5?lo+st:(nx?nx[0]:null);return {ri,n:r[1],dv,lab:r[1]+' '+dv,lo:Math.round(lo),hi:hi===null?null:Math.round(hi),nextLab:dv<5?r[1]+' '+(dv+1):nx?nx[1]+' 1':null}};
const rank=g=>rkDiv(g).lab;
const defTeam=()=>{const d=(S.defTeam||[]).filter(u=>S.heroes.some(h=>h.uid===u));return d.length?d:S.team};
const B0={auto:false,speed:1};
const sleep=ms=>new Promise(r=>setTimeout(r,ms/(B?B.speed:1)));
const card=u=>`<div class="uc ${u.side==='e'?'foe':'ally'} ${u.boss?'boss':''} ${u.anc?'anc':''}" id="u${u.i}" data-i="${u.i}"><div class="pw">${portrait(u.look,u.aff)}</div><div class="un">${u.n} <small>${u.lvl}</small></div><div class="bar hp"><i></i><em></em></div><div class="bar tm"><i></i></div><div class="fxs"></div></div>`;
function renderBattle(){const c=B.cfg;setBg(c.bgok?c.bgx:typeof c.bg==='string'?c.bg:`img/bg${c.bg}.jpg`);if(c.bgx&&!c.bgok&&!c.bgtry){c.bgtry=1;const im=new Image(),bb=B;im.onload=()=>{c.bgok=1;if(B===bb)setBg(c.bgx)};im.src=c.bgx}document.body.className='v-combat'+(document.body.classList.contains('rotok')?' rotok':'');musicMood('combat');

 $('#view').innerHTML=`<div class="bt-top"><div><h2>${c.title}</h2><span class="muted small">${c.sub}</span>${c.kind==='clan'?'<div id="clanc" class="clanc"></div>':''}</div><div class="ctrl"><button id="bAuto" class="${B.auto?'on':''}">Auto</button><button id="bSpd">×${B.speed}</button><button id="bFlee">${tx('Fuir')}</button></div></div>
 <div class="field bleed" id="field"><img class="bgimg" src="${typeof c.bg==='string'?c.bg:'img/bg'+c.bg+'.jpg'}" alt=""><div class="vfx" id="vfx"></div><div class="urow" id="foeRow">${B.units.filter(u=>u.side==='e').map(card).join('')}</div><div class="mid" id="mid"></div><div class="urow">${B.units.filter(u=>u.side==='a').map(card).join('')}</div></div>
 <div class="skills" id="skills"></div><div class="skd" id="skd"></div><ol class="log" id="log" reversed></ol>`;upd()}
function foeWrap(){const r=$('#foeRow');if(!r)return;const n=r.children.length,two=n>(innerWidth<720?3:5);r.classList.toggle('two',two);r.style.setProperty('--pr',Math.ceil(n/2))}
function upd(){if(!B)return;foeWrap();if(B.cfg.kind==='clan'){const el=$('#clanc'),bo=B.units.find(x=>x.anc);if(el&&bo)el.innerHTML=`${tx('Dégâts')} <b>${fmt(bo.maxhp-bo.hp)}</b>${tx(' · Tour du boss ')}<b>${Math.min(15,B.bt)}/15</b>`}const w=B.wait,cs=w&&B.cur.sk[B.sel];
 B.units.forEach(u=>{const el=$('#u'+u.i);if(!el)return;const sh=u.fx.filter(f=>f.t==='shield').reduce((a,f)=>a+f.v,0);
  el.querySelector('.hp i').style.width=Math.max(0,u.hp/u.maxhp*100)+'%';el.querySelector('.hp em').style.width=Math.min(100,sh/u.maxhp*100)+'%';
  el.querySelector('.tm i').style.width=Math.min(100,u.tm/10)+'%';el.removeAttribute('title');
  el.classList.toggle('dead',u.hp<=0);el.classList.toggle('cur',B.cur===u);el.classList.toggle('tgt',!!(w&&cs.tg==='e'&&canT(u)));
  el.querySelector('.fxs').innerHTML=u.fx.map(f=>`<span class="${BAD.includes(f.t)?'bad':'good'}">${FXN[f.t][0]}</span>`).join('')});if(utipU)utipDraw();
 $('#mid').textContent=B.cur?(B.cur.hp>0?`Au tour de ${B.cur.n}`:''):'';
 const sb=$('#skills');sb.innerHTML=w?B.cur.sk.map((s,i)=>`<button class="sk ${B.sel===i?'on':''}" data-sk="${i}" ${B.cur.cd[i]?'disabled':''}>${skI(s,'skico b')}<span class="skt"><b>${s.n}</b><small>${B.cur.cd[i]?`${tx('recharge')} ${B.cur.cd[i]}`:s.tg==='e'?tx('choisir une cible'):tx('lancer')}</small></span></button>`).join(''):'';
 $('#skd').textContent=w?(cs.tg==='e'?`${cs.d} ${B.units.some(y=>y.side==='e'&&y.hp>0&&has(y,'taunt'))?tx('Un ennemi vous provoque : vous devez le viser.'):tx('Touchez un ennemi pour frapper.')}`:cs.d):(B.auto?tx('Combat automatique.'):'');
 $('#log').innerHTML=B.log.slice(0,30).map(l=>`<li>${l}</li>`).join('')}
const lg=t=>{B.log.unshift(t)};
function flt(u,txt,cls){const el=$('#u'+u.i);if(!el)return;const d=document.createElement('div');d.className='flt '+cls;d.textContent=txt;d.style.left=(35+Math.random()*30)+'%';el.appendChild(d);setTimeout(()=>d.remove(),1000);if(cls==='dmg'||cls==='crit'){el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit')}}
const foesOf=u=>B.units.filter(x=>x.side!==u.side&&x.hp>0),alliesOf=u=>B.units.filter(x=>x.side===u.side&&x.hp>0);
function nextActor(){const al=B.units.filter(u=>u.hp>0);for(let g=0;g<5000;g++){const r=al.filter(u=>u.tm>=1000).sort((a,b)=>b.tm-a.tm);if(r.length){r[0].tm-=1000;return r[0]}al.forEach(u=>u.tm+=u.spd*(has(u,'spdup')?1.3:1)*(al.some(v=>v.pas==='vermis'&&v.side!==u.side)?.9:1))}return al[0]}
function addFx(u,f){if(f.t==='stun'&&(u.pas==='ombline'||(u.boss&&Math.random()<.5))){flt(u,tx('Résiste'),'info');return}if(f.t==='defdown'&&u.pas==='morg'){flt(u,tx('Immunisé'),'info');return}if(f.t==='shield'){u.fx=u.fx.filter(x=>x.t!=='shield');u.fx.push(f);return}const ex=u.fx.find(x=>x.t===f.t&&f.t!=='poison');if(ex)ex.d=Math.max(ex.d,f.d);else if(f.t!=='poison'||u.fx.filter(x=>x.t==='poison').length<3)u.fx.push(f)}

