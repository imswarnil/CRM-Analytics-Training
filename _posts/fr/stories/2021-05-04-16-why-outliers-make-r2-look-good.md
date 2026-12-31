---
title: Pourquoi les extrêmes embellissent le R²
nav: R² et extrêmes
description: 'R² compare votre modèle au simple pari de la moyenne. Quelques valeurs extrêmes rendent ce pari très mauvais : le score monte sans meilleur modèle.'
lang: fr
section: stories
number: 16
slug: why-outliers-make-r2-look-good
icon: divide
permalink: "/fr/stories/why-outliers-make-r2-look-good/"
video: N1Z7GYS16Ug
start: 1442.3
end: 1714.5
moments:
- at: 1442
  label: MAE en une phrase
- at: 1470
  label: L'idée derrière R²
- at: 1499
  label: Deviner la moyenne ou utiliser le modèle
- at: 1541
  label: Un modèle parfait donne 1
- at: 1568
  label: Quand la comparaison est injuste
- at: 1647
  label: Les extrêmes en sont la cause
questions:
- q: R² baisse après retrait des extrêmes, mais MAE aussi. Quelle version est meilleure ?
  a: Sans doute la nouvelle, car son erreur typique est plus petite. L'ancien R² était haut en partie parce que les extrêmes rendaient la moyenne très mauvaise. Les deux versions ne couvrent pas les mêmes lignes.
- q: Que signifie un R² de 0 ?
  a: Le modèle ne vaut pas mieux que de toujours prédire la moyenne des données.
snippets:
- title: R² en formule
  lang: text
  code: |
    R² = 1 - (squared error of the model / squared error of the average)

    Error of the model is 0         -> R² = 1
    Same error as the average       -> R² = 0
---
Supposez que vous n'ayez pas de modèle. Votre meilleur pari pour toute vente est la moyenne, 335. Vous vous tromperiez souvent, et cette erreur se mesure. Le modèle fait aussi des erreurs. R² divise la seconde par la première et retranche le résultat de 1.

Un modèle presque sans erreur approche 1. Un modèle aussi mauvais que le pari simple obtient 0.

Ajoutez maintenant quelques jours à 3 000 ou 5 000 pièces. Le pari de la moyenne est terrible sur ces lignes, et les erreurs sont au carré : elles pèsent lourd. Le nombre par lequel on divise devient énorme. La fraction devient petite et R² monte. Votre modèle ne s'est pas amélioré. Il a juste un adversaire plus faible.

Traitez donc un R² très haut, comme 0,95, en avertissement. Regardez les extrêmes et vérifiez aussi le MAE.

Cela compte surtout quand vous prédisez un nombre. Dans un modèle oui ou non, on utilise d'autres métriques.
