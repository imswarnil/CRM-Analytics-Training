---
title: 'Cogroup SAQL : inner, left, right ou full ?'
description: Certains mois ont des affaires sans cases, d'autres l'inverse. Choisissez le bon type de cogroup et coalesce pour qu'aucun mois ne perde nom ou valeur.
lang: fr
section: saql
number: 9
slug: inner-left-right-or-full-cogroup
nav: Left, right ou full
icon: git-compare
permalink: "/fr/saql/inner-left-right-or-full-cogroup/"
video: jBpda8PQX58
start: 1731.8
end: 2018.2
moments:
- at: 1731
  label: Correspondance sur année et mois
- at: 1754
  label: Un exemple avec des mois manquants
- at: 1793
  label: full garde tous les mois
- at: 1824
  label: Les dates projetées décident
- at: 1884
  label: Exécuter avec un graphique combiné
- at: 1946
  label: Deux graphiques peuvent suffire
questions:
- q: Qu'obtient-on d'un cogroup sans left, right ni full ?
  a: Un cogroup inner. Seuls les groupes présents dans les deux flux restent, les autres sont écartés.
- q: Après un cogroup full, certaines lignes n'ont pas de mois. Pourquoi ?
  a: Vous avez projeté le mois d'un seul flux, et ces groupes n'existent que dans l'autre. Utilisez coalesce pour prendre le mois du flux qui l'a.
snippets:
- title: Garder chaque mois des deux côtés
  lang: saql
  code: |
    opps = load "opportunity";
    cases = load "case";
    q = cogroup opps by ('CloseDate_Year', 'CloseDate_Month') full, cases by ('ClosedDate_Year', 'ClosedDate_Month');
    q = foreach q generate coalesce(opps.'CloseDate_Year', cases.'ClosedDate_Year') as 'Year', coalesce(opps.'CloseDate_Month', cases.'ClosedDate_Month') as 'Month', coalesce(sum(opps.'Amount'), 0) as 'sum_Amount', count(cases) as 'case_count';
    q = order q by ('Year' asc, 'Month' asc);
links:
- title: 'Guide SAQL : cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
Les deux jeux ont rarement les mêmes mois. Imaginez des affaires de janvier à avril et des cases de mars à juin. Le mot après le premier champ décide de ce que vous gardez :

- rien : seulement mars et avril, les mois communs
- **left** : tous les mois du premier jeu
- **right** : tous les mois du second jeu
- **full** : les six mois

Vient ensuite un second choix qu'on oublie : quelle date afficher. L'exemple utilise `full` mais ne prend le mois que des opportunités. Les mois qui n'ont que des cases n'ont alors aucune date propre. Si vous voulez les six sur l'axe, prenez le mois d'un côté ou de l'autre avec `coalesce`.

Une somme absente est null. Si zéro est la réponse honnête, utilisez `coalesce` là aussi.

Avez-vous même besoin d'un seul graphique ? Deux graphiques l'un au-dessus de l'autre racontent la même histoire, sans SAQL, et chacun peut avoir ses filtres.
