---
title: Jeux de données, recettes, dataflows et synchro
description: La synchronisation copie les données, recettes et dataflows les transforment, les jeux de données les stockent. Voyez pourquoi commencer par les recettes.
lang: fr
section: basics
number: 4
slug: datasets-recipes-and-dataflows-explained
nav: Jeux de données, recettes
icon: database
permalink: "/fr/basics/datasets-recipes-and-dataflows-explained/"
video: aPwndqsmaGk
start: 662.1
end: 793.0
moments:
- at: 662
  label: 'La couche de données : stocker et préparer'
- at: 687
  label: La synchronisation importe les données
- at: 726
  label: Dataflows et recettes les préparent
- at: 769
  label: Les jeux de données les stockent
questions:
- q: Quelle différence entre un dataflow et une recette ?
  a: 'Les deux préparent les données et créent des jeux de données. Les dataflows sont l''outil le plus ancien. Les recettes sont visuelles et montrent un aperçu des données à chaque étape : utilisez-les pour tout nouveau travail.'
- q: Qu'est-ce que la synchronisation des données et à quoi sert-elle ?
  a: Elle copie les objets Salesforce et les données externes dans CRM Analytics avant l'exécution des recettes. Plusieurs recettes peuvent partager la même copie, et la synchronisation incrémentielle n'importe que ce qui a changé.
links:
- title: 'Trailhead : intégration de données pour CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_beginning_the_data_journey
---
Le produit a trois couches : données, conception et intelligence. Cette partie couvre la couche de données, dans l'ordre où les données circulent.

1. **La synchronisation des données** copie les objets et les tables externes dans une zone intermédiaire. Pour les objets Salesforce, vous pouvez ajouter des filtres et utiliser la synchronisation incrémentielle, qui ne charge que les changements.
2. **Les dataflows et les recettes** joignent les tables synchronisées, calculent de nouveaux champs et écrivent le résultat.
3. **Les jeux de données** stockent ce résultat sous une forme conçue pour interroger vite un grand nombre de lignes. Chaque graphique que vous créez en lit un.
4. **Le moniteur** montre si chacune de ces tâches a réussi ou échoué.

Les dataflows sont arrivés en premier. Leur éditeur est difficile pour les débutants. Les recettes font un travail similaire dans un espace visuel, et c'est là que Salesforce concentre ses efforts. Apprenez d'abord les recettes, et apprenez à lire un dataflow, car les orgs plus anciennes en utilisent encore.

Un point trompe beaucoup de monde : les données synchronisées ne sont pas un jeu de données. Vous ne pouvez pas en tirer un graphique tant qu'une recette ou un dataflow ne les a pas transformées en jeu de données.
