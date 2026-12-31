---
title: "Visite guidée de Data Manager"
description: "Trouvez les tâches, dataflows, recettes, jeux de données et données connectées dans Data Manager, et ajoutez un objet Salesforce ou une connexion externe."
lang: fr
section: crm-analytics-basics
number: 8
slug: data-manager
nav: "Visite de Data Manager"
icon: server-cog
permalink: /fr/crm-analytics-basics/data-manager/
video: "aPwndqsmaGk"
start: 1166
end: 1362
moments:
  - at: 1182
    label: "Tâches, dataflows et recettes"
  - at: 1243
    label: "Données connectées"
  - at: 1286
    label: "Ajouter une connexion"
questions:
  - q: "Un jeu de données n'a pas été mis à jour ce matin. Où regarder d'abord ?"
    a: "Ouvrez le moniteur des tâches dans Data Manager. Trouvez la synchronisation, la recette ou le dataflow en échec, lisez l'erreur, corrigez la cause et relancez."
  - q: "Comment ajouter un nouveau champ Salesforce à un jeu de données ?"
    a: "Vérifiez que l'utilisateur d'intégration peut lire le champ. Ajoutez-le à l'objet synchronisé, lancez la synchronisation, puis ajoutez le champ dans la recette et exécutez-la."
---
Data Manager est l'atelier de la couche de données. Vous pouvez l'ouvrir depuis Analytics Studio. Voici ses zones principales :

- **Tâches** : ce qui a été exécuté, ce qui est en cours et ce qui a échoué.
- **Dataflows et recettes** : les instructions qui créent les jeux de données.
- **Jeux de données** : tous ceux de l'org, créés par une personne ou par une application.
- **Données connectées** : les objets et tables apportés par la synchronisation.
- **Connexions** : d'où viennent les données et où elles peuvent être envoyées.

Pour importer plus de données Salesforce, ouvrez la connexion locale, choisissez l'objet, puis les champs sur l'écran suivant. Vous pouvez aussi partir d'une recette et y ajouter des objets.

Pour ajouter une source externe, créez une connexion et choisissez un connecteur. La plupart visent des systèmes cloud. Pour une base de données dans votre réseau, utilisez un outil comme MuleSoft ou un autre produit ETL qui envoie les données. Ces données peuvent arriver directement sous forme de jeu de données : ne vous attendez pas à les trouver dans les données connectées.
