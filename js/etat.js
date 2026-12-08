/* ---------- état ---------- */
let S;const KEY='cendres-morvane-v1';
function fresh(){S={om:400,te:3,sa:1,gem:0,heroes:[],team:[],inv:[],prog:0,nid:1,tut:0,st8:1};['tibalt','grisaille','corbeau'].forEach(id=>addHero(id));S.team=S.heroes.map(h=>h.uid)}
function addHero(id){const h={uid:S.nid++,id,lvl:1,xp:0,ev:0};S.heroes.push(h);return h}
function save(){try{achCheck()}catch(e){}if(S)S.last=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}try{clSoon()}catch(e){}}
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){S=null}
if(!S||!S.heroes)fresh();
{const now=Date.now();if(S.last){const h=Math.min(12,(now-S.last)/36e5);if(h>=.25){const p=Math.floor((S.prog||0)/2),o=S.off||{om:0,xp:0,h:0};o.h=Math.min(12,o.h+h);o.om=Math.round(Math.min(12*(40+12*p),o.om+h*(40+12*p)));o.xp=Math.round(Math.min(12*(30+10*p),o.xp+h*(30+10*p)));S.off=o}}S.last=now}
const FAMS=['suaire','cendre','puits','noyes','carmin','meute','ronces','ossuaire','voile','airain'];
const FAMC={suaire:'#e3d6bf',cendre:'#e48a4c',puits:'#d4485f',noyes:'#62bdb8',carmin:'#c0506e',meute:'#9cc4e4',ronces:'#7fae5a',ossuaire:'#b9a2d9',voile:'#6f74c9',airain:'#c8955a'};
const FAMS_N={};for(const k of ['suaire','cendre','puits','noyes','carmin','meute','ronces','ossuaire','voile','airain'])Object.defineProperty(FAMS_N,k,{get(){return tx('fam.'+k)},enumerable:true});
const SUBK={crit:{n:tx('Critique'),u:' %',b:3},acc:{n:tx('Précision'),u:'',b:8},res:{n:tx('Résistance'),u:'',b:8},atkP:{n:'ATQ',u:' %',b:4},hpP:{n:'PV',u:' %',b:4},defP:{n:'DÉF',u:' %',b:4},spd:{n:'VIT',u:'',b:2}};
function migrate(){if(!S.st8){const mp=v=>{v=v||0;const c=Math.floor(v/4),k=v%4;return c*8+[0,2,4,6][k]};S.prog=mp(S.prog);if(S.pd)for(const d in S.pd)S.pd[d]=mp(S.pd[d]);S.st8=1}if(S.tut===undefined)S.tut=S.prog>0?99:0;S.inv.forEach(i=>{if(!i.fam)i.fam=rnd(FAMS);if(!i.up)i.up=0;if(!i.sub)i.sub=genSub(i.rar,i.lv||0)});
 S.login=S.login||{last:'',streak:0,claimed:true};S.dfloor=S.dfloor||{};FAMS.forEach(f=>{if(S.dfloor[f]===undefined)S.dfloor[f]=0});S.glory=S.glory||0;S.pd=S.pd||[0,0,0];S.presets=S.presets||[null,null,null];if(!S.clan)S.clan={week:wk(),dmg:0,got:[],best:0};if(S.ckeys===undefined)S.ckeys=3;if(S.en===undefined){S.en=120;S.enT=Date.now()}S.diff=S.diff||0;S.ess=S.ess||0;S.heroes.forEach(h=>{if(!h.asc)h.asc=0});S.dstat=S.dstat||{};S.q=S.q||[];}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const QP=[{id:'win',n:tx('Gagner 5 combats'),g:5,r:{om:300}},{id:'boss',n:tx('Vaincre un boss de campagne'),g:1,r:{gem:3}},{id:'sum',n:tx('Invoquer 2 héros'),g:2,r:{om:250}},{id:'up',n:tx('Améliorer 3 fois un objet'),g:3,r:{om:300}},{id:'dun',n:tx('Terminer 3 étages de la Crypte'),g:3,r:{gem:3}},{id:'arena',n:tx('Gagner 2 combats d’arène'),g:2,r:{om:400}},{id:'inf',n:tx('Infuser 3 niveaux'),g:3,r:{om:200}}];
const LOGIN=[{te:1,om:200},{te:1,om:300},{te:1,om:400},{te:1,om:500},{te:1,om:600},{te:1,om:800},{te:1,gem:15}];
const rwTxt=r=>Object.entries(r).map(([k,v])=>`${k==='om'?fmt(v):v} ${tx('rw.'+(k==='om'||k==='te'||k==='ess'||k==='gem'?k:'sa')+(v>1||k==='om'||k==='ess'?'':'1'))}`).join(', ');
const wk=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const CLB=['prevot','nebreuse','azhrak'];const clanId=()=>CLB[Math.floor(new Date(wk()).getTime()/6048e5)%3];
const CTI=[{d:15000,r:{om:600}},{d:50000,r:{gem:2,ess:5}},{d:120000,r:{gem:4,ess:10}},{d:300000,r:{gem:8,ess:15}},{d:750000,r:{gem:12,ess:25}},{d:2e6,r:{gem:20,ess:40}}];
const give=r=>{for(const k in r)S[k]=(S[k]||0)+r[k]};
const NRG_MAX=120,NRG_MS=4*60e3,NRG_FILL=[40,80,120];
function nrgTick(){const now=Date.now();if(S.en===undefined){S.en=NRG_MAX;S.enT=now}if(!S.enT)S.enT=now;if(S.en>=NRG_MAX){S.enT=now;return}const n=Math.floor((now-S.enT)/NRG_MS);if(n>0){S.en=Math.min(NRG_MAX,S.en+n);S.enT=S.en>=NRG_MAX?now:S.enT+n*NRG_MS}}
const campCost=(si,dd)=>!dd&&si<8?2:[4,6,8][dd||0];
const dunCost=f=>6+Math.floor(f/10);
function nrgPay(c){nrgTick();if(S.en<c){nrgModal(c);return false}if(S.en>=NRG_MAX)S.enT=Date.now();S.en-=c;return true}
function nrgModal(need){nrgTick();const k=S.enF&&S.enF.d===today()?S.enF.n:0,cost=NRG_FILL[Math.min(k,NRG_FILL.length-1)],left=k<NRG_FILL.length,nx=S.en<NRG_MAX?Math.ceil((NRG_MS-(Date.now()-S.enT))/1000):0;
 $('#mbox').className='mbox nrgm';$('#mbox').innerHTML=`<button class="xclose" data-closem="1" aria-label="${tx('Fermer')}">×</button><div class="nrgh">${ICO.en.replace('<svg','<svg class="nrgbig"')}<div><h2>${tx('Braises')}</h2><p class="muted small">${tx('Chaque combat de campagne et de Crypte consomme des braises. Elles se rallument seules : 1 toutes les 4 minutes, jusqu’à')} ${NRG_MAX}.</p></div></div>
 <div class="nrgbar"><i style="width:${Math.min(100,S.en/NRG_MAX*100)}%"></i><b>${S.en} / ${NRG_MAX}</b></div>
 ${need&&S.en<need?`<p class="nrgneed">${tx('Il te faut')} <b>${need}</b> ${tx('braises pour ce combat.')}</p>`:''}
 <p class="small muted">${S.en>=NRG_MAX?tx('Le brasier est plein.'):`${tx('Prochaine braise dans')} ${Math.floor(nx/60)}:${String(nx%60).padStart(2,'0')} ${tx('· plein dans')} ${Math.ceil((NRG_MAX-S.en)*NRG_MS/60000)} ${tx('min')}`}</p>
 <div class="row-btn">${left?`<button class="prim" data-nrgfill="1" ${(S.gem||0)<cost?'disabled':''}>${tx('Raviver +')}${NRG_MAX} · ${cost} ${ICO.gem}</button>`:'<button disabled>Plus de ravivage aujourd’hui</button>'}<button data-closem="1">${tx('Fermer')}</button></div><p class="small muted">${tx('Ravivages aujourd’hui :')} ${k}/${NRG_FILL.length}</p>`;$('#modal').classList.remove('hide')}
const arSeason=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const SEAR=[{gem:30,om:3000},{gem:80,om:6000,ess:15},{gem:150,sa:1,ess:30},{gem:250,sa:2,ess:50},{gem:400,sa:3,ess:80}];
function arSeasonChk(){const id=arSeason();if(!S.arS){S.arS={id,n:0};return}if(S.arS.id===id)return;
 const ri=Math.max(0,RANKS.filter(r=>(S.glory||0)>=r[0]).length-1),played=(S.arS.n||0)>0,rw=SEAR[ri];
 if(played){give(rw);setTimeout(()=>{try{toast(`<b style="color:var(--gold)">${tx('Fin de saison d’arène')}</b> ${tx('· rang')} ${RANKS[ri][1]} · ${rwTxt(rw)}`)}catch(e){}},600)}
 S.arS={id,n:0,last:played?{id:S.arS.id,rank:RANKS[ri][1]}:S.arS.last};S.glory=Math.floor((S.glory||0)*.4);save()}
function daily(){const t=today();if(S.day===t)return;const y=yday();
 S.login.streak=S.login.last===y?S.login.streak%7+1:1;S.login.last=t;S.login.claimed=false;
 S.day=t;S.keys=5;S.tix=5;S.ckeys=3;if(!S.clan||S.clan.week!==wk())S.clan={week:wk(),dmg:0,got:[],best:0};S.dstat={};const pool=[...QP].sort(()=>Math.random()-.5).slice(0,3);S.q=pool.map(q=>({id:q.id,c:0}));S.qall=0;save()}
function track(k,n){S.dstat[k]=(S.dstat[k]||0)+(n||1);S.life=S.life||{};S.life[k]=(S.life[k]||0)+(n||1);try{gpAdd(k,n)}catch(e){}save();dotUpd()}
function loginClaim(){return !S.login.claimed}
function claimable(){if(S.wsa!==wk())return true;return S.q.some(q=>!q.c&&(S.dstat[q.id]||0)>=QP.find(x=>x.id===q.id).g)||(!S.qall&&S.q.length&&S.q.every(q=>q.c))}
function dotUpd(){{const hd=document.getElementById('hdot');if(hd)hd.classList.toggle('on',claimable()||evClaim()||passClaim()||loginClaim()||!!(ACH&&ACH.some(x=>(S.ach||{})[x[0]]===1)))}const d=document.getElementById('ddot');if(d)d.classList.toggle('on',claimable());const a=document.getElementById('adot');if(a&&ACH)a.classList.toggle('on',ACH.some(x=>(S.ach||{})[x[0]]===1))}
var ACH=null;
function toast(t){let d=document.getElementById('toast');if(!d){d=document.createElement('div');d.id='toast';document.body.appendChild(d)}d.innerHTML=t;d.classList.add('on');clearTimeout(d._t);d._t=setTimeout(()=>d.classList.remove('on'),2600)}
function achCheck(){if(!ACH||!S||!S.heroes)return;S.ach=S.ach||{};for(const a of ACH){if(S.ach[a[0]])continue;const [c,m]=a[3]();if(c>=m){S.ach[a[0]]=1;toast(`<b style="color:var(--gold)">${tx('Succès débloqué')}</b> · ${a[1]}`);try{play('heal')}catch(e){}}}}
migrate();daily();

const SET={suaire:{b2:{def:.15},b3:{hp:.15},t2:tx('+15 % DÉF'),t3:'+15 % PV'},cendre:{b2:{atk:.12},b3:{crit:.12},t2:tx('+12 % ATQ'),t3:tx('+12 % de critique')},puits:{b2:{hp:.15},b3:{ls:.12},t2:'+15 % PV',t3:'vol de vie de 12 %'},noyes:{b2:{spdf:8},b3:{tm:250},t2:tx('+8 VIT'),t3:'commence avec 25 % de jauge'},carmin:{b2:{atk:.1},b3:{ls:.15},t2:tx('+10 % ATQ'),t3:'vol de vie de 15 %'},meute:{b2:{spdf:6},b3:{crit:.1},t2:tx('+6 VIT'),t3:tx('+10 % de critique')},ronces:{b2:{hp:.12},b3:{def:.12},t2:'+12 % PV',t3:tx('+12 % DÉF')},ossuaire:{b2:{def:.12},b3:{hp:.15},t2:tx('+12 % DÉF'),t3:'+15 % PV'},voile:{b2:{crit:.1},b3:{atk:.12},t2:tx('+10 % de critique'),t3:tx('+12 % ATQ')},airain:{b2:{def:.18},b3:{tm:200},t2:tx('+18 % DÉF'),t3:'commence avec 20 % de jauge'}};
function genSub(rar,lv){const n=RAR[rar].i,ks=Object.keys(SUBK).sort(()=>Math.random()-.5).slice(0,n);return ks.map(k=>({k,v:Math.max(1,Math.round(SUBK[k].b*(1+lv*.07)*(.8+Math.random()*.4)))}))}
const subV=(i,o)=>Math.round(o.v*(1+.06*(i.up||0)));
const subTxt=i=>(i.sub||[]).map(o=>`${SUBK[o.k].n} +${subV(i,o)}${SUBK[o.k].u}`).join(' · ');
const itemSt=i=>{const o={};for(const k in i.st)o[k]=Math.round(i.st[k]*(1+.12*(i.up||0)));return o};
const upCost=i=>Math.round(40*(1+RAR[i.rar].i)*(1+i.up)*(1+i.lv*.12));
function setsOf(h,its){const c={};(its||S.inv.filter(i=>i.on===h.uid)).forEach(i=>c[i.fam]=(c[i.fam]||0)+1);return Object.entries(c).filter(([f,n])=>n>=2)}
function stats(h,its){its=its||S.inv.filter(i=>i.on===h.uid);const b=H[h.id],rm=RMUL[b.rar],m=(1+.07*(h.lvl-1))*(1+.08*h.ev)*(1+.1*(h.asc||0))*rm;const s={hp:b.hp*m,atk:b.atk*m,def:b.def*m,spd:b.spd+h.ev*2+RSPD[b.rar],x:{}};
 s.x.acc=h.lvl*.8;const pc={atkP:0,hpP:0,defP:0};
 its.forEach(i=>{const t=itemSt(i);for(const k in t)s[k]+=t[k];(i.sub||[]).forEach(o=>{const v=subV(i,o);if(o.k in pc)pc[o.k]+=v;else if(o.k==='spd')s.spd+=v;else if(o.k==='crit')s.x.crit=(s.x.crit||0)+v/100;else s.x[o.k]=(s.x[o.k]||0)+v})});
 s.atk*=1+pc.atkP/100;s.hp*=1+pc.hpP/100;s.def*=1+pc.defP/100;
 setsOf(h,its).forEach(([f,n])=>{const B2=SET[f].b2,B3=n>=3?SET[f].b3:{};for(const bb of [B2,B3])for(const k in bb){if(k==='spdf')s.spd+=bb[k];else if(['hp','atk','def'].includes(k))s[k]*=1+bb[k];else s.x[k]=(s.x[k]||0)+bb[k]}});
 for(const k of ['hp','atk','def','spd'])s[k]=Math.round(s[k]);return s}
for(const k in SUBK){const v=SUBK[k].n;Object.defineProperty(SUBK[k],'n',{get(){return tx(v)},enumerable:true})}
for(const k in SET){for(const t of ['t2','t3']){const v=SET[k][t];Object.defineProperty(SET[k],t,{get(){return tx(v)},enumerable:true})}}
const SYNP={2:.1,3:.18,4:.28};
const SYNT={suaire:p=>tx('syn.suaire',{a:Math.round(p*100),b:Math.round(p*50)}),cendre:p=>tx('syn.cendre',{a:Math.round(p*100),b:Math.round(p*0)}),puits:p=>tx('syn.puits',{a:Math.round(p*150),b:Math.round(p*0)}),noyes:p=>tx('syn.noyes',{a:Math.round(p*60),b:Math.round(p*0)}),carmin:p=>tx('syn.carmin',{a:Math.round(p*80),b:Math.round(p*50)}),meute:p=>tx('syn.meute',{a:Math.round(p*50),b:Math.round(p*0)}),ronces:p=>tx('syn.ronces',{a:Math.round(p*150),b:Math.round(p*0)}),ossuaire:p=>tx('syn.ossuaire',{a:Math.round(p*130),b:Math.round(p*0)}),voile:p=>tx('syn.voile',{a:Math.round(p*60),b:Math.round(p*0)}),airain:p=>tx('syn.airain',{a:Math.round(p*100),b:Math.round(p*50)})};
function synOf(ids){const c={};ids.forEach(id=>{const f=H[id].fac;c[f]=(c[f]||0)+1});return Object.entries(c).filter(([f,n])=>n>=2).map(([f,n])=>({f,n,p:SYNP[n]}))}
const synTxt=ids=>synOf(ids).map(o=>`${FAC[o.f]} ×${o.n} : ${SYNT[o.f](o.p)}`).join(' · ');
function applySyn(units){const ids=units.map(u=>u.pas).filter(id=>H[id]);synOf(ids).forEach(o=>units.filter(u=>H[u.pas]&&H[u.pas].fac===o.f).forEach(u=>{if(o.f==='suaire'){u.def*=1+o.p;u.maxhp=Math.round(u.maxhp*(1+o.p/2))}if(o.f==='cendre')u.atk*=1+o.p;if(o.f==='puits')u.maxhp=Math.round(u.maxhp*(1+o.p*1.5));if(o.f==='noyes')u.spd+=Math.round(o.p*60);if(o.f==='carmin'){u.atk*=1+o.p*.8;u.xls=(u.xls||0)+o.p*.5}if(o.f==='meute')u.spd+=Math.round(o.p*50);if(o.f==='ronces')u.maxhp=Math.round(u.maxhp*(1+o.p*1.5));if(o.f==='ossuaire')u.def*=1+o.p*1.3;if(o.f==='voile')u.xcrit=(u.xcrit||0)+o.p*.6;if(o.f==='airain'){u.def*=1+o.p;u.maxhp=Math.round(u.maxhp*(1+o.p/2))}}))}
const pwS=s=>s.hp/8+s.atk*1.6*(1+(s.x.crit||0)*.5)+s.def*1.2+s.spd*2.4+(s.x.ls||0)*s.atk+(s.x.tm||0)*.3+((s.x.acc||0)+(s.x.res||0))*.6;
function bestGear(h){const by={};for(const k of Object.keys(SLN)){const c=S.inv.filter(i=>i.slot===k&&(!i.on||i.on===h.uid));c.forEach(i=>i._s=pwS(stats(h,[i])));by[k]=[null,...c.sort((a,b)=>b._s-a._s).slice(0,7)]}
 let best=null,bs=-1;for(const a of by.arme)for(const b of by.armure)for(const c of by.talisman){const its=[a,b,c].filter(Boolean),v=pwS(stats(h,its));if(v>bs){bs=v;best=its}}return best||[]}
const power=h=>{const s=stats(h);return Math.round(s.hp/8+s.atk*1.6+s.def*1.2+s.spd*2)};

