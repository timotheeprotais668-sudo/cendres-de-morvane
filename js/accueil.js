/* ---------- accueil et sauvegarde ---------- */
const expCode=()=>'CDM1.'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));
function impCode(c){try{c=(c||'').trim();if(!c.startsWith('CDM1.'))return false;const o=JSON.parse(decodeURIComponent(escape(atob(c.slice(5)))));if(!o||!Array.isArray(o.heroes)||!o.heroes.length)return false;localStorage.setItem(KEY,JSON.stringify(o));return true}catch(e){return false}}
function saveBox(){$('#mbox').className='mbox svbox';$('#mbox').innerHTML=`<button class="xclose" data-closem="1" aria-label="Fermer">×</button><h2 style="font-size:24px">Sauvegarde</h2>
 <p class="muted small">Ta progression est enregistrée dans ce navigateur. Copie ce code et garde-le (notes, mail à toi-même) pour la retrouver sur un autre appareil ou après avoir vidé le cache.</p>
 <textarea id="svout" readonly>${expCode()}</textarea><div class="row-btn"><button class="prim" data-svcopy="1">Copier le code</button><button data-svdl="1">Télécharger le fichier</button></div>
 <h3 class="sect" style="margin-top:18px">Importer</h3><p class="muted small">Colle un code de sauvegarde. Attention, il remplace la progression actuelle.</p>
 <textarea id="svin" placeholder="CDM1...."></textarea><div class="row-btn"><button data-svimp="1">Importer</button><span id="svmsg" class="small"></span></div>`;$('#modal').classList.remove('hide');$('#modal').classList.add('over')}
function showHome(){if(document.getElementById('home'))return;const d=document.createElement('div');d.id='home';d.style.backgroundImage='url("img/bg1.jpg")';
 const lv=S.heroes.length?Math.max(...S.heroes.map(h=>h.lvl)):1,started=S.prog>0||S.heroes.length>3;
 d.innerHTML=`<div class="hb"><h1>Les Cendres de<span>Morvane</span></h1><div class="sub">Un RPG au tour par tour</div>
 <input id="hname" maxlength="18" placeholder="Ton nom de commandant" value="${(S.name||'').replace(/"/g,'&quot;')}">
 <button class="prim" data-hgo="1">${started?'Continuer':'Commencer l’aventure'}</button>
 ${started?`<div class="meta">${S.heroes.length} héros · niveau max ${lv} · campagne ${pg(0)}/${STG.length}</div>`:''}
 ${S.off&&S.off.om?`<div class="panel" style="text-align:left"><b style="color:var(--gold)">Pendant ton absence</b> <span class="small muted">(${S.off.h>=1?Math.floor(S.off.h)+' h':Math.round(S.off.h*60)+' min'}, 12 h max)</span><br><span class="small">Ton équipe a récolté ${fmt(S.off.om)} ombres et ${fmt(S.off.xp)} XP par héros.</span><button class="prim" data-hoff="1" style="width:100%;margin-top:8px">Récupérer</button></div>`:''}
 <button data-hsave="1">Sauvegarde</button></div>`;document.body.appendChild(d);try{musicMood('camp')}catch(e){}}
const AVC=['thorvane','ysolde','aldric','seraphine'],NARR={thorvane:1,ysolde:1,aldric:1,seraphine:1};let avSel=null;
function showAvatar(){let d=document.getElementById('avpick');if(d)d.remove();d=document.createElement('div');d.id='avpick';d.style.backgroundImage='url("img/bg1.jpg")';
 d.innerHTML=`<div class="avb"><h2>Choisis ton avatar</h2><p class="lore">C’est toi qui raconteras cette histoire. Ton éclat sanglant fera venir le héros choisi dans ton équipe.</p><div class="avg">${AVC.map(id=>{const b=H[id];return `<button class="avc ${avSel===id?'on':''}" data-av="${id}" style="--fc:${FAMC[b.fac]};--rc:${RAR[b.rar].c}"><img src="${b.look.img}" alt=""><b>${b.n}</b><small>${b.role} · ${FAC[b.fac]}</small><span>${LORE[id]?LORE[id][0]:''}</span></button>`}).join('')}</div>
 <button class="prim" data-avgo="1" ${avSel?'':'disabled'} style="padding:13px 26px;font-size:16px">${avSel?'Briser l’éclat sanglant pour '+H[avSel].n.split(' ')[0]:'Choisis un héros'}</button></div>`;document.body.appendChild(d)}
function pickAvatar(){if(!avSel)return;const id=avSel;S.avatar=id;if(!S.heroes.some(h=>h.id===id)){S.sa=Math.max(0,(S.sa||0)-1);const h=addHero(id);h.asc=0;S.team=[h.uid,...S.team.filter(u=>u!==h.uid)].slice(0,4)}else{const h=S.heroes.find(x=>x.id===id);if(!S.team.includes(h.uid))S.team=[h.uid,...S.team].slice(0,4)}save();renderRes();const d=document.getElementById('avpick');if(d)d.remove();try{play('summon')}catch(e){}toast(`${H[id].n} rejoint ton équipe`);go('hub')}
function leaveHome(){const iN=document.getElementById('hname');if(iN){S.name=iN.value.trim().slice(0,18);save()}if(!S.avatar){const h=document.getElementById('home');if(h)h.remove();renderRes();return showAvatar()}const i=document.getElementById('hname');if(i){S.name=i.value.trim().slice(0,18);save()}const h=document.getElementById('home');if(h)h.remove();renderRes();go(view&&view!=='combat'?view:'camp')}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.hoff&&S.off){const L=[];S.om+=S.off.om;giveXp(S.off.xp,L);S.off=null;save();renderRes();play('heal');toast('Récolte récupérée'+(L.length?' · '+L.join(', '):''));t.closest('.panel').remove()}
 if(d.hgo)leaveHome();if(d.av){avSel=d.av;showAvatar()}if(d.avgo)pickAvatar();if(d.hsave)saveBox();if(t.id==='menu'){if(B){B.dead=1;B=null}showHome()}
 if(d.svcopy){const ta=$('#svout');ta.select();(navigator.clipboard?navigator.clipboard.writeText(ta.value):Promise.reject()).then(()=>t.textContent='Copié ✓',()=>{document.execCommand('copy');t.textContent='Copié ✓'})}
 if(d.svdl){const fn='cendres-de-morvane-'+new Date().toISOString().slice(0,10)+'.txt',data=expCode();const blob=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/plain'}));a.download=fn;a.click()};
  if(window.claude&&window.claude.use)window.claude.use('downloads').then(dl=>dl?dl.save({filename:fn,data}):blob()).catch(()=>{});else blob()}
 if(d.svimp){const ok=impCode($('#svin').value);const m=$('#svmsg');if(ok){m.textContent='Importé, rechargement…';m.style.color='var(--verd)';setTimeout(()=>location.reload(),600)}else{m.textContent='Code invalide.';m.style.color='var(--blood)'}}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='hname')leaveHome()});
document.addEventListener('input',e=>{if(e.target.id==='rq'){rosterQ=e.target.value;const pos=e.target.selectionStart;vHeros();const n=document.getElementById('rq');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}}});
