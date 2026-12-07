/* ---------- événements ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('button,.uc');if(!t)return;const d=t.dataset;
 if(d.v){if(d.v==='heros')heroOpen=false;if(d.v==='guild')gPlace=null;return go(d.v)};
 if(d.mbuy!==undefined)return mBuy(+d.mbuy);
 if(d.mrr){const c=mrrC();if((S.gem||0)>=c){merch();S.gem-=c;S.mer.rr++;S.mer.b=[];save();renderRes()}return vShop()}
 if(d.evc!==undefined){const i=+d.evc;if(evPts()>=EVT[i][0]&&!S.ev.got.includes(i)){S.ev.got.push(i);give(EVT[i][1]);play('reveal','e');save();renderRes();dotUpd()}return vEvent()}
 if(d.itab){invTab=d.itab;return vInvent()}
 if(d.fslot){fSlot=d.fslot;return vForge()}
 if(d.ffam){fFam=d.ffam;return vForge()}
 if(d.craft)return fCraft();
 if(d.reforge)return fReforge(+d.reforge);
 if(d.stab){sumTab=d.stab;return vInv()}
 if(d.ff){fuseF=d.ff;fuseLast='';return vFuse()}
 if(d.fuse)return fFuse();
 if(d.gp!==undefined){gPlace=d.gp||null;window.scrollTo(0,0);return vGuild()}
 if(t.id==='fs'){const de=document.documentElement;if(document.fullscreenElement||document.webkitFullscreenElement){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}else{const f=de.requestFullscreen||de.webkitRequestFullscreen;if(!f){t.textContent='Plein écran indisponible ici';return}try{const p=f.call(de);if(p&&p.catch)p.catch(()=>{t.textContent='Plein écran bloqué ici, ouvrez le jeu dans un onglet'})}catch(e){t.textContent='Plein écran indisponible ici'}}return}
 if(t.id==='music'){musicOn=!musicOn;try{localStorage.setItem('cendres-music',musicOn?'1':'0')}catch(e){}t.textContent='Musique : '+(musicOn?'oui':'non');musicOn?musicStart():musicStop();return}
 if(t.id==='mute'){muted=!muted;try{localStorage.setItem('cendres-mute',muted?'1':'0')}catch(e){}t.textContent='Son : '+(muted?'coupé':'activé');if(!muted)play('heal');return}
 if(d.go){$('#modal').classList.add('hide');if(d.ft)fosTab=d.ft;if(d.gpl!==undefined)gPlace=d.gpl||null;return go(d.go)}
 if(e.target.dataset&&e.target.dataset.story!==undefined){const k=+e.target.dataset.story,so=sto(k)||{};return showStory([...(so.i||[]),...(so.o||[])],`img/bg${STG[k].ch+1}.jpg`)}
 if(d.ftake)return fTake();
 if(d.fskip){if(S.fq&&(S.gem||0)>=FSKIP){S.gem-=FSKIP;S.fq.end=Date.now();renderRes();return fTake()}return}
 if(d.chap!==undefined){campCh=+d.chap<0?null:+d.chap;return vCamp()}
 if(d.stage!==undefined){$('#modal').classList.add('hide');if(B){B.dead=1;B=null}return startBattle(+d.stage)}
 if(d.closem)$('#modal').classList.add('hide');
 if(d.uid){const wasOpen=heroOpen&&view==='heros';selHero=+d.uid;slotPick=null;heroOpen=true;if(!wasOpen)window.scrollTo(0,0);return view==='heros'?vHeros():go('heros')}
 if(d.hback){heroOpen=false;slotPick=null;vHeros();return window.scrollTo(0,0)}
 if(t.id==='lvlup'){const h=S.heroes.find(x=>x.uid===selHero),c=30*h.lvl;if(S.om>=c&&h.lvl<maxL(h)){S.om-=c;h.lvl++;h.xp=0;track('inf');save();renderRes();vHeros()}return}
 if(d.auto){const h=S.heroes.find(x=>x.uid===selHero),g=bestGear(h);S.inv.forEach(i=>{if(i.on===h.uid)i.on=null});g.forEach(i=>i.on=h.uid);play('shield');save();vHeros();const e=document.querySelector('.slots');if(e)e.classList.add('flash');return}
 if(d.ps!==undefined){S.presets[+d.ps]=[...S.team];play('heal');save();toast('Équipe '+(+d.ps+1)+' enregistrée');return vCamp()}
 if(d.pl!==undefined){const k=+d.pl,p=(S.presets[k]||[]).filter(u=>S.heroes.some(h=>h.uid===u));if(p.length){S.team=p;play('shield');toast('Équipe '+(k+1)+' chargée')}else{S.presets[k]=[...S.team];play('heal');toast('Équipe '+(k+1)+' enregistrée')}save();return vCamp()}
 if(d.diff!==undefined){S.diff=+d.diff;save();return vCamp()}
 if(d.evup){const h=S.heroes.find(x=>x.uid===selHero);if(h&&(h.dup||0)>0&&(h.ev||0)<5){h.dup--;h.ev=(h.ev||0)+1;play('reveal','e');tone(392,784,.5,'triangle',.08);save();vHeros();const a=document.querySelector('.show .art');if(a){a.classList.add('evfx');setTimeout(()=>a.classList.remove('evfx'),1300)}const e=document.querySelector('.evb');if(e)e.classList.add('flash');if(h.ev>=5&&AWK.has(h.id))awakenCine(h);else toast(`<b style="color:var(--gold)">Éveil ${h.ev}/5</b> · ${H[h.id].n} gagne en puissance`)}return}
 if(d.asc){const h=S.heroes.find(x=>x.uid===selHero),c=ascCost(h);if((h.asc||0)<5&&h.lvl>=maxL(h)&&S.ess>=c.ess&&S.om>=c.om){S.ess-=c.ess;S.om-=c.om;h.asc=(h.asc||0)+1;play('reveal','l');save();renderRes();vHeros();const e=document.querySelector('.asc');if(e)e.classList.add('flash')}return}
 if(d.rel){const h=S.heroes.find(x=>x.uid===selHero);if(S.team.includes(h.uid)){t.textContent='Retire-le de l’équipe d’abord';return}if(S.heroes.length<=1){t.textContent='Dernier héros';return}
  if(!t.dataset.c){t.dataset.c=1;const rv=relV(h);t.textContent=`Confirmer : +${rv.ess} essences`;return}
  const rv=relV(h);S.ess+=rv.ess;S.om+=rv.om;S.inv.forEach(i=>{if(i.on===h.uid)i.on=null});S.heroes=S.heroes.filter(x=>x!==h);selHero=null;play('debuff');save();renderRes();return vHeros()}
 if(t.id==='tteam'){const i=S.team.indexOf(selHero);if(i>=0)S.team.splice(i,1);else if(S.team.length<4)S.team.push(selHero);else{const nh=S.heroes.find(x=>x.uid===selHero);
  $('#mbox').className='mbox';$('#mbox').innerHTML=`<button class="xclose" data-closem="1" aria-label="Fermer">×</button><h2 style="font-size:24px">Qui laisse sa place ?</h2><p class="muted small">${H[nh.id].n} rejoint l’équipe à la place du héros choisi.</p><div class="swap">${S.team.map(u=>{const h=S.heroes.find(x=>x.uid===u);return h?`<button data-swap="${u}" style="border-color:${RAR[H[h.id].rar].c}"><img src="${hImg(h)}" alt=""><b>${H[h.id].n}</b><small>Niv. ${h.lvl} · ${FAMS_N[H[h.id].fac]||FAC[H[h.id].fac]}</small></button>`:''}).join('')}</div>`;$('#modal').classList.remove('hide');return}save();return vHeros()}
 if(d.swap){const k=S.team.indexOf(+d.swap);if(k>=0&&!S.team.includes(selHero)){S.team[k]=selHero;play('shield');save()}$('#modal').classList.add('hide');return vHeros()}
 if(d.slot){slotPick=slotPick===d.slot?null:d.slot;return vHeros()}
 if(d.equip){const it=S.inv.find(i=>i.uid===+d.equip);S.inv.forEach(i=>{if(i.on===selHero&&i.slot===it.slot)i.on=null});it.on=selHero;save();return vHeros()}
 if(d.unequip){S.inv.find(i=>i.uid===+d.unequip).on=null;save();return vHeros()}
 if(d.sell){const it=S.inv.find(i=>i.uid===+d.sell);S.om+=sellV(it);S.inv=S.inv.filter(i=>i!==it);save();renderRes();return view==='invent'?vInvent():vHeros()}
 if(d.sclose){const o=document.getElementById('sumo');if(o)o.remove();if(firstSum){firstSum=false;return go('hub')}if(view==='inv')vInv();return showTut()}
 if(d.sum){const o=document.getElementById('sumo');if(o)o.remove();return summon(d.sum,+(d.n||1))}
 if(d.closem){$('#modal').classList.add('hide');$('#modal').classList.remove('over');return}
 if(d.cx)return openCodex(d.cx);if(d.en)return openEnemy(d.en);
 if(d.cxf){cxF=d.cxf;return vCodex()}
 if(d.rfam){rosterFam=d.rfam;return vHeros()}
 if(d.rsort){rosterSort=d.rsort;return vHeros()}
 if(d.team1){return go('hub')}
 if(d.islot){invSlot=d.islot;return vInvent()}
 if(d.iset){invSet=d.iset;return vInvent()}
 if(d.isort){invSort=d.isort;return vInvent()}
 if(d.recy){const r=d.recy;if(recyArm!==r){recyArm=r;return vInvent()}recyArm=null;const c=recyList(r);S.om+=c.reduce((a,i)=>a+sellV(i),0);S.inv=S.inv.filter(i=>!c.includes(i));play('heal');save();renderRes();toast(`${c.length} objets recyclés`);return vInvent()}
 if(d.sellc){const c=S.inv.filter(i=>!i.on&&i.rar==='c');S.om+=c.reduce((a,i)=>a+sellV(i),0);S.inv=S.inv.filter(i=>!c.includes(i));play('heal');save();renderRes();return vInvent()}
 if(d.tutok){S.tut++;if(S.tut===5&&view!=='daily'){}save();return showTut()}
 if(d.tutskip){S.tut=99;save();return showTut()}
 if(d.upg){const it=S.inv.find(i=>i.uid===+d.upg),c=upCost(it);if(it.up<10&&S.om>=c){S.om-=c;it.up++;track('up');play('shield');save();renderRes()}if(view==='invent'){vInvent();const e=document.getElementById('it'+d.upg);if(e)e.classList.add('flash');return}return vHeros()}
 if(d.achl){if(!S.achL&&ACH.every(a=>S.ach[a[0]]===2)){S.achL=1;const n=giveHero(ACHL);toast(`<b style="color:var(--gold)">${H[ACHL].n}</b> · ${n}`);play('reveal','l');save()}return vAch()}
 if(d.achc){const a=ACH.find(x=>x[0]===d.achc);if(a&&S.ach[a[0]]===1){give(a[4]);S.ach[a[0]]=2;play('heal');save();renderRes();dotUpd()}return vAch()}
 if(d.ptitle!==undefined){S.title=d.ptitle||'';save();renderRes();return vAch()}
 if(d.wsa){if(S.wsa!==wk()){S.wsa=wk();S.sa++;play('heal');save();renderRes()}return vDaily()}
 if(d.fwc){if(S.fw&&S.fw.n>=FWG&&!S.fw.got){S.fw.got=1;give(FWR);play('heal');save();renderRes()}return vDaily()}
 if(d.claimlogin){if(!S.login.claimed){give(LOGIN[S.login.streak-1]);S.login.claimed=true;play('heal');save();renderRes();dotUpd()}return view==='shop'?vShop():vDaily()}
 if(d.claimq!==undefined){const q=S.q[+d.claimq],qd=QP.find(x=>x.id===q.id);if(!q.c&&(S.dstat[q.id]||0)>=qd.g){q.c=1;give(qd.r);play('heal');save();renderRes()}dotUpd();return vDaily()}
 if(d.claimall){if(!S.qall&&S.q.every(q=>q.c)){S.qall=1;give({gem:3,om:300});play('reveal','e');save();renderRes()}dotUpd();return vDaily()}
 if(d.ftab){fosTab=d.ftab;return vFosse()}if(d.crw!==undefined){if(d.crw){crW=false;dunFam=d.crw;dunFloor=(S.dfloor[dunFam]||0)+1;dunPg=Math.floor((dunFloor-1)/10)}else crW=true;return vFosse()}if(d.crpg!==undefined){dunPg=+d.crpg;const lo=dunPg*10+1,hi=Math.min(dunPg*10+10,(S.dfloor[dunFam]||0)+1);if(dunFloor<lo||dunFloor>hi)dunFloor=hi>=lo?hi:lo;return vFosse()}
 if(d.fam){dunFam=d.fam;dunFloor=(S.dfloor[dunFam]||0)+1;return vFosse()}
 if(d.floor){dunFloor=+d.floor;return vFosse()}
 if(d.dun){$('#modal').classList.add('hide');if(B){B.dead=1;B=null}const [f,n]=d.dun.split('|');return startDungeon(f,+n)}
 if(d.arena!==undefined){$('#modal').classList.add('hide');return startArena(+d.arena)}
 if(d.tsec!==undefined){const s=+d.tsec,top=S.tower||0;towerSel=Math.min(s*10+10,Math.max(s*10+1,top+1));if(towerSel>top+1)towerSel=s*10+1;return vTower()}
 if(d.tf){towerSel=+d.tf;return vTower()}
 if(d.tower){$('#modal').classList.add('hide');if(B){B.dead=1;B=null}return startTower(+d.tower)}
 if(d.clan){$('#modal').classList.add('hide');if(B){B.dead=1;B=null}return prepClan()}
 if(d.ctier!==undefined){const k=+d.ctier,t=CTI[k];if(S.clan.dmg>=t.d&&!S.clan.got.includes(k)){S.clan.got.push(k);give(t.r);play('reveal','e');save();renderRes()}return view==='guild'?vGuild():vDaily()}
 if(d.reroll){genArena();return vFosse()}
 if(d.buy){const c=GEMP[d.buy];if((S.gem||0)>=c){S.gem-=c;S[d.buy]++;save();renderRes();vInv()}return}
 if(t.id==='reset'){if(t.dataset.c){localStorage.removeItem&&(()=>{try{localStorage.removeItem(KEY)}catch(e){}})();fresh();save();t.textContent='Recommencer la partie';delete t.dataset.c;selHero=null;lastSum=[];return go('hub')}t.dataset.c=1;t.textContent='Confirmer : tout effacer';return}
 if(!B)return;
 if(t.id==='bAuto'){B.auto=B0.auto=!B.auto;t.classList.toggle('on',B.auto);if(B.wait&&B.auto)B.wait(ai(B.cur));upd();return}
 if(t.id==='bSpd'){B.speed=B0.speed=B.speed===1?2:B.speed===2?3:1;t.textContent='×'+B.speed;return}
 if(t.id==='bFlee'){B=null;return go('hub')}
 if(d.sk!==undefined&&B.wait){const i=+d.sk,s=B.cur.sk[i];if(B.cur.cd[i])return;if(s.tg==='e'){B.sel=i;upd()}else B.wait({sk:i});return}
 if(t.classList.contains('uc')&&B.wait){const u=B.units[+d.i];const s=B.cur.sk[B.sel];if(s.tg==='e'&&canT(u))B.wait({sk:B.sel,t:u});else if(s.tg==='e'&&u.side==='e'&&u.hp>0)flt(u,'Provocation !','info')}
});
document.addEventListener('click',e=>{if(e.target.id==='modal'&&$('#mbox').classList.contains('cxm'))$('#modal').classList.add('hide')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#mbox').classList.contains('cxm'))$('#modal').classList.add('hide');if(!B||!B.wait)return;if(['1','2','3'].includes(e.key)){const b=document.querySelector(`[data-sk="${+e.key-1}"]`);b&&!b.disabled&&b.click()}});
document.addEventListener('fullscreenchange',()=>{const b=document.getElementById('fs');if(b)b.textContent=document.fullscreenElement?'Quitter le plein écran':'Plein écran'});
$('#mute').textContent='Son : '+(muted?'coupé':'activé');$('#music').textContent='Musique : '+(musicOn?'oui':'non');
setInterval(()=>{if(S.day!==today()){daily();dotUpd();if(view==='daily')vDaily()}},60000);
