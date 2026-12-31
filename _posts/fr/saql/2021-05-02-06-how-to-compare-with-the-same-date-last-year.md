---
title: Cumul annuel contre même date l'an dernier en SAQL
description: Comparez cette année à ce jour avec les mêmes jours de l'an dernier. Laissez le concepteur écrire les deux filtres, puis changez une date en SAQL.
lang: fr
section: saql
number: 6
slug: how-to-compare-with-the-same-date-last-year
nav: Même date l'an dernier
icon: calendar-check
permalink: "/fr/saql/how-to-compare-with-the-same-date-last-year/"
video: jBpda8PQX58
start: 1098.7
end: 1268.4
moments:
- at: 1098
  label: La question derrière le filtre
- at: 1136
  label: Deux colonnes dans un tableau
- at: 1165
  label: Cette année à ce jour
- at: 1181
  label: La cloner pour l'an dernier
- at: 1216
  label: Changer la date de fin en SAQL
questions:
- q: Pourquoi est-il trompeur de comparer le cumul annuel à l'année précédente entière ?
  a: L'année précédente a douze mois et celle-ci n'en a qu'une partie. Les ventes paraissent en baisse même quand elles montent.
- q: Comment écrire en SAQL l'an dernier jusqu'au même jour ?
  a: Utilisez une plage de "1 year ago" à "current day - 1 year". La première partie désigne le début de l'année civile précédente.
snippets:
- title: Cette année à ce jour et les mêmes jours l'an dernier
  lang: saql
  code: |
    q = load "opportunities";
    ty = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current day"];
    ty = group ty by all;
    ty = foreach ty generate "This year" as 'Period', sum('Amount') as 'sum_Amount';
    ly = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["1 year ago".."current day - 1 year"];
    ly = group ly by all;
    ly = foreach ly generate "Last year" as 'Period', sum('Amount') as 'sum_Amount';
    final = union ty, ly;
links:
- title: 'Guide SAQL : filtres temporels'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
« Sommes-nous en avance sur l'an dernier ? » n'est une question juste que si les deux côtés couvrent le même nombre de jours. Le filtre de date donne cette année jusqu'à aujourd'hui, mais la même partie de l'an dernier demande un petit changement.

1. Partez de la somme du montant dans un tableau comparatif.
2. Filtrez la première colonne sur la date de clôture, de l'année en cours à aujourd'hui.
3. Clonez-la et réglez le filtre de la copie sur l'année précédente. Ce n'est qu'un modèle.
4. Donnez des noms clairs aux deux colonnes.
5. Ouvrez SAQL et regardez la seconde plage de dates. Elle va de "1 year ago" à "1 year ago", soit toute l'année dernière.
6. Changez la fin en `current day - 1 year` et exécutez la requête.

Les dates relatives avancent d'elles-mêmes : le graphique sera encore juste demain.

Dans ces plages, "1 year ago" désigne l'année civile entière. Avec `current day - 1 year`, vous avez le jour exact.
