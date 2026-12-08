const CHX=[
[['Les ossuaires',['goule','creux']],['Le jardin des pleureuses',['acolyte','goule','acolyte']],['La crypte des fondateurs',['creux','creux','goule']],['Les cloches muettes',['acolyte','creux','goule','acolyte']]],
[['Le gué des pendus',['noye','molosse']],['Les saules noyés',['noye','acolyte','noye']],['La barque des morts',['molosse','molosse','noye','creux']],['Le chœur sous l’eau',['noye','noye','acolyte','creux']]],
[['Les marches d’os',['goule','molosse','creux']],['Le lac de suie',['noye','acolyte','molosse','goule']],['Les chaînes du monde',['creux','creux','molosse','acolyte']],['Le seuil d’Azhrak',['creux','molosse','noye','acolyte']]],
[['Les jardins de sang',['servant','nuee','servant']],['La chapelle écarlate',['acolyte','servant','nuee']],['Les caves du vin noir',['nuee','nuee','servant','creux']],['La salle du trône vide',['servant','servant','nuee','acolyte']]],
[['Le sentier des pendus',['ronce','molosse','ronce']],['La mare aux crapauds',['sorciere','noye','ronce']],['Les cercles de pierre',['sorciere','ronce','sorciere','molosse']],['Les racines profondes',['ronce','ronce','sorciere','sorciere']]],
[['Les mines abandonnées',['automate','creux','automate']],['Le hall des moules',['forgeron','forgeron','automate']],['La chaîne d’assemblage',['automate','automate','forgeron','nuee']],['Le cœur de la forge',['forgeron','automate','creux','forgeron']]]];
const STG=[];CH.forEach((c,ci)=>{const x=CHX[ci]||[];[[c.s[0],0],[x[0]],[c.s[1],1],[x[1]],[c.s[2],2],[x[2]],[x[3]],[c.s[3],3]].filter(q=>q[0]).forEach(([st,o],k)=>STG.push({ch:ci,k,n:st[0],e:st[1],boss:!!st[2],old:o===undefined?-1:ci*4+o}))});
const sto=i=>STG[i]&&STG[i].old>=0?STORY[STG[i].old]:null,stk=i=>STG[i]&&STG[i].old>=0?STG[i].old:'x'+i;
const POOL={c:[],r:[],e:[],l:[]};for(const k in H)POOL[H[k].rar].push(k);
const ITN={arme:['Lame ébréchée','Faux de vigile','Masse du pénitent','Hache des clans'],armure:['Haubert rouillé','Robe de cendre','Plastron du Suaire','Linceul tissé'],talisman:['Dent de goule','Reliquaire fêlé','Œil de verre noir','Clou de cercueil']};
const ITI={'Lame ébréchée':'i_lame','Faux de vigile':'i_faux','Masse du pénitent':'i_masse','Hache des clans':'i_hache','Haubert rouillé':'i_haubert','Robe de cendre':'i_robe','Plastron du Suaire':'i_plastron','Linceul tissé':'i_linceul','Dent de goule':'i_dent','Reliquaire fêlé':'i_reliquaire','Œil de verre noir':'i_oeil','Clou de cercueil':'i_clou','Lame du Suaire':'w_suaire','Lance des Cendres':'w_cendre','Griffe du Puits':'w_puits','Rapière des Noyés':'w_noyes'};
const ico=i=>ITI[i.n]?`<img class="iico" src="img/${ITI[i.n]}.jpg" alt="">`:'';
const SLN={arme:'Arme',armure:'Armure',talisman:'Talisman'};
const STN={hp:'PV',atk:'ATQ',def:'DÉF',spd:'VIT'};
const fmt=n=>Math.round(n).toLocaleString('fr-CH');
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const need=l=>40*l;
const RMUL={c:.82,r:1,e:1.22,l:1.5},RSPD={c:0,r:2,e:4,l:7};
const maxL=h=>50+(h.asc||0)*10;
const DIF=[{n:'Normal',l:0,m:1,r:1,b:0,c:'#c9b48a'},{n:'Cauchemar',l:50,m:1.25,r:2.5,b:.12,c:'#b06cff'},{n:'Enfer',l:70,m:1.45,r:4,b:.22,c:'#ff5a3c'}];DIF.forEach(d=>{const v=d.n;Object.defineProperty(d,'n',{get(){return tx(v)},enumerable:true})});
const pg=d=>d?(S.pd[d]||0):S.prog;
const spg=(d,v)=>{if(d)S.pd[d]=v;else S.prog=v};
const starN=d=>{let n=0;for(let i=0;i<STG.length;i++)n+=((S.stars||{})[d+'|'+i])||0;return n};const starMax=()=>STG.length*3;
const dOpen=d=>d===0||pg(d)>0||starN(d-1)>=starMax();
const dlvl=(i,d)=>!d?elvl(i):d===1?50+Math.round(elvl(i)*.5):70+Math.round(elvl(i)*.6);
const campRw=(si,dd)=>{const D=DIF[dd],st=STG[si],first=si>=pg(dd),r=[[ICO.om,fmt(Math.round((120+35*si)*D.r))+tx(' ombres')],[`<img class="rwi" src="img/r_xp.webp" alt="">`,fmt(Math.round((70+23*si)*D.r))+tx(' XP par héros')],[`<img class="rwi" src="img/r_objet.webp" alt="">`,tx('Objet {p} %',{p:Math.round(Math.min(1,.75+dd*.1)*100)})]];if(dd)r.push([ICO.ess,tx('{n} essences (50 %)',{n:1+dd})]);if(first&&st.boss)r.push([ICO.te,tx('1 éclat terne (1re victoire)')]);return r};
const rwShort=r=>r.map(x=>`<span class="rws">${x[0]}${x[1]}</span>`).join('');
const ascCost=h=>({ess:10*((h.asc||0)+1)*(RAR[H[h.id].rar].i+1),om:3000*((h.asc||0)+1)});
const relV=h=>({ess:[3,6,12,25][RAR[H[h.id].rar].i]+(h.ev+(h.dup||0))*2+Math.floor(h.lvl/5)+(h.asc||0)*5,om:100+h.lvl*20});

