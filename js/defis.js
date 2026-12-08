function vDaily(){setBg('img/bg3.jpg');daily();if(!arenaOpp)genArena();const ld=S.login.streak;
 const qs=S.q.map((q,k)=>{const d=QP.find(x=>x.id===q.id),v=Math.min(d.g,S.dstat[q.id]||0),ok=v>=d.g;return `<div class="dfp ${q.c?'got':ok?'ok':''}"><b>${d.n}</b><span class="dfv">${v} / ${d.g}</span><div class="xp"><i style="width:${v/d.g*100}%"></i></div><small>${rwTxt(d.r)}</small><button class="${ok&&!q.c?'prim':''}" data-claimq="${k}" ${q.c||!ok?'disabled':''}>${q.c?tx('Récupéré'):ok?tx('Récupérer'):tx('En cours')}</button>${q.c?'<img class="dfs" src="img/df_sceau.webp" alt="">':''}</div>`}).join('');
 const all=S.q.length&&S.q.every(q=>q.c);
 
 $('#view').innerHTML=trTabs('daily')+`<h2 style="font-size:clamp(24px,3vw,32px)">${tx('Chaque jour')}</h2><p class="muted" style="margin:6px 0 0">${tx('Trois quêtes chaque jour, la quête de la semaine et la famille de la semaine. La Crypte et l’arène sont dans la Fosse aux serments.')}</p>
 <div class="dgrid">

 <section class="panel wide dfb"><div class="dfh"><div><h3>${tx('Contrats du jour')}</h3><p class="muted small" style="margin:0">${tx('Trois contrats affichés chaque matin à la taverne. Remplis-les tous pour ouvrir le coffre.')}</p></div><div class="dfc ${S.qall?'got':all?'ok':''}"><img src="img/log_coffre_${S.qall||all?'on':'off'}.webp" alt=""><div><b>${S.q.filter(q=>q.c).length} ${tx('/ 3 contrats')}</b><small>${tx('3 gemmes et 300 ombres')}</small><button data-claimall="1" ${!all||S.qall?'disabled':''}>${S.qall?tx('Récupéré'):tx('Ouvrir')}</button></div></div></div>
 <div class="dfboard">${qs}</div></section>

 ${wsaPanel()}
 ${fwPanel()}

 </div>`}
function clanPanel(){const id=clanId(),e=EN[id],mx=CTI[CTI.length-1].d,pos=v=>Math.min(100,Math.sqrt(v/mx)*100);
 return `<section class="panel wide clan"><img class="clanimg" src="${e.look.img}" alt=""><div class="clanbody"><h3>${tx('Boss de clan de la semaine')}</h3><p class="lore" style="margin:0"><b style="color:var(--blood)">${e.n.split(',')[0]} ${tx('l’Ancien')}</b> ${tx('s’est réveillé sous Morvane. Il ne peut pas mourir, mais chaque coup l’affaiblit. Infligez le plus de dégâts possible en 15 de ses tours, cumulez toute la semaine et ouvrez les coffres.')}</p>
 <p class="small muted" style="margin:6px 0 0">${tx('Essais du jour :')} <b style="color:var(--ink)">${S.ckeys}/3</b> ${tx('· meilleur combat')} ${fmt(S.clan.best||0)} ${tx('· recommence chaque lundi. Astuce : poison et baisse de DÉF font des merveilles.')}</p>
 <div class="ctrack"><div class="cfill" style="width:${pos(S.clan.dmg)}%"></div>${CTI.map((t,k)=>{const ok=S.clan.dmg>=t.d,got=S.clan.got.includes(k);return `<button class="chest ${ok?'ok':''} ${got?'got':''}" style="left:${pos(t.d)}%" data-ctier="${k}" ${ok&&!got?'':'disabled'} title="${fmt(t.d)} ${tx('dégâts :')} ${rwTxt(t.r)}"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 10h18v10H3z" fill="${got?'#3a3236':ok?'#d6ae55':'#5a4a40'}"/><path d="M3 10a9 5 0 0 1 18 0" fill="${got?'#2a2428':ok?'#b88a3a':'#43372f'}"/><rect x="10.5" y="11" width="3" height="4" fill="#120c0e"/></svg><small>${t.d>=1e6?t.d/1e6+' M':t.d/1000+' k'}</small></button>`}).join('')}</div>
 <p class="small" style="margin:24px 0 10px">${tx('Semaine :')} <b>${fmt(S.clan.dmg)}</b> ${tx('dégâts')}</p>
 <button class="prim" data-clan="1" ${S.ckeys<1?'disabled':''}>${tx('Préparer le combat ·')} ${S.ckeys}${tx('/3 essais')}</button></div></section>`}
