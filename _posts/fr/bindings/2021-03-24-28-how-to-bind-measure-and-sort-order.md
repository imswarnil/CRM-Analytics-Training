---
title: Lier la mesure et le tri d'un graphique
description: 'Une requête personnalisée garde une mesure en deux colonnes. Liez les deux avec row, puis le nom de tri en texte : tout le graphique change.'
lang: fr
section: bindings
number: 28
slug: how-to-bind-measure-and-sort-order
nav: Mesure et tri
icon: arrow-down-narrow-wide
permalink: "/fr/bindings/how-to-bind-measure-and-sort-order/"
video: "-PB3oVmmQy8"
start: 1187.8
end: 1509.0
moments:
- at: 1187
  label: La mesure est encore fixe
- at: 1208
  label: Utiliser row pour la mesure
- at: 1252
  label: Fonction et champ
- at: 1310
  label: Selection, object, copier
- at: 1353
  label: Lier le tri en texte
- at: 1469
  label: Tester la bascule entière
questions:
- q: Pourquoi row marche-t-il pour les mesures mais pas pour un filtre ?
  a: La propriété measures est une liste de listes, exactement ce que renvoie row. Un filtre veut une liste simple.
- q: Après le binding de la mesure, le graphique échoue pour un seul choix. Où regarder ?
  a: Le tri. Il nomme peut-être encore la mesure de l'autre choix, absente de la requête.
snippets:
- title: Une mesure veut fonction et champ
  lang: json
  code: '"measures": "{{row(Static_1.selection, [0], [\"measure_function\", \"measure_field\"]).asObject()}}"

    '
- title: Le tri veut un seul nom
  lang: js
  code: '{{cell(Static_1.selection, 0, "sort_by").asString()}}

    '
links:
- title: Interactions de mesure
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
Deux parties du graphique sont encore fixes : la mesure et le tri.

**La mesure.** La requête personnalisée stocke une mesure en deux colonnes, la fonction et le champ. Il faut les deux : choisissez **row**, puis la colonne de la fonction et ensuite celle du champ. L'ordre compte, car la requête attend la fonction en premier. Le résultat est une liste de listes, ce que contient `measures`. Choisissez selection et object, copiez et remplacez toute la valeur, crochets compris.

**Le tri.** Ici, vous ne remplacez qu'un nom entre des guillemets existants, comme `sum_Amount`. Une valeur en texte suffit : `cell`, ligne 0, colonne `sort_by`, en string. Laissez crochets et guillemets tels quels.

Cela illustre encore la règle principale des bindings. Regardez ce que vous remplacez et choisissez la fonction qui renvoie la même forme.

Après enregistrement, un clic change le regroupement, la mesure et le tri. Le même schéma peut basculer entre les cinq premiers et les cinq derniers, ou changer les colonnes d'un tableau.
