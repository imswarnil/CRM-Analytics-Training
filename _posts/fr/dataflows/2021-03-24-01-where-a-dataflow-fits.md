---
title: La place d'un dataflow
description: Un jeu de données peut venir d'un rapport, de la synchro, d'un CSV ou d'une API. Voyez où se place le dataflow et pourquoi l'ordre des horaires compte.
lang: fr
section: dataflows
number: 1
slug: where-a-dataflow-fits
nav: Où se situe le dataflow
icon: map
permalink: "/fr/dataflows/where-a-dataflow-fits/"
video: fiVVRLc58Yw
start: 23.0
end: 204.8
moments:
- at: 23
  label: La carte des sources de données
- at: 84
  label: Synchro et objets connectés
- at: 125
  label: Fichiers CSV et envois par API
- at: 149
  label: Recette ou dataflow après le chargement
- at: 191
  label: Trois calendriers à ordonner
questions:
- q: Synchro, dataflow et recette tournent chaque nuit. Dans quel ordre ?
  a: La synchro d'abord, puis le dataflow ou la recette qui lit les objets synchronisés, puis ce qui lit leurs jeux. Dans le mauvais ordre, le traitement finit sans erreur mais sur les données de la veille.
- q: Tous les jeux de données viennent-ils d'un dataflow ou d'une recette ?
  a: Non. Un import CSV, un rapport Salesforce en tendance et l'External Data API peuvent chacun créer un jeu directement.
links:
- title: 'Trailhead : extraire les données Salesforce vers CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Les données peuvent atteindre un jeu par quatre routes courantes :

- Un rapport Salesforce mis en tendance selon un calendrier. Il écrit directement dans un jeu.
- Des objets Salesforce, ou des systèmes externes avec un connecteur. La synchro les copie d'abord, puis un dataflow ou une recette lit la copie.
- Un fichier CSV importé à la main.
- Un outil ETL ou votre propre code qui envoie des données par l'API.

Une fois les données à l'intérieur, une recette ou un dataflow peut les combiner. Un dataflow peut aussi ajouter des champs pendant la construction du jeu.

Ce que l'on oublie, c'est le calendrier. Synchro, dataflows et recettes ont chacun le leur. Si un dataflow démarre avant la fin de la synchro, rien n'échoue, mais les utilisateurs voient d'anciens chiffres. Laissez assez de temps entre eux, ou planifiez un traitement pour démarrer quand le précédent est terminé.

Pour un nouveau travail, regardez d'abord les recettes. Beaucoup d'orgs exécutent encore des dataflows : il faut savoir les lire et les corriger.
