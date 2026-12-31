---
title: cell, column et row dans les bindings
description: Voyez ce que renvoient cell, column et row dans un binding CRM Analytics, avec un tableau à trois lignes sélectionnées, et quelles lignes et champs chacun prend.
lang: fr
section: bindings
number: 6
slug: cell-column-and-row-explained
nav: cell, column et row
icon: table-properties
permalink: "/fr/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1489.0
end: 1668.1
moments:
- at: 1489
  label: Un tableau à trois lignes choisies
- at: 1538
  label: Ce que renvoie cell
- at: 1570
  label: Ce que renvoie column
- at: 1597
  label: Ce que renvoie row
- at: 1648
  label: cell avec asObject
questions:
- q: Que renvoie row(Table_1.selection, [], []) ?
  a: Toutes les lignes sélectionnées avec toutes leurs colonnes, en liste de listes. Une liste d'indices vide veut dire toutes les lignes.
- q: Dans cell(Table_1.selection, 0, "AccountId"), que signifie 0 ?
  a: 'La première ligne sélectionnée. On compte à partir de zéro : 2 est donc la troisième ligne sélectionnée.'
snippets:
- title: Trois lignes sont sélectionnées dans Table_1
  lang: js
  code: |
    cell(Table_1.selection, 0, "AccountId")
    // "001A"

    column(Table_1.selection, ["AccountId"])
    // ["001A", "001B", "001C"]

    row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
    // [["001A", "100"], ["001C", "300"]]
links:
- title: Fonctions de sélection de données
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
Une fonction de sélection décide ce que vous prenez d'une requête. Imaginez un tableau où trois lignes sont sélectionnées.

- `cell` renvoie une valeur. Vous donnez un numéro de ligne et un champ. Les numéros de ligne commencent à 0.
- `column` renvoie les valeurs d'un champ de toutes les lignes sélectionnées, en liste.
- `row` renvoie des lignes entières. Vous pouvez indiquer des numéros de ligne et des champs. Une liste vide veut dire tous.

`row` renvoie une liste qui contient des listes, même si vous prenez un seul champ. Certains endroits du JSON n'acceptent pas cette forme, et le widget affiche une erreur.

À la fin, vous ajoutez une fonction pour la forme, comme `asString()` pour une cellule ou `asObject()` pour une liste. Dans d'anciennes réponses, vous pouvez voir `cell` avec `asObject()`. Ici, le résultat est le même qu'avec `cell` et `asString()`.

Un bon moyen d'apprendre est de sélectionner quelques lignes d'un tableau et de comparer la sortie des trois fonctions.
