# Les Cendres de Morvane

RPG au tour par tour dark fantasy, avec invocation de héros. Tout le jeu tient dans `index.html`, les images sont dans `img/`.

## Lancer

Ouvrir `index.html` dans un navigateur, ou servir le dossier (`python3 -m http.server`).

## Contenu

100 héros en 10 familles, campagne de 6 chapitres en 3 difficultés, Crypte des reliques, Tour des Damnés, arène, boss de clan hebdomadaire, succès et titres.

## Images

Un portrait de héros se nomme `img/<id>.jpg`. S'il manque, le jeu affiche la silhouette de la famille (`img/f_<famille>.jpg`).

## Sauvegarde

La progression est stockée dans le navigateur (`localStorage`, clé `cendres-morvane-v1`). Menu, puis Sauvegarde, pour exporter ou importer un code.
