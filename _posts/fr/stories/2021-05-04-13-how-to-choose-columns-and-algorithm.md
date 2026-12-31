---
title: Choisir les colonnes et l'algorithme du modèle
nav: Colonnes et algorithme
description: La sélection automatique sur les jeux larges, la relecture des colonnes avec un expert métier et quand changer l'algorithme.
lang: fr
section: stories
number: 13
slug: how-to-choose-columns-and-algorithm
icon: list-checks
permalink: "/fr/stories/how-to-choose-columns-and-algorithm/"
video: N1Z7GYS16Ug
start: 716.4
end: 895.4
moments:
- at: 716
  label: Sélection automatique ou manuelle
- at: 733
  label: Plus de 50 colonnes
- at: 748
  label: Relire chaque colonne avec un expert
- at: 775
  label: Les colonnes presque vides
- at: 817
  label: Un nombre demande une régression
- at: 858
  label: Mettre les algorithmes en concurrence
questions:
- q: Que fait un tournoi de modèles dans Einstein Discovery ?
  a: Il entraîne le modèle avec plusieurs algorithmes et garde le meilleur. Plus long qu'avec un seul.
- q: Pourquoi garder un modèle linéaire quand un modèle à arbres fait un peu mieux ?
  a: Un modèle linéaire s'explique mieux, chaque valeur a un effet clair. Si le gain est petit, les utilisateurs feront peut-être plus confiance au simple.
- q: Que demander à un expert métier sur chaque colonne ?
  a: Ce qu'elle veut dire, qui la remplit et quand, et à quelle fréquence elle est vide. Une colonne remplie seulement après le résultat est inutilisable.
---
L'écran des réglages liste les colonnes. Si le jeu en a plus de 50, le choix automatique de la vidéo en garde au plus 50, les autres sont grisées. La liste actuelle des limites de Salesforce ne nomme aucun maximum : regardez ce qu'affiche votre écran. Vous pouvez activer ou désactiver des colonnes.

Ne le faites pas seul. Réservez un appel avec quelqu'un qui connaît le processus et parcourez la liste. Que veut dire la colonne ? Est-elle toujours remplie ? Une colonne remise vide sur la plupart des lignes apprend très peu au modèle.

Vous verrez peut-être dans la vidéo une colonne prédite en plus. Elle est là parce que ce jeu avait déjà été noté. Vous ne l'aurez pas, et elle ne doit jamais être une entrée.

L'algorithme se règle ici aussi. Le résultat étant un nombre, l'outil commence par un modèle linéaire, appelé GLM. Vous pouvez en choisir un à arbres, comme GBM, XGBoost ou random forest. Ou lancer un tournoi, qui les essaie tous et prend plus de temps.

Commencez par le défaut. N'en changez que pour une raison claire.
