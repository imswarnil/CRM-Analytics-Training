---
title: Les transformations de dataflow expliquées simplement
description: 'Ce que fait chaque nœud : sfdcDigest, digest, edgemart, append, augment, compute, flatten, filter, slice, update et register, et quand les utiliser.'
lang: fr
section: dataflows
number: 3
slug: transformations-explained
nav: Les transformations
icon: shapes
permalink: "/fr/dataflows/transformations-explained/"
video: fiVVRLc58Yw
start: 423.2
end: 704.7
moments:
- at: 423
  label: Le créateur de jeux de données
- at: 449
  label: sfdcDigest lit un objet Salesforce
- at: 550
  label: Edgemart charge un jeu terminé
- at: 570
  label: Append et augment
- at: 616
  label: Deux façons de calculer un champ
- at: 645
  label: Flatten, filter, slice, update, register
questions:
- q: Quelle différence entre append et augment ?
  a: 'Append met les lignes d''une source sous celles d''une autre. Augment est un lookup : il garde les lignes de la source gauche et ajoute des colonnes de la droite par une clé.'
- q: Dans un augment des opportunités avec les comptes, laquelle est la source gauche ?
  a: Les opportunités. La source gauche fixe les lignes gardées, et les champs du compte sont cherchés à droite.
- q: Quand faut-il un nœud edgemart ?
  a: Quand le dataflow doit lire un jeu existant, comme un jeu issu d'un CSV ou d'un autre dataflow.
links:
- title: 'Salesforce Ben : aperçu des transformations de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
- title: 'Trailhead : étudier la couche de données'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Lire des données**
- `sfdcDigest` lit des champs d'un objet Salesforce.
- `digest` lit un objet synchronisé depuis une connexion externe.
- `edgemart` charge un jeu existant, par exemple un import CSV.

**Combiner**
- `append` empile des lignes.
- `augment` cherche des colonnes en plus par une clé. Gardez le détail à gauche : les opportunités à gauche, les comptes à droite.

**Modifier**
- `computeExpression` crée un champ à partir de valeurs de la même ligne.
- `computeRelative` crée un champ à partir d'autres lignes, comme la précédente.
- `dim2mea` transforme une dimension en mesure.
- `flatten` écrit une hiérarchie sur une ligne.
- `filter` garde certaines lignes, `sliceDataset` retire ou garde des colonnes, et `update` remplace des valeurs par un lookup.

**Enregistrer**
- `sfdcRegister` écrit le résultat en jeu de données.

Le créateur de jeux est un raccourci qui écrit pour vous les nœuds digest, augment et register. Si vous construisez à la main, n'oubliez pas le nœud register. Sans lui, le travail est fait en mémoire puis perdu.
