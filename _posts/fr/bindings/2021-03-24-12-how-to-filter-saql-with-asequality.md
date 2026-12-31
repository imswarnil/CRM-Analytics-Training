---
title: 'asEquality : lier un filtre dans une requête SAQL'
description: 'Dans une requête SAQL, asEquality écrit toute la condition : champ, opérateur et valeurs sélectionnées. Voyez une, plusieurs ou aucune valeur.'
lang: fr
section: bindings
number: 12
slug: how-to-filter-saql-with-asequality
nav: Filtrer en SAQL
icon: funnel
permalink: "/fr/bindings/how-to-filter-saql-with-asequality/"
video: cTMxqvR6Txc
start: 1171.4
end: 1321.6
moments:
- at: 1171
  label: Une requête SAQL est différente
- at: 1210
  label: Comment SAQL écrit un filtre
- at: 1238
  label: Le nom du champ est absent
- at: 1256
  label: asEquality écrit la condition
- at: 1288
  label: Fonctions pour groupes et tri
questions:
- q: Que renvoie asEquality pour une valeur et pour plusieurs ?
  a: Pour une valeur, il écrit field == value. Pour une liste, il utilise l'opérateur in avec toutes les valeurs.
- q: Que fait asEquality quand aucune ligne n'est sélectionnée ?
  a: 'Il écrit une condition qui accepte tout : la requête n''est pas filtrée. Si une ligne est sélectionnée et que sa valeur est null, il filtre sur is null.'
- q: Quelle fonction lie le group by d'une requête SAQL ?
  a: asGrouping. Il écrit un champ, ou plusieurs entre parenthèses, sous la forme attendue par SAQL.
snippets:
- title: Filtrer sur chaque étape sélectionnée
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by {{column(Stage_1.selection, ["StageName"]).asEquality("StageName")}};
    q = group q by 'Account.Name';
    q = foreach q generate 'Account.Name' as 'Account.Name', count() as 'count';
- title: Ce que devient le filtre
  lang: saql
  code: 'q = filter q by StageName in ["Prospecting", "Closed Won"];

    '
links:
- title: Interactions de filtre
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-filter-equality.html
---
En SAQL, un filtre est une phrase : `filter q by` un champ, un opérateur et les valeurs. Le binding doit écrire cette phrase, `asObject` n'aide donc pas ici.

`asEquality("StageName")` le fait pour vous. Vous donnez le nom du champ en argument. La fonction ajoute l'opérateur et met les valeurs sous la bonne forme. C'est pourquoi vous ne voyez aucun nom de champ hors du binding, ce qui surprend la première fois.

Ce qu'il écrit dépend des données :

- une valeur de `cell` : champ égal à la valeur
- une liste de `column` : champ dans la liste
- aucune sélection : une condition qui laisse passer toutes les lignes

D'autres parties de SAQL ont une fonction du même genre : `asGrouping`, `asOrder`, `asProjection`, `asRange` et `asDateRange`.

L'argument est le champ de la requête que vous filtrez. Il peut avoir un autre nom que le champ de la requête source : vérifiez les deux quand vous copiez un binding.
