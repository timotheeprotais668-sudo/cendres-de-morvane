/* ---------- boutique ---------- */
const SHOP={pass:{id:'pass',n:'Pacte de la Lune noire',p:4.9},
 packs:[{id:'p_nov',n:'Pack du Novice',p:2.9,once:1,r:{sa:1,te:5,om:5000,ess:30}},{id:'p_vei',n:'Pack du Veilleur',p:9.9,r:{sa:3,te:10,gem:300}},{id:'p_sei',n:'Pack du Seigneur',p:29.9,r:{sa:10,te:30,gem:1000,ess:200}}],
 gems:[{id:'g80',p:.99,r:{gem:80}},{id:'g500',p:4.9,r:{gem:500}},{id:'g1200',p:9.9,r:{gem:1200},tag:'+20 %'},{id:'g2600',p:19.9,r:{gem:2600},tag:'+30 %'},{id:'g7000',p:49.9,r:{gem:7000},tag:'+40 %'}],
 shards:[{id:'te10',p:4.9,r:{te:10}},{id:'sa1',p:3.9,r:{sa:1}},{id:'sa5',p:17.9,r:{sa:5},tag:'-8 %'}],
 res:[{id:'om20',p:1.9,r:{om:20000}},{id:'om100',p:6.9,r:{om:100000}},{id:'es100',p:2.9,r:{ess:100}},{id:'es500',p:9.9,r:{ess:500}}]};
const chf=p=>'CHF '+p.toFixed(2);
function shopHeroes(){const f=featF();let h=0;for(const c of wk())h=(h*17+c.charCodeAt(0))%9973;const e=POOL.e.filter(id=>H[id].fac===f),l=POOL.l.filter(id=>H[id].fac===f);
 return [e.length?{id:'he_'+e[h%e.length],hero:e[h%e.length],p:9.9}:null,l.length?{id:'hl_'+l[h%l.length],hero:l[h%l.length],p:24.9}:null].filter(Boolean)}
function shopItem(id){if(id==='pass')return SHOP.pass;return [...SHOP.packs,...SHOP.gems,...SHOP.shards,...SHOP.res,...shopHeroes()].find(x=>x.id===id)}
function passOn(){return S.pass&&S.pass.until>=today()}
function passClaim(){return passOn()&&S.pass.last!==today()}
function giveHero(id){let h=S.heroes.find(x=>x.id===id);if(!h){h=addHero(id);h.asc=0;return tx('shop.newhero')}if((h.ev||0)+(h.dup||0)<5){h.dup=(h.dup||0)+1;return tx('shop.echo')}S.ess=(S.ess||0)+40;return tx('shop.ess40')}
function shIco(r){return Object.keys(r).map(k=>ICO[k]?ICO[k].replace('<svg','<svg width="34" height="34"'):'').join('')}
function loginPanel(){daily();const ld=S.login.streak;return `<section class="panel shlog"><h3>${tx('shop.login')}</h3><p class="muted small" style="margin:0">${tx('shop.login.d',{n:ld})}</p>
  <div class="alt">${(()=>{const st=k=>({got:k+1<ld||(k+1===ld&&S.login.claimed),now:k+1===ld,last:k===LOGIN.length-1});return `<div class="altc">${LOGIN.map((r,k)=>{const q=st(k);return `<div class="cd ${q.got?'got':''} ${q.now?'now':''} ${q.last?'cdx':''}"><img src="img/${q.last?'log_coffre_':'log_cierge_'}${q.got?'on':'off'}.webp" alt=""></div>`}).join('')}</div><img class="altb" src="img/log_autel.webp" alt=""><div class="altl">${LOGIN.map((r,k)=>{const q=st(k);return `<div class="cl ${q.got?'got':''} ${q.now?'now':''}"><b>${tx('shop.dayn',{n:k+1})}</b><span class="cdr">${Object.entries(r).map(([kk,v])=>`<span title="${rwTxt({[kk]:v})}">${ICO[kk].replace('<svg','<svg width="15" height="15"')}${fmt(v)}</span>`).join('')}</span></div>`}).join('')}</div>`})()}</div>
  <button class="prim" data-claimlogin="1" ${S.login.claimed?'disabled':''}>${S.login.claimed?tx('shop.claimed'):tx('shop.claim')+rwTxt(LOGIN[ld-1])}</button></section>`}
function vShop(){setBg('img/hub.jpg');S.buys=S.buys||{};const hs=shopHeroes(),po=passOn(),pc=passClaim();
 const card=(it,title,sub)=>`<div class="shc">${SHI[it.id]?`<img class="shimg" src="img/sh_${SHI[it.id]}.webp" alt="">`:`<div class="shi">${shIco(it.r)}</div>`}${it.tag?`<span class="shtag">${it.tag}</span>`:''}<b>${title||rwTxt(it.r)}</b>${sub?`<small>${sub}</small>`:''}<button class="prim" data-buy="${it.id}" ${it.once&&S.buys[it.id]?'disabled':''}>${it.once&&S.buys[it.id]?tx('shop.bought'):chf(it.p)}</button></div>`;
 const dleft=po?Math.round((new Date(S.pass.until)-new Date(today()))/864e5)+1:0;
 $('#view').innerHTML=`<div class="cxhead"><div><h2 style="font-size:clamp(28px,4vw,44px)">${tx('hub.shop')}</h2><p class="lore" style="margin:6px 0 0">${tx('shop.lore')}</p></div></div>
 ${loginPanel()}
 ${merchPanel()}
 <section class="shpass ${po?'on':''}"><img class="shpimg" src="img/sh_pass.webp" alt=""><div style="flex:1;min-width:220px"><h3>${tx('shop.pass')}</h3><p>${tx('shop.pass.d')}</p>${po?`<p class="syn">${tx('shop.pass.on',{n:dleft,s:dleft>1?'s':''})}</p>`:''}</div>
  <div class="shpb">${po?`<button class="prim" data-passc="1" ${pc?'':'disabled'}>${pc?tx('shop.pass.claim'):tx('shop.claimed')}</button>`:''}<button ${po?'':'class="prim"'} data-buy="pass">${po?tx('shop.extend'):''}${chf(SHOP.pass.p)} ${tx('shop.permonth')}</button></div></section>
 ${hs.length?`<h3 class="sect">${tx('shop.weekhero')} <span class="muted small" style="font-family:inherit;text-transform:none">· ${tx('shop.family')} ${FAMS_N[featF()]}</span></h3><div class="shgrid shh">${hs.map(x=>{const b=H[x.hero],o=S.heroes.find(h=>h.id===x.hero);return `<div class="shc shhero" style="--rc:${RAR[b.rar].c}"><img src="${b.look.img}" alt=""><div><span class="badge" style="color:${RAR[b.rar].c}">${RAR[b.rar].n}</span><b>${b.n}</b><small>${b.role} · ${FAC[b.fac]}${o?` · ${tx('shop.owned')}`:''}</small><button class="prim" data-buy="${x.id}">${chf(x.p)}</button></div></div>`}).join('')}</div>`:''}
 <h3 class="sect">${tx('shop.packs')}</h3><div class="shgrid">${SHOP.packs.map(x=>card(x,tx('shop.'+x.id),rwTxt(x.r)+(x.once?' · '+tx('shop.once'):''))).join('')}</div>
 <h3 class="sect">${tx('res.gem')}</h3><div class="shgrid">${SHOP.gems.map(x=>card(x)).join('')}</div>
 <h3 class="sect">${tx('shop.shards')}</h3><div class="shgrid">${SHOP.shards.map(x=>card(x)).join('')}</div>
 <h3 class="sect">${tx('shop.resh')}</h3><div class="shgrid">${SHOP.res.map(x=>card(x)).join('')}</div>
 <section class="panel odds"><h3>${tx('shop.odds')}</h3><div class="oddg"><div><b>${tx('res.te')}</b><span style="color:${RAR.l.c}">${tx('shop.leg')} ${tx('shop.p0.2')}</span><span style="color:${RAR.e.c}">${tx('shop.epi')} ${tx('shop.p2.8')}</span><span style="color:${RAR.r.c}">${tx('shop.rare')} ${tx('shop.p27')}</span><span>${tx('shop.com')} ${tx('shop.p70')}</span><small>${tx('shop.pity.e',{n:PITY.te.n})}</small></div><div><b>${tx('res.sa')}</b><span style="color:${RAR.l.c}">${tx('shop.leg')} 5 %</span><span style="color:${RAR.e.c}">${tx('shop.epi')} 25 %</span><span style="color:${RAR.r.c}">${tx('shop.rare')} 70 %</span><small>${tx('shop.pity.l',{n:PITY.sa.n})}</small></div></div><p class="small muted" style="margin:10px 0 0">${tx('shop.fine')} <a href="legal/cgv.html" target="_blank" rel="noopener">${tx('shop.cgv')}</a> · <a href="legal/confidentialite.html" target="_blank" rel="noopener">${tx('shop.priv')}</a></p></section>`}
function buyAsk(id){const it=shopItem(id);if(!it)return;const what=id==='pass'?tx('shop.pass.sum'):it.hero?H[it.hero].n:(it.n?tx('shop.'+it.id)+' : ':'')+rwTxt(it.r);
 $('#mbox').className='mbox';$('#mbox').innerHTML=`<h3>${tx('shop.confirm')}</h3><p>${what}</p><p style="font-size:22px;color:var(--gold);margin:6px 0">${chf(it.p)}</p><p class="small muted">${tx('shop.legal1')} <a href="legal/cgv.html" target="_blank" rel="noopener">${tx('shop.legal2')}</a> ${tx('shop.legal3')}</p><p class="small muted" id="paymsg"></p><div class="row-btn"><button class="prim" data-pay="${id}">${tx('shop.pay')} ${chf(it.p)}</button><button data-closem="1">${tx('shop.cancel')}</button></div>`;$('#modal').classList.remove('hide')}
function buyOk(id){const it=shopItem(id);if(!it)return;S.buys=S.buys||{};if(it.once&&S.buys[id])return;S.buys[id]=(S.buys[id]||0)+1;let msg='';
 if(id==='pass'){const base=passOn()?new Date(S.pass.until):new Date(today());base.setDate(base.getDate()+(passOn()?30:29));S.pass={until:base.toISOString().slice(0,10),last:(S.pass&&S.pass.last)||''};give({gem:150});msg=tx('shop.sealed')}
 else if(it.hero){msg=H[it.hero].n+' : '+giveHero(it.hero)}else{give(it.r);msg=rwTxt(it.r)}
 $('#modal').classList.add('hide');play('reveal','l');toast(tx('shop.received')+msg);save();renderRes();dotUpd();vShop()}
async function payGo(id,btn){const m=document.getElementById('paymsg');btn.disabled=true;const old=btn.textContent;btn.textContent=tx('shop.opening');
 try{if(window.__NET_MOCK)throw new Error('hors ligne');await NET.init();const r=await NET.checkout(id);if(!r||!r.url)throw new Error('');S.payPending=Date.now();save();location.href=r.url}
 catch(e){btn.disabled=false;btn.textContent=old;if(m)m.textContent=e&&(e.status===503||e.status===404)?tx('shop.soon'):tx('shop.fail')+(e&&e.message?' ('+e.message+')':'')+'. '+tx('shop.nodebit')}}
let payBusy=false;
async function payClaim(){if(payBusy||window.__NET_MOCK)return;payBusy=true;try{await NET.init();const list=await NET.purchases();for(const p of list||[]){const item=await NET.claim(p.id);if(item&&shopItem(item))buyOk(item)}if(list&&list.length===0&&S.payPending&&Date.now()-S.payPending>36e5){S.payPending=0;save()}}catch(e){console.warn('achats',e)}payBusy=false}
{const q=new URLSearchParams(location.search),pd=q.get('paid');if(pd!==null){history.replaceState(null,'',location.pathname);if(pd==='0')setTimeout(()=>toast(tx('shop.cancelled')),800);else{setTimeout(()=>toast(tx('shop.arriving')),800);[1500,5000,12000,30000].forEach(t=>setTimeout(payClaim,t))}}else if(S.payPending)setTimeout(payClaim,4000)}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.buy){e.stopPropagation();return buyAsk(d.buy)}if(d.pay){e.stopPropagation();return payGo(d.pay,t)}
 if(d.passc&&passClaim()){S.pass.last=today();give({gem:30,te:1});play('heal');toast(tx('shop.pass.t'));save();renderRes();dotUpd();vShop()}});

