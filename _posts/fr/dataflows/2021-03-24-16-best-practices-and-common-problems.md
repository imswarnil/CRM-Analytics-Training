---
title: Bonnes pratiques et problèmes courants des dataflows
description: Gérer des niveaux de détail différents, combler les dates manquantes avec un jeu calendrier et décider ce qui va dans le dataflow ou le tableau de bord.
lang: fr
section: dataflows
number: 16
slug: best-practices-and-common-problems
nav: Bonnes pratiques
icon: badge-check
permalink: "/fr/dataflows/best-practices-and-common-problems/"
video: RMf50gmKnng
start: 1561.4
end: 1738.2
moments:
- at: 1561
  label: Données à des niveaux différents
- at: 1600
  label: Combler les dates avec un calendrier
- at: 1640
  label: Choisir le bon nœud
- at: 1670
  label: Combiner avant le tableau de bord
- at: 1700
  label: Champs communs dans chaque jeu
- at: 1710
  label: Où en lire plus
questions:
- q: Les quotas sont mensuels et les opportunités unitaires. Comment les combiner ?
  a: Amenez les deux au même niveau, par exemple en additionnant les opportunités par propriétaire et mois. Les joindre directement répète le quota sur chaque affaire et gonfle le total.
- q: Un graphique en courbe saute les mois sans ventes. Comment corriger ?
  a: Utilisez fill() en SAQL pour ajouter les dates manquantes, ou gardez un jeu calendrier avec toutes les dates et joignez-y vos données.
- q: Pourquoi ajouter des champs comme région et propriétaire à chaque jeu ?
  a: Les sources connectées ont besoin d'un champ présent dans les deux jeux. Avec des champs communs, un filtre agit sur tous les graphiques sans binding.
links:
- title: 'Trailhead : étudier la couche de données'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
**Niveaux de détail différents.** Les objectifs sont mensuels, les affaires unitaires. Jointes directement, l'objectif se répète sur chaque affaire. Amenez d'abord les deux au même niveau. Les recettes ont une étape d'agrégation qui facilite cela plus qu'un dataflow.

**Dates manquantes.** Un mois sans ventes n'existe pas dans les données, le graphique le saute. Une solution : un CSV avec toutes les dates des années passées et futures. Prenez-le comme source gauche et joignez-y vos données. SAQL a aussi une fonction `fill` qui le fait dans le graphique.

Trois bonnes habitudes :

1. Combinez les données avant le tableau de bord. Il faut alors moins de SAQL.
2. Créez les champs dans le dataflow ou la recette, pour que chaque graphique applique la même règle.
3. Mettez les mêmes champs de lookup, comme région et propriétaire, dans tous vos jeux. Vous les relierez sur un tableau de bord en quelques clics.

Gardez le guide officiel d'intégration des données à portée de main. Il liste chaque nœud et réglage.
