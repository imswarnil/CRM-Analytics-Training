---
title: Choisir quel modèle Einstein Discovery déployer
nav: Choisir le modèle
description: Comparez les modèles avec AUC, Gini, R², MAE et RMSE, puis vérifiez d'où viennent les colonnes. Le modèle le plus simple est souvent le meilleur.
lang: fr
section: advanced-models
number: 11
slug: how-to-choose-a-model-to-deploy
icon: trophy
permalink: "/fr/advanced-models/how-to-choose-a-model-to-deploy/"
video: 1vYfxiqKStU
start: 303.1
end: 455.4
moments:
- at: 303
  label: L'AUC dans la validation croisée
- at: 328
  label: Comparer deux stories par le Gini
- at: 356
  label: Métriques des prédictions numériques
- at: 394
  label: Les colonnes sont-elles dans Salesforce ?
- at: 433
  label: Commencer avec un bon modèle
questions:
- q: Quelle différence entre MAE et RMSE ?
  a: 'Les deux mesurent l''erreur typique dans l''unité du résultat, et plus bas est mieux. Le RMSE met d''abord les erreurs au carré : quelques gros ratés le montent bien plus que le MAE.'
- q: Deux modèles ont presque la même qualité. Comment choisir ?
  a: Prenez celui avec moins de colonnes, faciles à obtenir en production. Il s'explique et se maintient mieux, et moins de choses peuvent casser.
- q: Quelle valeur d'AUC signifie que le modèle devine ?
  a: 0,5. Une valeur de 1,0 paraît parfaite mais signifie en général qu'une colonne contient la réponse.
links:
- title: 'Einstein Discovery : mon modèle est-il vraiment bon ?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: Le nœud Predict dans les recettes
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Comparez maintenant les deux stories. Pour un résultat oui ou non, utilisez une même mesure pour les deux, comme le Gini ou l'AUC.

Avant les colonnes supplémentaires, le Gini était de 0,451. Après ajout et nettoyage, il était de 0,450. Tout ce travail n'a rien changé : déployez la première.

Pour un résultat numérique, regardez trois valeurs :

- **R²** : plus haut est mieux
- **MAE**, la taille moyenne de l'erreur : plus bas est mieux
- **RMSE**, qui pénalise davantage les grosses erreurs : plus bas est mieux

Posez ensuite une question pratique : d'où viennent les colonnes ? Pour scorer des enregistrements Salesforce, le modèle a besoin de ces valeurs sur les enregistrements. Si une colonne vient d'un autre système, quelqu'un doit construire et maintenir un moyen de l'apporter. Cela peut prendre des mois. Une autre voie est le nœud Predict d'une recette, qui note des lignes de jeu de données : des données externes peuvent y servir.

N'attendez pas le modèle parfait. Mettez-en un bon au travail maintenant, et remplacez-le quand de meilleures données seront prêtes.
