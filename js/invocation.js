let summoning=false;
function rollRar(k){const r=Math.random();return k==='te'?(r<.002?'l':r<.03?'e':r<.30?'r':'c'):(r<.05?'l':r<.30?'e':'r')}
const PITY={te:{r:'e',n:60},sa:{r:'l',n:40}};
const featF=()=>{let h=7;for(const c of wk())h=(h*31+c.charCodeAt(0))%100003;return FAMS[h%FAMS.length]};
function pickId(rar){const p=POOL[rar],f=p.filter(id=>H[id].fac===featF()),o=p.filter(id=>H[id].fac!==featF());if(!f.length)return rnd(p);return Math.random()<2*f.length/(2*f.length+o.length)?rnd(f):rnd(o)}
function pull(rar,k){const id=pickId(rar);let h=S.heroes.find(x=>x.id===id),note,nw=false;
 if(!h){h=addHero(id);h.asc=0;note=tx('Nouveau');nw=true}else if((h.ev||0)+(h.dup||0)<5){h.dup=(h.dup||0)+1;note=tx('Écho d’éveil +1')}else{const om=k==='sa'?500:100,es=[2,4,8,15][RAR[rar].i];S.om+=om;S.ess=(S.ess||0)+es;note=`+${om} ${tx('ombres, +')}${es} ${tx('essences')}`}return {h,rar,note,nw}}
['pilier_a','pilier_c'].forEach(n=>{const im=new Image();im.src='img/'+n+'.webp';im.decode&&im.decode().catch(()=>{})});
function summon(k,n){n=n||1;if(summoning||S[k]<n)return;S[k]-=n;summoning=true;track('sum',n);if(S.tut===3)S.tut=4;
 const rs=Array.from({length:n},()=>rollRar(k));if(n===10){const floor=k==='te'?1:2;if(!rs.some(r=>RAR[r].i>=floor)){const j=Math.floor(Math.random()*10);rs[j]=k==='te'?'r':'e'}}
 S.pity=S.pity||{te:0,sa:0};const PT=PITY[k];for(let j=0;j<rs.length;j++){S.pity[k]++;if(S.pity[k]>=PT.n&&RAR[rs[j]].i<RAR[PT.r].i)rs[j]=PT.r;if(RAR[rs[j]].i>=RAR[PT.r].i)S.pity[k]=0}
 const res=rs.map(r=>pull(r,k)),best=res.reduce((a,b)=>RAR[b.rar].i>RAR[a.rar].i?b:a);save();renderRes();
 sumCine(k,n,res,best)}
