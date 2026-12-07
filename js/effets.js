/* ---------- effets visuels ---------- */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sp=ms=>ms/(B?B.speed:1);
function ctr(u){const f=$('#field'),el=$('#u'+u.i);if(!f||!el)return null;const fr=f.getBoundingClientRect(),r=el.getBoundingClientRect();return {x:r.left-fr.left+r.width/2,y:r.top-fr.top+r.height*.4,w:r.width,h:r.height}}
const FXI={};['slash','sang','givre','fer','soin','poison','bouclier','critique','mort','ult','buff','etourdi','affaibli','drain','proj_sang','proj_givre','proj_fer'].forEach(k=>{const i=new Image();i.src='img/fx_'+k+'.webp';FXI[k]=i});
const FXD={slash:{s:1.3,d:.45,rot:25,flip:1,sc:1.05},sang:{s:1.55,d:.7,rot:15,rr:12,sc:1.2},givre:{s:1.55,d:.7,rot:15,rr:12,sc:1.2},fer:{s:1.55,d:.7,flip:1,g:.81,sc:1.1,s0:.6},critique:{s:1.75,d:.55,rot:20,rr:15,sc:1.25},poison:{s:1.5,d:.9,rot:10,rr:8,flip:1},bouclier:{s:1.45,d:1,g:.81,up:1},soin:{s:1.4,d:.9,g:.91,up:1},buff:{s:1.4,d:.9,g:.92,up:1},mort:{s:1.5,d:1.3,g:.94,up:1},ult:{s:1.9,d:1,rr:40,sc:1.25},etourdi:{s:1.2,d:1.2,head:1,sc:1.05,s0:.7},affaibli:{s:1.45,d:1.1,down:1},drain:{s:1.6,d:.8,rr:-90,s0:1.3,sc:.45}};
const CFR={sang:'#e0203a',givre:'#86c3cf',fer:'#ff7a2a',poison:'#7ad35a',soin:'#c8e86a',bouclier:'#5ab0ff',affaibli:'#a050e0',critique:'#ff3040',buff:'#ffa030',mort:'#a0a0a0'};
['sang','givre','fer','poison','soin','bouclier','affaibli','critique','buff','mort'].forEach(k=>{const i=new Image();i.src='img/cadre_'+k+'.webp'});
function cardFx(u,k,o){o=o||{};const el=$('#u'+u.i);if(!el)return;const c=CFR[k],d=o.d||(k==='mort'?1.4:k==='critique'?.6:.95);
 el.querySelectorAll('.cfx.k-'+k+',.cveil.k-'+k).forEach(x=>x.remove());
 const v=document.createElement('i');v.className='cveil k-'+k;v.style.setProperty('--c',c+'55');v.style.setProperty('--c2',c+'10');v.style.setProperty('--d',d+'s');el.appendChild(v);setTimeout(()=>v.remove(),d*1000+60);
 if(o.veil)return;const f=document.createElement('i');f.className='cfx k-'+k;f.style.backgroundImage=`url(img/cadre_${k}.webp)`;f.style.setProperty('--d',d+'s');el.appendChild(f);setTimeout(()=>f.remove(),d*1000+60)}
function fxImg(u,k,o){if(CFR[k])return cardFx(u,k,{veil:o&&o.k&&o.k<.8&&k==='poison',d:o&&o.d});const D=Object.assign({},FXD[k]||{},o||{}),p=ctr(u);if(!p)return;const sz=p.w*(D.s||1.4)*(D.k||1),top=p.y-p.h*.4;
 const y=D.g?top+p.h*.8-(D.g-.5)*sz:D.head?top+p.h*.02:p.y,r=D.r!=null?D.r:(Math.random()*2-1)*(D.rot||0);
 vfx('v-img'+(D.up?' up':D.down?' down':''),p.x,y,'#fff',{'--s':sz+'px','background-image':'url(img/fx_'+k+'.webp)','--d':(D.d||.6)+'s','--r':r+'deg','--rr':((D.rr||0)*(Math.random()<.5?-1:1))+'deg','--sc':D.sc||1.15,'--s0':D.s0||.35,'--fx':D.flip&&Math.random()<.5?-1:1},(D.d||.6)*1000+100)}
function vfx(cls,x,y,c,css,life){const L=$('#vfx');if(!L)return null;const d=document.createElement('div');d.className='v '+cls;d.style.left=x+'px';d.style.top=y+'px';d.style.setProperty('--c',c);if(css)for(const k in css)d.style.setProperty(k,css[k]);L.appendChild(d);setTimeout(()=>d.remove(),life||1100);return d}
function shake(px){const f=$('#field');if(!f||RM)return;f.animate([{transform:'none'},{transform:`translate(${px}px,${-px/2}px)`},{transform:`translate(${-px}px,${px/2}px)`},{transform:`translate(${px/2}px,0)`},{transform:'none'}],{duration:sp(300)})}
async function lunge(u,t){const a=ctr(u),b=ctr(t),el=$('#u'+u.i);if(!a||!b||!el||RM)return;const dx=(b.x-a.x)*.62,dy=(b.y-a.y)*.62;
 el.style.zIndex=3;el.animate([{transform:'none'},{transform:`translate(${dx*-.08}px,${dy*-.08}px) scale(1.02)`,offset:.2},{transform:`translate(${dx}px,${dy}px) scale(1.1)`,offset:.5},{transform:'none'}],{duration:sp(480),easing:'ease-in-out'});
 await sleep(240);setTimeout(()=>el.style.zIndex='',sp(260))}
const PJR={sang:.286,givre:.205,fer:.28};
async function orb(u,t){const a=ctr(u),b=ctr(t);if(!a||!b)return;play('magic');const dx=b.x-a.x,dy=b.y-a.y,dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl,ang=Math.atan2(dy,dx)*180/Math.PI,L=Math.min(dl*.8,a.w*1.9),H=L*PJR[u.aff]*1.15;
 const sx=a.x+ux*L*.15,sy=a.y+uy*L*.15,ex=b.x-ux*L*.42,ey=b.y-uy*L*.42;
 const o=vfx('v-proj',sx,sy,'#fff',{width:L+'px',height:H+'px','background-image':'url(img/fx_proj_'+u.aff+'.webp)'},sp(420)+80);
 if(o&&!RM)o.animate([{left:sx+'px',top:sy+'px',opacity:0,transform:`translate(-50%,-50%) rotate(${ang}deg) scale(.6,.8)`},{opacity:1,offset:.25},{left:ex+'px',top:ey+'px',opacity:1,transform:`translate(-50%,-50%) rotate(${ang}deg) scale(1.05,1)`}],{duration:sp(380),easing:'ease-in',fill:'forwards'});await sleep(380)}
async function wave(u,tg){const a=ctr(u),c=AFF[u.aff].c,ps=tg.map(ctr).filter(Boolean);if(!a||!ps.length)return;play('magic');
 const y=ps[0].y,x0=Math.min(...ps.map(p=>p.x))-ps[0].w,x1=Math.max(...ps.map(p=>p.x))+ps[0].w;
 const w=vfx('v-wave',x0,y,c,null,sp(500)+60);if(w&&!RM)w.animate([{left:x0+'px',opacity:0},{opacity:.9,offset:.2},{left:x1+'px',opacity:0}],{duration:sp(480),fill:'forwards'});
 vfx('v-flash',0,0,c,null,400);await sleep(300)}
function impact(a,d,crit,ranged){const p=ctr(d);if(!p)return;const c=AFF[a.aff].c;
 fxImg(d,a.aff,ranged?{}:{k:.85});if(!ranged){fxImg(d,'slash');if(crit)setTimeout(()=>fxImg(d,'slash',{r:90+Math.random()*30,k:1.15}),90)}
 if(crit){fxImg(d,'critique');play('crit');shake(9)}else{play('w',a.look.w);play('hit');if(a.boss)shake(5)}}
function sparks(u,c,n){const p=ctr(u);if(!p)return;for(let k=0;k<(n||7);k++)setTimeout(()=>vfx('v-spark',p.x+(Math.random()-.5)*p.w*.7,p.y+p.h*.25,c,{'--dx':((Math.random()-.5)*30)+'px'}),k*60)}
/* ---------- ultimes animées ---------- */
const ULT_FAC={suaire:'pillar',cendre:'flames',puits:'void',noyes:'wave',carmin:'blood',meute:'claws',ronces:'thorns',ossuaire:'souls',voile:'shadow',airain:'gears'};
const ULT_ID={nyssa:'claws',hurleur:'roar',fenrhal:'roar',kairos:'blades',nuitblanche:'blades',colosseos:'roar',broyeur:'gears',malverin:'chains',corbeau:'crows',liesse:'chains',ysolde:'blades',perle:'blades',grisaille:'blades',heron:'blades',thorvane:'roar',rhoska:'roar',karnach:'roar',morg:'roar',mathilde:'pillar',ghaast:'void',dame:'wave',comte:'wave'};
const ultType=id=>ULT_ID[id]||ULT_FAC[H[id].fac]||'pillar';
function hpitch(id){let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))%997;return .85+(h%30)/100}
const USND={pillar:p=>{[523,659,784].forEach((f,i)=>tone(f*p,f*p,1.2,'sine',.05,i*.04));noise(.8,6000,.08,0,.5)},
 flames:p=>{noise(.9,500*p,.5,0,.6);tone(90*p,50*p,.8,'sawtooth',.07)},
 void:p=>{tone(220*p,40*p,1,'sine',.18);tone(330*p,60*p,1,'triangle',.06,.05)},
 wave:p=>{noise(1.1,900*p,.35,0,.4);tone(180*p,120*p,1,'sine',.07)},
 crows:p=>{[0,.08,.18,.26,.4].forEach(d=>tone(1400*p,900*p,.09,'square',.025,d))},
 blades:p=>{[0,.09,.18].forEach(d=>{noise(.12,4200*p,.3,d,1.5);tone(2400*p,1600*p,.1,'triangle',.03,d)})},
 chains:p=>{[0,.05,.1,.16,.22,.3].forEach(d=>noise(.05,5500*p,.2,d,3))},
 roar:p=>{tone(70*p,40*p,1.1,'sawtooth',.12);noise(1,220*p,.6,0,.5)},
 blood:p=>{tone(160*p,55*p,1,'sine',.16);noise(.6,700*p,.25,.1,.8);tone(480*p,240*p,.6,'triangle',.04,.05)},
 claws:p=>{[0,.07,.14].forEach(d=>{noise(.1,3200*p,.35,d,1.2);tone(1100*p,500*p,.12,'sawtooth',.03,d)});tone(220*p,110*p,.5,'sawtooth',.05,.2)},
 thorns:p=>{[0,.06,.12,.2,.3].forEach(d=>noise(.08,1800*p,.25,d,2));tone(110*p,70*p,.9,'triangle',.08)},
 souls:p=>{[392,466,587].forEach((f,i)=>tone(f*p,f*p*.7,1.3,'sine',.05,i*.06));noise(1,2500*p,.06,0,.4)},
 shadow:p=>{tone(140*p,35*p,1.1,'sine',.15);[0,.12,.24].forEach(d=>noise(.08,5000*p,.2,d+.3,1.5))},
 gears:p=>{[0,.08,.16,.24,.32,.4].forEach(d=>noise(.05,4200*p,.25,d,3));tone(90*p,60*p,.9,'square',.06)}};
const UCUT=Object.fromEntries('agathe agnes aldric anselme ardoise asa aurelie belladone berthe brannoc bricolo brok broyeur bruk cendrine chardon chaudron cliquetant colombe colosseos comte corbeau corbillard corneille corvin dame diablotin epine evariste ferrance fumerolle gardien gaspard ghaast gorgo grisaille grumm guetteur heron hilde hommeronce hrafn hurleur kaelis kairos karnach leandre liesse lise louve louveteau lys mael malgrave malverin mathilde mecano millracines mira morg morgane mortimer mousse nerine novice nuitblanche nyssa ombline ombreaffamee perle promethor ressac rhoska rosa rouage ruelle rune sable sanschair sarzha sentinelle seraphine sigrun silene skoll squelette thorvane tibalt tom torvik ulka vael valentin valet valtir vermis vicomte ylva ysolde'.split(' ').map(k=>[k,1]));
async function ultCut(u,s){if(utipEl){utipEl.style.display='none';utipU=null}const f=$('#field');if(!f)return;const b=H[u.pas],col=FAMC[b.fac],d=document.createElement('div');d.className='ucut';d.style.setProperty('--fc',col);d.style.setProperty('--rc',RAR[b.rar].c);
 if(UCUT[u.pas])d.classList.add('cut');d.innerHTML=`<i class="us1"></i><i class="us2"></i><img src="${UCUT[u.pas]?'img/u_'+u.pas+'.webp':b.look.img}" alt=""><div class="ut"><small>${b.n}</small><b>${s.n}</b></div>`;f.appendChild(d);const t=ultType(u.pas);try{USND[t](hpitch(u.pas))}catch(e){}
 await sleep(850);d.classList.add('out');setTimeout(()=>d.remove(),300)}
function ultFx(u,tg){const t=ultType(u.pas),col=FAMC[H[u.pas].fac],f=$('#field');if(!f)return;fxImg(u,'ult');
 tg.forEach((x,j)=>{const p=ctr(x);if(!p)return;
  if(t==='pillar')vfx('v-pillar',p.x,0,'#fff3c4',{height:f.clientHeight+'px'},900);
  if(t==='flames')for(let k=0;k<8;k++)setTimeout(()=>vfx('v-flame',p.x+(Math.random()-.5)*p.w*.8,p.y+p.h*.3,k%2?'#ff9a3c':'#ff4a2a',{'--dx':((Math.random()-.5)*40)+'px'},900),k*50);
  if(t==='void')vfx('v-void',p.x,p.y,'#8a2be2',{width:p.w*1.6+'px',height:p.w*1.6+'px'},900);
  if(t==='blades')[-35,10,55].forEach((r,k)=>setTimeout(()=>vfx('v-slash',p.x,p.y,k===1?'#ffffff':col,{'--r':r+'deg'}),k*80));
  if(t==='chains')vfx('v-chain',p.x,p.y,'#c9c4b8',{width:p.w*1.3+'px'},900);
  if(t==='roar')vfx('v-ring',p.x,p.y+p.h*.1,'#ff5a3c',{width:p.w*1.6+'px',height:p.h*1.4+'px'},900);
  if(t==='blood'){vfx('v-void',p.x,p.y,'#b0102a',{width:p.w*1.5+'px',height:p.w*1.5+'px'},900);sparks(x,'#ff3048',10)}
  if(t==='claws')[-14,0,14].forEach((dx,k)=>setTimeout(()=>vfx('v-slash',p.x+dx,p.y,k===1?'#ffffff':col,{'--r':'-58deg'}),k*60));
  if(t==='thorns')for(let k=0;k<7;k++)setTimeout(()=>vfx('v-flame',p.x+(Math.random()-.5)*p.w*.9,p.y+p.h*.35,k%2?'#7fae5a':'#3e6b2a',{'--dx':((Math.random()-.5)*20)+'px'},800),k*45);
  if(t==='souls'){vfx('v-pillar',p.x,0,'#c9b4f0',{height:f.clientHeight+'px'},900);sparks(x,'#e3d4ff',9)}
  if(t==='shadow'){vfx('v-void',p.x,p.y,'#1a1240',{width:p.w*1.4+'px',height:p.w*1.4+'px'},800);[-40,40].forEach((r,k)=>setTimeout(()=>vfx('v-slash',p.x,p.y,'#b4b8ff',{'--r':r+'deg'}),250+k*90))}
  if(t==='gears'){vfx('v-ring',p.x,p.y+p.h*.1,'#c8955a',{width:p.w*1.5+'px',height:p.h*1.3+'px'},900);vfx('v-chain',p.x,p.y,'#d8b07a',{width:p.w*1.2+'px'},900)}});
 if(t==='wave')vfx('v-wavefx',0,0,'#7fe0d8',{width:f.clientWidth+'px',height:f.clientHeight+'px'},1000);
 if(t==='crows')for(let k=0;k<9;k++)setTimeout(()=>{const v=vfx('v-crow',-40,40+Math.random()*f.clientHeight*.5,'#120c10',{'--dx':(f.clientWidth+80)+'px','--dy':((Math.random()-.5)*120)+'px'},1100);if(v)v.innerHTML='<svg viewBox="0 0 40 20" width="34"><path d="M0 10 Q10 0 20 10 Q30 0 40 10 Q30 6 20 14 Q10 6 0 10Z" fill="#0c080a"/></svg>'},k*70);
 if(t==='roar'||t==='gears')shake(14);if(t==='void'||t==='blood'||t==='shadow')shake(6)}
function ringFx(u,c){const p=ctr(u);if(p)vfx('v-ring',p.x,p.y+p.h*.1,c,{width:p.w+'px',height:p.h*1.1+'px'})}
function banner(t,u){const f=$('#field');if(!f)return;const d=vfx('v-banner',f.clientWidth/2,f.clientHeight/2,AFF[u.aff].c,null,1200);if(d)d.textContent=t}
