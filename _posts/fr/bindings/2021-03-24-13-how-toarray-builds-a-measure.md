---
title: 'toArray : construire une mesure ou un filtre dans un binding'
description: Utilisez toArray pour réunir des valeurs séparées en liste, comme fonction et champ d'une mesure, ou nom de champ et valeur d'un filtre complet.
lang: fr
section: bindings
number: 13
slug: how-toarray-builds-a-measure
nav: Construire avec toArray
icon: list-plus
permalink: "/fr/bindings/how-toarray-builds-a-measure/"
video: cTMxqvR6Txc
start: 1325.0
end: 1460.6
moments:
- at: 1325
  label: Somme ou compte depuis une bascule
- at: 1345
  label: Une mesure en deux parties
- at: 1358
  label: Un filtre complet en un binding
- at: 1408
  label: Lire le résultat pas à pas
questions:
- q: Que fait toArray dans un binding ?
  a: Il transforme des valeurs en liste, et des listes en liste de listes. On en a besoin quand cell renvoie une valeur mais que la propriété attend une liste.
- q: Comment une mesure est-elle stockée dans une requête compacte ?
  a: Comme une petite liste avec la fonction et le champ, par exemple sum et Amount. L'ensemble des mesures est une liste de ces listes.
snippets:
- title: La fonction d'une bascule, le champ fixe
  lang: json
  code: |
    "measures": [
      "{{toArray(cell(Function_1.selection, 0, \"value\"), \"Amount\").asObject()}}"
    ]
- title: Ce que renvoie toArray
  lang: js
  code: |
    toArray("sum", "Amount")
    // ["sum", "Amount"]
---
Dans une requête compacte, une mesure est une petite liste à deux parties : la fonction et le champ. Une bascule peut ne donner que la fonction, par exemple "sum" ou "count". `toArray` met la partie manquante à côté.

Le tableau de bord d'exercice utilise la même astuce pour un filtre. Le premier élément est le nom du champ, écrit en texte fixe. Le second est la valeur sélectionnée, qui doit aussi être une liste : il y a donc un `toArray` dans le premier.

Pour lire un tel binding, commencez par les parenthèses les plus intérieures :

1. Que renvoie `cell` ?
2. À quoi ressemble la liste après le premier `toArray` ?
3. La forme finale correspond-elle au JSON remplacé ?

Il y a souvent plus simple. Si les valeurs de la requête personnalisée contiennent déjà la fonction et le champ en paire, un `cell` avec `asObject` suffit. Choisissez la version que la personne suivante saura lire.
