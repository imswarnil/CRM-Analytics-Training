---
title: Charger des codes postaux comme dimension pour une carte
nav: Codes postaux en dimension
description: Importez un CSV pour une carte sur mesure et passez le code postal de mesure à dimension. Sinon, impossible de grouper la carte par code postal.
lang: fr
section: custom-maps
number: 2
slug: how-to-load-zip-codes
icon: hash
permalink: "/fr/custom-maps/how-to-load-zip-codes/"
video: vE_KkxSHG7I
start: 135.4
end: 262.4
moments:
- at: 135
  label: Les fichiers nécessaires
- at: 152
  label: Créer un jeu de données d'un CSV
- at: 207
  label: Le code postal arrive en mesure
- at: 219
  label: Le passer en dimension
- at: 244
  label: Suivre l'import dans le moniteur
questions:
- q: Pourquoi un code postal doit-il être une dimension et non une mesure ?
  a: On groupe par code postal et on n'additionne jamais des codes postaux. En texte, il garde aussi son zéro initial, qu'un nombre perdrait.
- q: Après un import CSV, un champ à grouper manque dans la liste des groupes. Pourquoi ?
  a: Il a sans doute été lu comme une mesure, car il ne contient que des chiffres. Changez son type de champ en dimension pendant l'import et rechargez le fichier.
---
Une carte a besoin de deux choses : les formes et les données. Cette partie prépare les données.

1. Dans Analytics Studio, choisissez **Create**, puis **Dataset**, puis **CSV File**.
2. Sélectionnez le fichier, ici une liste de codes postaux de Los Angeles avec des chiffres comme les salaires, et passez à l'étape suivante.
3. Donnez un nom au jeu de données.
4. Dans l'aperçu des champs, cliquez sur la colonne du code postal. Elle a été lue comme une mesure, car elle ne contient que des chiffres.
5. Changez son **Field Type** (type de champ) en **Dimension**.
6. Importez le fichier et suivez le traitement dans le moniteur de Data Manager.

L'étape 5 est celle que l'on oublie. Une mesure s'additionne. La somme de deux codes postaux ne veut rien dire, et une mesure ne peut pas être le groupe qui relie les lignes aux formes de la carte.

La même règle vaut pour les numéros de magasin, de compte et de téléphone. Si vous ne faites jamais de calcul avec, faites-en une dimension.
