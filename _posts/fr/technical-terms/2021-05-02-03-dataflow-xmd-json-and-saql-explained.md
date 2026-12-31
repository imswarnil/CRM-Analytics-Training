---
title: Dataflow, XMD, JSON de tableau de bord et SAQL expliqués
nav: Quatre termes à connaître
description: 'Quatre mots techniques simplement : dataflows et recettes préparent les données, XMD règle l''apparence, le JSON décrit le tableau, SAQL est la requête.'
lang: fr
section: technical-terms
number: 3
slug: dataflow-xmd-json-and-saql-explained
icon: book-open
permalink: "/fr/technical-terms/dataflow-xmd-json-and-saql-explained/"
video: gIba679YfL0
start: 220.6
end: 323.8
moments:
- at: 220
  label: Chaque graphique est une liste d'ordres
- at: 251
  label: Dataflows et recettes
- at: 266
  label: 'XMD : libellés, formats et couleurs'
- at: 292
  label: JSON de tableau de bord
- at: 306
  label: SAQL
questions:
- q: Qu'est-ce que le XMD dans CRM Analytics ?
  a: 'Les métadonnées étendues : un fichier JSON lié à un jeu de données qui contient libellés, formats de nombre, couleurs et actions. Il change l''apparence, pas les données.'
- q: Qu'est-ce que SAQL, et faut-il le connaître ?
  a: 'C''est le langage de requête des lentilles et tableaux de bord. L''outil l''écrit pour vous : vous n''en avez besoin que pour les requêtes qu''il ne sait pas faire.'
snippets:
- title: 'Une petite requête SAQL : montant par étape'
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Salesforce Developers : vue d''ensemble du JSON de tableau de bord'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html
- title: 'Salesforce Developers : structure du fichier XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-json.html
---
Un graphique est le résultat d'instructions : quelles données, quel filtre, quel groupe, quelle mesure, quel type, quelles couleurs. Les mots techniques nomment les endroits où vivent ces instructions.

- **Les dataflows et recettes** déplacent les données de la source vers un jeu de données et les modifient en route.
- **Le XMD** (métadonnées étendues) appartient à un jeu de données. Il stocke libellés, formats de nombre, couleurs et actions. C'est la peinture : il change l'aspect, jamais les valeurs.
- **Le JSON du tableau de bord** est le tableau de bord écrit en texte. Il liste chaque requête et chaque widget, et dit comment ils s'influencent.
- **SAQL** est le langage de requête. Construisez un graphique en cliquant et CRM Analytics écrit le SAQL pour vous. Vous ne l'écrivez vous-même que quand les clics ne suffisent pas.

Les deux premiers sont dans la couche des données, les deux derniers sur le tableau de bord.

Au début, il suffit de savoir duquel un collègue parle.
