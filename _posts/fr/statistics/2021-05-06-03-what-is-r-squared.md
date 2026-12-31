---
title: Qu'est-ce que le R² ? Une explication simple
nav: Le R² expliqué
description: Le R² dit de combien l'erreur de prédiction baisse quand on utilise une colonne. Voyez-le avec cinq points, des erreurs au carré et une formule simple.
lang: fr
section: statistics
number: 3
slug: what-is-r-squared
icon: square-sigma
permalink: "/fr/statistics/what-is-r-squared/"
video: HqbInfF2-18
start: 371.5
end: 537.4
moments:
- at: 371
  label: La ville explique 35,3 %
- at: 395
  label: Cinq points sur un graphique
- at: 408
  label: Deviner avec la moyenne
- at: 439
  label: Pourquoi mettre au carré
- at: 491
  label: Deviner encore avec x
- at: 519
  label: 40 % d'erreur en moins, le R²
questions:
- q: Comment expliqueriez-vous le R² à un utilisateur métier ?
  a: Si vous devinez toujours la moyenne, vous faites une certaine erreur. Le R² est la part de cette erreur, mesurée en carrés, qui disparaît quand vous utilisez le modèle.
- q: Pourquoi mettre les erreurs au carré avant de les additionner ?
  a: 'Les erreurs au-dessus et en dessous de la moyenne s''annulent : leur somme simple est nulle. Les carrés sont toujours positifs et pèsent davantage sur les gros ratés.'
snippets:
- title: Le calcul de l'exemple
  lang: text
  code: |
    R2 = 1 - (squared error with the model / squared error with the average)
    R2 = 1 - (7.93 / 13.24)
    R2 = 0.40
links:
- title: 'Trailhead : évaluer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Le premier graphique donne à la ville une valeur de 35,3 %. Ce nombre est son R².

Voici l'idée avec cinq points. D'abord, ignorez x et devinez la moyenne de y pour chaque point. Certaines estimations sont trop hautes, d'autres trop basses. Si vous additionnez les erreurs, elles s'annulent : on les met donc au carré d'abord. Le total est 13,24.

Tracez maintenant une droite qui utilise x. Les carrés rétrécissent et leur total est 7,93. C'est environ 60 % du premier total : 40 % de l'erreur a disparu. Le R² vaut 0,40.

Le R² compare donc deux estimations : une qui ne sait rien, et une qui utilise la colonne. À 0, la colonne n'aide pas. À 1, il ne reste aucune erreur.

Einstein Discovery calcule cela pour chaque colonne et montre la plus forte en premier. C'est pourquoi la ville ouvre la story.

À retenir : le R² mesure combien la colonne aide la prédiction. Il ne dit pas que la colonne est la cause.
