---
title: Où utiliser une prédiction Einstein Discovery ?
nav: Trois endroits d'usage
description: 'Le chemin des données à la prédiction déployée et ses trois destinations : un objet Salesforce, un jeu CRM Analytics ou un autre système par API.'
lang: fr
section: deploy-predictions
number: 1
slug: where-can-you-use-them
icon: workflow
permalink: "/fr/deploy-predictions/where-can-you-use-them/"
video: yS1hQtdjGr4
start: 42.9
end: 221.0
moments:
- at: 42
  label: Réunir les données dans un jeu
- at: 105
  label: Regarder avant d'entraîner
- at: 143
  label: Une prédiction est un contenant nommé
- at: 167
  label: Sur un enregistrement Salesforce
- at: 181
  label: Par API ou dans un jeu de données
- at: 208
  label: Plus qu'un score
questions:
- q: Quand noter un jeu de données plutôt qu'un objet Salesforce ?
  a: Quand on veut beaucoup de prédictions dans un tableau de bord, quand les données ne sont pas sur un objet Salesforce, ou pour tester le modèle discrètement avant les utilisateurs.
- q: Que donne une prédiction en plus du score ?
  a: Les principales raisons du score et des changements suggérés sur les champs que l'utilisateur peut influencer. La quantité dépend de l'endroit d'usage.
links:
- title: 'Trailhead : prédire et améliorer les résultats'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
Le travail avant le déploiement suit un chemin fixe. Apportez les données de Salesforce ou d'ailleurs, réunissez-les dans un jeu, regardez-le dans une lentille et entraînez un modèle. Vous pouvez en obtenir plusieurs, par exemple un par région ou un pour les grosses affaires et un pour les petites.

Pour les utiliser, vous créez une **prédiction**. Voyez-la comme une boîte avec un nom. Salesforce appelle la boîte, et les modèles sont dedans. Vous pouvez remplacer un modèle plus tard sans changer les pages qui l'affichent.

La prédiction peut servir à trois endroits :

1. **Un objet Salesforce.** Les utilisateurs voient une carte sur la page de l'enregistrement, et le score peut être stocké dans un champ.
2. **Un jeu de données.** Un traitement ajoute le score à chaque ligne, prêt pour les tableaux de bord.
3. **Un autre système.** Il envoie des valeurs par l'API et reçoit la prédiction.

Décidez tôt. L'endroit décide des champs disponibles au calcul du score, et ce sont les seuls dont votre modèle devrait avoir besoin.
