/* ---------- guildes (Supabase) ---------- */
const SB_URL='https://fhntvgyavcegatblmddi.supabase.co',SB_KEY='sb_publishable_crq_7tI1Hm00zCtW5Zy6PQ_G9RuHrQY';// à remplir : Project URL et clé publishable (anon) de Supabase
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GP={win:1,boss:3,dun:2,arena:2,clan:3,tower:2},GQT=[{p:60,r:{om:600}},{p:180,r:{gem:10}},{p:400,r:{gem:25}}],GIFT=150;
const G={st:'idle',err:'',list:null,me:null,guild:null,members:[],chat:[],gifts:[],sentToday:0,tab:'chat',busy:false};
function sbImpl(){let sb=null,uid=null,subs=[];
 const load=()=>new Promise((ok,ko)=>{if(window.supabase)return ok();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';s.onload=ok;s.onerror=()=>ko(new Error('script'));document.head.appendChild(s)});
 const chk=r=>{if(r.error)throw r.error;return r.data};
 return {
  init(){return this._ip||(this._ip=this._init().catch(e=>{this._ip=null;throw e}))},
  async _init(){if(!SB_URL||!SB_KEY)throw new Error('config');await load();sb=window.supabase.createClient(SB_URL,SB_KEY);let {data}=await sb.auth.getSession();if(!data.session){const r=await sb.auth.signInAnonymously();if(r.error)throw r.error;data=r.data}uid=(data.session||data).user.id;return uid},
  uid:()=>uid,
  async saveGet(){return chk(await sb.from('saves').select('code,data,updated_at').eq('user_id',uid).maybeSingle())},
  async savePut(code,data){return chk(await sb.from('saves').upsert({user_id:uid,code,data,updated_at:new Date().toISOString()},{onConflict:'user_id'}))},
  async restore(code){return chk(await sb.rpc('restore_save',{p_code:code}))},
  async playerPut(row){return chk(await sb.from('players').upsert({user_id:uid,...row,updated_at:new Date().toISOString()},{onConflict:'user_id'}))},
  async top(col,flt){let q=sb.from('players').select('user_id,nick,title,av,pow,glory,tower,camp,crypt,clan_dmg,clan_week,heroes,leg');if(flt)q=q.eq(flt[0],flt[1]);return chk(await q.order(col,{ascending:false}).limit(100))},
  async rankOf(col,v,flt){let q=sb.from('players').select('user_id',{count:'exact',head:true}).gt(col,v);if(flt)q=q.eq(flt[0],flt[1]);const r=await q;if(r.error)throw r.error;return (r.count||0)+1},
  async checkout(item){const {data,error}=await sb.functions.invoke('checkout',{body:{item}});if(error){let m='';try{m=(await error.context.json()).error}catch(e){}const er=new Error(m||error.message);er.status=error.context&&error.context.status;throw er}return data},
  async purchases(){return chk(await sb.from('purchases').select('id,item').eq('user_id',uid).eq('claimed',false))},
  async claim(id){return chk(await sb.rpc('claim_purchase',{p_id:id}))},
  async opps(g){return chk(await sb.from('players').select('user_id,nick,title,av,glory,pow,team').neq('user_id',uid).not('team','is',null).gte('glory',Math.max(0,g-250)).lte('glory',g+350).order('updated_at',{ascending:false}).limit(40))},
  async guildTop(w){return chk(await sb.rpc('guild_top',{w}))},
  async me(){return chk(await sb.from('members').select('*').eq('user_id',uid).maybeSingle())},
  async list(q){let r=sb.from('guilds').select('*,members(count)');if(q)r=r.ilike('name','%'+q.replace(/[%_]/g,'')+'%');return chk(await r.order('xp',{ascending:false}).order('created_at',{ascending:false}).limit(50)).map(g=>({...g,n:(g.members&&g.members[0]&&g.members[0].count)||0}))},
  async guild(id){return chk(await sb.from('guilds').select('*').eq('id',id).single())},
  async members(id){return chk(await sb.from('members').select('*').eq('guild_id',id).order('pts',{ascending:false}))},
  async chat(id){return chk(await sb.from('chat').select('*').eq('guild_id',id).order('id',{ascending:false}).limit(60)).reverse()},
  async gifts(){return chk(await sb.from('gifts').select('*').eq('to_user',uid).eq('claimed',false))},
  async sentToday(){return chk(await sb.from('gifts').select('id,to_user').eq('from_user',uid).eq('day',new Date().toISOString().slice(0,10)))},
  async create(name,motto,row,banner){let g;const ins=async o=>chk(await sb.from('guilds').insert(o).select().single());try{g=await ins(banner?{name,motto,banner}:{name,motto})}catch(e){if(banner&&/banner/i.test((e&&e.message)||''))g=await ins({name,motto});else throw e}try{await this.join(g.id,row)}catch(e){await sb.from('guilds').delete().eq('id',g.id);throw e}return g},
  async join(gid,row){return chk(await sb.from('members').insert({guild_id:gid,...row}).select().single())},
  async leave(){return chk(await sb.from('members').delete().eq('user_id',uid))},
  async kick(u){return chk(await sb.from('members').delete().eq('user_id',u))},
  async banner(gid,b){return chk(await sb.from('guilds').update({banner:b}).eq('id',gid))},
  async transfer(gid,u){return chk(await sb.from('guilds').update({owner:u}).eq('id',gid))},
  async delGuild(gid){return chk(await sb.from('guilds').delete().eq('id',gid))},
  async push(row){return chk(await sb.from('members').update(row).eq('user_id',uid))},
  async send(gid,nick,body){return chk(await sb.from('chat').insert({guild_id:gid,nick,body}))},
  async gift(gid,nick,to){return chk(await sb.from('gifts').insert({guild_id:gid,from_nick:nick,to_user:to}))},
  async claim(id){return chk(await sb.from('gifts').update({claimed:true}).eq('id',id).eq('claimed',false).select())},
  async hits(gid,l){return chk(await sb.from('guild_hits').select('user_id,nick,dmg').eq('guild_id',gid).eq('boss_lvl',l).limit(500))},
  async myHits(){return chk(await sb.from('guild_hits').select('id',{count:'exact',head:false}).eq('user_id',uid).eq('day',new Date().toISOString().slice(0,10))).length},
  async bossHit(d){return chk(await sb.rpc('guild_boss_hit',{p_dmg:Math.round(d)}))},
  async donate(om,gem){return chk(await sb.rpc('guild_donate',{p_om:om,p_gem:gem}))},
  async dons(){return chk(await sb.from('guild_dons').select('om,gem').eq('user_id',uid).eq('day',new Date().toISOString().slice(0,10)).maybeSingle())},
  async setRank(u,r){return chk(await sb.rpc('guild_set_rank',{u,r}))},
  async edit(m,o,l){return chk(await sb.rpc('guild_edit',{p_motto:m,p_open:o,p_min:l}))},
  async reqs(gid){return chk(await sb.from('guild_reqs').select('*').eq('guild_id',gid).order('created_at'))},
  async myReq(){return chk(await sb.from('guild_reqs').select('guild_id,created_at,guilds(name)').eq('user_id',uid).maybeSingle())},
  async ask(gid,row){await sb.from('guild_reqs').delete().eq('user_id',uid);const {nick,title,lvl,pow}=row;return chk(await sb.from('guild_reqs').insert({guild_id:gid,nick,title,lvl,pow}))},
  async unask(u){return chk(await sb.from('guild_reqs').delete().eq('user_id',u||uid))},
  async accept(u){return chk(await sb.rpc('guild_accept',{u}))},
  async myWeek(w){return chk(await sb.from('guild_week').select('guild_id,pts').eq('user_id',uid).eq('week',w).maybeSingle())},
  watch(gid,h){subs.forEach(c=>sb.removeChannel(c));subs=[];if(!gid)return;
   subs.push(sb.channel('g-'+gid).on('postgres_changes',{event:'INSERT',schema:'public',table:'chat',filter:'guild_id=eq.'+gid},p=>h.chat(p.new)).on('postgres_changes',{event:'*',schema:'public',table:'members',filter:'guild_id=eq.'+gid},()=>h.members()).on('postgres_changes',{event:'INSERT',schema:'public',table:'gifts',filter:'to_user=eq.'+uid},()=>h.gifts()).on('postgres_changes',{event:'UPDATE',schema:'public',table:'guilds',filter:'id=eq.'+gid},p=>h.guild(p.new)).on('postgres_changes',{event:'*',schema:'public',table:'guild_reqs',filter:'guild_id=eq.'+gid},()=>h.reqs()).subscribe())}}}
const NET=window.__NET_MOCK||sbImpl();
/* ---------- règles de guilde v2 (mêmes valeurs que supabase/guildes-v2.sql) ---------- */
const GLX=[0,1000,2500,5000,9000,15000,24000,36000,52000,75000],gLvl=x=>GLX.filter(t=>t<=(+x||0)).length;
const gBon=l=>({cap:20+(l>=3?5:0)+(l>=7?5:0),gifts:3+(l>=5?1:0)+(l>=9?1:0),tries:2+(l>=4?1:0),om:2*(l-1)});
const GPERK=[[2,tx('+2 % d’ombres en campagne à chaque niveau')],[3,tx('+5 places')],[4,'3 attaques du boss par jour'],[5,'4 cadeaux par jour'],[7,tx('+5 places')],[9,'5 cadeaux par jour'],[10,tx('+18 % d’ombres en campagne')]];
const gbId=l=>CLB[(l-1)%CLB.length],gbHp=l=>Math.round(1500000*Math.pow(1.45,l-1)),gbName=l=>EN[gbId(l)].n.split(',')[0]+tx(' le Fléau');
const GBN=[tx('Couronne brisée'),tx('Faille ardente'),tx('Gibet et lanterne'),tx('Corbeaux et épée'),tx('Cloche fêlée'),tx('Clé et pelle'),tx('Tour enchaînée'),tx('Sablier'),tx('Heaume'),tx('Forteresse')];
const gbi=b=>`img/etd_${Math.min(10,Math.max(1,+b||1))}.webp`,gbPick=sel=>`<div class="gbpick">${GBN.map((n,k)=>`<button type="button" class="gbp ${sel===k+1?'on':''}" data-gbn="${k+1}" title="${n}"><img src="${gbi(k+1)}" alt="${n}"></button>`).join('')}</div>`;
const SEAL='<img class="rwi" src="img/df_sceau.webp" alt="">',RWCOF='<img class="rwi" src="img/r_coffre.webp" alt="">';
const GSH=[['te',tx('1 éclat terne'),120,2,{te:1}],['ess','15 essences',80,3,{ess:15}],['en','40 braises',60,3,null],['gem','5 gemmes',150,2,{gem:5}],['it',tx('Objet épique ou mieux'),250,1,null],['sa',tx('1 éclat sanglant'),600,1,{sa:1}]];
const gStaff=()=>!!(G.guild&&(G.guild.owner===NET.uid()||(G.me&&G.me.rank==='officier')));
const gPrevWk=()=>{const d=new Date(wk()+'T00:00');d.setDate(d.getDate()-7);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const gWkRw=r=>r===1?{gem:50,sa:1}:r<=3?{gem:30,te:2}:r<=10?{gem:15,te:1}:r<=50?{om:1500,ess:10}:{om:800};
function gbS(){S.gb=S.gb||{hit:[],got:[]};const t=new Date().toISOString().slice(0,10);if(!S.gbt||S.gbt.d!==t)S.gbt={d:t,n:0};return S.gb}
function gsh(){if(!S.gsh||S.gsh.week!==wk())S.gsh={week:wk(),b:{}};return S.gsh}
const gbLeft=()=>{gbS();return Math.max(0,gBon(gLvl(G.guild&&G.guild.xp)).tries-Math.max(S.gbt.n,G.hitsToday||0))};
const gbChests=()=>{const b=gbS(),cur=(G.guild&&G.guild.boss_lvl)||1;return b.hit.filter(l=>l<cur&&!b.got.includes(l))};
const gbChestRw=l=>({om:500+150*l,gem:Math.min(15,2+l),ess:5+l});
const rwLines=r=>Object.entries(r).map(([k,v])=>rwTxt({[k]:v}));
const gRow=()=>{const tm=S.heroes.filter(h=>S.team.includes(h.uid));const a=ACH&&S.title&&ACH.find(x=>x[0]===S.title);return {nick:(S.name||tx('Commandant')).slice(0,18),title:a?a[5]:'',lvl:Math.max(1,...S.heroes.map(h=>h.lvl)),pow:tm.reduce((s,h)=>s+power(h),0),week:wk(),pts:(S.gp&&S.gp.week===wk())?S.gp.pts:0}};
function gpAdd(k,n){if(!GP[k])return;if(!S.gp||S.gp.week!==wk())S.gp={week:wk(),pts:0};S.gp.pts+=GP[k]*(n||1);gPushSoon()}
let gPushT=null;function gPushSoon(){if(G.st!=='in')return;clearTimeout(gPushT);gPushT=setTimeout(()=>{NET.push({...gRow(),seen_at:new Date().toISOString()}).catch(()=>{})},4000)}
const gOpt=async(k,fn)=>{try{G[k]=await fn()}catch(e){console.warn('guilde',k,e)}};
async function gRefresh(){const id=G.me&&G.me.guild_id;if(!id)return;const [g,m,c,f,s]=await Promise.all([NET.guild(id),NET.members(id),NET.chat(id),NET.gifts(),NET.sentToday()]);Object.assign(G,{guild:g,members:m,chat:c,gifts:f,sent:s});G.me=m.find(x=>x.user_id===NET.uid())||G.me;
 G.v2=g.boss_lvl!==undefined;gbS();if(S.gb.gid!==id)S.gb={gid:id,hit:[],got:[]};S.glv=G.v2?gLvl(g.xp):0;save();
 if(G.v2)await Promise.all([gOpt('hits',()=>NET.hits(id,g.boss_lvl)),gOpt('hitsToday',()=>NET.myHits()),gOpt('don',()=>NET.dons()),gStaff()?gOpt('reqs',()=>NET.reqs(id)):null,gWeekCheck()])}
async function gWeekCheck(){const pw=gPrevWk();if(S.gwr===pw||(G.wrw&&G.wrw.week===pw))return;try{const row=await NET.myWeek(pw);if(!row||!row.pts){S.gwr=pw;save();return}const top=await NET.guildTop(pw),k=top.findIndex(x=>x.id===row.guild_id),r=k<0?99:k+1;G.wrw={week:pw,rank:r,name:k<0?tx('Ta guilde'):top[k].name,r:gWkRw(r)}}catch(e){console.warn('guilde semaine',e)}}
function gRedraw(pl){if(view!=='guild')return;const a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName)&&a.id!=='gmsg')return;if(pl.includes(gPlace||''))vGuild()}
async function gStart(){if(G.st==='loading')return;G.st='loading';G.err='';G.t=Date.now();try{await NET.init();G.me=await NET.me();if(G.me){G.st='in';await gRefresh();const gid=G.me.guild_id;
  NET.watch(gid,{chat:m=>{if(!G.chat.some(x=>x.id===m.id))G.chat.push(m);G.chat=G.chat.slice(-80);if(view==='guild')gChatDraw()},
   members:async()=>{G.members=await NET.members(gid);G.me=G.members.find(x=>x.user_id===NET.uid())||null;if(!G.me){G.st='out';S.glv=0;NET.watch(null);if(view==='guild')vGuild()}else gRedraw(['','conseil','comptoir'])},
   gifts:async()=>{G.gifts=await NET.gifts();gRedraw(['','comptoir'])},
   guild:async p=>{G.guild={...G.guild,...p};S.glv=gLvl(G.guild.xp);await gOpt('hits',()=>NET.hits(gid,G.guild.boss_lvl));gRedraw(['','gouffre','conseil'])},
   reqs:async()=>{if(gStaff()){await gOpt('reqs',()=>NET.reqs(gid));gRedraw(['','conseil'])}}});gPushSoon()}
 else{G.st='out';S.glv=0;G.list=await NET.list(G.q);await gOpt('req',()=>NET.myReq())}}catch(e){G.st='off';G.err=(e&&(e.message||e.msg||e.error_description||e.code))||String(e);console.error('guilde',e)}if(view==='guild')vGuild()}
const gWeekPts=()=>G.members.filter(m=>m.week===wk()).reduce((a,m)=>a+m.pts,0);
const gTime=d=>new Date(d).toLocaleTimeString(LANG==='en'?'en-GB':'fr-CH',{hour:'2-digit',minute:'2-digit'});
function gChatDraw(){const box=document.getElementById('gchat');if(!box)return;const me=NET.uid();box.innerHTML=G.chat.length?G.chat.map(m=>m.kind==='sys'?`<div class="gmsg sys"><span>${esc(m.body)}</span><small>${gTime(m.created_at)}</small></div>`:`<div class="gmsg ${m.user_id===me?'mine':''}"><b>${esc(m.nick)}</b><span>${esc(m.body)}</span><small>${gTime(m.created_at)}</small></div>`).join(''):'<p class="muted small">Aucun message. Dis bonjour à ta guilde.</p>';box.scrollTop=box.scrollHeight}
/* fenêtre de récompenses, même style que l’écran de victoire */
function gReward(head,sub,lines){const ic=l=>{const t=l.replace(/<[^>]+>/g,'');return /sceau/.test(t)?SEAL:/ombre/.test(t)?ICO.om:/essence/.test(t)?ICO.ess:/gemme/.test(t)?ICO.gem:/sanglant/.test(t)?ICO.sa:/éclat/i.test(t)?ICO.te:/braise/.test(t)?ICO.en:/objet|épique|légendaire/i.test(t)?'<img class="rwi" src="img/r_objet.webp" alt="">':RWCOF};
 $('#mbox').innerHTML=`<div class="vic-col"><div class="vic-rays"></div><div class="vic-main"><div class="vic-ban"><h2>${head}</h2></div><small class="vic-st">${sub}</small><div class="vic-body"><div class="vic-loot">${lines.map((l,k)=>`<div class="vl" style="animation-delay:${.4+k*.12}s"><span class="vli">${ic(l)}</span><span>${l}</span></div>`).join('')}</div></div><div class="row-btn"><button class="prim" data-closem="1">${tx('Continuer')}</button></div></div></div>`;
 $('#mbox').className='mbox win vic';try{play('win')}catch(e){}$('#modal').classList.remove('hide')}
/* ---------- boss de guilde commun ---------- */
function gbFoeLvl(l){const team=S.team.map(u=>S.heroes.find(h=>h.uid===u)).filter(Boolean),avg=team.length?team.reduce((a,h)=>a+h.lvl,0)/team.length:1;return Math.round(avg+5+(l-1)*2)}
function gbPanel(){const g=G.guild||{};if(!G.v2)return `<section class="panel wide"><h3>${tx('Boss de guilde')}</h3><p class="muted">${tx('Le boss commun arrive avec la prochaine mise à jour du serveur de Morvane.')}</p></section>`;
 const l=g.boss_lvl||1,e=EN[gbId(l)],hp=gbHp(l),dm=Math.min(hp,+g.boss_dmg||0),left=gbLeft(),tr=gBon(gLvl(g.xp)).tries,ch=gbChests(),agg={};
 (G.hits||[]).forEach(h=>{const a=agg[h.user_id]=agg[h.user_id]||{n:h.nick,d:0,k:0,me:h.user_id===NET.uid()};a.d+=+h.dmg;a.k++});const top=Object.values(agg).sort((a,b)=>b.d-a.d).slice(0,8);
 return `<section class="panel wide gboss"><img class="gbimg" src="${e.look.img}" alt=""><div class="gbbody"><small class="prk">${tx('Boss commun · niveau')} ${l}</small><h3>${gbName(l)}</h3>
 <p class="lore">${tx('Toute la guilde frappe le même monstre. Ses PV ne remontent pas : chaque attaque le rapproche de la chute. Quand il tombe, chaque participant gagne un coffre et un boss plus fort se lève.')}</p>
 <div class="gbhp"><i style="width:${(1-dm/hp)*100}%"></i><b>${fmt(hp-dm)} / ${fmt(hp)} PV</b></div>
 ${ch.length?`<div class="row-btn gbch">${ch.map(x=>`<button class="prim" data-gbchest="${x}">${RWCOF} ${tx('Coffre du boss niv.')} ${x}</button>`).join('')}</div>`:''}
 <div class="row-btn"><button class="prim" data-gbprep="1" ${left<1?'disabled':''}>${tx('Préparer l’attaque ·')} ${left}/${tr}</button></div>
 <p class="small muted">${left<1?tx('Plus d’attaque aujourd’hui, reviens demain.'):`${tx('Attaques restantes aujourd’hui :')} ${left}.`} ${tx('Chaque attaque compte aussi pour la quête de guilde.')}</p>
 <h4>${tx('Plus gros dégâts sur ce boss')}</h4>${top.length?`<ol class="gbtop">${top.map(a=>`<li class="${a.me?'me':''}"><b>${esc(a.n)}</b><span>${fmt(a.d)}</span><small>${a.k} ${tx('attaque')}${a.k>1?'s':''}</small></li>`).join('')}</ol>`:'<p class="muted small">Personne ne l’a encore frappé. Sois le premier.</p>'}</div></section>`}
function prepGBoss(){const g=G.guild;if(!g||!G.v2)return go('guild');const l=g.boss_lvl||1,id=gbId(l),e=EN[id],hp=gbHp(l),dm=Math.min(hp,+g.boss_dmg||0),left=gbLeft(),tr=gBon(gLvl(g.xp)).tries;gPlace='gouffre';
 prepOpen({kicker:`${tx('Guilde ·')} ${esc(g.name)} ${tx('· boss commun')}`,title:`${gbName(l)} ${tx('· niveau')} ${l}`,sub:tx('Tous les dégâts de ta guilde s’additionnent sur ses PV.'),bg:`img/cb_gouffre_${id}.jpg`,
  foes:[{img:e.look.img,n:gbName(l),lvl:gbFoeLvl(l),boss:true,tip:e.tip||''}],rule:`${tx('PV restants :')} <b>${fmt(hp-dm)}</b> / ${fmt(hp)} ${tx('· le combat dure 15 tours du boss')}`,
  rw:[[ICO.om,tx('Ombres selon tes dégâts')],[SEAL,tx('Sceaux de guilde')],[ICO.ess,tx('Essences')],[RWCOF,tx('Un coffre pour chaque participant s’il tombe')]],
  btn:tx('Attaquer'),cost:`${left}/${tr}`,lock:left<1?tx('Plus d’attaque aujourd’hui. Reviens demain.'):'',go:()=>startGBoss(),back:'guild'})}
function startGBoss(){const g=G.guild;if(!g||gbLeft()<1)return;const l=g.boss_lvl||1,id=gbId(l),base={...EN[id],n:gbName(l)};
 if(startFight({kind:'clan',gb:1,gbl:l,bgx:`img/cb_gouffre_${id}.jpg`,title:`${tx('Boss de guilde :')} ${base.n}`,sub:`${tx('Niveau')} ${l} ${tx('· 15 tours du boss. Tes dégâts s’ajoutent à ceux de ta guilde.')}`,bg:3,foes:[{base,lvl:gbFoeLvl(l),mod:{hp:1,atk:1.05+.04*(l-1),def:.85,spd:8,boss:1}}]})){
  const u=B.units.find(x=>x.side==='e');u.vhp=u.maxhp*25;u.maxhp=u.hp=2e7;u.anc=1;u.res+=40;u.ph=null;B.bt=0;gbS();S.gbt.n++;save();renderBattle()}}
/* appelé par finish() à la fin du combat : récompenses perso + envoi des dégâts au serveur */
function gbResult(c,dmg,lines){const om=Math.min(2500,150+Math.round(dmg/180)),sc=Math.min(60,10+Math.floor(dmg/25000)),es=Math.min(10,1+Math.floor(dmg/50000)),b=gbS();
 S.om+=om;S.ess+=es;S.gsc=(S.gsc||0)+sc;if(!b.hit.includes(c.gbl))b.hit.push(c.gbl);
 lines.push(`<b>${fmt(dmg)}</b> ${tx('dégâts au boss de guilde')}`,`${fmt(om)} ${tx('ombres')}`,`${sc} ${tx('sceaux de guilde')}`,`${es} ${tx('essences d’ascension')}`);
 NET.bossHit(dmg).then(r=>{G.hitsToday=(G.hitsToday||0)+1;if(r&&G.guild){Object.assign(G.guild,{boss_lvl:r.lvl,boss_dmg:r.dmg});if(r.killed)toast(tx('Le boss de guilde est tombé ! Ton coffre t’attend au Gouffre.'))}}).catch(e=>toast(tx('Dégâts non comptés pour la guilde : ')+((e&&e.message)||'serveur injoignable')));
 return `<button class="prim" data-go="guild" data-gpl="gouffre">${tx('Retour au Gouffre')}</button><button data-gbprep="1">${tx('Changer d’équipe')}</button>`}
let gPlace=null,guildImg=null;
const GPL=[['conseil',tx('Salle du conseil'),tx('Niveau, membres, quête'),23,42,'img/bg1.jpg'],['taverne',tx('La Taverne du Pendu'),tx('Chat de guilde'),77,44,'img/bg5.jpg'],['comptoir',tx('Le Comptoir'),tx('Cadeaux, trésor, boutique'),22,88,'img/bg3.jpg'],['gouffre',tx('Le Gouffre'),tx('Boss de guilde'),74,88,'img/bg4.jpg']];
(function(){const im=new Image();im.onload=()=>{guildImg='img/guilde.jpg';if(view==='guild'&&!gPlace)vGuild()};im.src='img/guilde.jpg'})();
function vGuild(){const V=$('#view');setBg(guildImg||'img/bg1.jpg');if(G.st==='idle'||(G.st==='out'&&!gPlace&&Date.now()-(G.t||0)>30000))gStart();const inG=!['idle','loading','off','out'].includes(G.st),g=G.guild||{},lv=gLvl(g.xp);
 if(!gPlace){let dq=false;if(inG){try{const wp=gWeekPts();S.gq=S.gq&&S.gq.week===wk()?S.gq:{week:wk(),got:[]};dq=GQT.some((t,k)=>wp>=t.p&&!S.gq.got.includes(k))}catch(e){}}
  const dots={conseil:inG&&(dq||!!G.wrw||(gStaff()&&(G.reqs||[]).length>0)),comptoir:inG&&(G.gifts||[]).length>0,gouffre:inG&&G.v2&&(gbChests().length>0||gbLeft()>0)},sub=inG?`${G.v2?`${tx('Niveau')} ${lv} · `:''}${esc(g.motto)||tx('Une guilde de Morvane.')} · ${G.members.length}/${gBon(lv).cap} ${tx('membres')}`:G.st==='out'?tx('Tu n’as pas encore de guilde. Entre dans la Salle du conseil pour en rejoindre une ou fonder la tienne.'):G.st==='off'?tx('Le serveur des guildes est injoignable pour l’instant. Le Gouffre reste ouvert.'):tx('Connexion à Morvane…');
  V.innerHTML=guildImg?`<div class="hub img ghub" style="background-image:url('${guildImg}')"><div class="hubfog"></div><div class="ghtitle"><h2>${inG?esc(g.name):tx('Quartier des guildes')}</h2><p>${sub}</p></div>${GPL.map(([v,n,sb,x,y])=>`<button class="hspot" data-gp="${v}" style="left:${x}%;top:${y}%">${dots[v]?'<i class="hdot"></i>':''}<span class="hlab"><b>${n}</b><small>${sb}</small></span></button>`).join('')}<button class="hnext hprev" data-v="hub"><i>‹</i><small>${tx('Retour à la')}</small><b>${tx('Carte de Morvane')}</b></button></div>`
   :`<div class="cxhead"><div><h2 style="font-size:clamp(28px,4vw,44px)">${inG?esc(g.name):tx('Quartier des guildes')}</h2><p class="lore" style="margin:6px 0 0">${sub}</p></div></div><div class="gtiles">${GPL.map(([v,n,sb,x,y,img])=>`<button class="gtile" data-gp="${v}" style="background-image:url('${img}')">${dots[v]?'<i class="gdot"></i>':''}<span class="gtl"><b>${n}</b><small>${sb}</small></span></button>`).join('')}</div>`;return}
 const P=GPL.find(p=>p[0]===gPlace),back=`<div class="hbar gbar"><button data-gp="">‹ ${inG?esc(g.name):tx('Quartier des guildes')}</button><b class="gpt">${P[1]}</b></div>`;
 if(gPlace==='gouffre'){V.innerHTML=back+`<div class="dgrid gdg">${inG?gbPanel():''}${clanPanel().replace('Boss de clan de la semaine',tx('Boss de clan de la semaine · en solo'))}</div>`;return}
 if(!inG){gOld();V.innerHTML=back+V.innerHTML;return}
 const me=NET.uid(),chief=g.owner===me,staff=gStaff(),B2=gBon(lv),wp=gWeekPts(),sent=(G.sent||[]),left=B2.gifts-sent.length;S.gq=S.gq&&S.gq.week===wk()?S.gq:{week:wk(),got:[]};
 const head=`<div class="cxhead"><div><h2 style="font-size:clamp(26px,3.4vw,38px)">${P[1]}</h2><p class="lore" style="margin:6px 0 0">${esc(g.name)}${G.v2?` ${tx('· niveau')} ${lv}`:''} · ${G.members.length}/${B2.cap} ${tx('membres')}</p></div>${gPlace==='conseil'?`<div class="row-btn"><button data-grk="1">${tx('Classement des guildes')}</button>${staff&&G.v2?'<button data-gset="1">Réglages</button>':''}<button data-gleave="1" class="dng">${G.leaveArm?tx('Confirmer le départ'):tx('Quitter la guilde')}</button></div>`:''}</div>`;
 const rk=m=>m.user_id===g.owner?' <span class="tl">Chef</span>':m.rank==='officier'?' <span class="tl goff">Officier</span>':'';
 const mem=(gift,adm)=>G.members.map(m=>{const own=m.user_id===g.owner,canKick=adm&&(chief||(staff&&m.rank!=='officier'&&!own));return `<div class="opp"><div><b>${esc(m.nick)}</b>${rk(m)}${m.title?` <span class="muted small">${esc(m.title)}</span>`:''}<br><span class="muted small">${tx('Niv.')} ${m.lvl} ${tx('· puissance')} ${fmt(m.pow)} · ${m.week===wk()?m.pts:0} ${tx('pts')}${G.v2&&m.don?` · ${fmt(m.don)} ${tx('XP apportés')}`:''}</span></div><div class="row-btn">${m.user_id!==me?`${gift?`<button data-ggift="${esc(m.user_id)}" ${left<1||sent.some(x=>x.to_user===m.user_id)?'disabled':''}>${tx('Cadeau')}</button>`:''}${adm&&chief&&G.v2&&!own?`<button data-grank="${esc(m.user_id)}|${m.rank==='officier'?'membre':'officier'}" class="mini-b">${m.rank==='officier'?tx('Rétrograder'):tx('Officier')}</button>`:''}${canKick?`<button data-gkick="${esc(m.user_id)}" class="mini-b">${tx('Exclure')}</button>`:''}`:''}</div></div>`}).join('');
 let body='';
 if(gPlace==='conseil'){const x=+g.xp||0,lo=GLX[lv-1],hi=GLX[lv],pc=hi?Math.min(1,(x-lo)/(hi-lo)):1,R=52,C=2*Math.PI*R,qm=GQT[GQT.length-1].p,qp=v=>Math.min(100,v/qm*100);
  body=`<div class="dgrid gdg">${G.v2?`<section class="panel wide glv2"><img class="gban" src="${gbi(g.banner)}" alt="${tx('Étendard de la guilde')}"><div class="gmed"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="${R}" class="gmbg"/><circle cx="60" cy="60" r="${R}" class="gmfg" stroke-dasharray="${(C*pc).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"/></svg><img src="img/df_sceau.webp" alt=""><b>${lv}</b></div>
   <div class="glvb"><small class="prk">${tx('Niveau de guilde')}</small><h3>${esc(g.name)}</h3><div class="gxp"><i style="width:${pc*100}%"></i></div><p class="small muted">${hi?`${fmt(x-lo)} / ${fmt(hi-lo)} ${tx('XP pour le niveau')} ${lv+1}`:tx('Niveau maximum atteint')}${tx('. L’XP vient des dons au Comptoir et des attaques du boss au Gouffre.')}</p>
   <div class="gchips"><span><b>+${B2.om} %</b> ${tx('ombres en campagne')}</span><span><b>${B2.cap}</b> ${tx('places')}</span><span><b>${B2.gifts}</b> ${tx('cadeaux par jour')}</span><span><b>${B2.tries}</b> ${tx('attaques du boss')}</span></div></div>
   <div class="gtl2">${GPERK.map(([n,t])=>`<div class="${lv>=n?'on':''}"><i>${n}</i><small>${t}</small></div>`).join('')}</div></section>`:''}
   ${G.wrw?`<section class="panel gwr"><h3>${tx('Classement de la semaine passée')}</h3><p>${esc(G.wrw.name)} ${tx('a terminé')} <b>${G.wrw.rank>50?tx('au-delà de la 50e place'):G.wrw.rank+(G.wrw.rank===1?'re':'e')+' place'}</b>.</p><button class="prim" data-gwr="1">${tx('Récupérer ·')} ${rwTxt(G.wrw.r)}</button></section>`:''}
   <section class="panel wide gq"><div class="gqh"><h3>${tx('Quête de guilde de la semaine')}</h3><span>${tx('Tes points :')} <b>${(S.gp&&S.gp.week===wk())?S.gp.pts:0}</b> ${tx('· guilde :')} <b>${fmt(wp)}</b></span></div>
    <p class="gqt">${tx('Chaque victoire rapporte des points à toute la guilde : combat 1, Crypte 2, arène 2, Tour 2, boss 3, boss de clan ou de guilde 3. Le total classe aussi ta guilde, avec des récompenses chaque lundi.')}</p>
    <div class="gqtr"><div class="gqln"><i style="width:${qp(wp)}%"></i></div>${GQT.map((t,k)=>{const ok=wp>=t.p,got=S.gq.got.includes(k);return `<button class="gqc ${ok?'ok':''} ${got?'got':''}" style="left:${qp(t.p)}%" data-gq="${k}" ${ok&&!got?'':'disabled'}><img src="img/r_coffre.webp" alt=""><b>${t.p} ${tx('pts')}</b><small>${got?tx('Récupéré'):rwTxt(t.r)}</small></button>`}).join('')}</div></section>
   ${staff&&(G.reqs||[]).length?`<section class="panel gwr"><h3>${tx('Demandes pour rejoindre')}</h3>${G.reqs.map(q=>`<div class="opp"><div><b>${esc(q.nick)}</b>${q.title?` <span class="muted small">${esc(q.title)}</span>`:''}<br><span class="muted small">${tx('Niv.')} ${q.lvl} ${tx('· puissance')} ${fmt(q.pow)}</span></div><div class="row-btn"><button class="prim" data-gacc="${esc(q.user_id)}">${tx('Accepter')}</button><button class="mini-b" data-gref="${esc(q.user_id)}">${tx('Refuser')}</button></div></div>`).join('')}</section>`:''}
   <section class="panel wide"><h3>${tx('Membres')}</h3>${mem(false,true)}</section></div>`}
 if(gPlace==='taverne')body=`<section class="panel" style="margin-top:12px"><h3>${tx('Chat')}</h3><div id="gchat" class="gchat"></div><div class="gsend"><input id="gmsg" maxlength="300" placeholder="${tx('Écris à ta guilde…')}" class="ginp"><button class="prim" data-gsend="1">${tx('Envoyer')}</button></div><p class="small muted" style="margin:4px 0 0">${tx('Sois respectueux. Le chef et les officiers peuvent exclure un membre.')}</p></section>`;
 if(gPlace==='comptoir'){const dn=G.don||{om:0,gem:0},omL=2000-(dn.om||0),gmL=10-(dn.gem||0),b=gsh(),sic={te:ICO.te,ess:ICO.ess,en:ICO.en,gem:ICO.gem,it:'<img class="rwi" src="img/r_objet.webp" alt="">',sa:ICO.sa},tc={te:'#9fb4c8',ess:'#5aa8e8',en:'#ff8a2a',gem:'#3ecf8e',it:'#b06ae8',sa:'#e0455e'};
  body=`<div class="gbank"><div class="gbal">${SEAL}<div><small>${tx('Tes sceaux de guilde')}</small><b>${fmt(S.gsc||0)}</b></div></div><p>${tx('Les sceaux se gagnent en versant au trésor, en frappant le boss de guilde et en ouvrant ses coffres. Ils se dépensent ici.')}</p></div>
  <div class="dgrid gdg">${G.v2?`<section class="panel wide gtre"><div class="gqh"><h3>${tx('Trésor de guilde')}</h3><span>${tx('Aujourd’hui :')} <b>${fmt(dn.om||0)}</b> ${tx('/ 2 000 ombres ·')} <b>${dn.gem||0}</b> ${tx('/ 10 gemmes')}</span></div><p class="gqt">${tx('Chaque don fait monter ta guilde de niveau et te rapporte des sceaux.')}</p>
   <div class="gdon2">${[[500,0],[2000,0],[0,5]].map(([o,e])=>{const dis=o>omL||e>gmL||S.om<o||(S.gem||0)<e;return `<button class="gdc ${e?'gm':''}" data-gdon="${o}|${e}" ${dis?'disabled':''}><span class="gdi">${o?ICO.om:ICO.gem}</span><b>${o?fmt(o)+' ombres':e+' gemmes'}</b><small>+${fmt(o/20+e*10)} ${tx('XP de guilde')}</small><em>${SEAL} +${fmt(o/20+e*5)} ${tx('sceaux')}</em></button>`}).join('')}</div></section>
   <section class="panel wide"><div class="gqh"><h3>${tx('Boutique de guilde')}</h3><span>${tx('Les stocks reviennent chaque lundi')}</span></div><div class="gshop2">${GSH.map(([k,n,c,lim])=>{const nb=b.b[k]||0,out=nb>=lim,no=(S.gsc||0)<c;return `<button class="gsi2" style="--tc:${tc[k]}" data-gbuy="${k}" ${out||no?'disabled':''}><span class="gsic2">${sic[k]}</span><b>${n}</b><em>${SEAL}${c}</em><small>${out?tx('Épuisé'):`${tx('Stock')} ${lim-nb}/${lim}`}</small></button>`}).join('')}</div></section>`:''}
   <section class="panel" style="${G.gifts.length?'border-color:var(--gold)':''}"><h3>${tx('Cadeaux reçus')}</h3>${G.gifts.length?G.gifts.map(f=>`<div class="opp"><div><b>${esc(f.from_nick)}</b> ${tx('t’envoie')} ${GIFT} ${tx('ombres')}</div><button class="prim" data-gclaim="${f.id}">${tx('Récupérer')}</button></div>`).join(''):'<p class="muted small">Rien pour l’instant.</p>'}</section>
   <section class="panel"><h3>${tx('Offrir')}</h3><p class="muted small" style="margin:0 0 6px">${tx('Cadeaux restants aujourd’hui :')} ${Math.max(0,left)}/${B2.gifts} (${GIFT} ${tx('ombres chacun, offerts par Morvane).')}</p>${mem(true,false)}</section></div>`}
 V.innerHTML=back+head+body;if(gPlace==='taverne')gChatDraw()}
function gOld(){setBg('img/bg1.jpg');const V=$('#view');
 if(G.st==='idle'){gStart();}
 if(G.st==='idle'||G.st==='loading'){V.innerHTML='<h2>Guilde</h2><p class="lore">Connexion à Morvane…</p>';return}
 if(G.st==='off'){V.innerHTML=`<h2>${tx('Guilde')}</h2><section class="panel"><p>${G.err==='config'?tx('Le multijoueur n’est pas encore branché sur un serveur.'):tx('Impossible de joindre le serveur des guildes.')}</p><p class="muted small">${G.err==='config'?tx('Il sera actif dès que le serveur Supabase sera configuré.'):tx('Les guildes fonctionnent sur la version en ligne du jeu. Vérifie ta connexion puis réessaie.')}</p>${G.err&&G.err!=='config'?`<p class="small" style="font-family:monospace;color:var(--gold)">${tx('Détail :')} ${esc(G.err)}</p>`:''}<button data-gretry="1">${tx('Réessayer')}</button></section>`;return}
 const L=G.list||[],my=gRow().lvl,rq=G.req;
 V.innerHTML=`<div class="cxhead"><div><h2 style="font-size:clamp(28px,4vw,44px)">${tx('Guildes')}</h2><p class="lore" style="margin:6px 0 0">${tx('Rejoins d’autres commandants : un boss commun à abattre, un trésor, une boutique, un chat, des cadeaux chaque jour et un classement chaque semaine.')}</p></div></div>
  ${S.name?'':'<p class="small" style="color:var(--gold)">Choisis d’abord ton nom de commandant dans le Menu.</p>'}
  <div class="dgrid gdg"><section class="panel"><h3>${tx('Rejoindre')}</h3><div class="gsend"><input id="gsearch" class="ginp" maxlength="24" placeholder="${tx('Chercher une guilde par son nom')}" value="${esc(G.q||'')}"><button data-gsearch="1">${tx('Chercher')}</button></div>
  ${rq?`<p class="small gwait">${tx('Demande envoyée à')} <b>${esc((rq.guilds&&rq.guilds.name)||'une guilde')}</b>${tx('. Un chef ou un officier doit l’accepter.')} <button class="lnk" data-gunask="1">${tx('Annuler')}</button></p>`:''}
  ${L.length?L.map(x=>{const lv=gLvl(x.xp),cap=gBon(lv).cap,full=x.n>=cap,ml=x.min_lvl||1,low=my<ml,op=x.open!==false,mine=rq&&rq.guild_id===x.id;return `<div class="opp gjr"><img class="gbt" src="${gbi(x.banner)}" alt=""><div><b>${esc(x.name)}</b> <span class="tl">${tx('Niv.')} ${lv}</span> <span class="muted small">${x.n}/${cap}${op?'':tx(' · sur demande')}${ml>1?` ${tx('· héros niv.')} ${ml} ${tx('min.')}`:''}</span><br><span class="muted small">${esc(x.motto)}</span></div><button ${op?`data-gjoin="${esc(x.id)}"`:`data-gask="${esc(x.id)}"`} ${full||low||!S.name||mine?'disabled':''}>${full?tx('Complète'):low?`${tx('Niv.')} ${ml} ${tx('requis')}`:op?tx('Rejoindre'):mine?tx('Demandé'):tx('Demander')}</button></div>`}).join(''):'<p class="muted small">Aucune guilde trouvée. Fonde la première.</p>'}<div class="row-btn"><button data-glist="1">${tx('Actualiser')}</button></div></section>
  <section class="panel"><h3>${tx('Fonder une guilde')}</h3><input id="gname" maxlength="24" placeholder="${tx('Nom (3 à 24 lettres)')}" class="ginp"><input id="gmotto" maxlength="80" placeholder="${tx('Devise (facultatif)')}" class="ginp"><p class="small muted" style="margin:2px 0 6px">${tx('Choisis l’étendard de ta guilde.')}</p>${gbPick(G.bn||1)}<button class="prim" data-gcreate="1" ${S.name?'':'disabled'}>${tx('Fonder')}</button><p class="small" id="gerr" style="color:var(--blood)"></p></section></div>`}
async function gAct(fn,okMsg){if(G.busy)return;G.busy=true;try{await fn();if(okMsg)toast(okMsg)}catch(e){const m=(e&&e.message)||tx('Erreur');toast(/duplicate|unique/i.test(m)?tx('Ce nom est déjà pris.'):/row-level/i.test(m)?tx('Action refusée.'):m)}G.busy=false;if(view==='guild')vGuild()}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.gbprep){e.stopImmediatePropagation();$('#modal').classList.add('hide');return prepGBoss()}
 if(view!=='guild')return;
 if(d.gretry){G.st='idle';vGuild()}
 if(d.glist)gAct(async()=>{G.list=await NET.list(G.q);await gOpt('req',()=>NET.myReq());const me=await NET.me();if(me){G.st='idle';await gStart()}});
 if(d.gsearch){G.q=$('#gsearch').value.trim();gAct(async()=>{G.list=await NET.list(G.q)})}
 if(d.gcreate){const n=$('#gname').value.trim(),m=$('#gmotto').value.trim();if(n.length<3){$('#gerr').textContent=tx('Le nom doit faire au moins 3 lettres.');return}gAct(async()=>{await NET.create(n,m,gRow(),G.bn||1);await NET.unask().catch(()=>{});G.st='idle';await gStart()},tx('Guilde fondée'))}
 if(d.gjoin)gAct(async()=>{await NET.join(d.gjoin,gRow());await NET.unask().catch(()=>{});G.st='idle';await gStart()},tx('Bienvenue dans la guilde'));
 if(d.gask)gAct(async()=>{await NET.ask(d.gask,gRow());G.req=await NET.myReq()},tx('Demande envoyée'));
 if(d.gunask)gAct(async()=>{await NET.unask();G.req=null},tx('Demande annulée'));
 if(d.gleave){if(!G.leaveArm){G.leaveArm=1;return vGuild()}G.leaveArm=0;gAct(async()=>{const g=G.guild,me=NET.uid(),others=G.members.filter(m=>m.user_id!==me);if(g&&g.owner===me){if(others.length){const nx=others.find(m=>m.rank==='officier')||others[0];await NET.transfer(g.id,nx.user_id)}else{await NET.delGuild(g.id)}}await NET.leave().catch(()=>{});NET.watch(null);Object.assign(G,{me:null,guild:null,members:[],chat:[],gifts:[],reqs:[],hits:[],wrw:null});S.glv=0;save();G.st='out';G.list=await NET.list()},tx('Tu as quitté la guilde'))}
 if(d.gsend){const i=$('#gmsg'),v=i.value.trim();if(!v)return;i.value='';gAct(async()=>{await NET.send(G.me.guild_id,(S.name||tx('Commandant')).slice(0,18),v.slice(0,300))})}
 if(d.ggift)gAct(async()=>{await NET.gift(G.me.guild_id,(S.name||tx('Commandant')).slice(0,18),d.ggift);G.sent=await NET.sentToday()},tx('Cadeau envoyé'));
 if(d.gclaim)gAct(async()=>{const r=await NET.claim(+d.gclaim);if(r&&r.length){S.om+=GIFT;save();renderRes()}G.gifts=await NET.gifts()},'+'+GIFT+' ombres');
 if(d.gkick)gAct(async()=>{await NET.kick(d.gkick);G.members=await NET.members(G.me.guild_id)},tx('Membre exclu'));
 if(d.grank){const [u,r]=d.grank.split('|');gAct(async()=>{await NET.setRank(u,r);G.members=await NET.members(G.me.guild_id)},r==='officier'?tx('Nouvel officier nommé'):tx('Officier rétrogradé'))}
 if(d.gacc)gAct(async()=>{await NET.accept(d.gacc);G.reqs=await NET.reqs(G.me.guild_id);G.members=await NET.members(G.me.guild_id)},tx('Nouveau membre accepté'));
 if(d.gref)gAct(async()=>{await NET.unask(d.gref);G.reqs=await NET.reqs(G.me.guild_id)},tx('Demande refusée'));
 if(d.gbn){G.bn=+d.gbn;t.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t));return}
 if(d.gset){const g=G.guild||{},chief=g.owner===NET.uid();$('#mbox').className='mbox';$('#mbox').innerHTML=`<button class="xclose" data-closem="1" aria-label="${tx('Fermer')}">×</button><h2 style="font-size:24px">${tx('Réglages de la guilde')}</h2>${chief?`<p class="small muted" style="margin:0 0 6px">${tx('Étendard de la guilde')}</p>${gbPick(G.bn=(g.banner||1))}`:''}<input id="gemotto" class="ginp" maxlength="80" value="${esc(g.motto)}" placeholder="${tx('Devise')}"><div class="gset"><label><input type="checkbox" id="geopen" ${g.open!==false?'checked':''}> ${tx('Ouverte à tous (sinon sur demande)')}</label><label>${tx('Niveau min.')} <input id="gemin" type="number" min="1" max="100" value="${g.min_lvl||1}" class="ginp"></label></div><div class="row-btn"><button class="prim" data-gedit="1">${tx('Enregistrer')}</button></div>`;$('#modal').classList.remove('hide');return}
 if(d.gedit){$('#modal').classList.add('hide');const m=$('#gemotto').value.trim(),o=$('#geopen').checked,l=Math.max(1,Math.min(100,+$('#gemin').value||1));gAct(async()=>{await NET.edit(m,o,l);Object.assign(G.guild,{motto:m.slice(0,80),open:o,min_lvl:l});if(G.guild.owner===NET.uid()&&G.bn&&G.bn!==(G.guild.banner||1)){await NET.banner(G.guild.id,G.bn);G.guild.banner=G.bn}},tx('Réglages enregistrés'))}
 if(d.grk){rkTab='guild';return go('rank')}
 if(d.gdon){const [o,e]=d.gdon.split('|').map(Number);if(S.om<o||(S.gem||0)<e)return toast(tx('Pas assez de ressources'));gAct(async()=>{const r=await NET.donate(o,e);S.om-=o;S.gem=(S.gem||0)-e;S.gsc=(S.gsc||0)+o/20+e*5;G.don={om:r.om,gem:r.gem};G.guild.xp=(+G.guild.xp||0)+r.xp;S.glv=gLvl(G.guild.xp);save();renderRes()},`${tx('Don versé · +')}${o/20+e*5} ${tx('sceaux')}`)}
 if(d.gbuy){const it=GSH.find(x=>x[0]===d.gbuy),b=gsh();if(!it||(S.gsc||0)<it[2]||(b.b[it[0]]||0)>=it[3])return;S.gsc-=it[2];b.b[it[0]]=(b.b[it[0]]||0)+1;let lines;
  if(it[0]==='en'){nrgTick();S.en+=40;lines=['40 braises']}else if(it[0]==='it'){let x;const s=Math.max(5,Math.round(Math.max(...S.heroes.map(h=>h.lvl))/2));for(let k=0;k<40;k++){x=genItem(s,null,.3);if(x.rar==='e'||x.rar==='l')break;S.nid--}S.inv.push(x);lines=[`<b style="color:${RAR[x.rar].c}">${x.n}</b> ${tx('(objet')} ${RAR[x.rar].n.toLowerCase()})`]}else{give(it[4]);lines=rwLines(it[4])}
  save();renderRes();vGuild();gReward(tx('Achat'),tx('Boutique de guilde'),lines)}
 if(d.gbchest){const l=+d.gbchest,b=gbS();if(b.got.includes(l)||!gbChests().includes(l))return;b.got.push(l);const r=gbChestRw(l);give(r);S.gsc=(S.gsc||0)+40;save();renderRes();vGuild();gReward(tx('Le boss est tombé'),`${tx('Coffre du boss de guilde niveau')} ${l}`,[...rwLines(r),'40 sceaux de guilde'])}
 if(d.gwr&&G.wrw){const w=G.wrw;G.wrw=null;S.gwr=w.week;give(w.r);save();renderRes();vGuild();gReward(tx('Récompense de la semaine'),`${esc(w.name)} · ${w.rank>50?'hors du top 50':w.rank+(w.rank===1?'re':'e')+' place'}`,rwLines(w.r))}
 if(d.gq!==undefined){const k=+d.gq,tq=GQT[k];if(gWeekPts()>=tq.p&&!S.gq.got.includes(k)){S.gq.got.push(k);give(tq.r);save();renderRes();vGuild();gReward(tx('Quête de guilde'),tx('Récompense de la semaine'),rwLines(tq.r))}}},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='gmsg'){const b=document.querySelector('[data-gsend]');if(b)b.click()}if(e.key==='Enter'&&e.target.id==='gsearch'){const b=document.querySelector('[data-gsearch]');if(b)b.click()}});
