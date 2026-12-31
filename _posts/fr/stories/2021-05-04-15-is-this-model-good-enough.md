---
title: 'R² et MAE : ce modèle de ventes est-il assez bon ?'
nav: Juger R² et MAE
description: Une erreur moyenne de 129 convient à un magasin et pas à un autre. Lisez R², MAE et des lignes, puis fixez un maximum pour la version suivante.
lang: fr
section: stories
number: 15
slug: is-this-model-good-enough
icon: gauge
permalink: "/fr/stories/is-this-model-good-enough/"
video: N1Z7GYS16Ug
start: 1050.6
end: 1397.1
moments:
- at: 1050
  label: R² en premier contrôle
- at: 1126
  label: 'MAE : 129 pièces en plus ou moins'
- at: 1199
  label: Bon pour les gros, mauvais pour les petits
- at: 1236
  label: Quatre calculs, résultats proches
- at: 1291
  label: Lignes prédites contre réelles
- at: 1317
  label: Fixer un maximum de 1 100
questions:
- q: Un modèle a un MAE de 129. Est-ce bon ?
  a: Impossible à dire sans la taille habituelle du résultat. C'est environ 10 % pour un magasin qui vend 1 300 pièces, plus de 100 % pour un qui en vend 100.
- q: Pourquoi regarder des lignes si l'on a déjà les métriques ?
  a: Les métriques sont des moyennes sur toutes les lignes. Des lignes isolées montrent où le modèle échoue, par exemple toujours sur une ville ou les très grandes valeurs.
links:
- title: 'Trailhead : évaluer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: Comment évaluer la qualité de mon modèle ?
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
La première version a un R² d'environ 0,76. Cela semble bon, mais un seul nombre ne suffit pas.

**MAE** est l'erreur absolue moyenne : à quelle distance la prédiction est en moyenne de la vraie valeur. Ici 129 pièces. Comparez à la taille de vos nombres. La plupart des magasins vendent de 0 à 600 par jour : c'est une erreur de 20 % ou plus. Pour un magasin à 1 300, acceptable. Pour un à 100, la prédiction est inutile.

**La validation croisée** répète l'entraînement quatre fois sur des parties différentes. Les résultats sont proches : le modèle ne dépend pas d'un découpage chanceux.

**L'examen des prédictions** montre un échantillon de lignes. L'une a 206 réel et 353 prédit. Parcourez-en quelques-unes et cherchez un motif.

Ce modèle demande du travail. Première idée : fixer un maximum de 1 100 pour la quantité quotidienne et relancer. Vous verrez le résultat un peu plus tard.
