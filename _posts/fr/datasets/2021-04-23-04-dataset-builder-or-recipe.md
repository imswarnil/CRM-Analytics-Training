---
title: 'Créateur de jeux ou recette : planifier son jeu de données'
nav: Choisir l'objet racine
description: Choisissez entre le créateur de jeux et une recette, puis l'objet dont parle votre jeu. Ce premier choix décide de ce que représente chaque ligne.
lang: fr
section: datasets
number: 4
slug: dataset-builder-or-recipe
icon: git-branch
permalink: "/fr/datasets/dataset-builder-or-recipe/"
video: "-0mp2mUjyVI"
start: 703.6
end: 943.6
moments:
- at: 703
  label: Deux outils pour Salesforce
- at: 748
  label: Ce que le créateur devine pour vous
- at: 789
  label: Partir des questions métier
- at: 857
  label: Choisir l'objet de départ
- at: 901
  label: Pourquoi le compte n'atteint pas tout
questions:
- q: Par quel objet commencer un jeu de données ?
  a: Par l'objet dont parle le jeu, au niveau le plus détaillé nécessaire. Pour les opportunités, partez de Opportunity puis remontez vers Account et User.
- q: Que fait le créateur de jeux qu'une recette ne fait pas ?
  a: Il lit les relations Salesforce et propose les objets parents avec les clés déjà associées. Il écrit ses étapes dans un dataflow. Dans une recette, vous choisissez les objets et vérifiez les clés.
---
Deux outils peuvent combiner des objets Salesforce. Le **créateur de jeux** (dataset builder) connaît les relations de votre org et suggère l'objet suivant, puis enregistre ses étapes dans un dataflow. Une **recette** est un canevas visuel où vous choisissez les objets et leurs liens. Le nouveau travail va dans les recettes, mais le créateur est un bon moyen d'apprendre les relations.

Quel que soit l'outil, planifiez d'abord. Écrivez les questions que l'on pose : combien chaque propriétaire a-t-il clôturé, dans quel secteur, dans quel État ? Elles vous donnent le sujet et les champs.

Choisissez ensuite l'objet racine, ce que représente une ligne. Pour les ventes, c'est l'opportunité. De là, vous remontez vers son compte et son propriétaire, car chaque opportunité en a un de chaque.

Partir du mauvais bout est l'erreur classique. Un compte est au-dessus de ses opportunités : un lookup depuis le compte ne peut pas toutes les apporter. Choisissez d'abord l'objet le plus bas et remontez.
