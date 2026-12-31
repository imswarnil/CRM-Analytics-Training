---
title: 'Créer une story : insights seuls ou avec prédictions ?'
nav: Créer sa première story
description: Fixez le but, choisissez entre insights seuls et avec prédictions, et voyez pourquoi l'option rapide convient au premier essai.
lang: fr
section: einstein-discovery
number: 16
slug: insights-only-or-with-predictions
icon: circle-plus
permalink: "/fr/einstein-discovery/insights-only-or-with-predictions/"
video: ihmdSFf7-6Y
start: 340.5
end: 520.0
moments:
- at: 340
  label: Partir du jeu de données
- at: 356
  label: 'Maximiser Survived : Yes'
- at: 373
  label: Deux types de story
- at: 415
  label: Pourquoi un premier essai rapide
- at: 469
  label: Le prix d'un mauvais champ
- at: 500
  label: Colonnes automatiques ou manuelles
questions:
- q: Vous filtrez une lentille puis cliquez sur Create Story. Quelles lignes utilise la story ?
  a: 'Toutes celles du jeu. Les filtres et groupes de la lentille ne sont pas transmis : mettez le filtre dans la story.'
- q: Quand créer une story avec insights seuls ?
  a: Pour les premiers essais sur un grand jeu à nombreuses colonnes. Plus rapide faute de modèle, on voit vite quels champs retirer.
links:
- title: 'Trailhead : créer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Vous pouvez lancer une story depuis la lentille que vous exploriez. Attention : ses filtres et groupes ne suivent pas. La story lit le jeu entier.

1. Fixez le but : maximiser **Survived** avec la valeur **Yes**.
2. Choisissez l'application où enregistrer la story.
3. Choisissez le type. **Insights only** trouve les relations dans les données. **Insights and predictions** construit aussi un modèle, et dure plus.
4. Laissez l'outil choisir les colonnes, ou choisissez-les.
5. Créez la story.

Imaginez attendre une demi-heure, ouvrir le résultat et voir aussitôt qu'un champ n'aurait pas dû y être. Le retirer prend des secondes, mais il faut attendre de nouveau. Faites les premiers tours en insights seuls, nettoyez les colonnes et construisez le modèle quand la liste est bonne.

Les écrans ont changé depuis 2021. Salesforce appelle maintenant cela créer un modèle, et certaines options diffèrent, mais les choix de but et de colonnes sont les mêmes.
