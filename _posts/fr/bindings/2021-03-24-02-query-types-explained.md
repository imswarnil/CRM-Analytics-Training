---
title: 'Types de requêtes : aggregateflex, saql, soql'
description: Le type de requête décide comment écrire un binding. Reconnaissez les steps aggregateflex, grain, saql, staticflex et soql dans le JSON.
lang: fr
section: bindings
number: 2
slug: query-types-explained
nav: Types de requêtes
icon: layers
permalink: "/fr/bindings/query-types-explained/"
video: vVw8j_tw7KQ
start: 365.5
end: 768.8
moments:
- at: 365
  label: Aggregate flex, la forme compacte
- at: 444
  label: Grain, l'ancien tableau de valeurs
- at: 469
  label: Requêtes SAQL
- at: 519
  label: Requêtes à vos propres valeurs
- at: 574
  label: Requêtes directes et Apex
- at: 674
  label: 'Exemple : lire l''utilisateur connecté'
questions:
- q: Qu'est-ce qu'une requête en forme compacte ?
  a: C'est une requête stockée en propriétés JSON séparées, comme mesures, groupes et filtres. On l'obtient en construisant un graphique par clics, et son type habituel est aggregateflex.
- q: Quand utiliser une step Apex ?
  a: Quand ni un jeu de données ni SOQL ne donnent les données, par exemple pour appeler une autre API ou exécuter une logique complexe. Il faut une classe Apex REST et un développeur.
- q: Une step soql participe-t-elle au faceting ?
  a: Non. Ses résultats peuvent quand même filtrer d'autres requêtes, mais vous devez écrire ce binding vous-même.
snippets:
- title: La même question en forme compacte
  lang: json
  code: |
    "Amount_by_Stage_1": {
      "type": "aggregateflex",
      "query": {
        "measures": [["sum", "Amount"]],
        "groups": ["StageName"]
      }
    }
- title: Et en SAQL
  lang: saql
  code: |
    q = load "opportunities";
    q = group q by 'StageName';
    q = foreach q generate 'StageName' as 'StageName', sum('Amount') as 'sum_Amount';
    q = limit q 2000;
---
Avant de lier une requête, regardez son type dans le JSON. Le type vous dit quelle forme la valeur doit avoir.

- **aggregateflex** est ce qu'on obtient en cliquant. Mesures, groupes et filtres sont des propriétés séparées. On l'appelle la forme compacte.
- **grain** est l'ancien type des tableaux de lignes. On le rencontre encore dans de vieux tableaux de bord.
- **saql** contient toute la requête en une ligne de texte.
- **staticflex** est une requête personnalisée. Vous saisissez les valeurs, souvent pour une bascule. On l'appelait step statique.
- **soql** lit directement les objets Salesforce, avec les droits de la personne qui regarde.
- **apex** appelle votre propre classe Apex.

Le dernier exemple demande à l'objet User un enregistrement, la personne connectée. Un binding peut alors afficher ce nom.

Si vous copiez un binding d'une requête compacte vers une requête SAQL, il échoue souvent, car l'une attend des listes et l'autre du texte.
