---
title: Nœud filter d'un dataflow ou filtre sfdcDigest ?
description: Un filtre sur le nœud sfdcDigest peut retirer des lignes d'autres jeux aussi. Voyez quand utiliser un nœud filter et quand filtrer l'objet source.
lang: fr
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Nœud filter ou digest
icon: funnel
permalink: "/fr/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1348.6
end: 1480.3
moments:
- at: 1348
  label: Ajouter un nœud filter
- at: 1410
  label: Le risque d'un filtre sur le digest
- at: 1473
  label: Filtrer à la source exprès
questions:
- q: À quels niveaux peut-on filtrer des données Salesforce avant qu'elles atteignent un jeu de données ?
  a: Sur l'objet connecté, ce qui retire les lignes pour tous ses usages, ou dans un nœud filter, qui n'agit que sur cette branche du dataflow.
- q: Pourquoi un filtre sur le nœud sfdcDigest peut-il surprendre une autre équipe ?
  a: La synchro des données peut alimenter de nombreux dataflows avec un même objet synchronisé. Un filtre placé là peut retirer des lignes dont un autre jeu a besoin.
snippets:
- title: Nœud filter avec SAQL
  lang: json
  code: |
    {
      "Keep_Open_Stages": {
        "action": "filter",
        "parameters": {
          "source": "Extract_Opportunity",
          "saqlFilter": "StageName in [\"Qualification\", \"Needs Analysis\"]"
        }
      }
    }
links:
- title: 'Trailhead : extraire des données Salesforce vers CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Le nœud sfdcDigest a une case pour des conditions de filtre. Prudence. Avec la synchro, plusieurs dataflows peuvent partager un objet synchronisé. Si vous limitez les opportunités à cette année pour votre jeu, une autre équipe qui a besoin de toutes les années peut perdre des lignes sans savoir pourquoi.

Une règle simple :

- Pour filtrer **un jeu**, ajoutez un nœud filter après le digest.
- Pour écarter des lignes de **tous les jeux**, filtrez l'objet connecté dans les réglages de synchro. Faites-le exprès, et prévenez les autres.
