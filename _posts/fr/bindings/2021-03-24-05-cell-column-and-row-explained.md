---
title: cell, column et row dans les bindings
description: Voyez ce que renvoient cell, column et row, quand utiliser asString ou asObject et pourquoi une liste dans une liste casse un filtre.
lang: fr
section: bindings
number: 5
slug: cell-column-and-row-explained
nav: cell, column et row
icon: table-properties
permalink: "/fr/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1258
end: 1656
moments:
- at: 1258
  label: asString et asObject
- at: 1375
  label: Une ligne est une liste de listes
- at: 1406
  label: Respecter la forme remplacée
- at: 1489
  label: Un tableau à trois lignes choisies
- at: 1528
  label: Ce que renvoie cell
- at: 1567
  label: Ce que renvoient column et row
questions:
- q: Quand utiliser asObject et quand asString ?
  a: asObject là où la requête attend une liste ou un objet, comme une valeur de filtre ou une mesure compacte. asString là où elle attend du texte, comme une couleur ou un libellé.
- q: Que renvoie row(Table_1.selection, [], []) ?
  a: Toutes les lignes sélectionnées avec toutes leurs colonnes, en liste de listes. Une liste d'indices vide veut dire toutes les lignes.
- q: Faut-il une fonction de sérialisation à la fin d'un binding ?
  a: Oui. La fonction de sélection choisit les données, et la dernière leur donne la forme attendue par la propriété de la requête ou du widget.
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
Deux choix décident si un binding marche : ce que vous prenez, et la forme qu'il a.

**Ce que vous prenez**

- `cell` renvoie une valeur.
- `column` renvoie les valeurs d'un champ en liste.
- `row` avec plusieurs lignes renvoie une liste qui contient des listes.

**La forme qu'il a**

- `asString()` transforme les données en texte. Utilisez-le là où le fichier a du texte, comme une couleur.
- `asObject()` passe les données sans les changer. Utilisez-le là où le fichier a une liste, comme les groupes ou les valeurs de filtre.

Les requêtes SAQL ont leurs propres fonctions, par exemple `asEquality`, `asGrouping`, `asRange` et `asProjection`.

Avant de remplacer une partie du JSON, regardez ce qui y est et comptez les crochets. Une valeur de filtre en a une paire. Si votre binding en renvoie deux, le widget affiche une erreur.

Un bon moyen d'apprendre est de sélectionner quelques lignes d'un tableau et de comparer la sortie des trois fonctions.
