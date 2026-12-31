---
title: 'Entraîner le modèle : durée, biais et trop de colonnes'
nav: Entraîner sans ses biais
description: Gagnez du temps avec un premier essai en insights seuls, laissez l'outil choisir les colonnes et voyez que faire quand il y en a trop.
lang: fr
section: deploy-predictions
number: 5
slug: how-to-train-the-model
icon: timer
permalink: "/fr/deploy-predictions/how-to-train-the-model/"
video: yS1hQtdjGr4
start: 931.3
end: 1138.7
moments:
- at: 931
  label: 'But : plus de pièces, jamais négatif'
- at: 954
  label: Ce que suit le jeu de données
- at: 1006
  label: Insights seuls pour les gros volumes
- at: 1057
  label: Le calcul complet est plus long
- at: 1083
  label: Laisser son opinion de côté
- at: 1095
  label: Plus de 50 colonnes
questions:
- q: Pourquoi est-il risqué de retirer une colonne parce qu'on la juge sans effet ?
  a: Votre opinion n'est pas une preuve, et vous pouvez cacher une vraie cause. Laissez la colonne, regardez ce que trouve le modèle, puis décidez avec les métriques.
- q: Votre jeu a 200 colonnes. Comment commencer ?
  a: Utilisez la sélection automatique pour un premier ensemble. Puis relisez la liste avec quelqu'un qui connaît le processus et changez les choix absurdes.
---
Les réglages sont les mêmes qu'avant : maximiser la quantité quotidienne, avec des valeurs de zéro ou plus. Trois conseils épargnent temps et ennuis.

**Commencez petit quand les données sont grosses.** Un calcul complet prend de quelques minutes à une heure. Au premier essai, vous trouverez souvent à corriger, et il faudra attendre encore. Choisissez donc les insights seuls, nettoyez les colonnes et faites le calcul complet ensuite. Les écrans ont changé depuis 2021, mais de courts premiers essais restent une bonne idée.

**Ne choisissez pas les colonnes au ressenti.** Vous croyez peut-être que la remise n'a pas d'effet. Laissez-la et que les données répondent. Votre propre croyance est aussi un biais.

**Surveillez le nombre de colonnes.** La vidéo cite un maximum de 50 ; la liste actuelle des limites de Salesforce ne donne qu'un minimum de 3. Si vous sélectionnez à la main parmi 200 colonnes, réduisez vous-même la liste avant de lancer. Avec l'option automatique, l'outil fait une première sélection, que vous corrigez ensuite.

Quelqu'un du métier devrait quand même lire la liste finale.
