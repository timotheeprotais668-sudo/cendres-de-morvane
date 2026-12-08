# Les Cendres de Morvane : brief univers (pour générer prompts images, vidéos, textes)

À donner tel quel à Claude avant de demander un prompt. Tout est ici, pas besoin d'autre accès. Les prompts finaux d'image se rédigent en anglais, le reste en français.

## 1. Le jeu en 30 secondes

RPG au tour par tour, gacha dark fantasy, jouable sur téléphone et navigateur (PWA). Le royaume de **Morvane** est tombé : les morts ne restent plus sous terre, le Puits (un abîme vivant) a rouvert, des clans de monstres, de vampires, de sorcières et de machines se disputent les ruines. On invoque des héros, on les monte en niveau, on les **éveille**, on forme des équipes de 4 pour la campagne, l'arène, la Tour des Damnés, la Crypte des reliques et le boss de guilde (le « Gouffre »).

- **100 héros** : 10 clans × 10 (1 légendaire, 2 épiques, 3 rares, 4 communs).
- **Raretés** : Commun (gris), Rare (bleu), Épique (violet), Légendaire (or).
- **Affinités** : Sang > Givre > Fer > Sang (triangle). Sang rouge `#d04558`, Givre bleu pâle `#86c3cf`, Fer gris `#b8b2a4`.
- **Rôles** : Attaque, Défense, Soutien, Contrôle, Vol de vie.
- **Campagne, 6 chapitres** : Cimetière d'Ourle (boss Le Prévôt Pourri), Marais de Velne (Nébreuse, reine des Brumes), Bouche du Puits (Azhrak, le Puits-Vivant), Ruines de Carmin (Vespérine, comtesse Carmin), Forêt des Ronces (L'Arbre-Mère sépulcral), Cité d'Airain (Le Colosse changeant). Ennemis courants : goules de cendre, acolytes du Puits, chevaliers creux, spectres noyés, molosses d'os, servants carmin, nuées de vespertilions, sorcières des ronces, automates rouillés.

**Ton** : sombre, gothique, mélancolique, avec une pointe d'insolence et d'humour noir dans les répliques. Beau mais dangereux. Jamais gore gratuit, jamais comique.

**Style visuel** : « dark fantasy gacha », illustration peinte (painterly), très détaillée, lumière volumétrique, particules, cadrage 3:4 pour les portraits. Pas d'anime, pas de cartoon, pas de 3D, pas de photo. Interface en palettes sombres (noir, braise, or terni).

## 2. Les 10 clans

| Clan (id) | Couleur UI | Vibe | Matière quand éveillé | Petits détails | Décor | Palette |
|---|---|---|---|---|---|---|
| Ordre du Suaire (suaire) | crème `#e3d6bf` | Clergé, inquisiteurs, saints morts. Dévot, sévère | holy white-gold light, pale candle smoke | candle flames, red wax seals | candlelit chapel crypt | cream, ivory, gold |
| Clans de Cendre (cendre) | orange braise `#e48a4c` | Tribus chamaniques, berserkers, corbeaux | drifting ash, grey smoke | glowing orange cinders | ash plain around a clan bonfire | grey, charcoal, ember orange |
| Engeance du Puits (puits) | rouge `#d4485f` | Démons, écorchés, faim sans fond | sulfur smoke, molten gold light | broken chain links, sparks | edge of a burning abyss | crimson, black, molten gold |
| Cour des Noyés (noyes) | turquoise `#62bdb8` | Noyés, pirates, veuves, reine du lac | dark sea water, pale mist | pearls, droplets, seaweed | drowned shipwreck on a still dark lake | teal, pale blue, silver |
| Maison Carmin (carmin) | rose sang `#c0506e` | Vampires aristocrates, élégants, prédateurs | red mist, blood vapor | rose petals | gothic manor hall | crimson, black, silver |
| Meute du Givre (meute) | bleu glace `#9cc4e4` | Loups, chasseurs, hiver, instinct | blizzard snow, frost | snowflakes, frost runes | frozen pine forest under the moon | white, silver, pale blue |
| Sabbat des Ronces (ronces) | vert `#7fae5a` | Sorcières, poisons, forêt vivante | leaves, moss, green pollen mist | fireflies, small thorns | dark witch forest | deep green, moss, gold |
| L'Ossuaire (ossuaire) | violet `#b9a2d9` | Liches, squelettes, âmes errantes | violet ghost mist, wandering souls | tiny bone fragments | bone ossuary crypt | violet, ivory, black |
| Le Voile (voile) | indigo `#6f74c9` | Assassins, voleurs, masques, nuit | living shadow, starlight | stardust, silver glints | moonlit rooftops | indigo, violet, silver |
| Forge d'Airain (airain) | bronze `#c8955a` | Machines, ingénieurs, vapeur, titans | liquid brass, golden steam | tiny floating cogs, sparks | ruined steam forge | bronze, copper, gold |

**Gouffre (boss de guilde)** : trois boss visuels qui tournent, Le Prévôt Pourri (cimetière, pourriture et os), Nébreuse (brumes et eaux noires), Azhrak (le Puits-Vivant, chair, or en fusion, abîme). Fonds `cb_gouffre_*`.

## 3. Légendaires (1 par clan)

| Héros | Clan | Rôle / affinité | Perso | Apparence clé | Réplique |
|---|---|---|---|---|---|
| Aurélie, Reine Sanguine | Carmin | Attaque, Givre | Impératrice vampire, 5 siècles sans eau, hypnotique, royale | longs cheveux blond argenté, yeux rubis, couronne rubis, ailes de chauve-souris | « Agenouille-toi. Ton sang est plus beau de près. » |
| Morg l'Ancien | Puits | Défense, Fer | Géant primordial, dormait avant Morvane, méprise tout | grandes cornes recourbées, manteau, chaînes brisées, sigil doré dans la poitrine | « J'ai vu naître vos dieux. Je les verrai mourir. » |
| Rhoska Dent-de-Braise | Cendre | Attaque, Sang | Guerrière insolente et rieuse | cheveux sauvages, collier de dents de dragon brûlantes, grande hache | « Brûle avec moi, ou brûle seul ! » |
| La Dame Pâle | Noyés | Soutien, Givre | Reine du lac depuis mille hivers, ramène les morts mais n'oublie aucune dette | très longs cheveux argent, robe de dentelle, couronne or et perles, yeux aigue-marine | « Reviens, mon enfant. L'eau n'a pas fini avec toi. » |
| Saint Évariste, le Linceul Vivant | Suaire | Défense, Fer | Premier saint, mort depuis 3 siècles, juge silencieux | heaume doré sans visage, armure, linceul, masse | « Je ne suis pas revenu. Je ne suis jamais parti. » |
| Fenrhal, le Loup-Hiver | Meute | Attaque, Fer | Roi de la Meute, l'hiver arrive quand il hurle | tête de loup, couronne de bois de glace, yeux bleu glacier, fourrure | « La meute ne pardonne pas. La meute n'oublie pas. » |
| Mère Épine, la Sorcière-Forêt | Ronces | Contrôle, Fer | Plus vieille sorcière, devenue la forêt, vénéneuse et séductrice | couronne de branches épineuses, yeux or, longue chevelure verte, vignes | « Tout ce qui meurt nourrit mes racines. » |
| Le Roi-Ossement Malgrave | Ossuaire | Contrôle, Sang | Roi liche, a vaincu la mort puis l'a enchaînée sur son trône | crâne à couronne d'épines d'os, yeux violets, trône d'os, fantômes enchaînés | « La mort est une servante. Je suis son maître. » |
| Nuit-Blanche, la Lame Invisible | Voile | Attaque, Sang | Maîtresse du Voile, personne n'a vu son visage et vécu, joueuse et inquiétante | masque de porcelaine blanc, cheveux argent, lames de lune | « Tu es déjà mort. Tu ne le sais pas encore. » |
| Prométhor, Titan d'Airain | Airain | Défense, Givre | Premier titan de la Forge, réveillé après 1000 ans, fier | corps de laiton, cœur de fournaise, halo d'engrenage, plaques flottantes | « FORGÉ POUR DURER. » |

## 4. Épiques (2 par clan)

| Héros | Clan | Rôle | Perso | Apparence clé |
|---|---|---|---|---|
| Père Aldric le Cierge-Noir | Suaire | Soutien | Dernier prêtre d'Ourle, ses fidèles sont revenus en cendres | vieux, aveugle, barbe grise, couronne de cierges noirs, encensoir à flamme noire, livre de prières |
| Liesse-aux-Chaînes | Suaire | Contrôle | Pénitente qui aime le poids de ses chaînes | voile, armure-robe, couronne de fer, chaînes aux bras |
| Kaelis Cendrevoix | Cendre | Contrôle | Chamane dont la voix gèle ce qu'elle touche | coiffe de crâne à cornes, plumes, flûte en os |
| Thorvane Brise-Serment | Cendre | Attaque | Berserker sans roi, a rompu son serment | capuche de loup, deux haches, tatouages de braise |
| Karnach le Dévoreur | Puits | Défense | Forteresse de chair qui abrite ses alliés | colosse, gueule immense, crochet de fer, chaînes |
| Vermis, l'Enfant du Puits | Puits | Contrôle | Enfant tombée il y a un siècle, sourire trop large. **Enfant : toujours habillé et neutre** | enfant pâle, cheveux blancs, yeux dorés, tunique en lambeaux |
| Le Comte Sel-Amer | Noyés | Contrôle | Seigneur d'un navire englouti, collectionne les âmes, aristocrate froid | tricorne à plume, manteau de capitaine, canne à crâne, lanterne |
| Ysolde la Veuve-Lame | Noyés | Attaque | Époux noyé le soir des noces, danse avec ceux qu'elle tue | longs cheveux noirs, coiffe de coquillage, rapière d'argent, robe de deuil |
| Lord Malvérin | Carmin | Contrôle | Hypnotiseur, signe ses contrats avec le sang des autres, arrogant | blond, manteau de velours à col haut, canne à rubis, yeux rubis |
| Séraphine aux Mille Roses | Carmin | Soutien | Ses roses soignent les alliés et piquent les autres, mélancolique | cheveux blonds bouclés, robe de dentelle et velours, bouquet de roses sombres |
| Le Hurleur Sans-Lune | Meute | Contrôle | Loup qui a dévoré la lune, toujours affamé | loup squelettique, crâne à crocs, côtes visibles, griffes gelées |
| Nyssa Croc-d'Argent | Meute | Attaque | Chasseresse à moitié changée, joueuse et féroce | cheveux argent, oreilles et crocs de loup, harnais de cuir |
| L'Homme-Ronce | Ronces | Défense | Géant d'épines, protège le Sabbat sans savoir pourquoi, presque muet | tête de cerf en crâne, bois, griffes de racines, écorce et mousse |
| Morgane des Brumes Vertes | Ronces | Contrôle | Brasse des poisons qui sentent la menthe et la mort, malicieuse | grand chapeau de sorcière à fleurs violettes, robes en lambeaux |
| Silène la Fileuse d'Âmes | Ossuaire | Soutien | Tisse les âmes pour recoudre les vivants, patiente | longs cheveux blonds, couronne de petits crânes, robe lacée d'os, fils d'âmes |
| Le Colosse d'Os | Ossuaire | Défense | Mille squelettes fusionnés, parle au pluriel | géant de crânes empilés, couronne d'os hérissée |
| Kaïros aux Mille Visages | Voile | Contrôle | Change de masque, de voix et de nom, farceur | capuche en cuir, masques de porcelaine, dague |
| L'Ombre Affamée | Voile | Attaque | Ombre qui a dévoré son propriétaire, ne parle pas | silhouette maigre, masque blanc fêlé, longues griffes d'argent |
| Ingénieure Céleste Vael | Airain | Soutien | Génie qui répare ses alliés en plein combat, enjouée | longue tresse rousse, lunettes de laiton, bras mécanique, petits drones |
| Le Broyeur | Airain | Attaque | Machine de guerre qui ne sait faire qu'une chose | masse de métal, gueule de fournaise, scies circulaires |

## 5. Rares et communs (par clan)

Les 70 autres héros, pour référence de noms. Rares puis communs.

- **Suaire** : Brannoc Garde-Tombe, Sœur Ombline, Mathilde Clou-de-Croix (inquisitrice, arbalète à clous de cercueil) / Tibalt le Fossoyeur, Frère Anselme, Gaspard l'Écuyer, Berthe la Cirière
- **Cendre** : Mère Corbeau, Héron Noir, Ulka des Cendres Froides (chamane aveugle aux loups fantômes) / Brok le Porte-Feu, Sigrun Pied-Léger, Vieux Hrafn, Asa la Tanneuse
- **Puits** : Ghaast le Rongeur, Valtir l'Écorché, Sarzha la Tentatrice / Diablotin de Soufre, Gorgo le Chaîné, Fumerolle, Bruk Corne-Cassée
- **Noyés** : Perle-Noire, Maël le Sonneur, Capitaine Ardoise / Grisaille, Nérine la Lavandière, Ressac, Petit Mousse
- **Carmin** : Valentin le Duelliste, Dame Corneille, Baron Ferrance / Valet Pâle, Lise la Servante, Gardien des Cryptes, Petit Vicomte
- **Meute** : Torvik Pelage-Gris, Ylva la Traqueuse, Ancien Sköll / Louveteau Brann, Hilde Crocs-Courts, Éclaireur Rune, Mère Louve
- **Ronces** : Agathe la Cueilleuse, Corvin le Sorcier, Dame Belladone / Apprentie Lys, Grumm le Crapaud, Gaspard Mille-Racines, Fée des Chardons
- **Ossuaire** : Mortimer l'Embaumeur, Chevalier Sans-Chair, Veuve Cendrine / Squelette Garde, Fossoyeuse Agnès, Os-Cliquetant, Corbillard
- **Voile** : Sable le Silencieux, Mira Poison-Doux, Le Guetteur / Pickpocket Tom, Novice Ombre, Garde de Ruelle, Colombe
- **Airain** : Horloger Léandre, Sentinelle Mk-VII, Rosa Étincelle (jeune artificière, bonnet rouge, lunettes de laiton, canon à vapeur) / Rouage, Apprenti Mécano, Chaudron, Bricolo

Jeunes ou enfants (toujours habillés, neutres, jamais suggestifs) : Petit Mousse, Louveteau Brann, Petit Vicomte, Apprentie Lys, Vermis.

## 6. Mécaniques visuelles à respecter

**Portraits de base** : cadrage genoux-tête, légère contre-plongée, fond uni texturé à la couleur du clan. Reflet de rareté sur le contour : bleu pour les rares, violet pour les épiques, or pour les légendaires, aucun pour les communs. Format 3:4, fichier `<id>.jpg`.

**Éveil (5e éveil)** : le héros devient un **esprit fait de la matière de son clan** (tableau du §2). Une cinématique plein écran le montre : le portrait se fissure en éclats, une onde de braises à la couleur du clan balaie l'écran, puis la nouvelle image apparaît avec le bandeau « ÉVEILLÉ ». Le héros éveillé garde son identité, c'est le même perso en version spectrale.

| | Légendaire | Épique | Rare | Commun |
|---|---|---|---|---|
| Niveau | ghost / spirit, translucide | spirit, partiellement translucide | half-spectral, solide mais brille | soft spectral aura |
| Vêtement | « no longer fabric but flowing… » | idem | garde le vêtement, bords effilochés | intact |
| Bas du corps | se dissout entièrement | se dissout | nappe basse de matière | pieds au sol |
| Attitude | provocatrice, geste vers le spectateur | assurée, regard direct | calme, trois quarts, arme en main | simple, proche du portrait |
| Décor | grand décor épique | décor du clan | simple, flou | fond uni couleur du clan |
| Style | splash art, highly detailed | splash art, detailed | card art, painterly | card art, clean painterly |

**Règles qui comptent** :
1. Plus de couleur de rareté chez l'esprit : seules la matière et la palette du clan restent.
2. Parties intimes jamais visibles, cachées par la matière qui coule (« naturally hidden by the flowing … »).
3. Rare et commun : on garde le vêtement (« stays », « fully clothed »), sinon l'IA déshabille le perso. Pas de pose provocante sous le légendaire.
4. Enfants : toujours habillés et neutres.

**Gabarit de prompt éveil (légendaire)** :
`Fully awakened [TITRE] transcended into a spirit, translucent body made of [MATIÈRE DU CLAN] and [LUMIÈRE], [CHEVEUX] dissolving into [MATIÈRE], [1-2 POINTS SOLIDES] as the only solid and opaque points. Their [VÊTEMENT] is no longer fabric but flowing [MATIÈRE], [BAS DU CORPS] fades into [MATIÈRE] full of [PETITS DÉTAILS]. Intimate parts never visible, naturally hidden by the flowing [MATIÈRE]. [POSE VERS LE SPECTATEUR], [EXPRESSION], in [DÉCOR], [EFFET SPECTRAL]. [3 ADJECTIFS]. Dark fantasy gacha splash art, highly detailed painterly illustration, [PALETTE] palette, glowing spectral particles, volumetric light rays, 3:4.`
Pour épique/rare/commun, remplacer « Fully awakened … spirit » par « Awakened … spirit », « half-spectral form » ou « soft aura », et adapter selon le tableau.

**Negative prompt** (légendaire/épique) : `explicit nudity, visible nipples, visible genitals, text, watermark, logo, signature, frame, cropped head, extra limbs, deformed hands, blurry, low detail, anime, cartoon, 3d render, photo`
Rare/commun : `nudity, cleavage, revealing outfit, seductive pose, lingerie, text, watermark, logo, signature, frame, cropped head, extra limbs, deformed hands, blurry, low detail, anime, cartoon, 3d render, photo`

**Effets de combat** (cadres et FX, un visuel par type) : sang (rouge), givre (bleu glace), fer (acier), poison (vert), soin (vert doux), bouclier, bonus (buff), affaibli, critique, étourdi, drain (vol de vie), fissure, mort, slash, ultime. Les affinités Sang, Givre et Fer ont chacune leur projectile. Statuts du jeu : Poison, Armure brisée, Fureur, Hâte, Affaibli, Régénération, Bouclier, Provocation, Étourdi, Miroir d'os.

## 7. Comment s'en servir

- **Image** : donner le nom du héros ou du clan, la rareté, ce qu'on veut (portrait de base, éveil, scène, affiche). Réutiliser les mots du §2 pour la matière et la palette.
- **Vidéo** : mêmes matières et palettes, mouvements lents (fumée, particules, voiles), caméra stable, ambiance sombre, ton solennel.
- **Texte** : voix du jeu = sombre, concise, un peu insolente. Les héros parlent en une réplique courte (cf. §3).
- Si un prompt doit rester cohérent avec un perso existant, partir de son apparence clé et de sa réplique, ne rien inventer qui contredise le clan.
