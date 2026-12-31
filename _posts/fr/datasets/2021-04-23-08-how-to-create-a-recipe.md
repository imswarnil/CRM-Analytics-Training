---
title: Créer une recette à partir d'objets Salesforce
nav: Démarrer une recette
description: Démarrez une recette, choisissez Opportunity, Account et User en entrées et ne gardez que les champs utiles, pour un jeu facile à utiliser.
lang: fr
section: datasets
number: 8
slug: how-to-create-a-recipe
icon: chef-hat
permalink: "/fr/datasets/how-to-create-a-recipe/"
video: "-0mp2mUjyVI"
start: 1697.9
end: 1884.1
moments:
- at: 1697
  label: Le même jeu, autre méthode
- at: 1740
  label: Ouvrir une nouvelle recette
- at: 1785
  label: Objets synchronisés et jeux
- at: 1826
  label: Choisir les champs
- at: 1855
  label: Les entrées ne sont pas reliées
questions:
- q: Que peut-on utiliser en entrée d'une recette ?
  a: Objets Salesforce synchronisés, tables synchronisées d'autres connexions et jeux existants, y compris issus d'un CSV. Une recette peut les mélanger.
- q: Pourquoi ne pas apporter tous les champs dans une recette ?
  a: Les jeux larges s'explorent mal, sont plus longs à traiter et peuvent contenir des champs à ne pas montrer. On ajoute un champ plus tard si quelqu'un en a besoin.
links:
- title: 'Trailhead : préparation des données et recettes'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Construisez maintenant le même jeu d'opportunités avec une recette.

1. Dans Data Manager, ouvrez la liste des recettes et créez-en une. Choisir de créer un jeu à partir de données existantes dans Analytics Studio mène au même endroit.
2. Ajoutez des données d'entrée. La liste mêle objets synchronisés et jeux : regardez le type ou la source de chaque entrée avant de la cocher.
3. Sélectionnez Opportunity, Account et User.
4. Choisissez les champs de chaque objet, puis continuez.

On peut prendre tous les champs d'un clic, ce que le créateur de jeux n'offre pas. C'est bon pour un essai rapide. Pour du vrai travail, choisissez. Un objet à 300 champs donne un jeu que personne ne veut parcourir.

Après cette étape, vous voyez trois nœuds séparés sur le canevas. Rien ne les relie. Dans une recette, c'est à vous de les connecter, ce qui donne aussi plus de contrôle.

Si un objet n'est pas dans la liste, il n'a pas encore été synchronisé. Ajoutez-le d'abord à la connexion.
