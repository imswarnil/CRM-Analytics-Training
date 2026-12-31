---
title: Qu'est-ce que la régression ridge ? L'exemple des taupes
nav: Régression ridge
description: La régression ridge abaisse les coefficients et les signaux faibles s'effacent. Voyez le rôle de lambda et ce qui arrive s'il est trop petit ou grand.
lang: fr
section: statistics
number: 13
slug: what-is-ridge-regression
icon: hammer
permalink: "/fr/statistics/what-is-ridge-regression/"
video: o2_2j4X1KQI
start: 532.9
end: 646.2
moments:
- at: 532
  label: Taupes fortes et faibles
- at: 554
  label: 'Sans marteau : régression ordinaire'
- at: 568
  label: Taper plus fort, l'erreur baisse
- at: 592
  label: 'Trop fort : sous-apprentissage'
- at: 623
  label: Trouver le meilleur lambda
questions:
- q: Qu'est-ce que lambda dans la régression ridge ?
  a: La force de la pénalité sur les grands coefficients. À 0, c'est une régression ordinaire. Quand il croît, les coefficients se rapprochent de zéro.
- q: En quoi ridge diffère-t-elle de lasso ?
  a: Ridge réduit les coefficients mais garde en général toutes les colonnes. Lasso peut en mettre à zéro exactement, et donc sélectionne aussi des colonnes.
links:
- title: 'Trailhead : créer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Pensez au jeu d'arcade où l'on frappe des taupes au marteau. Chaque colonne du modèle est une taupe. Une taupe forte porte un vrai signal. Une faible n'est que du bruit.

La régression ordinaire n'a pas de marteau : toutes les taupes restent dehors, et l'erreur de test de l'exemple est 235. La régression ridge les frappe toutes. Les fortes restent sorties et les faibles rentrent.

La taille du marteau s'appelle **lambda**.

- Un petit lambda réduit déjà beaucoup l'erreur.
- Un plus grand ramène les coefficients à une taille normale.
- Un énorme aplatit tout. Le modèle ignore alors vos colonnes : c'est le sous-apprentissage.

La meilleure valeur est quelque part au milieu. Essayez de nombreuses valeurs, tracez l'erreur de test de chacune et prenez le point le plus bas. Dans cet exemple, c'est 0,844.

Vous ne réglez pas lambda dans Einstein Discovery. Il est choisi pour vous. Vous pouvez désormais aussi choisir un autre algorithme dans les réglages du modèle, mais la régression reste la plus facile à expliquer aux utilisateurs.
