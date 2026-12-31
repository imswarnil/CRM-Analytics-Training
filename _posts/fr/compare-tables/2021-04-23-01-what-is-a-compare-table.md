---
title: Qu'est-ce qu'un tableau comparatif (compare table) ?
description: Un tableau comparatif crée de nouvelles mesures dans le tableau de bord, comme des formules Excel. Basculez, clonez une colonne et filtrez-en une seule.
lang: fr
section: compare-tables
number: 1
slug: what-is-a-compare-table
nav: Créer un tableau
icon: columns-3
permalink: "/fr/compare-tables/what-is-a-compare-table/"
video: N9PnO2TVC1o
start: 4.1
end: 159.6
moments:
- at: 4
  label: À quoi ça sert
- at: 41
  label: 'Exemple : évolution d''un mois à l''autre'
- at: 69
  label: Commencer par le montant par mois
- at: 96
  label: Passer en mode tableau comparatif
- at: 121
  label: Cloner une colonne ou en filtrer une
questions:
- q: Quand utiliser un tableau comparatif plutôt qu'une recette ?
  a: Quand le résultat dépend du regroupement ou de la sélection, comme un ratio ou une variation mensuelle. Les valeurs par ligne utiles à plusieurs tableaux de bord vont dans la recette.
- q: Comment afficher côte à côte les ventes de cette année et de l'an dernier ?
  a: Clonez la colonne du montant. Ajoutez un filtre de colonne sur cette année à la première et sur l'an dernier à la seconde, puis soustrayez-les dans une troisième colonne.
---
Parfois, un tableau de bord a besoin d'un chiffre qui n'est pas dans le jeu de données, et vous ne pouvez pas modifier les données. Un **compare table** (tableau comparatif) permet de le calculer dans la requête, un peu comme une formule de tableur.

L'exemple est la variation des montants clôturés d'un mois à l'autre. Commencez par les éléments simples :

1. Créez une requête sur le jeu de données.
2. Choisissez la somme du montant comme mesure.
3. Groupez par date de clôture, année et mois.

Le menu de mesure habituel ne propose que sommes, moyennes et autres fonctions de base. Ouvrez le mode tableau et choisissez **Compare Table**. Le menu de chaque colonne a alors plus d'options.

Deux comptent le plus. **Clone** copie la colonne : vous modifiez la copie et gardez l'originale. **Add a filter** limite cette seule colonne : cette année et l'an dernier peuvent ainsi se côtoyer dans le même tableau.

Clonez d'abord, puis modifiez le clone. Si vous modifiez votre seule colonne, vous perdez le chiffre auquel vous vouliez comparer.
