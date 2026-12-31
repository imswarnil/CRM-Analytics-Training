---
title: Créer un jeu d'activités avec append
description: Salesforce range les activités dans deux objets, Task et Event. Lisez les deux, donnez-leur les mêmes champs et réunissez-les dans un jeu d'activités.
lang: fr
section: dataflows
number: 10
slug: how-to-combine-tasks-and-events
nav: Réunir tâches et événements
icon: list-plus
permalink: "/fr/dataflows/how-to-combine-tasks-and-events/"
video: RMf50gmKnng
start: 427.1
end: 578.9
moments:
- at: 427
  label: Pourquoi deux objets pour les activités
- at: 457
  label: Prendre l'application Sales en exemple
- at: 484
  label: Trouver les nœuds des événements
- at: 512
  label: Les tâches, puis append
- at: 546
  label: Les cinq nœuds nécessaires
questions:
- q: Comment construire un jeu avec toutes les activités Salesforce ?
  a: Lisez Task et Event avec deux nœuds digest, ajoutez les mêmes champs à chacun, faites un append et enregistrez. Ajoutez un champ type pour les distinguer.
- q: Deux sources ont des colonnes différentes. Que faire avant un append ?
  a: Donnez aux deux les mêmes noms et types de champs, et remplissez les manquants d'une valeur fixe. Un dataflow permet aussi un schéma disjoint, qui laisse les manquants vides.
snippets:
- title: Append de deux sources
  lang: json
  code: |
    {
      "Append_Activities": {
        "action": "append",
        "parameters": {
          "sources": ["Add_Fields_To_Task", "Add_Fields_To_Event"]
        }
      }
    }
links:
- title: 'Salesforce Ben : aperçu des transformations de dataflow'
  url: https://www.salesforceben.com/einstein-analytics-dataflow-transformations-overview/
---
« Montrez-moi toutes les activités » est une demande très courante, et il n'y a pas d'objet Activity unique à lire. Appels et tâches à faire sont dans Task. Les réunions sont dans Event. Il faut les réunir.

Cela prend cinq nœuds :

1. Lire Event.
2. Lire Task.
3. Ajouter des champs à Event.
4. Ajouter des champs à Task.
5. Réunir les deux avec append.

Les étapes 3 et 4 sont le vrai travail. Les deux côtés doivent avoir les mêmes colonnes avec les mêmes noms. Ajoutez un champ qui dit « Task » ou « Event », sinon impossible de les séparer ensuite. Après l'append, vous pouvez chercher le propriétaire ou joindre le résultat aux comptes et opportunités.

Inutile de l'inventer. Créez l'application Sales Analytics à partir de son modèle, ouvrez son dataflow et cherchez « event ». Les nœuds sont là avec tous leurs champs, et vous pouvez les copier depuis la vue JSON. Cela vaut la peine même si personne n'utilisera l'application.
