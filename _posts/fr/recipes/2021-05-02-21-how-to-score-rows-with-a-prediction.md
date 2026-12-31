---
title: Noter des lignes avec Discovery Predict dans une recette
nav: Discovery Predict
description: Ajoutez une prédiction Einstein Discovery à chaque ligne. Choisissez la prédiction déployée, associez ses champs et le nombre de raisons.
lang: fr
section: recipes
number: 21
slug: how-to-score-rows-with-a-prediction
icon: wand-sparkles
permalink: "/fr/recipes/how-to-score-rows-with-a-prediction/"
video: 2wrjldh2BIE
start: 15.4
end: 118.8
moments:
- at: 15
  label: Une recette avec prédiction
- at: 41
  label: Associer les champs
- at: 65
  label: Principaux facteurs et améliorations
- at: 97
  label: Les étapes en bref
questions:
- q: Que faut-il avant d'utiliser Discovery Predict dans une recette ?
  a: Une prédiction déployée et une colonne par champ attendu par le modèle. Si les noms diffèrent, on les relie à l'étape d'association.
- q: Pourquoi noter dans une recette si la prédiction est déjà sur la page ?
  a: La page aide pour un enregistrement. Des scores dans un jeu permettent de trier, filtrer et tracer tous les enregistrements, par exemple les affaires les plus à risque.
links:
- title: 'Salesforce Blogger : le nœud predict dans les recettes'
  url: https://www.salesforceblogger.com/2021/02/11/create-intelligent-applications-with-the-predict-node-in-recipes/
---
Si vous avez une prédiction d'Einstein Discovery, une recette peut l'appliquer à chaque ligne et enregistrer le score en champ normal.

1. Chargez le jeu à noter.
2. Ajoutez un nœud Transform et choisissez **Discovery Predict**.
3. Choisissez la prédiction déployée.
4. Associez ses champs. Le modèle de l'exemple en attend cinq, comme article, mois et promotion. Vérifiez chaque paire, même aux noms identiques.
5. Choisissez combien de facteurs principaux ajouter, jusqu'à trois, et s'il faut les améliorations. Elles ne marchent pas avec tous les types de modèle.
6. Cliquez sur Apply, puis ajoutez un nœud de sortie.

Les nouvelles colonnes sont le score, les raisons principales avec leur effet, et les actions suggérées.

N'ajoutez les raisons que si un tableau de bord les montre. Chacune apporte des colonnes.

Les scores datent de la dernière exécution. Si le modèle ou les données changent, relancez la recette avant qu'on utilise les chiffres.
