---
title: Nœud filter d'un dataflow ou filtre sfdcDigest ?
description: Un filtre sur sfdcDigest peut retirer des lignes d'autres jeux aussi. Utilisez un nœud filter, et réglez valeurs par défaut et décalage fiscal.
lang: fr
section: dataflows
number: 14
slug: filter-node-or-digest-filter
nav: Nœud filter ou digest
icon: funnel
permalink: "/fr/dataflows/filter-node-or-digest-filter/"
video: RMf50gmKnng
start: 1349
end: 1561
moments:
- at: 1349
  label: Ajouter un nœud filter
- at: 1410
  label: Le risque d'un filtre sur le digest
- at: 1473
  label: Filtrer à la source exprès
- at: 1486
  label: Ajouter un champ manquant
- at: 1499
  label: Régler le décalage du mois fiscal
- at: 1521
  label: Valeurs par défaut des dimensions
questions:
- q: À quels niveaux peut-on filtrer les données Salesforce avant un jeu de données ?
  a: Sur l'objet connecté, ce qui retire les lignes pour tous ses usages, ou dans un nœud filter, qui n'agit que sur cette branche du dataflow.
- q: L'exercice fiscal de l'entreprise commence en octobre. Que changez-vous ?
  a: Mettez le décalage du mois fiscal à 9 sur les champs date du dataflow. Le même pour toutes les dates d'un jeu, sinon les filtres fiscaux peuvent se tromper.
- q: Des lignes manquent dans un graphique groupé par région. Pourquoi ?
  a: Des lignes avec une région null. Donnez à la dimension un défaut comme N/A pour qu'elles forment leur propre groupe.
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
- title: 'Trailhead : extraire les données Salesforce vers CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Le nœud sfdcDigest a une case pour des conditions de filtre. Prudence. Avec la synchro, plusieurs dataflows peuvent partager un objet synchronisé. Si vous limitez les opportunités à cette année pour votre jeu, une autre équipe qui a besoin de toutes les années peut perdre des lignes sans savoir pourquoi.

Une règle simple :

- Pour filtrer **un jeu**, ajoutez un nœud filter après le digest.
- Pour écarter des lignes de **tous les jeux**, filtrez l'objet connecté dans les réglages de synchro. Faites-le exprès, et prévenez les autres.

Le nœud digest reste l'endroit où régler les champs :

- **Champ manquant :** sélectionnez-le ici et il passe aux nœuds suivants.
- **Exercice fiscal :** ouvrez un champ date et réglez le décalage du mois fiscal. C'est le nombre de mois après janvier : octobre vaut 9.
- **Valeur par défaut :** donnez à chaque dimension un défaut comme « N/A ». Les vides peuvent sortir des groupes.
- **Liste à sélection multiple :** marquez-la multivaleur et fixez le séparateur.
