---
title: Deux jeux de données sur un graphique avec cogroup SAQL
description: Mettez le montant des opportunités et le nombre de cases sur un graphique. Chargez les deux jeux et faites-les correspondre par mois avec cogroup.
lang: fr
section: saql
number: 8
slug: how-to-show-two-datasets-on-one-chart
nav: Deux jeux, un graphique
icon: blend
permalink: "/fr/saql/how-to-show-two-datasets-on-one-chart/"
video: jBpda8PQX58
start: 1430.4
end: 1732.0
moments:
- at: 1430
  label: Pourquoi une requête à deux jeux
- at: 1480
  label: Ce que fait cogroup
- at: 1537
  label: Les deux jeux sur le tableau de bord
- at: 1578
  label: Opportunités par mois de clôture
- at: 1628
  label: Cases par mois de clôture
- at: 1669
  label: Remplacer par la nouvelle requête
questions:
- q: Que fait cogroup en SAQL ?
  a: Il groupe deux flux ou plus par un champ commun, puis fait correspondre les groupes. Les mesures de tous sont utilisables dans un même résultat.
- q: En quoi cogroup diffère-t-il d'une jointure de base de données ?
  a: 'Une jointure associe ligne à ligne. Cogroup groupe d''abord chaque flux puis associe les groupes : on ne projette que les champs groupés, plus des agrégats.'
- q: Les champs d'un cogroup doivent-ils avoir le même nom ?
  a: Non. Il leur faut le même type de données et le même nombre de champs, mais les noms peuvent différer.
snippets:
- title: Montant et cases par mois
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') left, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate opps.'CloseDate_Year' as 'Year', opps.'CloseDate_Month' as 'Month', sum(opps.'Amount') as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
    q = limit q 2000;
links:
- title: 'Guide SAQL : cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
Deux graphiques sur un tableau de bord peuvent utiliser deux jeux sans code. Un seul graphique avec des mesures des deux demande du SAQL.

L'exemple montre la somme des montants d'opportunités et le nombre de cases pour chaque mois.

1. Faites une requête sur les opportunités, groupée par date de clôture, année et mois.
2. Faites-en une sur les cases, groupée de la même façon. Les deux jeux doivent être sur le tableau de bord avant qu'une requête puisse les utiliser ensemble.
3. Ouvrez le SAQL d'une requête et remplacez le texte par la version combinée.
4. Exécutez-la et choisissez un graphique combiné.

`cogroup` groupe d'abord chaque jeu puis associe les groupes. Vous pouvez montrer les champs groupés et toute somme ou tout compte. Un champ absent du regroupement n'est plus disponible.

Vérifiez les noms. La date des opportunités est `CloseDate`, et celle des cases est `ClosedDate`. Une lettre décide si la requête s'exécute. Le nom du jeu dans `load` est le nom API, pas le libellé.
