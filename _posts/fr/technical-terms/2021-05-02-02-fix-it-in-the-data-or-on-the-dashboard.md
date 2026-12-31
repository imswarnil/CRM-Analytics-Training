---
title: Corriger dans les données ou sur le tableau de bord ?
nav: Données ou tableau
description: Un calcul peut vivre dans une recette ou dans un tableau de bord. Mettez-le dans les données si plusieurs en ont besoin, sinon sur le tableau de bord.
lang: fr
section: technical-terms
number: 2
slug: fix-it-in-the-data-or-on-the-dashboard
icon: scale
permalink: "/fr/technical-terms/fix-it-in-the-data-or-on-the-dashboard/"
video: gIba679YfL0
start: 138.4
end: 220.7
moments:
- at: 138
  label: Deux endroits pour résoudre
- at: 150
  label: Résoudre dans les données
- at: 178
  label: Résoudre sur le tableau de bord
- at: 194
  label: Ce que cela coûte ensuite
questions:
- q: Quand calculer un champ dans une recette et non dans une requête de tableau de bord ?
  a: Quand plusieurs tableaux de bord en ont besoin, ou quand le calcul est lent. Il est fait une fois par exécution et a le même sens partout.
- q: Quel est le risque de garder la logique métier dans les requêtes ?
  a: Chaque tableau de bord a sa copie. Quand la règle change, il faut trouver et modifier toutes les copies, et on en oublie généralement une.
---
La plupart des problèmes d'analytique se résolvent à deux endroits.

**Dans les données.** Une recette ou un dataflow joint des objets et calcule de nouveaux champs avant qu'on ouvre un tableau de bord. Le jeu arrive presque prêt : créer des graphiques dessus est facile.

**Sur le tableau de bord.** Ici, vous pouvez relier deux jeux de données, écrire une requête à la main en SAQL ou utiliser des bindings dans le JSON du tableau de bord.

La voie du tableau de bord est souvent plus rapide pour la première version. Il ne faut ni accès aux traitements ni nouvelle exécution. Le prix vient ensuite : le second tableau de bord qui veut le même chiffre demande le même travail, et le troisième aussi.

Une règle simple : si la logique est une définition métier, comme « client actif », mettez-la dans les données. Si elle ne concerne que le comportement d'un écran, mettez-la sur le tableau de bord.

Votre équipe compte aussi. Un spécialiste des données et un concepteur de tableaux de bord choisiront différemment, et les deux réponses peuvent marcher tant que vous vous mettez d'accord.
