---
title: Lire la ligne précédente avec lag dans une recette
nav: Ligne précédente, lag
description: Activez la formule multiligne et utilisez lag pour lire la ligne d'avant. Partitionnez par opportunité et triez par date.
lang: fr
section: recipes
number: 11
slug: how-to-get-the-previous-row
icon: history
permalink: "/fr/recipes/how-to-get-the-previous-row/"
video: spvKiA4n-w4
start: 554.0
end: 926.3
moments:
- at: 554
  label: Instantanés des mêmes affaires
- at: 605
  label: Le montant précédent
- at: 646
  label: Activer la formule multiligne
- at: 764
  label: Partitionner par opportunité
- at: 789
  label: Trier par date d'instantané
- at: 873
  label: Pareil pour l'étape
questions:
- q: Qu'est-ce qu'une fonction de fenêtre dans une recette ?
  a: Une formule qui lit d'autres lignes du même groupe, comme la précédente ou un cumul. Contrairement à un agrégat, elle garde toutes les lignes.
- q: Lag renvoie le montant d'une autre opportunité. Qu'est-ce qui ne va pas ?
  a: La partition manque ou porte sur le mauvais champ. Partitionnez par ID d'opportunité pour que la formule ne lise jamais d'une affaire à l'autre.
snippets:
- title: Montant précédent (formule multiligne activée)
  lang: text
  code: |
    Formula:       lag(Amount)
    Partition by:  OpportunityId
    Order by:      SnapshotDate, ascending
links:
- title: 'Salesforce Blogger : bonnes pratiques de la plateforme de données CRM Analytics'
  url: https://www.salesforceblogger.com/2026/08/31/crm-analytics-data-platform-best-practices/
---
Le fichier d'exemple contient les mêmes quelques opportunités à plusieurs dates. Sur chaque ligne, vous voulez voir le montant à la date précédente.

Une formule normale voit une ligne à la fois. Pour lire d'autres lignes, ouvrez **Custom Formula** et activez **Multiple row formula**. Puis réglez :

- **Formule :** `lag(Amount)`, qui lit la ligne d'avant.
- **Partition by :** l'opportunité. Les lignes restent en groupes séparés : une affaire ne reçoit jamais la valeur d'une autre.
- **Order by :** la date d'instantané, croissante. « Avant » n'a pas de sens sans ordre.

Choisissez le type de sortie, nommez le champ « Previous Amount » et cliquez sur Apply. Faites de même avec le champ étape, sortie en texte.

La première ligne de chaque affaire n'a rien avant : elle est null. Ce n'est pas zéro. Pour du texte, on peut mettre un défaut comme « N/A ».

`lead` marche de même dans l'autre sens. Salesforce liste les autres, comme `first_value` et `rank`, sur sa page d'aide des fonctions de fenêtre.
