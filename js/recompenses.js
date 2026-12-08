/* ---------- récompenses qui s'envolent vers la réserve ---------- */
let rsPrev=null,lastTap={x:innerWidth/2,y:innerHeight/2,t:0};
document.addEventListener('pointerdown',e=>{lastTap={x:e.clientX,y:e.clientY,t:Date.now()}},true);
const RWIMG={om:'img/i_om.webp',te:'img/i_te.webp',sa:'img/i_sa.webp',ess:'img/i_ess.webp',gem:'img/i_gem.webp'};
function rwFly(now){const prev=rsPrev;rsPrev={...now};if(!prev||Date.now()-lastTap.t>2500||view==='combat'||RM)return;
 const gains=Object.keys(now).filter(k=>now[k]>prev[k]&&!(k==='en'&&now[k]-prev[k]<5)).map(k=>[k,now[k]-prev[k]]);if(!gains.length)return;
 const cx=innerWidth/2,cy=innerHeight*.45,n=gains.length;
 gains.forEach(([k,v],j)=>{const tgt=document.querySelector(`#res [data-r="${k}"]`);if(!tgt)return;const tr=(tgt.querySelector('svg')||tgt).getBoundingClientRect();
  const d=document.createElement('div');d.className='rwfly';d.innerHTML=`${RWIMG[k]?`<img src="${RWIMG[k]}" alt="">`:ICO.en.replace('<svg','<svg class="rwsv"')}<b>+${fmt(v)}</b>`;document.body.appendChild(d);
  const mx=cx+(j-(n-1)/2)*Math.min(150,innerWidth/(n+1)),my=cy,sx=lastTap.x,sy=lastTap.y,ex=tr.left+tr.width/2,ey=tr.top+tr.height/2,del=j*140;
  const a=d.animate([
   {transform:`translate(${sx}px,${sy}px) translate(-50%,-50%) scale(.3)`,opacity:0},
   {transform:`translate(${mx}px,${my}px) translate(-50%,-50%) scale(1.5)`,opacity:1,offset:.25},
   {transform:`translate(${mx}px,${my}px) translate(-50%,-50%) scale(1.3)`,opacity:1,offset:.52},
   {transform:`translate(${(mx+ex)/2}px,${Math.min(my,ey)-60}px) translate(-50%,-50%) scale(.6)`,opacity:1,offset:.75},
   {transform:`translate(${ex}px,${ey}px) translate(-50%,-50%) scale(.18)`,opacity:.9}],{duration:1900,delay:del,easing:'cubic-bezier(.45,0,.35,1)',fill:'both'});
  const lb=d.querySelector('b');lb.animate([{opacity:0},{opacity:1,offset:.25},{opacity:1,offset:.55},{opacity:0,offset:.7},{opacity:0}],{duration:1900,delay:del,fill:'both'});
  a.onfinish=()=>{d.remove();const t2=document.querySelector(`#res [data-r="${k}"]`);if(t2){t2.classList.remove('rwhit');void t2.offsetWidth;t2.classList.add('rwhit')}try{play('heal')}catch(e){}}})}

/* ---------- farm & braises ---------- */
let FARM=null;
function lootTbl(f){const s=f<=20?f*.75:15+(f-20)*.3,b=Math.min(.1,f*.003),cl=x=>Math.max(0,Math.min(1,x));const pl=cl(.02+s*.004+b),pe=cl(.12+s*.015+b)-pl,pr=cl(.45+s*.02+b)-pl-pe,pc=Math.max(0,1-pl-pe-pr);const R=[['c',pc],['r',pr],['e',pe],['l',pl]];
 return `<div class="loot"><small>${tx('Butin par victoire : 1 à 2 objets du set')}</small><div class="lootb">${R.map(([r,p])=>p>0.001?`<i style="flex:${p};background:${RAR[r].c}" title="${RAR[r].n} ${Math.round(p*100)} %"></i>`:'').join('')}</div><div class="lootl">${R.map(([r,p])=>`<span style="color:${RAR[r].c}">${RAR[r].n} ${p<.01&&p>0?'<1':Math.round(p*100)} %</span>`).join('')}</div></div>`}
function farmEnd(why){if(!FARM)return;const F=FARM;FARM=null;const best=F.its.slice().sort((a,b)=>RAR[b.rar].i-RAR[a.rar].i).slice(0,8),cnt={};F.its.forEach(i=>cnt[i.rar]=(cnt[i.rar]||0)+1);
 $('#mbox').className='mbox farmm';$('#mbox').innerHTML=`<button class="xclose" data-closem="1" aria-label="${tx('Fermer')}">×</button><h2>${tx('Farm terminé')}</h2><p class="muted">${F.done} ${tx('combat')}${F.done>1?'s':''} ${tx('sur')} ${F.n} ${tx('· aile')} ${FAMS_N[F.fam]}${tx(', étage')} ${F.f}${why?` · ${why}`:''}</p>
 <p class="farmsum">${['l','e','r','c'].filter(r=>cnt[r]).map(r=>`<b style="color:${RAR[r].c}">${cnt[r]} ${RAR[r].n.toLowerCase()}${cnt[r]>1?'s':''}</b>`).join(' · ')||tx('Aucun objet')} · ${fmt(F.om)} ${ICO.om}</p>
 <div class="vic-loot">${best.map(it=>`<div class="vl vlit">${itWin(it)}</div>`).join('')}</div><div class="row-btn"><button class="prim" data-go="inv">${tx('Voir l’inventaire')}</button><button data-go="fosse" data-ft="dun">${tx('La Crypte')}</button></div>`;$('#modal').classList.remove('hide')}
setInterval(()=>{try{const o=S.en;nrgTick();if(S.en!==o){renderRes();save()}}catch(e){}},30000);
document.addEventListener('click',e=>{const n=e.target.closest('#res .nrg,[data-nrg]');if(n){e.stopPropagation();return nrgModal(0)}const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.nrgfill){const k=S.enF&&S.enF.d===today()?S.enF.n:0,c=NRG_FILL[k];if(k>=NRG_FILL.length||(S.gem||0)<c)return;S.gem-=c;S.en=(S.en||0)+NRG_MAX;S.enF={d:today(),n:k+1};save();renderRes();play('heal');return nrgModal(0)}
 if(d.farm){e.stopImmediatePropagation();const [fam,f,n]=d.farm.split('|');FARM={fam,f:+f,n:+n,left:+n,done:0,its:[],om:0};B0.auto=true;$('#modal').classList.add('hide');if(!startDungeon(fam,+f))FARM=null;return}
 if(d.farmstop){e.stopImmediatePropagation();$('#modal').classList.add('hide');return farmEnd(tx('Arrêté.'))}
},true);

