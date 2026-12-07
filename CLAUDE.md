# Les Cendres de Morvane : carte du code

Jeu web statique (Cloudflare, PWA), sans bundler. `index.html` ne contient que la structure de la page (barre du haut, `#view`, `#modal`) et charge les fichiers ci-dessous dans l'ordre. **Lis seulement le fichier qui concerne ta tâche** ; pour trouver une fonction ou une classe CSS : `grep -n "function vShop" js/*.js` ou `grep -ln "\.cnode" css/*.css`.

## Règles importantes

- Scripts classiques chargés en séquence : tous les `const`, `let` et `function` de premier niveau sont partagés entre les fichiers. Pas de `import`/`export`.
- L'ordre des `<script>` compte : du code exécuté **au chargement** (hors fonction) ne peut utiliser que ce qui est défini dans un fichier plus haut. Dans une fonction appelée plus tard (clic, `go()`), tout est disponible.
- Deux noms de premier niveau identiques dans deux fichiers cassent le jeu (« Identifier has already been declared ») : vérifie avec `grep` avant d'en créer un.
- Nouveau fichier `css/` ou `js/` : l'ajouter dans `index.html` **et** dans la liste `CORE` de `sw.js`, puis augmenter la version `V` de `sw.js`.
- Images en CSS : dans `css/*.css`, les chemins sont `url(../img/…)`. En JS, une variable CSS inline qui contient une image (`style="--x:url(…)"`) doit passer par `absU('img/…')`, sinon le chemin se résout depuis `css/`.
- Le service worker prend HTML, CSS et JS sur le réseau d'abord, donc pas besoin de changer sa version pour une simple modification de code.

## JS (dans l'ordre de chargement)

| Fichier | Contenu |
|---|---|
| `js/donnees/personnages.js` | `absU`, affinités `AFF`, familles `FAC`, raretés `RAR`, les 100 héros `H`, ennemis et boss `EN`, passifs `PAS`, chapitres `CH`, `AWK` (héros à portrait éveillé) |
| `js/donnees/campagne.js` | Étapes `CHX`/`STG`, objets `ITN`/`ITI`, difficultés `DIF`, formules (niveau, coûts d'ascension, récompenses de campagne) |
| `js/etat.js` | Sauvegarde `S`, `fresh`, `save`, `migrate`, `give`, énergie, connexion quotidienne, `toast`, succès, sets d'objets, stats et synergies, `power` |
| `js/dessins.js` | Portraits SVG de secours, scènes, icônes de ressources `ICO` |
| `js/interface.js` | `view`, barre de ressources `renderRes`, page Succès, infobulle de combat, réglages |
| `js/boutique.js` | Boutique `vShop`, pacte, cadeau de connexion |
| `js/carte.js` | Carte de Morvane `vHub`, **routeur `go(v)`**, carte de campagne `vCamp` |
| `js/heros.js` | Lore, page Héros `vHeros`, fiche héros, éveil (`awakenCine`), ascension |
| `js/codex.js` | Codex et bestiaire |
| `js/inventaire.js` | Inventaire et objets `vInv`, `vInvent` |
| `js/semaine.js` | Famille et éclat de la semaine |
| `js/marchand.js` | Marchand ambulant |
| `js/evenements.js` | Événements de jeu (Lune de sang…) `vEvent` |
| `js/forge.js` | Forge et fusion |
| `js/crypte.js` | Crypte des reliques |
| `js/arene.js` | Arène illustrée, `vFosse` |
| `js/defis.js` | Défis du jour `vDaily`, boss de clan |
| `js/tour.js` | Tour des Damnés |
| `js/invocation.js` | Invocation (`pull`, `summon`, pitié) |
| `js/equipes.js` | Icônes de compétences, éditeur d'équipes `openTeam` |
| `js/preparation.js` | Page de préparation avant combat `vPrep`, cinématique d'invocation |
| `js/combat.js` | Création des unités, lancement des combats (campagne, donjon, clan, arène), rendu du champ de bataille |
| `js/audio.js` | Sons et musique générés (Web Audio) |
| `js/effets.js` | Effets visuels et ultimes animées |
| `js/combat-actions.js` | Moteur de combat : `hit`, `heal`, mort, IA, fin de tour, victoire `finish`, butin `genItem` |
| `js/histoire.js` | Histoire, dialogues, tutoriel |
| `js/clics.js` | **Gestionnaire de clics global** : tous les `data-*` des boutons sont traités ici |
| `js/accueil.js` | Écran d'accueil, import/export de sauvegarde, choix d'avatar |
| `js/guildes.js` | Guildes (Supabase) |
| `js/recompenses.js` | Animation des récompenses, farm et braises |
| `js/en-ligne.js` | Sauvegarde en ligne, classement, arène contre vrais joueurs |
| `js/main.js` | Démarrage : `go('hub')`, plein écran, installation PWA, service worker |

## CSS (dans l'ordre, les derniers écrasent les premiers)

| Fichier | Contenu |
|---|---|
| `css/base.css` | Variables, fond, boutons, mise en page générale |
| `css/combat.css` | Combat et effets de combat |
| `css/ecrans.css` | Quotidien, sets, tutoriel, plein écran, fiche héros, codex, inventaire |
| `css/interface.css` | Curseur, barre du haut, écrans divers (v1) |
| `css/illustrations.css` | Paquets, cartes, écrans illustrés (marchand, crypte, arène, forge, défis, événements) |
| `css/paysage.css` | Téléphone en paysage, cinématique d'éveil |
| `css/telephone.css` | Ergonomie téléphone (v2) |
| `css/barre-haut.css` | Barre du haut unique (v3) |
| `css/campagne.css` | Campagne v3 : carte plein écran, récompenses, préparation |
| `css/heros.css` | Héros v3 : palette verte, infobulles, équipes |
| `css/quete.css` | Quête et éclat de la semaine |

## Autres

- `img/` : images (`img/<id>.jpg` = portrait de héros).
- `sw.js` : service worker (cache hors ligne), `manifest.json` : PWA.
- `supabase/` : schéma SQL et fonctions (guildes, sauvegarde en ligne, paiements Stripe).
