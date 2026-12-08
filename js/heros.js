const LORE={
tibalt:['Il a creusé dix mille tombes à Ourle et n’en a jamais refermé une sans prier. Le soir où les morts se sont relevés, il a simplement retourné sa pelle.','« Chacun sa place. La tienne est sous terre. »'],
grisaille:['Personne ne connaît son visage, pas même la Cour des Noyés qui l’emploie. On dit qu’elle est morte trois fois et qu’elle revient chaque fois plus froide.','« Tu ne m’as pas vue. Personne ne me voit. »'],
corbeau:['Doyenne des Clans de Cendre, elle parle aux corbeaux et les corbeaux lui répondent. Ses remèdes sauvent les vivants, ses oiseaux se chargent du reste.','« Mes petits ont faim. Tiens bon, ou nourris-les. »'],
brannoc:['Gardien de la nécropole royale depuis quarante ans, il connaît chaque nom gravé sur son bouclier. Aucun pillard n’a jamais franchi sa porte. Aucun.','« Ces morts sont sous ma garde. Toi aussi, bientôt. »'],
heron:['Un tueur silencieux qui chasse au-dessus des marais de cendre. Il frappe d’en haut, une seule fois, et disparaît avant que le corps ne touche l’eau.','« Le ciel est vaste. Ta chance, beaucoup moins. »'],
ombline:['Elle a juré de ne jamais lever la main sur un vivant. Pour les morts qui marchent, le Suaire lui a accordé une dispense, et elle en use sans remords.','« La lumière ne juge pas. Moi, si. »'],
ghaast:['Né dans les égouts sous le Puits, Ghaast a dévoré sa propre meute pour survivre. Sa morsure porte une peste qu’aucun prêtre ne sait guérir.','« Encore. J’ai encore faim. »'],
ysolde:['Son époux a été noyé le soir de leurs noces. Depuis, elle danse avec ceux qu’elle tue, et la Cour des Noyés l’a faite duchesse du deuil.','« Une dernière valse, mon cher ? »'],
kaelis:['Sa voix a éteint un incendie qui ravageait trois villages. Le prix fut terrible : chaque mot qu’il prononce gèle désormais quelque chose en lui.','« Silence. L’hiver écoute. »'],
thorvane:['Il a brisé son serment le jour où son roi a vendu son clan au Puits. Depuis, il ne sert personne, et chaque cicatrice le rend plus dangereux.','« Les serments, c’est pour ceux qui ont encore un roi. »'],
liesse:['Elle porte les chaînes de sa pénitence depuis vingt ans. Elle a fini par aimer leur poids, et ses ennemis apprennent vite à le craindre.','« À genoux. Les chaînes s’occupent du reste. »'],
valtir:['Écorché vif par le Puits puis recraché, Valtir n’a plus de peau, plus de nom, plus de pitié. Seule la faim le garde debout.','« Ta peau m’irait bien. »'],
morg:['Il dormait au fond du Puits bien avant que Morvane ait un nom. Quand il marche, les montagnes se souviennent qu’elles ont eu peur.','« J’ai vu naître vos dieux. Je les verrai mourir. »'],
dame:['Reine des Noyés, elle règne sous le lac depuis mille hivers. Elle seule sait ramener ceux que la mort a déjà pris, mais elle n’oublie jamais une dette.','« Reviens, mon enfant. L’eau n’a pas fini avec toi. »'],
aldric:['Dernier prêtre de la cathédrale d’Ourle, il a vu ses fidèles se relever en cendres. Son encensoir brûle d’une flamme noire qui purifie les morts en les consumant.','« Que la flamme te pardonne. Moi, je n’ai pas le temps. »'],
mathilde:['Inquisitrice du Suaire, elle traque les corrompus avec une arbalète chargée de clous de cercueil. Elle n’a jamais manqué une cible, ni épargné un coupable.','« Chaque clou porte un nom. Le tien est le prochain. »'],
rhoska:['Elle a arraché les dents d’un dragon de braise et les porte encore brûlantes au cou. Son cri de guerre fait fuir les loups comme les hommes.','« Brûle avec moi, ou brûle seul ! »'],
ulka:['Aveugle depuis l’enfance, Ulka voit les esprits des ancêtres. Les loups fantômes qui l’entourent soignent ses alliés et dévorent les malédictions.','« Les anciens marchent avec nous. Écoute leurs pas. »'],
vermis:['Une enfant tombée dans le Puits il y a un siècle, revenue avec un sourire trop large. Les adultes tremblent quand elle rit, et ils ont raison.','« Tu veux jouer avec moi ? Pour toujours ? »'],
karnach:['Le Puits l’a nourri jusqu’à en faire une forteresse de chair. Il abrite ses alliés derrière une cage thoracique géante et engloutit tout ce qui s’approche.','« Derrière moi. Ou dedans. Choisis. »'],
comte:['Seigneur d’un navire englouti, le Comte collectionne les âmes dans sa lanterne. Chaque marée qu’il invoque vole le temps de ses ennemis.','« Le temps est une marée. Et la marée m’obéit. »'],
perle:['Plongeuse de la Cour des Noyés, elle a appris à tuer dans le noir absolu des abysses. Son masque de perles est la dernière chose que voient ses cibles.','« Ne crie pas. Sous l’eau, personne n’entend. »']};
Object.assign(LORE,{
evariste:["Le premier saint du Suaire. Mort depuis trois siècles, son linceul refuse de le laisser partir.","« Je ne suis pas revenu. Je ne suis jamais parti. »"],
anselme:["Un moine trop gentil pour la guerre, qui y va quand même avec ses cierges.","« Une prière, et ça repart. »"],
gaspard:["Il rêve d’être chevalier. Son épée est plus grande que lui.","« Un jour, j’aurai un heaume à ma taille. »"],
berthe:["Elle fabrique les cierges du Suaire et recoud les blessés entre deux fournées.","« Bouge pas, ça pique. »"],
brok:["Il porte le brasier du clan sur son dos. Si le feu s’éteint, le clan meurt.","« Le feu, d’abord. Moi, après. »"],
sigrun:["La plus rapide éclaireuse des clans, et la plus insolente.","« Trop lent, vieux. »"],
hrafn:["Il connaît toutes les histoires des clans. Certaines guérissent.","« Assieds-toi, petit. Je vais te raconter comment tu survis. »"],
asa:["Elle tanne le cuir des bêtes qu’elle a tuées à mains nues.","« Ça fera un bon bouclier. »"],
sarzha:["Elle promet ce que chacun désire, et le Puits encaisse la dette.","« Dis-moi ce que tu veux. Je te dirai ce que ça coûte. »"],
diablotin:["Une petite chose vicieuse qui pique les chevilles avec sa fourche.","« Hi hi hi. »"],
gorgo:["On l’a enchaîné pour qu’il garde une porte. Il a arraché la porte.","« Gorgo… garde. »"],
fumerolle:["Un démon de fumée qui étouffe les blessures de ses alliés.","« … »"],
bruk:["Il a perdu une corne dans sa première bagarre. Il cherche encore le coupable.","« C’est toi ? »"],
mael:["Sa cloche sonnait pour les noyés. Maintenant, elle les réveille.","« Écoute. Elle sonne pour toi. »"],
ardoise:["Il a coulé avec son navire, et il n’a jamais quitté la barre.","« Tout le monde à son poste. Même les morts. »"],
nerine:["Elle lavait le linge au bord du lac. Le lac l’a gardée.","« L’eau lave tout, même la peur. »"],
ressac:["Un docker noyé, aussi solide qu’une jetée.","« Ça tient. »"],
mousse:["Le plus jeune de l’équipage englouti, et le plus joueur.","« À l’abordage ! »"],
aurelie:["L’impératrice de la Maison Carmin. Elle n’a pas bu une goutte d’eau depuis cinq siècles.","« Agenouille-toi. Ton sang est plus beau de près. »"],
malverin:["Il hypnotise d’un regard et signe ses contrats avec le sang des autres.","« Regarde-moi. Voilà. Tu es à moi. »"],
seraphine:["Ses roses soignent ses alliés et piquent tous les autres.","« Chaque rose a ses épines, mon cœur. »"],
valentin:["Le plus jeune duelliste de la Maison. Invaincu, et insupportable.","« En garde. Ou pas, ça ira plus vite. »"],
corneille:["Une veuve éternelle qui porte le deuil de ses victimes.","« Je porte le noir pour toi, d’avance. »"],
ferrance:["Le bouclier de la Maison Carmin. Il a juré de mourir le dernier.","« Derrière moi, Majesté. »"],
valet:["Il sert le vin, et ce n’est pas du vin.","« Madame est servie. »"],
lise:["Une petite servante discrète, et une dague encore plus discrète.","« Oui, Madame. Tout de suite, Madame. »"],
gardien:["Il garde les cercueils de la Maison depuis si longtemps qu’il s’ennuie.","« Personne ne passe. Personne ne vient, d’ailleurs. »"],
vicomte:["Un enfant vampire capricieux, avec une chauve-souris en laisse.","« Je veux. Maintenant. »"],
fenrhal:["Le roi de la Meute du Givre. Quand il hurle, l’hiver arrive en avance.","« La meute ne pardonne pas. La meute n’oublie pas. »"],
nyssa:["Une chasseresse à moitié changée, qui ne sait plus de quel côté elle est.","« Cours. J’adore quand ils courent. »"],
hurleur:["Un loup qui a dévoré la lune un soir d’hiver. Depuis, il n’a jamais cessé d’avoir faim.","« AAOOUUU… »"],
torvik:["Le vieux mur de la Meute. Aucun loup n’est mort derrière lui.","« La meute passe. Pas toi. »"],
ylva:["Elle suit une piste depuis trois jours. Elle ne la lâchera pas.","« Je sens ta peur d’ici. »"],
skoll:["Le chaman de la Meute, qui chante pour refermer les blessures.","« Respire. Le froid soigne aussi. »"],
louveteau:["Trop jeune pour la chasse, trop têtu pour rester au camp.","« Moi aussi je peux mordre ! »"],
hilde:["Petite, solide, et jamais la première à reculer.","« Viens voir. »"],
rune:["Les oreilles toujours dressées, il entend l’ennemi avant de le voir.","« Ils arrivent. Trois. Non, quatre. »"],
louve:["Elle soigne les petits de la Meute comme ses propres enfants.","« Laisse-moi voir cette patte. »"],
epine:["La plus vieille sorcière du Sabbat. Elle est devenue la forêt.","« Tout ce qui meurt nourrit mes racines. »"],
morgane:["Elle brasse des poisons qui sentent la menthe et la mort.","« Une gorgée ? Juste pour goûter. »"],
hommeronce:["Un géant d’épines né d’une malédiction. Il protège le Sabbat sans savoir pourquoi.","« … craaac … »"],
agathe:["Elle connaît chaque champignon de la forêt, ceux qui soignent et les autres.","« Celui-là, non. Celui-là, oui. »"],
corvin:["Un jeune sorcier qui fait pousser des ronces partout où il passe.","« Ça repousse toujours. »"],
belladone:["L’empoisonneuse du Sabbat. Elle a toujours une fiole pour chaque occasion.","« Rassure-toi, ça ne fait mal que longtemps. »"],
lys:["Une apprentie maladroite dont les sorts marchent, parfois.","« Oups. Mais ça a marché ! »"],
grumm:["Le familier du Sabbat, grincheux et indestructible.","« Croâ. »"],
millracines:["Un ermite qui parle aux racines. Elles lui répondent en frappant.","« Les racines savent. »"],
chardon:["Une fée minuscule qui pique, gratte et rit.","« Hihi ! Ça gratte ? »"],
malgrave:["Le roi liche de l’Ossuaire. Il a vaincu la mort, puis l’a enchaînée sur son trône.","« La mort est une servante. Je suis son maître. »"],
silene:["Elle tisse les âmes des morts pour recoudre les vivants.","« Un fil pour toi, un fil pour moi. »"],
colosseos:["Mille squelettes fusionnés en un seul gardien.","« NOUS… TENONS… »"],
mortimer:["Il prépare les morts pour l’éternité, et les vivants pour demain.","« Encore un peu de baume. Voilà. »"],
sanschair:["Un chevalier mort qui n’a jamais su qu’il avait perdu.","« La bataille n’est pas finie. »"],
cendrine:["Elle parle au crâne de son mari, et il lui répond.","« Il dit que tu vas mourir. Il a souvent raison. »"],
squelette:["Un squelette de base. Fidèle, simple, et un peu friable.","« Clac. »"],
agnes:["Une apprentie nécromancienne qui préfère les morts aux vivants.","« Ils sont plus calmes. »"],
cliquetant:["Un squelette assemblé de travers, mais plein d’enthousiasme.","« Clac clac clac ! »"],
corbillard:["Il porte un cercueil sur son dos. Personne ne sait qui dort dedans.","« Lourd. Toujours lourd. »"],
nuitblanche:["La maîtresse du Voile. Personne n’a vu son visage et vécu.","« Tu es déjà mort. Tu ne le sais pas encore. »"],
kairos:["Il change de masque, de voix et de nom. Il ne garde que sa dague.","« Lequel de moi veux-tu ? »"],
ombreaffamee:["Une ombre qui a dévoré son propriétaire et cherche le suivant.","« … »"],
sable:["Il n’a jamais dit un mot. Ses lames parlent pour lui.","« … »"],
mira:["Une empoisonneuse au sourire tendre et aux aiguilles fines.","« Tu ne sentiras rien. Au début. »"],
guetteur:["Il veille sur les toits du Voile. Rien ne lui échappe.","« Je t’ai vu venir. »"],
tom:["Un gamin des rues qui vole les bourses, puis les vies.","« C’était à toi ? »"],
novice:["Une élève du Voile qui lance plus de bombes fumigènes que de dagues.","« Pouf ! Disparue. Enfin, presque. »"],
ruelle:["Il garde les ruelles du Voile pour une poignée de pièces.","« Circulez. »"],
colombe:["Une messagère dont les pigeons portent parfois du poison.","« Un message pour toi. »"],
promethor:["Le premier titan de la Forge, réveillé après mille ans de sommeil.","« FORGÉ POUR DURER. »"],
vael:["Une génie de la mécanique qui répare ses alliés en plein combat.","« Une vis, deux vis, et c’est reparti ! »"],
broyeur:["Une machine de guerre qui ne sait faire qu’une chose. Elle la fait très bien.","« BROYER. »"],
leandre:["Il ralentit le temps autour de ses ennemis avec une montre à gousset.","« Tic. Tac. Trop tard. »"],
sentinelle:["Le septième modèle de garde automate. Les six premiers ont explosé.","« Protocole de protection activé. »"],
rosa:["Une inventrice qui a construit un canon à vapeur pour son bras.","« Attention, ça va faire boum ! »"],
rouage:["Un petit automate rond, courageux et un peu rouillé.","« Bip ! »"],
mecano:["Il graisse les machines et resserre les boulons de ses alliés.","« Je m’en occupe ! »"],
chaudron:["Un automate fournaise qui crache des flammes quand il est content.","« Fshhh ! »"],
bricolo:["Un robot fait de pièces détachées, curieux de tout.","« Ça, c’est quoi ? »"]
});
const FDESC={suaire:'Chevaliers-moines gardiens des morts. Robustes, ils protègent leurs alliés et soignent sous les coups.',cendre:'Nomades des terres brûlées. Rapides et féroces, ils frappent fort et frappent souvent.',puits:'Créatures nées de l’abîme. Voraces, elles se nourrissent de la douleur des autres.',noyes:'Nobles spectraux venus du lac. Rusés, ils volent le temps et sèment la peur.',carmin:'Vampires d’une lignée ancienne. Ils boivent la vie de leurs ennemis pour tenir debout.',meute:'Lycans des terres gelées. Rapides et sauvages, chaque mort les rend plus féroces.',ronces:'Sorcières de la forêt noire. Poisons, malédictions et racines qui repoussent toujours.',ossuaire:'Nécromanciens et morts relevés. Increvables, ils brisent les défenses ennemies.',voile:'Assassins de l’ombre. Critiques mortels et poisons, ils frappent avant d’être vus.',airain:'Automates et inventeurs. Blindés, ils encaissent, ripostent et protègent.'};
for(const k in FDESC){const v=FDESC[k];Object.defineProperty(FDESC,k,{get(){return tx(v)},enumerable:true})}
const KW=[['break armor','bad'],['Armor broken','bad'],['stun','bad'],['Stunned','bad'],['poison','bad'],['weaken','bad'],['lower DEF','bad'],['debuffs','bad'],['Taunt','good'],['Regeneration','good'],['Fury','good'],['Haste','good'],['Shields','good'],['Heals','good'],['heals','good'],['recovers','good'],['Recovers','good'],['Revives','good'],['survives','good'],['turn gauge','tm'],['critical hit','good'],['Acts again','good'],['Immune','good'],['Shoots','good'],['briser l’armure','bad'],['Armure brisée','bad'],['étourdissement','bad'],['étourdir','bad'],['étourdies','bad'],['empoisonner','bad'],['empoisonnées','bad'],['affaiblir','bad'],['affaiblies','bad'],['malus','bad'],['Provocation','good'],['Régénération','good'],['Fureur','good'],['Hâte','good'],['Bouclier','good'],['bouclier','good'],['Soigne','good'],['soigne','good'],['récupère','good'],['Récupère','good'],['Ramène','good'],['survit','good'],['jauge de tour','tm'],['jauge','tm'],['coup critique','good'],['Rejoue','good'],['Immunisée','good'],['Immunisé','good']];
const KWRE=new RegExp('('+KW.map(k=>k[0]).sort((a,b)=>b.length-a.length).join('|')+')','g');
const hi=t=>t.replace(/(\+?\d+(?:,\d+)? ?%|\+?\d+ (?:tours?|turns?)|1 (?:PV|HP))/g,'<b class="num">$1</b>').replace(KWRE,m=>`<span class="kw ${(KW.find(k=>k[0]===m)||[0,''])[1]}">${m}</span>`);
const STAR='<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.2l7.1-.6z"/></svg>';
const rstars=r=>`<span class="rstars" style="--rc:${RAR[r].c}">${`<img src="img/star_${r}.webp" alt="">`.repeat(RAR[r].i+1)}</span>`;
const skCards=(id)=>{const b=H[id];return `<div class="skgrid"><div class="skc pas"><h4><img class="skico" src="img/sk_passif.webp" alt="" title="${tx('Passif')}">${PAS[id][0]}</h4><p>${hi(PAS[id][1])}</p></div>${b.sk.map((s,k)=>`<div class="skc"><h4>${skI(s)}${s.n}<span class="tag2">${s.cd?`recharge ${s.cd} tours`:s.tg==='ae'?'zone':tx('attaque de base')}</span></h4><p>${hi(s.d)}</p></div>`).join('')}</div>`};
let rosterFam='all',rosterSort='rar',rosterQ='';
function vHeros(){const pw={};S.heroes.forEach(h=>pw[h.uid]=power(h));const hs=[...S.heroes].sort(rosterSort==='lvl'?(a,b)=>b.lvl-a.lvl||RAR[H[b.id].rar].i-RAR[H[a.id].rar].i:rosterSort==='pow'?(a,b)=>pw[b.uid]-pw[a.uid]:rosterSort==='name'?(a,b)=>H[a.id].n.localeCompare(H[b.id].n,'fr'):(a,b)=>RAR[H[b.id].rar].i-RAR[H[a.id].rar].i||b.lvl-a.lvl);if(!selHero||!S.heroes.find(h=>h.uid===selHero))selHero=hs[0].uid;
 const h=S.heroes.find(x=>x.uid===selHero),b=H[h.id],st=stats(h),inT=S.team.includes(h.uid),cost=30*h.lvl;setBg(b.look.img);
 const gear=k=>S.inv.find(i=>i.on===h.uid&&i.slot===k);
 const free=slotPick?S.inv.filter(i=>i.slot===slotPick).sort((a,b)=>RAR[b.rar].i-RAR[a.rar].i||b.lv-a.lv):[];
 const all=S.heroes.map(h=>stats(h)),mx=k=>Math.max(...all.map(x=>x[k]));
 const SB=[[tx('PV'),'hp','linear-gradient(90deg,hsl(352,83%,13%),hsl(352,67%,34%))'],[tx('ATQ'),'atk','linear-gradient(90deg,hsl(26,83%,13%),hsl(26,80%,36%))'],[tx('DÉF'),'def','linear-gradient(90deg,hsl(208,83%,13%),hsl(208,62%,38%))'],[tx('VIT'),'spd','linear-gradient(90deg,hsl(156,83%,13%),hsl(156,67%,32%))']];
 const nq=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const shown=hs.filter(x=>(rosterFam==='all'||H[x.id].fac===rosterFam)&&(!rosterQ||nq(H[x.id].n+' '+H[x.id].role).includes(nq(rosterQ))));
 const syn=synTxt(S.heroes.filter(x=>S.team.includes(x.uid)).map(x=>x.id));
 const cards=shown.map(x=>`<button class="rc tf ${x.uid===selHero&&heroOpen?'sel':''}" data-uid="${x.uid}" style="border-color:${RAR[H[x.id].rar].c};--rc:${RAR[H[x.id].rar].c}" title="${H[x.id].n}"><img src="${hImg(x)}" alt="" loading="lazy">${tourF(H[x.id].rar,hImg(x))}${topB(x)}${S.team.includes(x.uid)?'<i></i>':''}${(x.dup||0)&&(x.ev||0)<5?`<b class="evdot" title="${tx('Éveil possible')}"></b>`:''}<span><em>${H[x.id].n}</em><small>${tx('Niv.')} ${x.lvl} · ${fmt(pw[x.uid])}</small></span></button>`).join('');
 if(!heroOpen){$('#view').innerHTML=`<div class="roster"><div class="pills"><button data-rfam="all" class="${rosterFam==='all'?'on':''}">${tx('Tous')} (${S.heroes.length})</button>${FAMS.map(f=>`<button data-rfam="${f}" class="${rosterFam===f?'on':''}" style="color:${FAMC[f]}">${famI(f,'fpi')}${FAMS_N[f]}</button>`).join('')}<button data-tmopen="1" class="tmb2">${tx('Composer l’équipe')} (${S.team.length}/4)</button></div>${preSect()}
  <div class="pills"><input id="rq" type="search" placeholder="${tx('Chercher un héros ou un rôle')}" value="${rosterQ.replace(/"/g,'&quot;')}" style="background:#0c080b;border:1px solid var(--line);color:var(--ink);border-radius:8px;padding:7px 10px;font:inherit;min-width:200px">${[['rar',tx('Rareté')],['lvl',tx('Niveau')],['pow',tx('Puissance')],['name',tx('Nom')]].map(([k,t])=>`<button data-rsort="${k}" class="${rosterSort===k?'on':''}">${t}</button>`).join('')}<span class="small muted" style="align-self:center">${tx('{n} affiché{s}',{n:shown.length,s:shown.length>1?'s':''})}</span></div>
  <div class="rgrid big tf">${cards}</div></div>
`;return}
 $('#view').innerHTML=`<div class="hbar"><button data-hback="1" class="hback">${tx('‹ Tous les héros')}</button><input id="rq" type="search" placeholder="${tx('Chercher un héros')}" value="${rosterQ.replace(/"/g,'&quot;')}"></div><div class="hlay"><aside class="hside"><div class="rgrid side">${cards}</div></aside><div class="hmain"> <section class="show" style="--rc:${RAR[b.rar].c};--fc:${FAMC[b.fac]}">
  <div class="artw hsw" style="--rc:${RAR[b.rar].c}"><div class="art"><img src="${hImg(h)}" alt="">${topB(h)}<div class="artcap">${rstars(b.rar)}</div></div>${tourF(b.rar,hImg(h))}</div>
  <div>
   <div class="badges"><span class="badge" style="color:${RAR[b.rar].c}">${RAR[b.rar].n}</span><span class="badge" style="color:${AFF[b.aff].c}">◆ ${AFF[b.aff].n}</span><span class="badge">${b.role}</span>${h.ev?`<span class="badge" style="color:var(--gold)">${tx('Éveil')} ${h.ev}/5</span>`:''}${inT?`<span class="badge" style="color:var(--verd)">${tx('Dans l’équipe')}</span>`:''}</div>
   <h2 class="hname hn2">${famI(b.fac,'hfam')}<span>${b.n}<small style="color:${FAMC[b.fac]}">${FAC[b.fac]}</small></span></h2>
   <p class="lore">${LORE[h.id][0]}</p><p class="quote">${LORE[h.id][1]}</p>
   <div class="sbars" style="margin-bottom:0"><div class="sbar"><span>${tx('Niv.')} ${h.lvl}</span><div class="tr"><i style="width:${h.lvl<maxL(h)?h.xp/need(h.lvl)*100:100}%;background:var(--gold)"></i></div><b>${h.lvl<maxL(h)?`${Math.round(h.xp/need(h.lvl)*100)} % XP`:'max '+maxL(h)}</b></div></div>
   <div class="sbars">${SB.map(([n,k,c])=>`<div class="sbar"><span>${n}</span><div class="tr"><i style="width:${Math.max(6,st[k]/mx(k)*100)}%;background:${c}"></i></div><b>${fmt(st[k])}</b></div>`).join('')}</div>
   <p class="small sec">${tx('Critique')} ${Math.round(15+(st.x.crit||0)*100)} % · ${tx('Précision')} ${Math.round(st.x.acc||0)} · ${tx('Résistance')} ${Math.round(st.x.res||0)}${st.x.ls?` · ${tx('Vol de vie')} ${Math.round(st.x.ls*100)} %`:''}</p>
   <div class="row-btn"><button class="prim" id="lvlup" ${S.om<cost||h.lvl>=maxL(h)?'disabled':''}>${tx('Infuser +1 niveau · {c} ombres',{c:fmt(cost)})}</button><button id="tteam">${inT?tx('Retirer de l’équipe'):S.team.length>=4?tx('Ajouter (remplacer un héros)'):tx('Ajouter à l’équipe')}</button></div>
   ${syn?`<p class="syn">${tx('Synergies d’équipe :')} ${syn}</p>`:''}
   <div class="evasc">${evBox(h)}${ascBox(h)}</div>
  </div></section>
 <h3 class="sect">${tx('Compétences')}</h3>${skCards(h.id)}
 <h3 class="sect">${tx('Équipement ')}<button data-auto="1" class="mini-b">${tx('Équiper le meilleur')}</button></h3><p class="small" style="margin:0 0 8px">${setsOf(h).length?setsOf(h).map(([f,n])=>`<span style="color:${FAMC[f]}">${tx('Set')} ${FAMS_N[f]} (${n}) : ${SET[f].t2}${n>=3?', '+SET[f].t3:''}</span>`).join(' · '):`<span class="muted">${tx('2 objets du même set donnent un bonus, 3 objets un bonus de plus.')}</span>`}</p>
 <div class="slots">${Object.keys(SLN).map(k=>{const g=gear(k);return `<button class="slot ${slotPick===k?'sk on':''}" data-slot="${k}">${g?ico(g):''}<span><small>${SLN[k]}</small>${g?`<span style="color:${RAR[g.rar].c}">${iname(g)}</span><small>${stTxt(g)}</small><small style="color:${FAMC[g.fam]}">${tx('Set')} ${FAMS_N[g.fam]}</small>`:`<span class="muted">${tx('Vide, touchez pour équiper')}</span>`}</span></button>`}).join('')}</div>
 ${slotPick?`<div class="inv">${free.length?free.map(i=>`<div class="item" style="border-left-color:${RAR[i.rar].c}"><div class="irow">${ico(i)}<div><b style="color:${RAR[i.rar].c}">${iname(i)}</b> ${setTag(i)}<br><span class="small muted">${stTxt(i)}${i.on?` · ${tx('porté par')} ${H[S.heroes.find(x=>x.uid===i.on)?.id]?.n||'?'}`:''}</span></div></div><span>${i.on===h.uid?`<button data-unequip="${i.uid}">${tx('Retirer')}</button>`:`<button data-equip="${i.uid}">${tx('Équiper')}</button>`} ${i.up<10?`<button data-upg="${i.uid}" ${S.om<upCost(i)?'disabled':''}>${tx('Améliorer')} · ${fmt(upCost(i))}</button>`:''}</span></div>`).join(''):`<p class="muted small">${tx('Aucun {x} dans l’inventaire. La campagne et la Crypte en font tomber.',{x:SLN[slotPick].toLowerCase()})}</p>`}</div>`:''}</div></div>`;
 const se=document.querySelector('.rgrid.side .sel');if(se)se.scrollIntoView({block:'nearest'})}
const evPips=h=>`<span class="evp" title="${tx('Éveil')} ${h.ev||0}/5">${[0,1,2,3,4].map(k=>`<i class="${k<(h.ev||0)?'on':''}"></i>`).join('')}</span>`;
function awakenCine(h){const b=H[h.id],fc=FAMC[b.fac]||'#e48a4c',o=document.createElement('div');o.id='awk';o.style.setProperty('--fc',fc);o.style.setProperty('--rc',RAR[b.rar].c);
const SHD=[{"p":"50.4% 40.8%,58.0% 40.8%,56.8% 44.8%","x":55.1,"y":42.2,"j":0},{"p":"58.0% 40.8%,74.2% 41.5%,67.2% 48.9%,56.8% 44.8%","x":64.0,"y":44.0,"j":1},{"p":"74.2% 41.5%,99.9% 37.2%,87.6% 57.7%,67.2% 48.9%","x":82.2,"y":46.3,"j":2},{"p":"99.9% 37.2%,121.9% 42.0%,106.5% 71.4%,87.6% 57.7%","x":104.0,"y":52.1,"j":3},{"p":"121.9% 42.0%,154.0% 44.7%,141.2% 93.7%,106.5% 71.4%","x":130.9,"y":62.9,"j":4},{"p":"49.4% 41.3%,56.8% 44.8%,50.8% 48.9%","x":52.3,"y":45.0,"j":0},{"p":"56.8% 44.8%,67.2% 48.9%,48.8% 60.1%,50.8% 48.9%","x":55.9,"y":50.7,"j":1},{"p":"67.2% 48.9%,87.6% 57.7%,45.7% 72.6%,48.8% 60.1%","x":62.3,"y":59.9,"j":2},{"p":"87.6% 57.7%,106.5% 71.4%,47.8% 89.9%,45.7% 72.6%","x":71.9,"y":72.9,"j":3},{"p":"106.5% 71.4%,141.2% 93.7%,59.7% 133.4%,47.8% 89.9%","x":88.8,"y":97.1,"j":4},{"p":"50.2% 41.2%,50.8% 48.9%,45.3% 48.0%","x":48.8,"y":46.0,"j":0},{"p":"50.8% 48.9%,48.8% 60.1%,39.3% 53.8%,45.3% 48.0%","x":46.0,"y":52.7,"j":1},{"p":"48.8% 60.1%,45.7% 72.6%,26.5% 73.8%,39.3% 53.8%","x":40.0,"y":65.1,"j":2},{"p":"45.7% 72.6%,47.8% 89.9%,13.4% 92.9%,26.5% 73.8%","x":33.3,"y":82.3,"j":3},{"p":"47.8% 89.9%,59.7% 133.4%,4.8% 109.4%,13.4% 92.9%","x":31.4,"y":106.4,"j":4},{"p":"49.9% 41.6%,45.3% 48.0%,42.6% 43.6%","x":45.9,"y":44.4,"j":0},{"p":"45.3% 48.0%,39.3% 53.8%,26.7% 49.7%,42.6% 43.6%","x":38.5,"y":48.8,"j":1},{"p":"39.3% 53.8%,26.5% 73.8%,13.2% 52.4%,26.7% 49.7%","x":26.4,"y":57.4,"j":2},{"p":"26.5% 73.8%,13.4% 92.9%,-5.3% 61.2%,13.2% 52.4%","x":11.9,"y":70.1,"j":3},{"p":"13.4% 92.9%,4.8% 109.4%,-55.1% 91.0%,-5.3% 61.2%","x":-10.6,"y":88.6,"j":4},{"p":"50.2% 41.5%,42.6% 43.6%,42.3% 39.0%","x":45.0,"y":41.4,"j":0},{"p":"42.6% 43.6%,26.7% 49.7%,31.2% 34.8%,42.3% 39.0%","x":35.7,"y":41.8,"j":1},{"p":"26.7% 49.7%,13.2% 52.4%,14.5% 27.9%,31.2% 34.8%","x":21.4,"y":41.2,"j":2},{"p":"13.2% 52.4%,-5.3% 61.2%,-7.4% 20.8%,14.5% 27.9%","x":3.8,"y":40.6,"j":3},{"p":"-5.3% 61.2%,-55.1% 91.0%,-70.3% 4.8%,-7.4% 20.8%","x":-34.5,"y":44.4,"j":4},{"p":"49.6% 41.3%,42.3% 39.0%,45.7% 35.9%","x":45.9,"y":38.7,"j":0},{"p":"42.3% 39.0%,31.2% 34.8%,36.5% 25.3%,45.7% 35.9%","x":38.9,"y":33.8,"j":1},{"p":"31.2% 34.8%,14.5% 27.9%,30.1% 15.7%,36.5% 25.3%","x":28.1,"y":25.9,"j":2},{"p":"14.5% 27.9%,-7.4% 20.8%,25.2% -2.6%,30.1% 15.7%","x":15.6,"y":15.4,"j":3},{"p":"-7.4% 20.8%,-70.3% 4.8%,-5.2% -41.6%,25.2% -2.6%","x":-14.4,"y":-4.7,"j":4},{"p":"50.4% 41.1%,45.7% 35.9%,50.5% 35.3%","x":48.9,"y":37.4,"j":0},{"p":"45.7% 35.9%,36.5% 25.3%,51.9% 25.3%,50.5% 35.3%","x":46.2,"y":30.4,"j":1},{"p":"36.5% 25.3%,30.1% 15.7%,54.9% 9.4%,51.9% 25.3%","x":43.4,"y":18.9,"j":2},{"p":"30.1% 15.7%,25.2% -2.6%,58.0% -16.7%,54.9% 9.4%","x":42.1,"y":1.4,"j":3},{"p":"25.2% -2.6%,-5.2% -41.6%,61.6% -46.3%,58.0% -16.7%","x":34.9,"y":-26.8,"j":4},{"p":"49.8% 41.0%,50.5% 35.3%,57.4% 36.2%","x":52.6,"y":37.5,"j":0},{"p":"50.5% 35.3%,51.9% 25.3%,66.9% 31.4%,57.4% 36.2%","x":56.7,"y":32.0,"j":1},{"p":"51.9% 25.3%,54.9% 9.4%,84.9% 17.4%,66.9% 31.4%","x":64.7,"y":20.9,"j":2},{"p":"54.9% 9.4%,58.0% -16.7%,101.3% 13.5%,84.9% 17.4%","x":74.8,"y":5.9,"j":3},{"p":"58.0% -16.7%,61.6% -46.3%,160.9% -5.0%,101.3% 13.5%","x":95.5,"y":-13.6,"j":4},{"p":"50.5% 40.9%,57.4% 36.2%,58.0% 40.8%","x":55.3,"y":39.3,"j":0},{"p":"57.4% 36.2%,66.9% 31.4%,74.2% 41.5%,58.0% 40.8%","x":64.1,"y":37.5,"j":1},{"p":"66.9% 31.4%,84.9% 17.4%,99.9% 37.2%,74.2% 41.5%","x":81.5,"y":31.9,"j":2},{"p":"84.9% 17.4%,101.3% 13.5%,121.9% 42.0%,99.9% 37.2%","x":102.0,"y":27.5,"j":3},{"p":"101.3% 13.5%,160.9% -5.0%,154.0% 44.7%,121.9% 42.0%","x":134.5,"y":23.8,"j":4}];
let cr='<b class="g"></b><b class="c"></b><u></u>';for(let k=0;k<14;k++){const a=Math.random()*6.28,d=40+Math.random()*120;cr+=`<s style="--w:${3+Math.random()*6}px;--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;--r:${Math.random()*720-360}deg;--d:${.9+Math.floor(Math.random()*6)*.25}s"></s>`}
const sd=SHD.map(s=>{const dx=s.x-50,dy=s.y-41,m=Math.hypot(dx,dy)||1,f=(1.6+Math.random()*1.4)*(4-Math.min(s.j,3)*.5);return `<i style="clip-path:polygon(${s.p});--cx:${s.x}%;--cy:${s.y}%;--x:${dx/m*f*60}px;--y:${dy/m*f*60+40}px;--r:${(Math.random()-.5)*70}deg;animation-delay:${Math.random()*.08}s"></i>`}).join('');
let em='';for(let k=0;k<34;k++){const s=3+Math.random()*6;em+=`<i class="awem" style="left:${Math.random()*100}%;--s:${s}px;--t:${2.5+Math.random()*3}s;--d:${Math.random()*3}s;--x:${(Math.random()-.5)*160}px"></i>`}
o.innerHTML=`<div class="awry"></div><div class="awsg"></div>${em}<div class="awsc">${'<i></i>'.repeat(5)}</div><div class="awst"><img class="aw0" src="${b.look.img}" alt=""><img class="aw1" src="${hImg(h)}" alt=""><div class="awcr">${cr}</div><div class="awsd" style="--im:url('${absU(b.look.img)}')">${sd}</div></div><div class="awon"></div><div class="awon b"></div><div class="awtx"><div class="awbn"><span>ÉVEILLÉ</span></div><b>${b.n}</b></div><div class="awfl"></div><div class="awgo">${tx('Toucher pour continuer')}</div>`;
document.body.appendChild(o);{const r=o.querySelector('.awst').getBoundingClientRect();o.style.setProperty('--cy',r.top+r.height/2+'px')}const T=[],at=(ms,f)=>T.push(setTimeout(f,ms));
o.querySelectorAll('.awsc i').forEach((x,k)=>at(120+k*130,()=>{x.classList.add('on');tone(330+k*70,660+k*140,.25,'triangle',.05)}));
tone(70,420,2.4,'sawtooth',.035,.3);for(let k=0;k<6;k++)tone(2400-k*180,300,.09,'square',.025,.85+k*.25);tone(55,110,2.4,'sine',.08,.3);
at(2500,()=>{o.classList.add('flash');tone(160,38,1.1,'sine',.22);tone(900,1800,.6,'triangle',.06,.05);try{play('reveal','l')}catch(e){}});
at(3300,()=>o.classList.add('title'));at(4300,()=>o.classList.add('done'));
const t0=Date.now();o.addEventListener('click',()=>{if(Date.now()-t0<900)return;if(!o.classList.contains('flash')){T.forEach(clearTimeout);o.classList.add('flash','title','done');return}if(o.classList.contains('out'))return;o.classList.add('out');setTimeout(()=>o.remove(),450)})}
function preSect(){return `<section class="presec"><div class="presh"><h3>${tx('Mes équipes')}</h3><span class="muted small">${tx('Tes équipes par défaut, à charger en un geste avant chaque combat (campagne, tour, cryptes, arène).')}</span></div><div class="pregrid">${[...Array(NPRE).keys()].map(k=>{const hs=preH(k),on=hs.length&&hs.length===S.team.length&&hs.every((h,i)=>h.uid===S.team[i]),pw=hs.reduce((a,h)=>a+power(h),0);
 return `<div class="prec ${on?'on':''} ${hs.length?'':'vide'}"><div class="prect"><b>${esc(preN(k))}</b><button class="mini-b" data-pren="${k}" title="${tx('Renommer')}">✎</button>${on?`<span class="tl">${tx('Active')}</span>`:''}</div><button class="precm" data-pedit="${k}" title="${tx('Modifier')}">${[0,1,2,3].map(j=>hs[j]?`<img src="${hImg(hs[j])}" alt="" style="border-color:${RAR[H[hs[j].id].rar].c}">`:'<i>+</i>').join('')}</button><div class="precb">${hs.length?`<small>${fmt(pw)} puissance</small><button class="mini-b" data-puse="${k}" ${on?'disabled':''}>${tx('Utiliser')}</button><button class="mini-b ghost" data-pclr="${k}" title="${tx('Vider')}">×</button>`:`<button class="mini-b" data-pedit="${k}">${tx('Créer')}</button>`}</div></div>`}).join('')}</div></section>`}
const itip=t=>`<span class="itip" tabindex="0" role="button" aria-label="${tx('Explication')}">i<span class="itipb">${t}</span></span>`;
function evBox(h){const e=h.ev||0,d=h.dup||0,can=e<5&&d>0,s0=stats(h);let s1=null;if(e<5){h.ev=e+1;s1=stats(h);h.ev=e}
 const fl=[0,1,2,3,4].map(k=>`<i class="${k<e?'on':k<e+d?'av':''}"></i>`).join(''),R=Math.round,row=(n,a,b)=>`<span>${n} ${fmt(R(a))} → <b class="up">${fmt(R(b))}</b></span>`;
 const cmp=`<div class="itcmp"><figure><img src="img/fenrhal.jpg" alt=""><figcaption>Fenrhal<br>normal</figcaption></figure><span>→</span><figure class="aw"><img src="img/aw_fenrhal.jpg" alt=""><figcaption>Fenrhal<br>${tx('éveillé')}</figcaption></figure></div>`,stt=e<5?`<div class="evst">${row(tx('PV'),s0.hp,s1.hp)}${row(tx('ATQ'),s0.atk,s1.atk)}${row(tx('DÉF'),s0.def,s1.def)}${row(tx('VIT'),s0.spd,s1.spd)}</div>`:'';
 return `<div class="asc evb ${can?'can':''} ${e>=5?'evmax':''}"><div class="evg" title="${tx('Éveil')} ${e}/5">${fl}</div><div><b>${tx('Éveil')} ${e}/5</b> ${itip(tx('<b>L’éveil</b> renforce un héros grâce à ses doublons. Chaque doublon invoqué donne un écho, et un écho fait monter l’éveil d’un cran (5 au maximum). Chaque cran augmente PV, ATQ, DÉF et VIT. À l’éveil 5 : +40 % PV, ATQ, DÉF, +10 VIT, et le héros change d’apparence.')+cmp+(stt?`<b>${tx('Prochain cran')}</b>`+stt:''))}
  ${e>=5?`<div class="evfull"><span><small>${tx('Éveil complet')}</small><b>${tx('+40 % PV · ATQ · DÉF')}</b><em>${tx('+10 VIT')}</em></span></div>`:''}
  ${e<5?`<br><span class="small">${tx('Échos disponibles : ')}<b style="color:${d?'var(--gold)':'inherit'}">${d}</b></span>`:''}</div>
  ${e<5?`<div class="row-btn" style="margin:0"><button class="prim" data-evup="1" ${can?'':'disabled'}>${d?tx('Éveiller · 1 écho'):tx('Aucun écho')}</button></div>`:''}</div>`}
function ascBox(h){const a=h.asc||0,c=ascCost(h),atMax=h.lvl>=maxL(h),can=a<5&&atMax&&S.ess>=c.ess&&S.om>=c.om,rv=relV(h);
 const gems=[0,1,2,3,4].map(k=>`<i class="${k<a?'on':''}"></i>`).join('');
 return `<div class="asc"><div class="ascg" title="${tx('Ascension')} ${a}/5">${gems}</div><div><b>${tx('Ascension')} ${a}/5</b> ${itip(tx('<b>L’ascension</b> repousse la limite de niveau d’un héros. Chaque palier (5 au maximum) ajoute 10 niveaux possibles et +10 % à toutes ses stats. Il faut d’abord atteindre le niveau maximum actuel, puis payer des essences d’ascension et des ombres. « Libérer » renvoie le héros contre une partie de ces ressources.')+(a<5?`<br><b>${tx('Prochain palier')}</b><br>${tx('Niveau max {a} → {b}',{a:maxL(h),b:maxL(h)+10})}${atMax?'':` ${tx('(atteins d’abord le niveau {a})',{a:maxL(h)})}`}<br>${tx('Coût : {e} essences, {o} ombres',{e:c.ess,o:fmt(c.om)})}`:''))}</div>
  <div class="row-btn" style="margin:0">${a<5?`<button class="prim" data-asc="1" ${can?'':'disabled'}>${tx('Élever')}</button>`:''}<button data-rel="1" class="ghost" title="${tx('Rend {e} essences et {o} ombres',{e:rv.ess,o:rv.om})}">${tx('Libérer')}</button></div></div>`}
function setBg(src){const l=document.getElementById('bgl');if(!l)return;if(!src){l.style.backgroundImage='none';return}l.style.backgroundImage=`url("${src}")`;const m=src.match(/img\/([a-z]+)\.jpg/);if(m&&H[m[1]]){const im=new Image();im.onerror=()=>{l.style.backgroundImage=`url("img/f_${H[m[1]].fac}.jpg")`};im.src=src}}
