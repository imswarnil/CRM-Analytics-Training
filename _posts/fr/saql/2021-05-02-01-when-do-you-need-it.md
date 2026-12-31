---
title: Quand avez-vous besoin de SAQL ?
description: SAQL est le langage de requête derrière chaque graphique CRM Analytics. Faites le maximum dans un tableau comparatif avant d'écrire du SAQL.
lang: fr
section: saql
number: 1
slug: when-do-you-need-it
nav: Quand écrire du SAQL
icon: lightbulb
permalink: "/fr/saql/when-do-you-need-it/"
video: jBpda8PQX58
start: 3
end: 157
moments:
- at: 3
  label: Ce qu'est SAQL
- at: 28
  label: Regarder d'abord le tableau comparatif
- at: 70
  label: Cumul, rang et variation
- at: 125
  label: Où la requête s'exécute
- at: 155
  label: Ce que signifient les lettres
questions:
- q: Qu'essayez-vous avant d'écrire du SAQL ?
  a: D'abord un graphique normal, puis un tableau comparatif avec ses formules et filtres de colonne. Si la valeur est par ligne et utile à plusieurs tableaux de bord, créez-la dans la recette.
- q: Où s'exécute une requête SAQL ?
  a: Dans le moteur de requêtes de CRM Analytics, quand la lentille ou le tableau de bord demande des données. Elle ne modifie pas le jeu.
snippets:
- title: Un simple graphique à barres en SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 2000;
links:
- title: 'Guide SAQL : écrire sa première requête'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
SAQL est l'abréviation de Salesforce Analytics Query Language. Chaque graphique construit en cliquant devient du SAQL en arrière-plan. L'écrire vous-même signifie modifier ce texte.

Allez pas à pas avant d'en écrire :

1. Un graphique normal peut-il répondre à la question ?
2. Sinon, un **tableau comparatif** (compare table) ? Il offre cumuls, rangs, variation depuis la période précédente, fenêtres glissantes et un filtre par colonne.
3. La valeur devrait-elle être un champ du jeu, créé dans une recette ?
4. Si la réponse est toujours non, utilisez SAQL.

Même alors, commencez dans le tableau comparatif. Construisez les colonnes et filtres possibles, puis ouvrez la vue SAQL. Vous obtenez gratuitement des noms de champs et des filtres de date corrects, et ne modifiez que la dernière partie.

Une requête s'exécute à chaque ouverture ou filtrage du tableau de bord. Un calcul lourd identique pour tous est mieux fait une seule fois, au chargement des données.
