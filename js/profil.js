/* ---------- profil du commandant : nom, avatar, titre ---------- */
let prD=null;
const prClean=s=>String(s||'').replace(/[\u0000-\u001f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,18);
const prTitles=()=>ACH?ACH.filter(a=>a[5]&&(S.ach||{})[a[0]]===2):[];
function prOpen(){const sp=document.getElementById('setp');if(sp)sp.classList.add('hide');
 prD={name:S.name||'',av:S.avatar&&H[S.avatar]?S.avatar:((S.heroes[0]||{}).id||''),title:S.title||'',fam:'',msg:'',ok:0,busy:0};prDraw();
 const m=$('#modal');m.classList.remove('hide');m.classList.toggle('over',!!document.getElementById('home'))}
function prDraw(){const b=$('#mbox');if(!prD)return;const av=H[prD.av],tl=prTitles(),t=tl.find(a=>a[0]===prD.title),r=pRow();
 const own=[...new Set(S.heroes.map(h=>h.id))].filter(id=>H[id]).sort((x,y)=>RAR[H[y].rar].i-RAR[H[x].rar].i||H[x].n.localeCompare(H[y].n,'fr'));
 const fams=[...new Set(own.map(id=>H[id].fac))],list=prD.fam?own.filter(id=>H[id].fac===prD.fam):own;
 const gName=typeof G!=='undefined'&&G.st==='in'&&G.guild&&G.guild.name;
 const st=[[tx('Puissance'),fmt(r.pow)],[tx('Gloire'),fmt(r.glory)],[tx('Tour'),r.tower],[tx('Campagne'),r.camp],[tx('Héros'),r.heroes],[tx('Légendaires'),r.leg]];
 b.className='mbox prm';
 b.innerHTML=`<button class="xclose" data-closem="1" aria-label="${tx('Fermer')}">×</button>
 <div class="prhead" style="--fc:${av?FAMC[av.fac]:'var(--gold)'};--rc:${av?RAR[av.rar].c:'var(--gold)'}">
  <div class="prpic">${av?`<img src="${av.look.img}" alt="">`:''}</div>
  <div class="prid"><small>${tx('Profil du commandant')}</small><h2>${esc(prClean(prD.name)||tx('Commandant'))}</h2>${t?`<span class="tl">${esc(t[5])}</span>`:''}<p class="small muted">${gName?tx('Guilde ')+esc(gName):tx('Sans guilde')}${av?tx(' · Avatar : ')+esc(av.n):''}</p></div>
 </div>
 <div class="prst">${st.map(([k,v])=>`<div><b>${v}</b><small>${k}</small></div>`).join('')}</div>
 <h3 class="sect">${tx('Nom de commandant')}</h3>
 <div class="prname"><input id="prname" maxlength="18" autocomplete="off" spellcheck="false" placeholder="${tx('De 2 à 18 caractères')}" value="${esc(prD.name)}"><small id="prcnt">${prClean(prD.name).length}/18</small></div>
 <h3 class="sect">${tx('Avatar')} <span class="small muted">${tx('parmi tes héros')}</span></h3>
 ${fams.length>1?`<div class="pills prfam"><button data-prfam="" class="${prD.fam?'':'on'}">${tx('Tous')}</button>${fams.map(f=>`<button data-prfam="${f}" class="${prD.fam===f?'on':''}" style="--fc:${FAMC[f]}">${FAC[f]}</button>`).join('')}</div>`:''}
 <div class="prav">${list.map(id=>{const h=H[id];return `<button data-prav="${id}" class="${prD.av===id?'on':''}" style="--rc:${RAR[h.rar].c}" title="${esc(h.n)}"><img src="${h.look.img}" alt="" loading="lazy"><span>${esc(h.n)}</span></button>`}).join('')}</div>
 <h3 class="sect">${tx('Titre')}</h3>
 <div class="pills"><button data-prtitle="" class="${prD.title?'':'on'}">${tx('Aucun')}</button>${tl.map(a=>`<button data-prtitle="${a[0]}" class="${prD.title===a[0]?'on':''}">${esc(a[5])}</button>`).join('')}${tl.length?'':'<span class="small muted" style="align-self:center">Les succès à titre en débloquent.</span>'}</div>
 <p id="prmsg" class="small ${prD.ok?'prok':prD.msg?'prko':'muted'}">${prD.msg||tx('Ton nom, ton avatar et ton titre sont visibles dans le classement, l’arène et ta guilde.')}</p>
 <div class="row-btn prbtn"><button data-closem="1">${tx('Fermer')}</button><button class="prim" data-prsave="1" ${prD.busy?'disabled':''}>${prD.busy?'Enregistrement…':tx('Enregistrer')}</button></div>`}
async function prSave(){const n=prClean(prD.name);
 if(n.length<2){prD.msg=tx('Ton nom doit faire au moins 2 caractères.');prD.ok=0;return prDraw()}
 S.name=n;if(prD.av&&H[prD.av])S.avatar=prD.av;S.title=prD.title&&prTitles().some(a=>a[0]===prD.title)?prD.title:'';save();renderRes();
 if(typeof RK!=='undefined')Object.keys(RK).forEach(k=>delete RK[k]);
 prD.busy=1;prD.msg='';prDraw();const jobs=[];let on=0;
 if(CL.st==='on'){on=1;jobs.push(CL.busy?new Promise(r=>setTimeout(()=>clPush().then(r,r),2500)):clPush())}
 if(typeof G!=='undefined'&&G.st==='in'){on=1;const row={...gRow(),seen_at:new Date().toISOString()};
  jobs.push(NET.push(row).then(()=>{[G.me,...(G.members||[]).filter(m=>NET.uid&&m.user_id===NET.uid())].forEach(m=>{if(m){m.nick=row.nick;m.title=row.title}})}))}
 const res=await Promise.allSettled(jobs),bad=res.some(x=>x.status==='rejected')||(CL.st==='on'&&CL.err);
 if(!prD)return;prD.busy=0;prD.ok=!bad;
 prD.msg=!on?tx('Enregistré sur cet appareil. Le classement, l’arène et ta guilde le verront à la prochaine connexion en ligne.'):bad?tx('Enregistré sur cet appareil, mais le serveur n’a pas répondu. Nouvel essai à la prochaine synchronisation.'):tx('Profil mis à jour dans le classement, l’arène et ta guilde.');
 if(bad)clSoon();try{play('heal')}catch(e){}
 if(!$('#modal').classList.contains('hide'))prDraw();
 if(view==='hub')vHub();else if(view==='rank')rkLoad(rkTab,true);else if(view==='guild')vGuild()}
document.addEventListener('click',e=>{const t=e.target.closest('button,[data-prof]');if(!t)return;const d=t.dataset;
 if(t.id==='profb'||d.prof){e.stopPropagation();return prOpen()}
 if(!prD||!t.closest('.prm'))return;
 if(d.prav){prD.av=d.prav;return prDraw()}
 if(d.prfam!==undefined){prD.fam=d.prfam;return prDraw()}
 if(d.prtitle!==undefined){prD.title=d.prtitle;return prDraw()}
 if(d.prsave&&!prD.busy)return prSave()});
document.addEventListener('input',e=>{if(e.target.id!=='prname'||!prD)return;prD.name=e.target.value;prD.msg='';prD.ok=0;
 const c=document.getElementById('prcnt');if(c)c.textContent=prClean(prD.name).length+'/18';const h=document.querySelector('.prid h2');if(h)h.textContent=prClean(prD.name)||tx('Commandant')});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='prname'&&prD&&!prD.busy)prSave()});
