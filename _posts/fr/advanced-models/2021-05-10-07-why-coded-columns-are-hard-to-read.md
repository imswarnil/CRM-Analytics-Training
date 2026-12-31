---
title: Pourquoi les colonnes codées rendent Einstein Discovery illisible
nav: Éviter les codes
description: Des codes comme CP ou PSEC rendent les insights illisibles, et un code à côté de son libellé compte deux fois la même chose. Vérifiez avant d'entraîner.
lang: fr
section: advanced-models
number: 7
slug: why-coded-columns-are-hard-to-read
icon: tags
permalink: "/fr/advanced-models/why-coded-columns-are-hard-to-read/"
video: OIrIw3kVJ9c
start: 887.6
end: 1010.3
moments:
- at: 887
  label: Trop de barres à lire
- at: 911
  label: Un insight que personne ne comprend
- at: 937
  label: VCode explique 0,6 %
- at: 966
  label: Le vertical explique 0,6 % aussi
questions:
- q: Un jeu a à la fois un code et un nom de secteur. Lequel garder ?
  a: Le nom. Les deux portent la même information, mais seul le nom a du sens pour les lecteurs des insights.
- q: Comment traiter une colonne texte à des centaines de valeurs ?
  a: Regroupez les valeurs rares dans Other, ou utilisez un niveau supérieur comme le pays au lieu de la ville. Écartez la colonne si c'est en réalité un ID.
links:
- title: 'Trailhead : créer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
La story parle maintenant de VCode. Un insight dit qu'un certain code réussit moins bien en mars. Vous devinez peut-être ce que signifie le code, mais la plupart des lecteurs non, et ils n'agiront pas sur ce qu'ils ne comprennent pas.

Plus bas, VCode explique 0,6 % de la variation. Un peu plus loin, le vertical explique aussi 0,6 %. Les valeurs concordent aussi : CP est les biens de consommation, PSEC le secteur public. Le jeu contient un code et son libellé, soit le même fait deux fois.

C'est un motif que vous pouvez apprendre à voir. Quand deux insights voisins ont le même pourcentage, comparez les colonnes derrière.

Avant d'entraîner un modèle :

- remplacez les codes par des libellés dans la recette
- gardez une colonne par fait
- regroupez les valeurs qui n'apparaissent que quelques fois

Le dernier point garde aussi les graphiques lisibles. Avec près de cent barres, on a du mal à pointer la bonne à la souris.
