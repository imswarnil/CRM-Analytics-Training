---
title: 'computeRelative : comparer une ligne à la précédente'
description: computeRelative lit la ligne précédente, suivante ou première d'un groupe. Gardez la dernière étape, le dernier montant et l'écart entre deux instantanés.
lang: fr
section: dataflows
number: 6
slug: how-to-compare-a-row-with-the-last-one
nav: Ce que fait computeRelative
icon: arrow-up-down
permalink: "/fr/dataflows/how-to-compare-a-row-with-the-last-one/"
video: fiVVRLc58Yw
start: 1114.1
end: 1309.1
moments:
- at: 1114
  label: Même ligne ou entre lignes
- at: 1141
  label: Première, précédente, courante, suivante
- at: 1170
  label: Usages courants
- at: 1206
  label: Les champs à construire
- at: 1239
  label: Importer le fichier d'instantanés
questions:
- q: Quelle différence entre computeExpression et computeRelative ?
  a: computeExpression utilise les champs d'une ligne. computeRelative lit le même champ dans d'autres lignes d'un groupe trié, comme la précédente ou la première.
- q: Donnez un cas métier pour computeRelative.
  a: Montrer quelles affaires ont reculé. Avec une ligne par affaire et par mois, il stocke l'étape et le montant précédents à côté des actuels, pour filtrer sur le changement.
links:
- title: 'Salesforce Ben : aperçu des transformations de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
Certaines questions exigent deux lignes. Cette affaire a-t-elle grossi depuis le mois dernier ? À quelle étape était-elle avant ? Un nœud computeExpression ne voit qu'une ligne. Un nœud computeRelative peut regarder au-dessus et en dessous.

Il a quatre positions : la ligne courante, la précédente, la suivante et la première du groupe. Il n'y a pas de « dernière », mais on l'obtient en triant à l'envers.

On peut faire des choses semblables dans un tableau de bord avec des fonctions de fenêtre. La différence est qu'un dataflow enregistre la réponse en colonne normale. Vous pouvez ensuite filtrer et grouper dessus.

L'exercice utilise un petit fichier CSV. Il contient les mêmes opportunités, enregistrées une fois par mois sur quelques mois, avec l'étape et le montant d'alors. Nous en tirerons trois champs :

1. L'étape précédente.
2. Si le montant a monté, baissé ou est resté le même.
3. La variation en pourcentage.

Importez d'abord le fichier en jeu de données et attendez qu'il soit créé.
