---
title: Qu'est-ce qu'un jeu de données ?
nav: C'est quoi un jeu ?
description: Un jeu de données est une copie compressée d'enregistrements liés, faite pour répondre vite. Voyez ce qu'il contient et pourquoi le créer en premier.
lang: fr
section: datasets
number: 1
slug: what-is-a-dataset
icon: table-2
permalink: "/fr/datasets/what-is-a-dataset/"
video: "-0mp2mUjyVI"
start: 3.7
end: 114.4
moments:
- at: 3
  label: Pourquoi copier d'abord les données
- at: 46
  label: Des objets liés au même endroit
- at: 90
  label: Comment les données sont stockées
questions:
- q: Qu'est-ce qu'un jeu de données dans CRM Analytics ?
  a: Une copie stockée et dénormalisée de données, souvent de plusieurs objets liés. Compressée et indexée pour que lentilles et tableaux de bord interrogent vite beaucoup de lignes.
- q: Un jeu de données montre-t-il les données Salesforce en direct ?
  a: Non. Il montre les données de la dernière exécution de la recette ou du dataflow. Utilisez une connexion en direct ou une requête Salesforce directe quand un widget veut l'actuel.
---
Un jeu de données est l'endroit où CRM Analytics garde les données de vos graphiques. Au lieu de lire Salesforce à chaque ouverture d'un tableau de bord, il lit cette copie préparée.

Un jeu sert en général un sujet. Prenez les opportunités : chaque ligne contient l'opportunité, et à côté des détails d'objets liés, comme le nom du compte, son secteur et le propriétaire. Salesforce les garde dans trois tables. Le jeu les met côte à côte, et un graphique peut grouper les montants par secteur sans rien joindre.

Le stockage est compressé et indexé, d'où des réponses rapides même sur de gros volumes. Inutile de connaître les rouages pour l'utiliser.

Les connexions en direct et les requêtes directes existent aussi, pour les widgets qui doivent montrer l'état actuel. Pour l'essentiel, vous créerez des jeux de données.

À retenir : c'est une copie. Si un chiffre paraît ancien, vérifiez la dernière actualisation du jeu avant de douter du graphique.
