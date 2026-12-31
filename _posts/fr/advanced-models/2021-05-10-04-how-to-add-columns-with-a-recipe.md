---
title: Ajouter des colonnes avec une recette pour une nouvelle story
nav: Ajouter par recette
description: Joignez trois colonnes au jeu des opportunités avec une recette, exécutez-la et créez une seconde story Einstein Discovery à partir du résultat.
lang: fr
section: advanced-models
number: 4
slug: how-to-add-columns-with-a-recipe
icon: table-properties
permalink: "/fr/advanced-models/how-to-add-columns-with-a-recipe/"
video: OIrIw3kVJ9c
start: 502.9
end: 604.7
moments:
- at: 502
  label: Pourquoi ajouter des colonnes
- at: 521
  label: Démarrer une recette
- at: 547
  label: Joindre le second jeu
- at: 566
  label: Retirer l'ID en double et lancer
- at: 595
  label: Créer la seconde story
questions:
- q: Quelle jointure pour ajouter des colonnes sans perdre de lignes ?
  a: 'Un Lookup ou un Left Join depuis le jeu principal, sur une clé unique. Lookup renvoie une seule ligne correspondante : le nombre de lignes reste le même.'
- q: Pourquoi laisser une colonne d'ID hors d'un modèle ?
  a: 'Elle diffère à chaque ligne : aucun motif à apprendre. Elle ralentit l''exécution et peut tromper le modèle.'
links:
- title: 'Trailhead : créer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
La première story est correcte, mais des colonnes utiles se trouvent dans un autre jeu : responsable de compte, part de conseil en management et un code appelé VCode. Une recette peut les réunir.

1. Créez une recette à partir du jeu des opportunités et donnez-lui un nom clair.
2. Ajoutez le second jeu et faites correspondre sur l'ID d'opportunité.
3. Choisissez les trois nouvelles colonnes.
4. Décochez le second ID d'opportunité, car vous en avez déjà un.
5. Lancez la recette et suivez-la dans Data Manager.
6. Ouvrez le nouveau jeu dans Analytics Studio et créez-en une story.

Vérifiez à nouveau l'objectif. L'outil propose Amount à chaque fois : vous devez choisir **Is Won: true** une fois de plus. Sinon, vous obtenez une story complète sur la mauvaise question.

L'éditeur de recettes a changé aujourd'hui. Vous ajoutez un nœud Join et choisissez vous-même le type de jointure. Comparez le nombre de lignes avant et après : s'il a augmenté, la clé n'est pas unique dans le second jeu.
