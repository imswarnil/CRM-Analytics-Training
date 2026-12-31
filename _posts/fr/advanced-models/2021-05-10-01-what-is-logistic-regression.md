---
title: Régression logistique pour des prédictions oui ou non
nav: Prédire oui ou non
description: Utilisez la régression logistique quand le résultat est gagné ou perdu, pas un nombre. Pourquoi elle convient, comment fixer l'objectif et grouper.
lang: fr
section: advanced-models
number: 1
slug: what-is-logistic-regression
icon: toggle-right
permalink: "/fr/advanced-models/what-is-logistic-regression/"
video: OIrIw3kVJ9c
start: 6.7
end: 184.3
moments:
- at: 6
  label: Quand le résultat n'est pas un nombre
- at: 37
  label: Pourquoi une droite échoue
- at: 77
  label: L'exemple des ventes
- at: 114
  label: 'Objectif : Is Won = true'
- at: 141
  label: Grouper les nombres en tranches
questions:
- q: Pourquoi ne pas utiliser la régression linéaire pour prédire gagné ou perdu ?
  a: 'Une droite n''a pas de limites : elle peut prédire 110 % ou moins de 0 %. La régression logistique donne une courbe en S qui reste entre 0 et 1, lisible comme une probabilité.'
- q: Quelle différence entre des tranches à effectif égal et à largeur égale ?
  a: À effectif égal, chaque tranche a à peu près le même nombre de lignes, donc des moyennes comparables. À largeur égale, chacune couvre le même intervalle, mais les effectifs peuvent varier beaucoup.
links:
- title: 'Trailhead : créer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Beaucoup de questions métier n'ont que deux réponses. Allons-nous gagner cette affaire ? Ce client va-t-il partir ? Pour celles-ci, Einstein Discovery utilise par défaut la régression logistique quand vous choisissez comme résultat une colonne oui ou non.

Une droite ne convient pas ici. Pensez aux heures de révision et à la réussite d'un examen : après assez d'heures, la droite promettrait plus de 100 %. Une courbe logistique s'aplatit près de 0 et près de 1.

L'exemple prédit les opportunités gagnées :

1. Créez une story à partir du jeu des opportunités.
2. Changez l'objectif. L'outil propose d'abord Amount, car il prend la première colonne qui peut être un résultat.
3. Choisissez de maximiser **Is Won: true**. Minimiser « false » revient au même mathématiquement, mais les insights sont plus durs à lire.

Les colonnes de nombres sont coupées en dix groupes d'environ le même nombre de lignes chacun. Gardez cela au départ. Pour une colonne comme l'âge, des groupes de largeur égale sont parfois plus lisibles, mais certaines barres contiennent alors très peu de lignes.
