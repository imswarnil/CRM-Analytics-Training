---
title: Enregistrer, lancer et planifier une recette
nav: Lancer et planifier
description: Une recette ne crée rien sans nœud de sortie ni exécution. Ajoutez la sortie, utilisez Save and Run, suivez dans Monitor et planifiez.
lang: fr
section: recipes
number: 9
slug: how-to-save-run-and-schedule
icon: calendar-check
permalink: "/fr/recipes/how-to-save-run-and-schedule/"
video: RwAjt3m4uBU
start: 1591.9
end: 1690.3
moments:
- at: 1591
  label: Ajouter le nœud de sortie
- at: 1625
  label: Save and Run
- at: 1637
  label: Suivre le traitement dans Monitor
- at: 1664
  label: Planifier depuis le menu de la recette
questions:
- q: Quelle différence entre Save et Save and Run ?
  a: Save n'enregistre que les étapes. Save and Run lance aussi le traitement, qui crée ou remplace le jeu.
- q: Une recette a été modifiée hier mais le tableau de bord n'a pas changé. Que vérifier ?
  a: Dans Monitor, si la recette a tourné après la modification et avec succès. Une recette enregistrée sans être lancée laisse l'ancien jeu.
links:
- title: 'Trailhead : préparer ses données'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Toutes les étapes jusqu'ici ne sont qu'un plan. L'aperçu montre un échantillon, et aucun jeu n'existe encore.

1. Cliquez sur le signe plus après le dernier nœud et choisissez **Output**.
2. Gardez le type **Dataset** et donnez-lui un nom clair. Cliquez sur Apply.
3. Cliquez sur **Save and Run** et nommez la recette. **Save** seul garde votre travail mais ne lance rien.
4. Dans Data Manager, ouvrez **Monitor** pour voir si le traitement tourne, a fini ou a échoué.
5. Allez dans la liste des recettes, ouvrez le menu de la vôtre et fixez un calendrier.

Pensez à ce qui doit tourner avant. Si la recette lit des objets synchronisés, démarrez-la après la synchro. Si elle lit un jeu, après le traitement qui le construit.

Activez aussi les notifications, pour apprendre un échec avant vos utilisateurs. Le jeu garde les données de la dernière exécution réussie, et un vieux chiffre ressemble exactement à un neuf.
