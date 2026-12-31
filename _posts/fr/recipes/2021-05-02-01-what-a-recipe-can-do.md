---
title: Ce qu'une recette peut faire
nav: Le rôle d'une recette
description: Une recette lit des objets et jeux synchronisés, les joint, les nettoie, ajoute des champs et écrit un jeu. Voyez ses tâches avant d'en créer une.
lang: fr
section: recipes
number: 1
slug: what-a-recipe-can-do
icon: cooking-pot
permalink: "/fr/recipes/what-a-recipe-can-do/"
video: RwAjt3m4uBU
start: 19.2
end: 139.7
moments:
- at: 19
  label: La place des recettes
- at: 45
  label: Les sources d'une recette
- at: 72
  label: Recette ou créateur de jeux
- at: 99
  label: La liste des tâches possibles
questions:
- q: Pourquoi préparer les données dans une recette et non dans chaque tableau de bord ?
  a: Le travail est fait une fois, à l'exécution. Chaque tableau de bord utilise ensuite le même champ avec la même définition, et les requêtes ont moins à calculer.
- q: Choisiriez-vous une recette ou un dataflow pour un nouveau traitement ?
  a: Une recette. Salesforce les recommande pour le nouveau travail, et elles ont des types de jointure et des transformations d'apprentissage automatique absents des dataflows.
links:
- title: 'Trailhead : préparer ses données'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Une recette se place entre vos données brutes et vos tableaux de bord. Elle lit des données déjà dans CRM Analytics, les modifie et enregistre le résultat.

L'entrée peut être un objet Salesforce synchronisé, une table synchronisée d'un autre système ou un jeu existant. La sortie est en général un jeu que lisent tableaux de bord, lentilles et Einstein Discovery.

Voici les tâches traitées dans les parties suivantes :

- Joindre ou chercher des données de deux sources.
- Ajouter champs calculés, plages de dates et libellés.
- Grouper des lignes et ramener le total sur chaque ligne.
- Comparer une ligne avec la précédente.
- Garder un historique daté de vos données.
- Aplatir une hiérarchie pour la sécurité des lignes.
- Chercher plusieurs valeurs à la fois.
- Noter les lignes avec une prédiction.

Vous pourriez en faire une partie dans un tableau de bord. Utilisez la recette quand plusieurs tableaux de bord veulent le résultat. La règle vit alors à un seul endroit, et un changement atteint chaque graphique après l'exécution suivante.
