---
title: "Lire une story Einstein Discovery"
description: "Ouvrez une story terminée, repérez les facteurs qui comptent le plus, testez une prédiction hypothétique et vérifiez le modèle avec R², MAE et RMSE."
lang: fr
section: basics
number: 9
slug: how-to-read-an-einstein-discovery-story
nav: "Lire une story"
icon: book-open
permalink: /fr/basics/how-to-read-an-einstein-discovery-story/
video: "aPwndqsmaGk"
start: 1362
end: 1504
moments:
  - at: 1396
    label: "Trouver le facteur le plus fort"
  - at: 1442
    label: "Tester une prédiction hypothétique"
  - at: 1457
    label: "Vérifier la qualité du modèle"
questions:
  - q: "Que dit R² sur un modèle ?"
    a: "La part de la variation d'un nombre que le modèle explique, de 0 à 1. Plus c'est haut, mieux c'est, mais une valeur très proche de 1 peut signaler qu'un champ donne la réponse."
  - q: "Qu'est-ce qu'une fuite de données (data leakage) ?"
    a: "C'est utiliser un champ rempli seulement une fois le résultat connu, comme la raison de la perte. Le modèle semble précis lors des tests mais échoue sur les nouveaux enregistrements : retirez ce champ."
links:
  - title: "Trailhead : créer un modèle"
    url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Une story repose sur un jeu de données et un objectif. Dans l'exemple, l'objectif est d'obtenir la quantité vendue par jour la plus élevée possible.

Lisez-la dans cet ordre :

1. Commencez par le facteur le plus fort. Ici, la ville a un effet important, et le mois compte aussi.
2. Lisez les améliorations recommandées.
3. Testez une prédiction hypothétique. Choisissez une ville, un mois et un article, et regardez la quantité prévue par le modèle.
4. Vérifiez la qualité. R² montre la part de la variation que le modèle explique. MAE et RMSE montrent l'écart des prédictions, dans l'unité de l'objectif. La validation croisée teste si le résultat tient sur différentes parties des données.
5. Déployez le modèle quand il vous convient.

Cet écran est destiné à la personne qui construit le modèle, pas à l'équipe commerciale. Les utilisateurs finaux ne voient que la prédiction terminée. Un lien fort entre un champ et le résultat ne prouve pas que l'un cause l'autre.
