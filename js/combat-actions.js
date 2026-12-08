function hit(a,d,m,ranged){let atk=a.atk*(has(a,'atkup')?1.4:1)*(has(a,'weak')?.7:1),def=d.def*(has(d,'defdown')?.45:1);
 let x=atk*m*350/(350+def)*(.92+Math.random()*.16);
 const pa=a.pas,pd=d.pas;if(a.pt==='execute'&&d.hp<d.maxhp*.5)x*=1.3;if(d.pt==='tough'&&d.hp<d.maxhp*.5)x*=.8;if(a.pt==='bossk'&&d.boss)x*=1.3;if(pa==='grisaille'&&d.hp<d.maxhp*.5)x*=1.4;if(pa==='ghaast'&&has(d,'poison'))x*=1.3;if(pa==='kaelis'&&(has(d,'stun')||has(d,'weak')))x*=1.4;if(pa==='thorvane')x*=1+.4*(1-a.hp/a.maxhp);if(pd==='tibalt'&&d.hp<d.maxhp*.5)x*=.75;if(pd==='morg')x*=.8;if(a.rage)x*=1+.1*a.rage;if(pa==='mathilde'&&d.boss)x*=1.25;if(d.mech==='roots'&&B.units.some(y=>y.hp>0&&y.side===d.side&&y.id==='ronce')){x*=.4;if(Math.random()<.3)flt(d,tx('Protégé par les ronces'),'info')}if(pa==='comte')d.tm=Math.max(0,d.tm-100);if(BEATS[a.aff]===d.aff)x*=1.3;else if(BEATS[d.aff]===a.aff)x*=.8;
 const crit=!tHas('nocrit')&&((pa==='perle'&&has(d,'poison'))||Math.random()<(pa==='heron'?.3:.15)+(a.xcrit||0));if(crit)x*=1.5;x=Math.round(x);if(has(d,'reflect')&&a.side!==d.side&&a.hp>0){const rv=Math.round(x*.35);a.hp=Math.max(1,a.hp-rv);try{flt(a,'-'+fmt(rv)+tx(' renvoyés'),'info')}catch(e){}}let rest=x;
 for(const f of d.fx.filter(f=>f.t==='shield')){const t=Math.min(f.v,rest);f.v-=t;rest-=t}d.fx=d.fx.filter(f=>f.t!=='shield'||f.v>0);
 d.hp-=rest;if(rest>0)a.dd=(a.dd||0)+rest;if(a.xls&&rest>0)heal(a,rest*a.xls);impact(a,d,crit,ranged);flt(d,(crit?tx('Critique '):'')+fmt(x),crit?'crit':'dmg');if(d.hp<=0&&!B.saved[d.side]&&B.units.some(y=>y.side===d.side&&y.hp>0&&y!==d&&y.pas==='dame')){B.saved[d.side]=1;d.hp=1;flt(d,tx('Retenu par l’au-delà'),'info');lg(tx('La Dame Pâle retient {n} parmi les vivants.',{n:d.n}));ringFx(d,'#e8f4ff')}
 if(pd==='brannoc'&&d.hp>0&&!B.inCounter&&Math.random()<.3)B.counters.push([d,a]);
 if(d.pt==='counter'&&d.hp>0&&!B.inCounter&&a.side!==d.side&&Math.random()<.25)B.counters.push([d,a]);
 if(d.hp<=0){d.hp=0;d.fx=[];lg(tx('{n} tombe.',{n:d.n}));onDeath(d,a);play('death');fxImg(d,'mort');const el=$('#u'+d.i);if(el){el.classList.add('dying');setTimeout(()=>el.classList.remove('dying'),800)}}return x}
function heal(u,v){if(u.hp<=0)return;if(B&&tHas('noheal')&&u.side==='a')return;const h=Math.min(u.maxhp-u.hp,Math.round(v));u.hp+=h;if(h>0){flt(u,'+'+fmt(h),'heal');const t=Date.now();if(!u._fh||t-u._fh>500){u._fh=t;fxImg(u,'soin')}}}
function onDeath(d,a){
 if(a&&a.pas==='valtir'&&a.side!==d.side)a.extra=1;
 B.units.filter(y=>y.hp>0&&y.side!==d.side&&y.pas==='corbeau').forEach(c=>alliesOf(c).forEach(x=>{heal(x,c.maxhp*.06)}));
 B.units.filter(y=>y.hp>0&&y.side!==d.side&&y.pt==='feast').forEach(y=>{addFx(y,{t:'atkup',d:2});flt(y,tx('Curée'),'info')});
 B.units.filter(y=>y.hp>0&&y.side===d.side&&y.pas==='ysolde').forEach(y=>{addFx(y,{t:'atkup',d:2});y.tm+=400;flt(y,tx('Veuvage'),'info')})}
async function counters(){while(B&&B.counters.length){const [c,t]=B.counters.shift();if(c.hp<=0||t.hp<=0)continue;B.inCounter=1;flt(c,tx('Contre'),'info');await lunge(c,t);hit(c,t,.8,false);B.inCounter=0;upd();await sleep(200)}}
async function phases(){for(const u of B.units){if(!u.ph||u.hp<=0)continue;for(const ph of u.ph){if(ph.done||u.hp>u.maxhp*ph.at)continue;ph.done=1;banner(ph.txt,u);play('boom');shake(10);lg(`<b>${u.n}</b> : ${ph.txt}.`);await sleep(500);
  if(ph.summon)ph.summon.forEach(id=>{if(B.units.filter(y=>y.side==='e'&&y.hp>0).length>=5)return;const n=mkU('e',EN[id],Math.max(1,u.lvl-2),{hp:1,atk:1,def:1,spd:0},B.units.length);n.hp=n.maxhp;n.tm=300;B.units.push(n);$('#foeRow').insertAdjacentHTML('beforeend',card(n));const p=ctr(n);if(p)vfx('v-burst',p.x,p.y,'#d04558')});
  if(ph.cleanse)u.fx=u.fx.filter(f=>!BAD.includes(f.t));
  if(ph.fx)ph.fx.forEach(f=>addFx(u,{t:f.t,d:f.d}));
  if(ph.enrage)u.rage=1;ringFx(u,'#ff5a6a');upd();await sleep(300)}}}
async function doSkill(u,i,t){const s=u.sk[i];u.cd[i]=s.cd;u.used=i;const c=AFF[u.aff].c;
 const tg=s.tg==='e'?[t&&t.hp>0?t:foesOf(u)[0]]:s.tg==='ae'?foesOf(u):s.tg==='aa'?alliesOf(u):[u];
 lg(`<b>${u.n}</b> utilise ${s.n}${s.tg==='e'&&tg[0]?` sur ${tg[0].n}`:''}.`);
 const isUlt=u.side==='a'&&H[u.pas]&&s.cd&&i===u.sk.length-1&&i>0;
 if(isUlt)await ultCut(u,s);else if(s.cd){banner(s.n,u);play('skill');await sleep(420)}
 if(s.rez)B.units.filter(x=>x.side===u.side&&x.hp<=0).forEach(x=>{x.hp=Math.round(x.maxhp*.3);x.tm=0;upd();flt(x,tx('Relevé'),'info');sparks(x,'#e8f4ff',12);ringFx(x,'#e8f4ff');lg(tx('{n} revient d’entre les noyés.',{n:x.n}))});
 let dealt=0;
 if(s.m){const ranged=s.tg==='ae'||['baton','arbalete'].includes(u.look.w);
  for(let k=0;k<s.hits;k++){
   if(s.tg==='ae'){await wave(u,tg);if(s.m>=1.2)play('boom')}else if(ranged)await orb(u,tg[0]);else await lunge(u,tg[0]);
   for(const d of tg)if(d.hp>0)dealt+=hit(u,d,s.m,ranged);upd();if(s.hits>1)await sleep(260)}}
 if(isUlt)ultFx(u,tg);
 if(s.ls&&dealt){heal(u,dealt*s.ls);cardFx(u,'sang')}
 if(s.heal){tg.forEach(x=>heal(x,u.maxhp*s.heal));play('heal')}
 if(s.sh){tg.forEach(x=>{addFx(x,{t:'shield',v:Math.round(u.maxhp*s.sh),d:2+(x===u?1:0)});flt(x,tx('Bouclier'),'info');fxImg(x,'bouclier')});play('shield')}
 if(s.cleanse)tg.forEach(x=>{x.fx=x.fx.filter(f=>!BAD.includes(f.t));ringFx(x,'#fff3d0')});
 if(s.tm)alliesOf(u).forEach(x=>x.tm+=s.tm*10);
 if(s.tmd)tg.forEach(x=>{if(x.hp>0){x.tm=Math.max(0,x.tm-s.tmd*10);flt(x,tx('Jauge −')+s.tmd+' %','info')}});
 let deb=false,buf=false;
 for(const f of s.fx){const list=f.self?[u]:tg;for(const x of list){if(x.hp<=0)continue;if(Math.random()<f.p){if(BAD.includes(f.t)&&x.side!==u.side&&Math.random()<Math.min(.75,Math.max(0,((x.res||0)-(u.acc||0))/100))){flt(x,tx('Résisté'),'info');continue}addFx(x,{t:f.t,d:f.d+(x===u?1:0)+(u.pas==='liesse'&&BAD.includes(f.t)?1:0)});if(BAD.includes(f.t)){deb=true;flt(x,FXN[f.t][1],'info');if(f.t==='poison')fxImg(x,'poison');else if(f.t==='stun')fxImg(x,'etourdi');else fxImg(x,'affaibli')}else{buf=true;fxImg(x,'buff')}}}}
 if(deb)play('debuff');if(buf&&!s.heal&&!s.sh)play('shield');
 upd()}
const canT=x=>{if(x.side!=='e'||x.hp<=0)return false;const tz=B.units.filter(y=>y.side==='e'&&y.hp>0&&has(y,'taunt'));return !tz.length||has(x,'taunt')};
function ai(u){const fo=foesOf(u),al=alliesOf(u);
 const ok=s=>s.rez?B.units.some(x=>x.side===u.side&&x.hp<=0):s.heal&&!s.m?(s.tg==='s'?u.hp/u.maxhp<.7:al.some(x=>x.hp/x.maxhp<.75)):true;
 let i=[2,1,0].find(k=>u.sk[k]&&!u.cd[k]&&ok(u.sk[k]));if(i===undefined)i=0;
 let t=null;if(u.sk[i].tg==='e'){const tz=fo.filter(x=>has(x,'taunt'));if(tz.length)return {sk:i,t:rnd(tz)};const adv=fo.filter(x=>BEATS[u.aff]===x.aff);const pool=adv.length&&Math.random()<.6?adv:fo;t=Math.random()<.7?pool.reduce((a,b)=>a.hp<b.hp?a:b):rnd(pool)}
 return {sk:i,t}}
function ended(b){const a=b.units.some(u=>u.side==='a'&&u.hp>0),e=b.units.some(u=>u.side==='e'&&u.hp>0);if(b.cfg.kind==='clan'&&(!a||!e||b.bt>=15))return 'win';return !a?'lose':!e?'win':null}
async function loop(b){
 while(B===b){let r=ended(b);if(r)return finish(b,r);
  const u=nextActor();b.cur=u;
  if(u.rage){u.rage++;flt(u,tx('Rage'),'info')}
  if(u.side==='e'&&u.hp>0&&B.cfg.mods){if(tHas('enrage')&&(u.enr||0)<10){u.enr=(u.enr||0)+1;u.atk*=1.06;if(u.enr%3===0)flt(u,tx('Fureur'),'info')}if(tHas('fleshy'))heal(u,u.maxhp*.04)}
  if(u.mech&&u.hp>0){u.mt++;
   if(u.mech==='shield'&&u.mt%3===1){addFx(u,{t:'shield',v:Math.round(u.maxhp*.25),d:99});banner(tx('Bouclier de sang'),u);fxImg(u,'bouclier',{k:1.1});ringFx(u,'#d04558');play('shield');lg(tx('<b>{n}</b> se drape de sang.',{n:u.n}));upd();await sleep(400)}
   if(u.mech==='roots'&&u.mt%3===1){let n=0;for(let k=0;k<2;k++){if(B.units.filter(y=>y.side==='e'&&y.hp>0).length>=5)break;const r=mkU('e',EN.ronce,Math.max(1,u.lvl-3),{hp:1,atk:1,def:1,spd:0},B.units.length);r.hp=r.maxhp;r.tm=200;B.units.push(r);$('#foeRow').insertAdjacentHTML('beforeend',card(r));n++}if(n){banner(tx('Les ronces poussent'),u);play('boom');lg(tx('<b>{u}</b> fait pousser {n} ronce{s}.',{u:u.n,n,s:n>1?'s':''}));upd();await sleep(400)}}
   if(u.mech==='reflect'&&u.mt%3===1){addFx(u,{t:'reflect',d:2});banner('Miroir d’os',u);ringFx(u,'#e8e0c8');play('shield');lg(tx('<b>{n}</b> dresse un miroir d’os.',{n:u.n}));upd();await sleep(400)}
    if(u.mech==='curse'&&u.mt%3===0){foesOf(u).forEach(t=>{addFx(t,{t:'poison',d:2});t.tm=Math.max(0,t.tm*.8)});banner(tx('Malédiction'),u);ringFx(u,'#7ac05a');play('boom');lg(tx('<b>{n}</b> maudit toute l’équipe.',{n:u.n}));upd();await sleep(400)}
    if(u.mech==='timer'){if(u.mt===8){banner(tx('La rage monte'),u);play('boom');shake(8);lg(tx('<b>{n}</b> entre en rage.',{n:u.n}))}if(u.mt>=8){u.rage=(u.rage||0)+1;u.atk*=1.05}if(u.mt<8&&u.mt>=5)flt(u,`Rage dans ${8-u.mt}`,'info')}
    if(u.mech==='shift'&&u.mt%2===0){const o=['sang','givre','fer'],na=o[(o.indexOf(u.aff)+1)%3];u.aff=na;banner(tx('Affinité : ')+AFF[na].n,u);ringFx(u,AFF[na].c);play('skill');lg(tx('<b>{n}</b> passe en {a}.',{n:u.n,a:AFF[na].n}));const el=$('#u'+u.i);if(el)el.style.setProperty('--ac',AFF[na].c);upd();await sleep(400)}}
  if(u.pas==='aldric'){const w=alliesOf(u).reduce((a,b)=>a.hp/a.maxhp<b.hp/b.maxhp?a:b);heal(w,u.maxhp*.06)}
  if(u.pas==='karnach')heal(u,u.maxhp*.04);
  if(u.pt==='regen')heal(u,u.maxhp*.05);if(u.pt==='teamregen')alliesOf(u).forEach(x=>heal(x,x.maxhp*.03));if(u.pt==='cleanse1'){const x=alliesOf(u).find(y=>y.fx.some(f=>BAD.includes(f.t)));if(x){const k=x.fx.findIndex(f=>BAD.includes(f.t));x.fx.splice(k,1);flt(x,tx('Purifié'),'info')}}
  if(u.pas==='ulka'){const x=alliesOf(u).find(y=>y.fx.some(f=>BAD.includes(f.t)));if(x){const k=x.fx.findIndex(f=>BAD.includes(f.t));x.fx.splice(k,1);flt(x,tx('Purifié'),'info')}}
  for(const f of u.fx){if(f.t==='poison'){const d=Math.round((u.vhp||u.maxhp)*.04);u.hp-=d;flt(u,fmt(d),'dmg');fxImg(u,'poison',{k:.65,d:.7})}if(f.t==='regen')heal(u,(u.vhp||u.maxhp)*.06)}
  if(u.hp<=0){u.hp=0;u.fx=[];lg(tx('{n} succombe au poison.',{n:u.n}));upd();await sleep(400);continue}
  upd();
  if(has(u,'stun')){lg(tx('{n} est étourdi.',{n:u.n}));flt(u,'Étourdi','info');endTurn(u,-1);upd();await sleep(600);continue}
  let act;
  if(u.side==='a'&&!b.auto){b.sel=0;act=await new Promise(res=>{b.wait=res;upd()});b.wait=null}
  else{await sleep(u.side==='a'?350:550);act=ai(u)}
  if(B!==b)return;
  upd();await doSkill(u,act.sk,act.t);await counters();await phases();endTurn(u,act.sk);if(u.anc){b.bt++;upd()}if(u.extra){u.extra=0;if(u.hp>0){u.tm=Math.max(u.tm,1000);flt(u,'Insatiable','info')}}upd();await sleep(450)}}
function endTurn(u,used){u.cd=u.cd.map((c,i)=>i===used?c:Math.max(0,c-1));u.fx.forEach(f=>f.d--);u.fx=u.fx.filter(f=>f.d>0)}
function giveXp(xp,lines){S.team.forEach(uid=>{const h=S.heroes.find(x=>x.uid===uid);if(!h)return;h.xp+=xp;let up=0;while(h.lvl<maxL(h)&&h.xp>=need(h.lvl)){h.xp-=need(h.lvl);h.lvl++;up++}if(h.lvl>=maxL(h))h.xp=0;if(up)lines.push(tx('{n} passe niveau {l}',{n:H[h.id].n,l:h.lvl}))})}
const itWin=it=>`<span class="vit" style="--rc:${RAR[it.rar].c}">${ico(it)||'✦'}</span><span><b style="color:${RAR[it.rar].c}">${it.n}</b><small>${RAR[it.rar].n} · ${SLN[it.slot]}</small></span>`;
const itLine=it=>`${ico(it).replace('class="iico"','class="iico sm"')}<span style="color:${RAR[it.rar].c}">${it.n}</span> (${SLN[it.slot].toLowerCase()}, set ${FAMS_N[it.fam]}, ${stTxt(it)})`;
function finish(b,r){if(B!==b)return;B.cur=null;upd();const c=b.cfg;let html,lines=[],btns='',head=tx('Victoire'),extra='';
 const alive=b.units.filter(u=>u.side==='a'&&u.hp>0).length,tot=b.units.filter(u=>u.side==='a').length,stars=alive===tot?3:alive*2>=tot?2:1;
 if(r==='win'){track('win');{const f=featF();if(!S.fw||S.fw.week!==wk())S.fw={week:wk(),n:0,got:0};if(S.team.map(u=>S.heroes.find(x=>x.uid===u)).filter(x=>x&&H[x.id].fac===f).length>=2)S.fw.n++}if(S.tut<2&&c.kind==='camp')S.tut=2;
  if(c.kind==='camp'){const dd=c.diff||0,D=DIF[dd],st=STG[c.si],first=c.si>=pg(dd),om=Math.round((120+35*c.si)*D.r*(1+(S.glv>1?(S.glv-1)*.02:0))),xp=Math.round((70+23*c.si)*D.r);S.om+=om;lines.push(`${fmt(om)} ${tx('ombres')}`,tx('{x} XP pour chaque héros',{x:xp}));giveXp(xp,lines);
   if(st.boss)track('boss');
   if(Math.random()<.75+dd*.1){const it=genItem(Math.round(c.si/2)+dd*10,null,D.b);S.inv.push(it);lines.push(itWin(it))}
   if(dd&&Math.random()<.5){const e=1+dd;S.ess+=e;lines.push(`${e} ${tx('essences d’ascension')}`)}
   if(first){spg(dd,c.si+1);if(st.boss){S.te++;lines.push(tx('1 éclat terne (boss final vaincu)'))}}
   S.stars=S.stars||{};{const sk=dd+'|'+c.si,wasOpen=dd<2&&dOpen(dd+1);if((S.stars[sk]||0)<stars)S.stars[sk]=stars;if(dd<2&&!wasOpen&&dOpen(dd+1))extra+=`<p>${tx('Toutes les batailles à 3 étoiles. La difficulté ')}<b style="color:${DIF[dd+1].c}">${DIF[dd+1].n}</b>${tx(' est ouverte.')}</p>`}const fin=first&&c.si===STG.length-1;if(first&&c.si===23&&!dd)extra=`<p>${tx('Azhrak est tombé. Trois nouveaux chapitres s’ouvrent.')}</p>`;if(fin){head=dd===2?tx('L’Enfer est vaincu'):tx('Morvane respire');extra=dd<2?`<p>${tx('Le Colosse est tombé, la campagne est terminée. Obtiens 3 étoiles sur chaque bataille pour ouvrir la difficulté ')}<b style="color:${DIF[dd+1].c}">${DIF[dd+1].n}</b>${tx(' : mêmes lieux, ennemis bien plus forts, meilleures récompenses.')}</p>`:`<p>${tx('Vous avez terminé la campagne dans sa difficulté la plus dure. Respect.')}</p>`}
   btns=`${c.si+1<STG.length&&c.si+1<=pg(dd)?`<button class="prim" data-stage="${c.si+1}">${tx('Niveau suivant')} · ${campCost(c.si+1,dd)} ${ICO.en}</button>`:''}<button data-stage="${c.si}">Rejouer · ${campCost(c.si,dd)} ${ICO.en}</button><button data-go="camp">${tx('Campagne')}</button>`}
  else if(c.kind==='dun'){if(FARM){FARM.done++;FARM.left--}const om=80+30*c.f,xp=50+30*c.f;if(FARM)FARM.om+=om;S.om+=om;lines.push(`${fmt(om)} ${tx('ombres')}`,tx('{x} XP pour chaque héros',{x:xp}));giveXp(xp,lines);track('dun');
   const n=Math.random()<.35?2:1;for(let k=0;k<n;k++){const it=genItem(c.f<=20?c.f*.75:15+(c.f-20)*.3,c.fam,Math.min(.1,c.f*.003));S.inv.push(it);lines.push(itWin(it));if(FARM)FARM.its.push(it)}if(FARM)extra=`<p class="farmst">Farm ${FARM.done}/${FARM.n}${FARM.left>0?tx(' · combat suivant dans un instant…'):tx(' · terminé')}</p>`;
   {const e=2+Math.floor(c.f/6);S.ess+=e;lines.push(`${e} ${tx('essences d’ascension')}`)}
   if(c.f>S.dfloor[c.fam]){S.dfloor[c.fam]=c.f;lines.push(tx('Étage {f} débloqué dans l’aile {a}',{f:c.f+1,a:FAMS_N[c.fam]}))}
   btns=FARM?`<button class="prim" data-farmstop="1">${tx('Arrêter le farm')}</button>`:`<button class="prim" data-dun="${c.fam}|${c.f+1}">${tx('Étage suivant')} · ${dunCost(c.f+1)} ${ICO.en}</button><button data-dun="${c.fam}|${c.f}">Rejouer · ${dunCost(c.f)} ${ICO.en}</button><button data-prep="dun|${c.fam},${c.f+1}">${tx('Changer d’équipe')}</button><button data-go="fosse" data-ft="dun">${tx('La Crypte')}</button>`}
  else if(c.kind==='tower'){track('tower');const first=c.f>(S.tower||0);giveXp(60+25*c.f,lines);
   if(first){S.tower=c.f;const r=trew(c.f);if(r.om)S.om+=r.om;if(r.gem)S.gem=(S.gem||0)+r.gem;if(r.ess)S.ess+=r.ess;lines.push(trTxt(r));
    if(r.relic){const it=genItem(10+c.f/2,null,1);it.n=[tx('Couronne des Damnés'),tx('Lame du Dixième Cercle'),tx('Suaire de la Tour'),tx('Cœur du Sommet')][(c.f/10-1)%4];it.rar='l';it.st=Object.fromEntries(Object.entries(it.st).map(([k,v])=>[k,Math.round(v*1.3)]));it.sub=genSub('l',it.lv);S.inv.push(it);lines.push(itWin(it))}
    if(r.hero){const own=new Set(S.heroes.map(h=>h.id)),pool=POOL.l.filter(id=>!own.has(id)),id=rnd(pool.length?pool:POOL.l);let nm;if(pool.length){addHero(id).asc=0;nm=`${H[id].n} rejoint vos rangs`}else{const x=pull('l','sa');nm=`${H[x.h.id].n} (${x.note})`}lines.push(`<b style="color:${RAR.l.c}">${nm}</b>`)}
    if(c.f===50){head=tx('Le sommet');extra=`<p>${tx('Vous avez vaincu la Tour des Damnés. Au-dessus, l’Abîme s’ouvre : des étages sans fin, toujours plus durs.')}</p>`}}
   else{S.om+=100;lines.push(tx('100 ombres'))}
   towerSel=c.f+1;btns=`<button class="prim" data-tower="${c.f+1}">${tx('Étage suivant')}</button><button data-prep="tower|${c.f+1}">${tx('Changer d’équipe')}</button><button data-go="tower">${tx('La Tour')}</button>`}
  else if(c.kind==='clan'){track('clan');const bo=b.units.find(x=>x.anc),dmg=Math.round(bo.maxhp-bo.hp);head=b.units.some(u=>u.side==='a'&&u.hp>0)?tx('Le boss recule'):tx('Équipe tombée');
   if(c.gb){btns=gbResult(c,dmg,lines)}else{
   S.clan.dmg+=dmg;S.clan.best=Math.max(S.clan.best||0,dmg);const om=Math.min(2000,150+Math.round(dmg/150)),es=Math.min(8,1+Math.floor(dmg/40000));S.om+=om;S.ess+=es;
   lines.push(tx('<b>{d}</b> dégâts infligés',{d:fmt(dmg)}),tx('Total de la semaine : {d}',{d:fmt(S.clan.dmg)}),`${fmt(om)} ${tx('ombres')}`,`${es} ${tx('essences d’ascension')}`);const nx=CTI.find(t=>S.clan.dmg<t.d);if(nx)lines.push(tx('Prochain coffre à {d}',{d:fmt(nx.d)}));
   btns=`<button class="prim" data-go="guild" data-gpl="gouffre">${tx('Récupérer les coffres')}</button>`}}
  else if(c.kind==='arena'){S.glory+=c.o.g;S.om+=c.o.om;S.arS=S.arS||{id:arSeason()};S.arS.n=(S.arS.n||0)+1;lines.push(tx('+{g} points de gloire ({v}, rang {r})',{g:c.o.g,v:fmt(S.glory),r:rank(S.glory)}),`${fmt(c.o.om)} ${tx('ombres')}`);track('arena');arenaOpp=null;
   btns=`<button class="prim" data-go="fosse" data-ft="arena">${tx('Retour à l’arène')}</button>`}
  save();
  const al=b.units.filter(u=>u.side==='a'),mvp=al.slice().sort((x,y)=>(y.dd||0)-(x.dd||0))[0],mid=mvp&&H[mvp.pas]?mvp.pas:null,mimg=mid?(UCUT[mid]?`img/u_${mid}.webp`:`img/${mid}.jpg`):'';
  lines=lines.filter(l=>!/ (?:passe niveau|reaches level) /.test(l));const mh=mid&&S.heroes.find(h=>h.id===mid),vcard=mh?`<div class="vic-card"><div class="vcard" style="--rc:${RAR[H[mid].rar].c}"><img src="${H[mid].look.img}" alt="">${tourF(H[mid].rar,H[mid].look.img)}</div><b>${H[mid].n}</b><small>${tx('Héros du combat')}${mvp.dd?` · ${fmt(Math.round(mvp.dd))} ${tx('dégâts')}`:''}</small></div>`:'';
  const ri=n=>`<img class="rwi" src="img/r_${n}.webp" alt="">`,vli=l=>{const t=l.replace(/<[^>]+>/g,'');return /XP/.test(t)?ri('xp'):/gloire|glory/.test(t)?ri('gloire'):/sceau|seal/.test(t)?'<img class="rwi" src="img/df_sceau.webp" alt="">':/dégâts|damage/.test(t)?ri('degats'):/coffre|chest/i.test(t)?ri('coffre'):/rejoint|héros|joins|hero/i.test(t)?ri('heros'):/étage|niveau|floor|level/i.test(t)?ri('etage'):/ombre|shadow/.test(t)?ICO.om:/essence/.test(t)?ICO.ess:/gemme|gem/.test(t)?ICO.gem:/éclat|shard/i.test(t)?ICO.te:ri('objet')};
  html=`<div class="vic-col"><div class="vic-rays"></div><div class="vic-main"><div class="vic-ban"><h2>${head}</h2></div><small class="vic-st">${c.title||''}</small><div class="stars vic-stars" title="${tx('{s} étoile(s) : {a}/{t} héros debout',{s:stars,a:alive,t:tot})}">${[0,1,2].map(k=>`<span class="vsl"><img src="img/vic_etoile_vide.webp" alt="">${k<stars?'<img class="on" src="img/vic_etoile.webp" alt="">':''}</span>`).join('')}</div>${extra}<div class="vic-body">${vcard}<div class="vic-loot">${lines.map((l,k)=>/class="vit"/.test(l)?`<div class="vl vlit" style="animation-delay:${2.1+k*.12}s">${l}</div>`:`<div class="vl" style="animation-delay:${2.1+k*.12}s"><span class="vli">${vli(l)}</span><span>${l}</span></div>`).join('')}</div></div><div class="row-btn">${btns}</div></div></div>`}
 else{if(c.kind==='arena'){S.arS=S.arS||{id:arSeason()};S.arS.n=(S.arS.n||0)+1;S.glory=Math.max(0,S.glory-5);arenaOpp=null;save()}
  btns=c.kind==='camp'?`<button class="prim" data-stage="${c.si}">${tx('Réessayer')}</button><button data-go="heros">${tx('Héros')}</button><button data-go="camp">${tx('Campagne')}</button>`:c.kind==='dun'?`<button class="prim" data-dun="${c.fam}|${c.f}">${tx('Réessayer')} · ${dunCost(c.f)} ${ICO.en}</button><button data-go="heros">${tx('Héros')}</button><button data-go="fosse" data-ft="dun">${tx('La Crypte')}</button>`:`<button class="prim" data-go="fosse" data-ft="arena">${tx('Retour à l’arène')}</button><button data-go="heros">${tx('Héros')}</button>`;
  const fal=b.units.filter(u=>u.side==='a'&&H[u.pas]),DQ=[tx('Les morts de Morvane ne gardent pas rancune. Leurs maîtres, si.'),tx('La terre d’Ourle est patiente. Elle vous attendra.'),tx('Ce soir, les corbeaux mangent bien.'),tx('Relevez-vous. Eux l’ont bien fait.'),tx('On ne gagne pas contre la nuit. On la repousse, un peu.')];
  html=`<div class="vic-col def"><div class="vic-main"><div class="vic-ban"><h2>${tx('Défaite')}</h2></div><small class="vic-st">${c.title||''}</small><div class="stars vic-stars">${[0,1,2].map(()=>`<span class="vsl"><img src="img/vic_etoile_brisee.webp" alt=""></span>`).join('')}</div><p class="def-q">« ${rnd(DQ)} »</p>${c.kind==='arena'?`<p class="def-pen">${tx('−5 points de gloire')}</p>`:''}<div class="def-team">${fal.map((u,k)=>`<span class="dft" style="--rc:${RAR[H[u.pas].rar].c};--r:${(k-(fal.length-1)/2)*4}deg;animation-delay:${.4+k*.12}s"><img src="${H[u.pas].look.img}" alt=""><em>${H[u.pas].n.split(' ')[0]}</em></span>`).join('')}</div><div class="def-tips"><button data-go="heros"><b>▲</b><span>${tx('Monter les niveaux')}<small>${tx('Infuser et ascensionner')}</small></span></button><button data-go="inv"><b>⚒</b><span>${tx('Renforcer l’équipement')}<small>${tx('Améliorer, compléter les sets')}</small></span></button><button data-go="heros"><b>✦</b><span>${tx('Chercher des synergies')}<small>${tx('2 héros d’une même famille ou plus')}</small></span></button></div><div class="row-btn">${btns}</div></div></div>`}
 renderRes();$('#mbox').innerHTML=html;$('#mbox').className='mbox '+r+' vic';
 const stNext=r==='win'&&c.kind==='camp'&&!(c.diff||0)&&sto(c.si)&&sto(c.si).o&&!(S.seen||{})['o'+stk(c.si)];
 const mtok=String(Math.random());$('#mbox').dataset.t=mtok;const openM=()=>{if($('#mbox').dataset.t!==mtok)return;play(r);$('#modal').classList.remove('hide')};
 if(FARM&&c.kind==='dun'){if(r==='win'&&FARM.left>0){const tk=mtok;setTimeout(()=>{if(!FARM||$('#mbox').dataset.t!==tk||$('#modal').classList.contains('hide'))return;$('#modal').classList.add('hide');if(B){B.dead=1;B=null}startDungeon(FARM.fam,FARM.f)},1700)}else setTimeout(()=>farmEnd(r==='win'?'':tx('Ton équipe est tombée.')),r==='win'?1400:0)}
 if(stNext){S.seen=S.seen||{};S.seen['o'+stk(c.si)]=1;save();setTimeout(()=>showStory(sto(c.si).o,`img/bg${STG[c.si].ch+1}.jpg`,openM),700)}else openM()}
function genItem(s,fam,boost){const slot=rnd(Object.keys(SLN)),r=Math.random()-(boost||0),rar=r<.02+s*.004?'l':r<.12+s*.015?'e':r<.45+s*.02?'r':'c',rm=[1,1.4,1.9,2.6][RAR[rar].i];
 const st=slot==='arme'?{atk:Math.round((14+7*s)*rm)}:slot==='armure'?{hp:Math.round((110+55*s)*rm),def:Math.round((5+3*s)*rm)}:{spd:Math.round((3+s*.5)*rm),atk:Math.round((4+2*s)*rm)};
 return {uid:S.nid++,slot,rar,lv:s,n:slot==='arme'&&rar==='l'?rnd([tx('Lame du Suaire'),tx('Lance des Cendres'),tx('Griffe du Puits'),tx('Rapière des Noyés')]):rnd(ITN[slot]),st,on:null,fam:fam||rnd(FAMS),up:0,sub:genSub(rar,s)}}


