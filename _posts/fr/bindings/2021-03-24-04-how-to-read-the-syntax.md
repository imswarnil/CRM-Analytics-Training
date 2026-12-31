---
title: 'Syntaxe d''un binding : comment la lire'
description: 'Lisez un binding de l''intérieur vers l''extérieur : requête source, sélection ou résultat, ligne, colonne, valeur par défaut et format de sortie.'
lang: fr
section: bindings
number: 4
slug: how-to-read-the-syntax
nav: Lire un binding
icon: scan-eye
permalink: "/fr/bindings/how-to-read-the-syntax/"
video: vVw8j_tw7KQ
start: 989.7
end: 1258.2
moments:
- at: 989
  label: Tracer la valeur et son format
- at: 1039
  label: Deux accolades marquent un binding
- at: 1059
  label: cell, column ou row
- at: 1128
  label: Selection ou result
- at: 1194
  label: Un défaut pour les sélections vides
- at: 1218
  label: Ou rendre la sélection obligatoire
questions:
- q: Quelle différence entre un binding de sélection et un binding de résultat ?
  a: Celui de sélection utilise ce que l'utilisateur a cliqué. Celui de résultat utilise les lignes renvoyées par la requête, sans aucun clic.
- q: Que veut dire le 0 dans cell(Stage_1.selection, 0, "StageName") ?
  a: C'est l'indice de ligne, et on compte à partir de zéro. Il prend la première ligne sélectionnée.
- q: Comment éviter qu'un binding échoue quand rien n'est sélectionné ?
  a: Donnez-lui un défaut avec coalesce, ou mettez la requête source en sélection unique obligatoire pour qu'il y ait toujours une valeur.
snippets:
- title: Une valeur, avec un défaut
  lang: js
  code: '{{coalesce(cell(Stage_1.selection, 0, "StageName"), "All stages").asString()}}

    '
- title: Au même endroit, selection ou result
  lang: text
  code: |
    Stage_1.selection   what the user clicked
    Stage_1.result      every row the query returned
links:
- title: Syntaxe des interactions
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-syntax-wave-designer.html
---
Un binding se trouve entre deux paires d'accolades. Il paraît dur tant qu'on ne le lit pas de l'intérieur vers l'extérieur.

1. **Quelle requête ?** Le premier nom est l'ID de la requête source, pas son libellé.
2. **Sélection ou résultat ?** Avec `.selection`, il attend un clic. Avec `.result`, il prend ce que la requête renvoie, même si elle n'est sur aucun widget.
3. **Combien ?** `cell` donne une valeur, `column` les valeurs d'un champ, `row` des lignes entières.
4. **Laquelle ?** Le nombre est la ligne, comptée à partir de zéro. Puis vient le nom du champ.
5. **Et si c'est vide ?** `coalesce` donne une valeur de remplacement.
6. **Sous quelle forme ?** La dernière partie, comme `asString()`, met la sortie en forme pour l'endroit où elle arrive.

La plupart des erreurs sont aux points 1 et 6 : un libellé à la place d'un ID, ou la mauvaise forme.

Pour éviter les valeurs vides sans code en plus, faites de la requête source une sélection unique obligatoire.
