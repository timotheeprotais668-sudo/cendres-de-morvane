/* ---------- page de préparation (choix de l’équipe avant combat) ---------- */
let PREP=null;
function prepOpen(cfg){PREP=cfg;go('prep')}
function prepCamp(si){const st=STG[si],dd=S.diff||0,D=DIF[dd];prepOpen({kicker:`${tx('Campagne')} · ${CH[st.ch].n} · <span style="color:${D.c}">${D.n}</span>`,title:`${st.ch+1}-${st.k+1} ${st.n}`,bg:`img/bg${st.ch+1}.jpg`,
 foes:st.e.map((id,k)=>({img:EN[id].look.img,n:EN[id].n,lvl:dlvl(si,dd)+(st.boss&&!k?2:0),boss:st.boss&&!k,tip:st.boss&&!k?EN[id].tip:''})),rw:campRw(si,dd),cost:`${campCost(si,dd)} ${ICO.en}`,
 stars:((S.stars||{})[dd+'|'+si])||0,go:()=>startBattle(si),back:'camp'})}
function vPrep(){const c=PREP;if(!c)return go('hub');setBg(c.bg||'img/bg1.jpg');
 const team=S.team.map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean),pw=team.reduce((a,h)=>a+power(h),0),syn=synTxt(team.map(h=>h.id));
 const slots=[0,1,2,3].map(k=>{const h=team[k];if(!h)return `<button class="prs vide" data-tmopen="1"><span>+</span><small>${tx('Ajouter')}</small></button>`;const b=H[h.id];return `<button class="prs" data-tmopen="1" style="--rc:${RAR[b.rar].c};--ac:${AFF[b.aff].c}"><img src="${hImg(h)}" alt=""><u title="${AFF[b.aff].n}"></u><b>${b.n.split(/[ ,]/)[0]}</b><small>${tx('Niv.')} ${h.lvl}</small></button>`}).join('');
 const pres=[...Array(NPRE).keys()].map(k=>{const hs=preH(k);if(!hs.length)return '';const on=hs.length===S.team.length&&hs.every((h,i)=>h.uid===S.team[i]);return `<button class="prp ${on?'on':''}" data-prl="${k}"><b>${esc(preN(k))}</b><i>${hs.map(x=>`<img src="${hImg(x)}" alt="">`).join('')}</i></button>`}).join('');
 $('#view').innerHTML=`<div class="prep"><div class="prh"><button data-prepback="1">${tx('‹ Retour')}</button><div><small class="prk">${c.kicker||''}</small><h2>${c.title}</h2>${c.sub?`<p class="lore">${c.sub}</p>`:''}</div>${c.stars!==undefined?`<i class="vst prst">${[0,1,2].map(k=>`<img src="img/${k<c.stars?'vic_etoile':'vic_etoile_vide'}.webp" alt="">`).join('')}</i>`:''}</div>
 <div class="prg"><section class="panel prt"><div class="prtt"><h3>${tx('Ton équipe')}</h3><span>${tx('Puissance ')}<b>${fmt(pw)}</b></span></div><div class="prslots">${slots}</div>
  <p class="${syn?'syn':'muted'} small prsyn">${syn?tx('Synergies : ')+syn:tx('Astuce : 2 héros ou plus d’une même famille donnent une synergie.')}</p>
  <div class="prpre">${pres||`<span class="muted small">${tx('Aucune équipe enregistrée. Crée tes équipes par défaut dans ')}<button class="lnk" data-go="heros">${tx('Héros')}</button>.</span>`}</div>
  <div class="row-btn"><button data-tmopen="1">${tx('Composer l’équipe')}</button>${pres?`<button class="ghost" data-go="heros">${tx('Gérer mes équipes')}</button>`:''}</div></section>
 <section class="panel prf"><h3>${tx('Adversaires')}</h3><div class="prfoes">${c.foes.map(f=>`<div class="prfo ${f.boss?'boss':''}" title="${esc(f.n)}${f.tip?' · '+esc(f.tip):''}"><img src="${f.img}" alt=""><b>${f.n}</b><small>${f.boss?'Boss · ':''}${tx('Niv.')} ${f.lvl}</small></div>`).join('')}</div>${c.rule?`<p class="prrule">${c.rule}</p>`:''}
  <h3>${tx('Récompenses')}</h3><div class="prrw">${c.rw.map(x=>`<span>${x[0]}${x[1]}</span>`).join('')}</div>
  <button class="prim prgo" data-prepgo="1" ${team.length&&!c.lock?'':'disabled'}>${c.btn||tx('Combattre')}${c.cost?` · ${c.cost}`:''}</button>${c.lock?`<p class="muted small">${c.lock}</p>`:''}</section></div></div>`}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.prep){if(e.target.closest('[data-story]'))return;e.stopImmediatePropagation();$('#modal').classList.add('hide');const [k,a]=d.prep.split('|');if(k==='camp')return prepCamp(+a);if(k==='tower')return prepTower(+a);if(k==='dun'){const [f,fl]=a.split(',');return prepDun(f,+fl)}if(k==='arena')return prepArena(+a);return}
 if(d.prepgo!==undefined){e.stopImmediatePropagation();if(PREP&&PREP.go)PREP.go();return}
 if(d.prepback!==undefined){e.stopImmediatePropagation();const b=PREP&&PREP.back;if(PREP&&PREP.ft)fosTab=PREP.ft;return go(b||'hub')}
 if(d.prl!==undefined){e.stopImmediatePropagation();const hs=preH(+d.prl);if(hs.length){S.team=hs.map(h=>h.uid);save();play('shield');toast(preN(+d.prl)+tx(' chargée'))}return go(view)}
 if(d.pedit!==undefined){e.stopImmediatePropagation();return openTeam(d.pedit==='def'?'def':+d.pedit)}
 if(d.pren!==undefined){e.stopImmediatePropagation();const k=+d.pren,n=prompt(tx('Nom de l’équipe'),preN(k));if(n&&n.trim()){S.presetN=S.presetN||[];S.presetN[k]=n.trim().slice(0,20);save()}return go(view)}
 if(d.pclr!==undefined){e.stopImmediatePropagation();const k=+d.pclr;if(confirm(tx('Vider ')+preN(k)+' ?')){S.presets[k]=null;save()}return go(view)}
 if(d.puse!==undefined){e.stopImmediatePropagation();const hs=preH(+d.puse);if(hs.length){S.team=hs.map(h=>h.uid);save();play('shield');toast(preN(+d.puse)+tx(' devient ton équipe active'))}return go(view)}
},true);
const CMAP={0:{img:'img/camp_1.jpg',pos:[[50,80],[35,67.5],[52,59.5],[65,52.5],[28.5,42],[66,32],[46,24.5],[67,12]]},1:{img:'img/camp_2.jpg',pos:[[65,82],[24.5,68],[77.5,57],[23.5,50],[77.5,40.7],[33,32.7],[79.5,23.7],[65,13]]},2:{img:'img/camp_3.jpg',pos:[[72,83],[21,73],[77,59.8],[24,50],[74.5,41.3],[40,32.5],[74.5,23],[66,13]]},3:{img:'img/camp_4.jpg',pos:[[26,86],[25,70],[76,62],[22,54],[76,42],[26,35],[76,24],[52,13]]},4:{img:'img/camp_5.jpg',pos:[[38,90],[37,74],[70,63],[32,56],[74,45],[32,37],[69,28],[63,14]]},5:{img:'img/camp_6.jpg',pos:[[38,92],[77,81],[42,69],[76,60],[32,51],[77,42],[42,33],[70,16]]}};
function chMap(ci,P,team){const m=CMAP[ci],idx=STG.map((s,i)=>s.ch===ci?i:-1).filter(i=>i>=0),cur=idx.indexOf(P),lead=team[0];
 const fog=cur<0?(P>idx[idx.length-1]?0:100):Math.max(0,m.pos[cur][1]-9);
 return `<div class="cmap" style="background-image:url(${m.img});--fog:${fog}%"><i class="cfog"></i>${idx.map((i,k)=>{const s=STG[i],[x,y]=m.pos[k],e=EN[s.e[0]];
  return `<button data-prep="camp|${i}" class="cnode ${s.boss?'cb':''} ${i<P?'done':''} ${i===P?'on':''}" style="left:${x}%;top:${y}%" ${i>P?'disabled':''} title="${s.n}">${s.boss&&e?`<img src="${e.look.img}" alt="">`:`<b>${k+1}</b>`}<span>${s.n}${i<P?' ✓':''}</span>${i===P&&lead?`<em><img src="${H[lead.id].look.img}" alt=""></em>`:''}</button>${i<P?stStars(i).replace('class="vst"',`class="vst vst2" style="left:${x}%;top:${y}%"`):''}`}).join('')}</div>`}
const stStars=i=>{const n=((S.stars||{})[(S.diff||0)+'|'+i])||0;return `<i class="vst">${[0,1,2].map(k=>`<img src="img/${k<n?'vic_etoile':'vic_etoile_vide'}.webp" alt="">`).join('')}</i>`};
let cineT=[];const tourF=(r,im)=>`${im?`<i class="tmat" style="--mc:${RAR[r].c}"></i>`:''}<i class="tband" style="--mc:${RAR[r].c}"></i><i class="tourf t-${r}" style="--tf:url(${absU('img/tour_'+r+'.webp?v=3')})"></i>`;
function crackSvg(){const R=Math.random,cx=112+R()*16-8,cy=300+R()*40-20,P=[];
 const br=(x,y,a,len,st,w,d)=>{let pts=[[x,y]];const n=3+Math.floor(R()*3);for(let i=0;i<n;i++){a+=(R()-.5)*.9;const l=len/n*(.7+R()*.6);x+=Math.cos(a)*l;y+=Math.sin(a)*l;pts.push([x,y]);
  if(d<2&&R()<.45)br(x,y,a+(R()<.5?-1:1)*(.5+R()*.6),len*.45,Math.min(3,st+1),w*.6,d+1)}
  P.push({d:'M'+pts.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' L'),st,w})};
 const N=7;for(let i=0;i<N;i++){const a=i/N*Math.PI*2+R()*.5;br(cx,cy,a,(i%2?140:220)*(.8+R()*.4),i<2?1:i<5?2:3,i<2?5:3.6,0)}
 return `<svg viewBox="0 0 225 620" preserveAspectRatio="none">${P.map(q=>`<path class="s${q.st}" d="${q.d}" pathLength="1" stroke-width="${q.w.toFixed(1)}"/>`).join('')}<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="16" class="cimp"/></svg>`}
function sumCine(k,n,res,best){
 const bi=RAR[best.rar].i;let o=document.getElementById('sumo');if(o)o.remove();cineT.forEach(clearTimeout);cineT=[];
 o=document.createElement('div');o.id='sumo';o.className='cine';
 const T=(f,ms)=>cineT.push(setTimeout(()=>{if(o.isConnected)f()},ms));
 const steps=['c','r','e','l'].slice(k==='sa'?1:0,bi+1);if(!steps.length)steps.push(best.rar);
 o.style.setProperty('--rc',RAR[steps[0]].c);o.style.setProperty('--sg',k==='sa'?'#e0283c':'#d8d2c8');
 const himg=x=>UCUT[x.h.id]?'img/u_'+x.h.id+'.webp':H[x.h.id].look.img;
 const bits=Array.from({length:8},(_,i)=>`<i style="--x:${((i-3.5)*3.2+Math.random()*2-1).toFixed(1)}cqh;--r:${Math.round(Math.random()*500-250)}deg;--d:${(Math.random()*.25).toFixed(2)}s;--s:${(.5+Math.random()*.7).toFixed(2)};--p:${['50% 0,100% 60%,30% 100%','0 20%,100% 0,70% 100%','20% 0,100% 40%,0 100%','0 0,100% 30%,50% 100%'][i%4]}"></i>`).join('');
 const em=`url(img/eclat_${k}.webp)`;
 o.innerHTML=`<div class="cst"><i class="cbg"></i><i class="cwg"></i><i class="cond"></i><i class="cpil"><i></i></i>
  <div class="csh"><i class="csg"></i><div class="csb"><img src="img/eclat_${k}.webp" alt=""><img class="ek1" src="img/eclat_${k}_k1.webp" alt=""><img class="ek2" src="img/eclat_${k}_k2.webp" alt=""><img class="ek3" src="img/eclat_${k}_k3.webp" alt=""><i class="ccr" style="-webkit-mask-image:${em};mask-image:${em}">${crackSvg()}</i></div></div>
  <i class="cfr"></i><div class="cbits" style="--em:url(${absU('img/eclat_'+k+'.webp')})">${bits}</div></div>
  <i class="cfl"></i><p class="ctx">${k==='te'?tx('L’éclat terne'):tx('L’éclat sanglant')} frémit…</p><div class="crev"></div><small class="cskip">${tx('Toucher pour passer')}</small>`;
 document.body.appendChild(o);
 const ctx=o.querySelector('.ctx'),say=(s,c)=>{ctx.textContent=s;ctx.style.color=c||'';ctx.classList.remove('pop');void ctx.offsetWidth;ctx.classList.add('pop')};
 const card=x=>`<div class="sc ${x.rar}" style="--rc:${RAR[x.rar].c}"><img src="${H[x.h.id].look.img}" alt=""><div class="scn">${rstars(H[x.h.id].rar)}<b>${H[x.h.id].n}</b><small>${RAR[x.rar].n} · ${FAC[H[x.h.id].fac]}</small></div><span class="scb ${x.nw?'nw':''}">${x.note}</span></div>`;
 let revealed=false,doneB=false;
 const btns=()=>{if(doneB)return;doneB=true;o.classList.add('end');o.querySelector('.crev').insertAdjacentHTML('beforeend',`<div class="row-btn cbtn"><button class="prim" data-sclose="1">${tx('Continuer')}</button>${S[k]>=n?`<button data-sum="${k}" data-n="${n}">Encore ×${n} (${S[k]})</button>`:''}</div>`)};
 const done=()=>{summoning=false;lastSum=res.slice(0,n>1?10:1).map(x=>`<div>${hc(x.h)}</div>`);if(n===1)lastSum.push(`<div><b style="color:${RAR[best.rar].c};font-family:Cinzel,serif;font-size:22px">${RAR[best.rar].n}</b><br><span>${best.note}</span></div>`);if(view==='inv')vInv()};
 const reveal=fast=>{if(revealed)return;revealed=true;done();o.classList.add('rev');o.style.setProperty('--rc',RAR[best.rar].c);if(fast){ctx.textContent='';o.classList.add('wg','pil')}if(!fast){play('reveal',best.rar);if(bi>=3){play('boom');shake(8)}}
  const rv=o.querySelector('.crev');
  if(n===1){const x=best;
   const jag=Array.from({length:17},(_,i)=>[i/16*100,9.5+(i%2?1.6:-1)+Math.random()*1.2]),jt=jag.map(q=>q[0].toFixed(1)+'% '+q[1].toFixed(1)+'%');
   const pk=`<div class="cpk"><div class="pk3"><div class="pkh pkb" style="clip-path:polygon(${jt.join(',')},100% 100%,0 100%)"><i class="pke" style="--em:url(${absU('img/eclat_'+k+'.webp')})"></i><b>${RAR[x.rar].n}</b></div><div class="pkh pkt" style="clip-path:polygon(0 0,100% 0,${jt.slice().reverse().join(',')})"></div></div><i class="pkl"></i></div>`;
   rv.innerHTML=`<div class="cone pko r${bi}" style="--rc:${RAR[x.rar].c};--pi:url(${absU('img/pack_'+x.rar+'.webp')})"><i class="cray"></i>${pk}<div class="cfi"><div class="cff tf">${card(x)}${tourF(x.rar,H[x.h.id].look.img)}</div></div></div>`;
   const c1=rv.querySelector('.cone'),flip=()=>{c1.classList.remove('cpr');c1.classList.add('on');btns()};
   if(fast){c1.classList.add('fast','on');btns()}
   else{ctx.textContent='';noise(1.2,600,.06);tone(220,660,1.4,'sine',.05);
    const tt=1700+(bi>=3?1100:bi>=2?700:350);
    T(()=>{c1.classList.add('cpr');tone(330,340,.6,'triangle',.04)},1700);
    T(()=>{c1.classList.remove('cpr');c1.classList.add('tear');noise(.35,2600,.18);tone(1400,500,.25,'sawtooth',.03);shake(3+bi)},tt);
    T(()=>{flip();say(RAR[x.rar].n+(bi>=2?' !':''),RAR[x.rar].c);const f=[392,440,523,659][bi];tone(f,f*2,.5,'triangle',.1);tone(f*1.5,f*3,.6,'sine',.05,.08);if(bi>=2)shake(4+bi*2)},tt+380)}}
  else{const ord=res.map((x,j)=>j).sort((a,b)=>RAR[res[a].rar].i-RAR[res[b].rar].i||a-b);
   rv.innerHTML=`<div class="cgrid tf">${res.map((x,j)=>`<div class="cflip r${RAR[x.rar].i}" data-j="${j}" style="--rc:${RAR[x.rar].c};animation-delay:${j*.05}s"><div class="cfi"><div class="cfb"><img src="img/dos_${x.rar}.webp" alt=""></div><div class="cff tf">${card(x)}${tourF(x.rar,H[x.h.id].look.img)}</div></div></div>`).join('')}</div>`;
   const fl=[...rv.querySelectorAll('.cflip')];
   if(fast){fl.forEach(c=>c.classList.add('on'));btns()}
   else{ctx.textContent='';let t=700;ord.forEach((j,m)=>{const ri=RAR[res[j].rar].i,last=m===ord.length-1;if(ri>=2||last){T(()=>fl[j].classList.add('cpr'),t);t+=ri>=3?900:ri>=2?500:300}
     T(()=>{fl[j].classList.add('on');const f=[330,392,523,659][ri];tone(f,f*1.5,.25,'triangle',.07);if(ri>=2)tone(f*2,f*3,.35,'sine',.05,.05);if(ri>=3){shake(7);play('boom')}},t);t+=ri>=2?420:200});
    T(btns,t+300)}}};
 const final=()=>{cineT.forEach(clearTimeout);cineT=[];o.classList.add('fin');if(!revealed)reveal(true);else{o.querySelectorAll('.cflip').forEach(c=>c.classList.add('on'));const c1=o.querySelector('.cone');if(c1){c1.classList.remove('cpr');c1.classList.add('on','fast','tear')}ctx.textContent='';btns()}};
 o.addEventListener('click',e=>{if(e.target.closest('button')||doneB)return;final()});
 play('summon');T(()=>o.classList.add('s1'),50);
 [1100,1700,2300].forEach((ms,j)=>T(()=>{o.classList.add('k'+(j+1));noise(.12+j*.05,1800-j*400,.08+j*.05);tone(180+j*90,120+j*60,.25,'square',.04);shake(2+j*2);if(j===2)say(tx('Il se fissure…'))},ms));
 T(()=>{o.classList.add('brk');say((k==='te'?tx('L’éclat terne'):tx('L’éclat sanglant'))+tx(' se brise !'));noise(.5,900,.25);tone(880,220,.6,'sawtooth',.05);shake(9)},2900);
 T(()=>{o.classList.add('spl');tone(220,110,.8,'sine',.08)},3550);
 const t0=3900,ST=700;
 steps.forEach((r,j)=>T(()=>{o.style.setProperty('--rc',RAR[r].c);const w=o.querySelector('.cond');w.classList.remove('go');void w.offsetWidth;w.classList.add('go');o.classList.add('wg');
  say(RAR[r].n+(j>=2?' !':'…'),RAR[r].c);const f=[262,330,392,523][RAR[r].i];tone(f,f*1.5,.4,'triangle',.09);if(j)tone(f*2,f*3,.3,'sine',.04,.05);if(RAR[r].i>=2)shake(3+RAR[r].i*2)},t0+j*ST));
 const tp=t0+steps.length*ST;
 T(()=>{o.classList.add('pil');tone(196,784,1,'sine',.07)},tp);
 T(()=>reveal(false),tp+(bi>=2?1100:700));
}

