---
title: 'asDateRange : lier une plage de dates en SAQL'
description: Proposez vos propres choix de dates dans une bascule et passez début et fin à une requête SAQL avec asDateRange, pour des plages hors du widget date.
lang: fr
section: bindings
number: 24
slug: how-to-bind-a-date-range
nav: Plage de dates
icon: calendar-clock
permalink: "/fr/bindings/how-to-bind-a-date-range/"
video: _PUHjhqmH9I
start: 1015.4
end: 1136.5
moments:
- at: 1015
  label: Mélanger des parties de date
- at: 1049
  label: Afficher une date dans un texte
- at: 1079
  label: Requête personnalisée de plages
- at: 1107
  label: D'autres exemples à étudier
questions:
- q: De quoi asDateRange a-t-il besoin en entrée ?
  a: D'un début et d'une fin, en liste. Des dates relatives comme current year et current day, ou fixes. Si l'une est nulle, la plage reste ouverte de ce côté.
- q: Que fait asDateRange quand l'entrée est nulle ?
  a: 'Il écrit une condition qui accepte toutes les dates : la requête n''est pas filtrée.'
snippets:
- title: Des choix avec début et fin
  lang: json
  code: |
    "values": [
      { "display": "This year so far", "range": ["current year", "current day"] },
      { "display": "Next 30 days", "range": ["current day", "30 days ahead"] },
      { "display": "Up to today", "range": [null, "current day"] }
    ]
- title: Le filtre dans la requête SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{cell(Ranges_1.selection, 0, "range").asDateRange("date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day')")}};
links:
- title: Filtres de plage de dates
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-date-range.html
---
Le widget de date couvre la plupart des besoins. Parfois les utilisateurs veulent quelques boutons avec vos propres plages, comme « This year so far » et « Next 30 days ».

Construisez cela avec une requête personnalisée et une requête SAQL :

1. Dans la requête personnalisée, donnez à chaque choix un libellé et une paire de valeurs : début et fin.
2. Affichez-la en bascule.
3. Dans la requête SAQL, liez le filtre avec `asDateRange`. Son argument est la date, écrite avec les champs année, mois et jour.

Une plage inclut son premier et son dernier jour. Laissez un côté vide (`null`) pour « tout jusqu'à aujourd'hui ».

Vérifiez d'abord si cela relève des données. Si vous voulez les mêmes tranches sur plusieurs tableaux de bord, créez un champ dans la recette. Un filtre normal fait alors le reste, sans binding à entretenir.

Pour afficher un groupe de date dans un widget texte, utilisez `cell` avec le nom complet du champ, tildes compris, et `asString`.
