---
title: Afficher le montant du trimestre dans une jauge
nav: Jauge du trimestre
description: Filtrez une requête sur le trimestre en cours avec une date relative, montrez le total en jauge et voyez trois façons d'ouvrir une requête.
lang: fr
section: dashboards
number: 9
slug: how-to-show-this-quarter-in-a-gauge
icon: gauge
permalink: "/fr/dashboards/how-to-show-this-quarter-in-a-gauge/"
video: pBkGxhKw5p4
start: 1406.0
end: 1549.1
moments:
- at: 1406
  label: Un total du trimestre en cours
- at: 1435
  label: Somme du montant sans groupe
- at: 1447
  label: Les options de filtre de date
- at: 1476
  label: Choisir le trimestre en cours
- at: 1489
  label: Trois façons de modifier une requête
- at: 1520
  label: Passer à une jauge
questions:
- q: Quelle différence entre un filtre de date absolu et relatif ?
  a: L'absolu a des dates fixes à changer à la main. Le relatif, comme current quarter, avance avec le calendrier.
- q: Quand une jauge vaut-elle mieux qu'un nombre simple ?
  a: Quand il y a un objectif ou une plage à comparer. Sans cela, un widget nombre dit la même chose en moins de place.
snippets:
- title: Montant total du trimestre en cours
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current quarter".."current quarter"];
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
Les managers demandent souvent d'abord un chiffre : combien ce trimestre ?

1. Ajoutez un widget graphique et ouvrez sa requête. Nommez-la « Current quarter amount ».
2. Prenez la somme du montant et retirez le groupe, pour qu'il reste un total.
3. Ajoutez un filtre sur la date de clôture et choisissez **current quarter** dans la liste.
4. Appuyez sur Done.

Le filtre de date a plusieurs sortes. Les périodes toutes prêtes et les dates relatives suivent le calendrier. Les dates absolues restent fixes.

Une barre unique montre mal un total. Rouvrez la requête, regardez les graphiques suggérés et choisissez la jauge. Ajoutez un titre et le thème sombre.

Il y a trois façons de revenir à une requête : double-cliquer sur le widget, utiliser son option de modification ou la trouver dans la liste du canevas.

Si le résultat est vide, regardez vos données avant le filtre. Les jeux d'entraînement ont souvent des années et n'ont aucune affaire dans le trimestre en cours.
