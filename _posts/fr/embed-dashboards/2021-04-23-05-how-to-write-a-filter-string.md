---
title: Syntaxe de la chaîne de filtre d'un tableau de bord intégré
description: 'Écrivez à la main la chaîne de filtre d''un tableau de bord intégré : nom du jeu, champs, opérateur et valeur de l''enregistrement, pour un ou plusieurs jeux.'
lang: fr
section: embed-dashboards
number: 5
slug: how-to-write-a-filter-string
nav: Syntaxe du filtre
icon: braces
permalink: "/fr/embed-dashboards/how-to-write-a-filter-string/"
video: keuwXKOcp1g
start: 643.4
end: 773.1
moments:
- at: 643
  label: 'Rappel : placer, filtrer, répéter'
- at: 671
  label: Page d'enregistrement ou onglet
- at: 708
  label: La syntaxe manuelle
- at: 727
  label: 'Guillemets : Lightning et Classic'
- at: 750
  label: Ajouter un second jeu
questions:
- q: Quels éléments faut-il dans une chaîne de filtre de tableau de bord intégré ?
  a: Le nom API du jeu, le champ de ce jeu, un opérateur et la valeur de l'enregistrement, comme $Id. Chaque jeu a sa propre entrée dans l'objet datasets.
- q: Quelle différence entre un filtre et une sélection dans la chaîne ?
  a: 'Un filtre retire toutes les autres lignes. Une sélection met la valeur en évidence dans un tableau de bord qui garde toutes les données : l''utilisateur peut la changer.'
snippets:
- title: Un jeu de données, page Lightning
  lang: text
  code: "{'datasets': {'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]}}\n"
- title: Deux jeux de données, page Lightning
  lang: text
  code: |
    {'datasets': {
      'Opportunities': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}],
      'Cases': [{'fields': ['AccountId'], 'filter': {'operator': 'matches', 'values': ['$Id']}}]
    }}
---
D'abord le rappel : placez le composant sur la page, choisissez le tableau de bord et ajoutez un filtre par jeu de données. Vous pouvez aussi donner au tableau de bord son onglet dans une application, mais il n'y a alors pas d'enregistrement à filtrer.

Le générateur de filtres suffit la plupart du temps. La **chaîne de filtre** sert quand il ne peut pas exprimer ce que vous voulez. Elle a quatre parties :

1. le nom API du jeu de données
2. le champ de ce jeu
3. l'opérateur
4. la valeur de l'enregistrement, écrite avec un signe dollar, comme `$Id`

Pour d'autres jeux, ajoutez une virgule après le crochet fermant du premier et écrivez le suivant de la même façon, dans les mêmes accolades.

L'erreur est presque toujours petite : un crochet manquant, un libellé à la place d'un nom API ou les mauvais guillemets. La vidéo utilise des guillemets simples en Lightning et doubles en Classic. Construisez avec un jeu, testez, puis ajoutez le suivant.
