---
title: coalesce et flatten dans les bindings
description: Utilisez coalesce pour vous rabattre sur un résultat quand rien n'est sélectionné, et flatten pour aplatir la liste de listes de row avant un filtre.
lang: fr
section: bindings
number: 11
slug: how-coalesce-and-flatten-work
nav: coalesce et flatten
icon: combine
permalink: "/fr/bindings/how-coalesce-and-flatten-work/"
video: cTMxqvR6Txc
start: 1028.7
end: 1170.7
moments:
- at: 1028
  label: coalesce avec un résultat en secours
- at: 1077
  label: Comment le vide est remplacé
- at: 1096
  label: flatten et row ensemble
- at: 1133
  label: Le même résultat avec column
questions:
- q: coalesce peut-il utiliser le résultat d'une requête comme défaut ?
  a: Oui. La sélection en premier et une valeur de .result en second. Le tableau de bord montre alors un enregistrement sensé avant tout clic.
- q: Que se passe-t-il avec flatten sur une liste simple ?
  a: Vous obtenez une erreur. La fonction n'accepte qu'une liste de listes.
snippets:
- title: La sélection, sinon la première ligne du résultat
  lang: js
  code: |
    {{coalesce(
      cell(Accounts_1.selection, 0, "AccountId"),
      cell(Accounts_1.result, 0, "AccountId")
    ).asString()}}
- title: Retirer un niveau de crochets
  lang: js
  code: |
    flatten([["001A"], ["001B"]])
    // ["001A", "001B"]
links:
- title: Fonctions de manipulation de données
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Deux fonctions d'aide réparent les valeurs avant qu'elles n'atteignent la requête.

**coalesce** renvoie la première valeur non vide. Sa seconde valeur n'a pas à être un texte fixe. Dans l'exemple, elle vient de la même requête, mais de `.result` au lieu de `.selection`. Avant un clic, le graphique montre la troisième ligne du tableau. Après un clic, la ligne choisie par l'utilisateur. La même idée permet d'afficher le plus gros compte à l'ouverture de la page.

**flatten** retire un niveau de crochets. `row` renvoie une liste de listes, qu'un filtre n'accepte pas. Après `flatten`, c'est une liste simple et le filtre marche.

Pour un seul champ, `column` donne directement cette liste simple et se lit mieux. Gardez `flatten` pour le cas où vous voulez vraiment des valeurs de plusieurs lignes et colonnes dans une même liste.

L'ordre compte : choisissez les données, réparez-les, puis mettez-les en forme avec `asObject` ou `asString`.
