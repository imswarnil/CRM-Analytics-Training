---
title: Mélanger années et jours dans un filtre de date
description: Le filtre de date relatif utilise une unité aux deux bouts. Modifiez-le dans le JSON pour aller du début d'année à un nombre de jours avant aujourd'hui.
lang: fr
section: saql
number: 7
slug: how-to-mix-years-and-days-in-a-filter
nav: Mélanger les unités
icon: calendar-cog
permalink: "/fr/saql/how-to-mix-years-and-days-in-a-filter/"
video: jBpda8PQX58
start: 1270.0
end: 1430.6
moments:
- at: 1270
  label: Ce que propose le filtre de date
- at: 1310
  label: Une plage qu'il ne sait pas faire
- at: 1340
  label: Créer un filtre similaire
- at: 1356
  label: Changer les nombres dans le JSON
- at: 1398
  label: Tester avec vos dates
questions:
- q: Dans un filtre de date relatif, que veulent dire ["year", 0] et ["day", -30] ?
  a: Le premier est l'année en cours, le second le jour d'il y a 30 jours. Zéro est la période en cours, le signe moins recule et le plus avance.
- q: Modifier le JSON est-il la seule façon de mélanger les unités ?
  a: Non. En SAQL, on peut écrire une plage de "current year" à "30 days ago". Le changement du JSON garde la requête sous forme compacte.
snippets:
- title: Les deux paires du filtre JSON
  lang: text
  code: |
    ["year", 0], ["day", 0]      start of this year until today
    ["year", 0], ["day", -30]    start of this year until 30 days ago
    ["quarter", -1], ["day", 0]  start of last quarter until today
- title: La même plage en SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."30 days ago"];
links:
- title: 'Guide SAQL : filtres temporels'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-functions-daterange.html
---
Avec les dates relatives de la fenêtre de filtre, les deux bouts utilisent en principe la même unité : année à année, trimestre à trimestre. La seule exception est une plage qui finit aujourd'hui. Impossible de choisir « du début de cette année jusqu'à il y a 30 jours ».

Vous pouvez quand même l'obtenir sans réécrire la requête :

1. Créez une requête et choisissez le filtre le plus proche, l'année en cours à ce jour.
2. Donnez à la requête un nom que vous retrouverez.
3. Ouvrez le JSON du tableau de bord et cherchez ce nom.
4. Dans le filtre, vous voyez deux paires, chacune avec une unité et un nombre. Zéro désigne la période en cours.
5. Changez le second nombre en -30, ou l'unité en quarter ou month.
6. Choisissez Done et vérifiez le graphique.

Un graphique vide n'est pas toujours une erreur. Les données d'une org d'entraînement peuvent être anciennes, et aucun enregistrement ne tombe alors dans la plage. Essayez une plage plus large avant de chercher une erreur.
