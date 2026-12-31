---
title: Ajouter des prédictions à un jeu avec un dataflow
nav: Noter un jeu de données
description: Chargez le jeu, ajoutez le nœud de prédiction, enregistrez et lancez. Aujourd'hui une recette fait de même et ajoute aussi raisons et améliorations.
lang: fr
section: deploy-predictions
number: 15
slug: how-to-score-a-dataset
icon: table-properties
permalink: "/fr/deploy-predictions/how-to-score-a-dataset/"
video: rrJG90wzjqw
start: 318.9
end: 569.2
moments:
- at: 318
  label: Un dataflow rien que pour le calcul
- at: 369
  label: Charger le jeu, ajouter le nœud
- at: 413
  label: Prédiction et nouvelle colonne
- at: 453
  label: Données réelles, pas d'entraînement
- at: 467
  label: Enregistrer le jeu noté
- at: 547
  label: Enregistré n'est pas lancé
questions:
- q: Qu'ajoute une recette qu'un dataflow n'ajoute pas, quand les deux utilisent une prédiction ?
  a: Les deux ajoutent la prédiction. Une recette peut aussi ajouter en colonnes les principales raisons et les améliorations suggérées.
- q: Pourquoi ne pas noter le jeu sur lequel le modèle a été entraîné ?
  a: Ces résultats sont déjà connus, et le jeu peut n'être actualisé que chaque mois. Les utilisateurs veulent des scores sur des enregistrements ouverts et des données actuelles.
links:
- title: Créer des applications intelligentes avec le nœud Predict des recettes
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Le dataflow a trois nœuds.

1. **Charger.** Un nœud edgemart lit un jeu existant.
2. **Prédire.** Le nœud de prédiction prend ces données, utilise la prédiction sans objet et écrit le résultat dans une nouvelle colonne, comme predicted_dailyQTY.
3. **Enregistrer.** Le dernier nœud sauve un nouveau jeu, par exemple DailySales_Scored.

Mettez à jour le dataflow puis lancez-le. Dans la vidéo, le présentateur attend un résultat qui n'arrive jamais, car il l'avait seulement enregistré. Vérifiez le traitement dans le moniteur.

Choisissez aussi la bonne entrée. La démo charge les données d'entraînement pour aller vite. En vrai, chargez le jeu en service derrière vos tableaux de bord, et lancez aussi souvent que ces données changent.

Un dataflow ne renvoie que la prédiction. Pour un nouveau projet, prenez une recette avec son nœud **Discovery Predict**. Il peut aussi stocker les principales raisons et améliorations, pour qu'un tableau de bord dise pourquoi une affaire a un score faible.
