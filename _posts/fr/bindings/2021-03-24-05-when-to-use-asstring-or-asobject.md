---
title: asString ou asObject dans les bindings CRM Analytics
description: Apprenez ce que font asString et asObject à la fin d'un binding, quelle forme demandent cell, column et row, et comment vérifier le JSON à remplacer.
lang: fr
section: bindings
number: 5
slug: when-to-use-asstring-or-asobject
nav: asString ou asObject
icon: table-properties
permalink: "/fr/bindings/when-to-use-asstring-or-asobject/"
video: vVw8j_tw7KQ
start: 1258.3
end: 1488.2
moments:
- at: 1258
  label: La dernière partie d'un binding
- at: 1317
  label: Ce que chacune renvoie
- at: 1379
  label: Une ligne est une liste de listes
- at: 1403
  label: Respecter la forme remplacée
- at: 1452
  label: Une couleur est un texte
questions:
- q: Quand utiliser asObject et quand asString ?
  a: asObject là où la requête attend une liste ou un objet, comme une valeur de filtre ou une mesure compacte. asString là où elle attend du texte, comme une couleur ou un libellé.
- q: Faut-il une fonction de sérialisation à la fin d'un binding ?
  a: Oui. La fonction de sélection choisit les données, et la dernière leur donne la forme attendue par la propriété de la requête ou du widget.
---
La dernière partie d'un binding décide de la forme des données.

- `asString()` transforme les données en texte entre guillemets doubles. Utilisez-le là où le fichier a du texte, comme une couleur.
- `asObject()` passe les données sans les changer. Utilisez-le là où le fichier a une liste, comme les groupes ou les valeurs de filtre.

Ces deux-là sont les plus courantes dans les requêtes en forme compacte. Les requêtes SAQL ont leurs propres fonctions, comme `asRange`, `asProjection` et `asGrouping`.

La forme dépend aussi de la fonction de sélection :

- `cell` donne une valeur.
- `column` donne une liste.
- `row` donne une liste qui contient des listes.

Avant de remplacer une partie du JSON, regardez ce qui y est et comptez les crochets. Une mesure en forme compacte a une liste dans une liste. Une couleur de fond n'est que du texte. Si votre binding renvoie une autre forme, le widget peut afficher une erreur.
