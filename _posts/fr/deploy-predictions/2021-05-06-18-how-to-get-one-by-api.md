---
title: 'Obtenir une prédiction par API : score et raisons'
nav: Prédire par API
description: Un autre système envoie des valeurs à Salesforce et reçoit une prédiction. Voyez la requête et les réglages pour les raisons et améliorations.
lang: fr
section: deploy-predictions
number: 18
slug: how-to-get-one-by-api
icon: braces
permalink: "/fr/deploy-predictions/how-to-get-one-by-api/"
video: rrJG90wzjqw
start: 997.8
end: 1100.7
moments:
- at: 997
  label: La troisième façon de l'utiliser
- at: 1010
  label: Envoyer des champs, recevoir
- at: 1023
  label: Ce que le dataflow ne renvoie pas
- at: 1039
  label: Où trouver la documentation
- at: 1068
  label: Les trois façons ensemble
questions:
- q: Votre appel API renvoie un score sans raisons. Pourquoi ?
  a: 'Depuis la version 50.0 de l''API, seule la prédiction est renvoyée par défaut. Demandez plus dans les réglages : maxMiddleValues pour les raisons et maxPrescriptions pour les améliorations.'
- q: Combien d'enregistrements Salesforce noter en une requête API ?
  a: Jusqu'à 200 ID d'enregistrement. Au-delà, répartissez en plusieurs requêtes ou utilisez un traitement de masse.
snippets:
- title: Requête vers POST /smartdatadiscovery/predict
  lang: json
  code: |
    {
      "predictionDefinition": "YOUR_PREDICTION_ID",
      "type": "RawData",
      "columnNames": ["City", "Month", "Item", "Promotion", "Discount"],
      "rows": [["Boston", "August", "Sunglasses", "None", "0.05"]],
      "settings": { "maxMiddleValues": 3, "maxPrescriptions": 3 }
    }
links:
- title: 'Trailhead : obtenir des prédictions avec des requêtes REST'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
Une boutique en ligne ou un outil de planification peut utiliser la même prédiction. Il envoie à Salesforce une requête avec trois choses : l'ID de la prédiction, les noms des colonnes et une ou plusieurs lignes de valeurs. La réponse a une prédiction par ligne, dans le même ordre.

Vous pouvez aussi envoyer les ID d'enregistrements Salesforce, si la prédiction porte sur cet objet. Salesforce lit alors les valeurs lui-même.

L'API peut renvoyer le score, les principales raisons et les améliorations suggérées. Il faut demander les deux dernières dans les réglages. Le dataflow de cette vidéo ne donne que le score.

Il faut une licence incluant Einstein Discovery et un développeur pour construire l'appel.

Vous connaissez maintenant les trois façons :

- **Page d'enregistrement**, pour une décision sur un enregistrement
- **Jeu de données**, pour listes, tableaux de bord et tests discrets
- **API**, pour tout ce qui est hors de Salesforce

Toutes peuvent utiliser le même modèle : entraînez-le une fois et choisissez l'endroit qui convient à l'utilisateur.
