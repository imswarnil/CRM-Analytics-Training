---
title: Comparer valeurs prédites et réelles dans une lentille
nav: Prédit contre réel
description: 'Explorez le jeu noté : listez les meilleurs articles d''une ville, puis un nuage de points avec un point par enregistrement pour voir les erreurs.'
lang: fr
section: deploy-predictions
number: 16
slug: how-to-chart-predicted-and-actual
icon: chart-scatter
permalink: "/fr/deploy-predictions/how-to-chart-predicted-and-actual/"
video: rrJG90wzjqw
start: 569.3
end: 841.4
moments:
- at: 569
  label: Ce que l'on fait des scores
- at: 638
  label: 'Deux moyennes : réel et prédit'
- at: 671
  label: Meilleurs articles à Boston
- at: 740
  label: Grouper par enregistrement
- at: 780
  label: Passer en nuage de points
- at: 824
  label: Où les points s'écartent
questions:
- q: Comment construire un graphique réel contre prédit dans CRM Analytics ?
  a: Ouvrez le jeu noté dans une lentille, ajoutez la moyenne de la valeur réelle et de la prédite, groupez par ID ou nom et choisissez un nuage de points.
- q: Pourquoi grouper ici par enregistrement et non par ville ?
  a: Une moyenne par ville cache les erreurs, car les valeurs trop hautes et trop basses s'annulent. Un point par enregistrement les montre.
---
Le jeu noté a deux nombres par enregistrement, la quantité réelle et la prédite. Ouvrez-le dans une lentille.

**Une liste pour planifier.** Filtrez sur Boston, groupez par article et triez par la quantité prédite moyenne. Vous voyez ce qui devrait le mieux se vendre. La démo n'a que d'anciens enregistrements. Avec des fiches prévues pour août, la liste aiderait une manager à commander le bon stock.

**Un graphique pour vérifier.**

1. Ajoutez la moyenne de la quantité réelle et de la quantité prédite.
2. Groupez par nom d'enregistrement : chaque enregistrement est un point.
3. Passez en nuage de points. Désactivez la légende et réduisez les points.

Les bonnes prédictions sont près de la diagonale, où les deux nombres sont égaux. Ici les points s'écartent à plusieurs endroits, surtout pour les grandes quantités. De très grosses ventes ont une prédiction d'environ 500 seulement.

La page du modèle a un graphique semblable, mais votre version se filtre par ville ou mois pour trouver le point faible.
