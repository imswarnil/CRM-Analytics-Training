---
title: Modifier un modèle déployé et trouver son ID de prédiction
nav: Modifier les réglages
description: Corrigez les colonnes manquantes, désactivez un modèle, ouvrez sa story et copiez l'ID de prédiction, le tout dans Model Manager sans redéployer.
lang: fr
section: model-manager
number: 2
slug: how-to-edit-a-deployed-model
icon: settings-2
permalink: "/fr/model-manager/how-to-edit-a-deployed-model/"
video: CMAFDfxLQLc
start: 129.9
end: 298.6
moments:
- at: 129
  label: Lire la liste des prédictions
- at: 170
  label: Corriger le mappage des champs
- at: 200
  label: Désactiver un modèle ou sa story
- at: 256
  label: Copier l'ID de prédiction
- at: 271
  label: Scorer et limites quotidiennes
questions:
- q: Où trouver l'ID nécessaire pour appeler une prédiction depuis Apex ou REST ?
  a: Ouvrez les réglages de la prédiction dans Model Manager. L'ID de définition de prédiction y figure, il commence par 1OR.
- q: Une prédiction signale des colonnes manquantes. Que vérifier d'abord ?
  a: Le mappage des champs. Une colonne du modèle n'est peut-être pas mappée, ou le champ Salesforce est vide ou renommé. Corrigez le mappage dans les réglages au lieu de redéployer.
- q: Qu'est-ce qu'un état terminal (terminal state) ?
  a: La condition qui indique qu'un enregistrement est terminé, comme Closed égal à true sur une opportunité. Seuls ces enregistrements ont un vrai résultat à comparer à la prédiction.
snippets:
- title: Demander une prédiction par REST (POST .../smartdatadiscovery/predict)
  lang: json
  code: |
    {
      "predictionDefinition": "yourPredictionDefinitionId",
      "type": "RawData",
      "columnNames": ["Amount", "Region", "Lead_Source"],
      "rows": [["25000", "Germany", "Web"]]
    }
links:
- title: 'Trailhead : obtenir des prédictions par requêtes REST'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-prediction-service/get-predictions-with-rest-requests
---
Cliquez sur une prédiction pour voir ses modèles. S'il y en a plusieurs, le numéro indique l'ordre dans lequel ils sont essayés.

Il y a deux groupes de réglages, souvent confondus :

1. **Les réglages du modèle** contiennent le mappage des champs, le filtre de segment et les variables sur lesquelles agir. Allez là quand une alerte signale une colonne manquante.
2. **Les réglages de la prédiction** contiennent l'objet, le champ qui reçoit le score et l'état terminal.

Le menu à côté d'un modèle permet aussi de le désactiver ou d'ouvrir la story d'où il vient. C'est utile quand vous trouvez un modèle des mois plus tard et que personne ne se souvient de sa création. Salesforce dit désormais plutôt « model » là où la vidéo dit « story ».

Les réglages de la prédiction montrent aussi l'ID de prédiction. Copiez-le quand un développeur veut appeler la prédiction par l'API.

Vous pouvez aussi scorer des enregistrements d'ici. Il y a une limite par 24 heures. Si un gros traitement l'atteint, le scoring s'interrompt et reprend le lendemain.
