---
title: Les façons de charger des données
nav: Charger des données
description: Comparez synchro, rapports en tendance, import CSV, outils ETL et connexions de sortie, et voyez quelle voie convient à quelles données.
lang: fr
section: datasets
number: 2
slug: ways-to-load-data
icon: waypoints
permalink: "/fr/datasets/ways-to-load-data/"
video: "-0mp2mUjyVI"
start: 114.4
end: 397.6
moments:
- at: 114
  label: La vue d'ensemble des données
- at: 164
  label: Mettre un rapport en tendance
- at: 239
  label: La synchro, zone intermédiaire
- at: 278
  label: Créateur de jeux et recettes
- at: 307
  label: Outils ETL et API
- at: 338
  label: Renvoyer les données
questions:
- q: Quel est l'avantage de la synchro incrémentielle ?
  a: 'Elle n''apporte que les enregistrements modifiés depuis la dernière synchro : les traitements finissent plus vite et peuvent tourner plus souvent.'
- q: Comment garder l'historique d'un rapport Salesforce sans créer de recette ?
  a: Avec l'option de mise en tendance d'un rapport dans Analytics. Elle exécute le rapport selon un calendrier et ajoute chaque résultat à un jeu. Simple, mais avec peu de contrôle.
- q: CRM Analytics peut-il envoyer des données vers d'autres systèmes ?
  a: Oui. Une recette peut écrire son résultat dans une connexion de sortie comme Snowflake ou Amazon S3, pas seulement dans un jeu.
links:
- title: 'Trailhead : extraire des données externes vers CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_external_data
---
Les données peuvent atteindre un jeu par plusieurs voies :

- **La synchro** copie des objets Salesforce, ou des tables d'autres clouds, dans une zone intermédiaire. Chaque objet y reste séparé. Une recette ou un dataflow les combine ensuite en jeu.
- **La mise en tendance d'un rapport** exécute un rapport Salesforce existant chaque jour, semaine ou mois et stocke chaque résultat. Elle demande sa propre autorisation.
- **L'import CSV** est un chargement manuel unique.
- **Les outils ETL et l'API** envoient les données directement dans un jeu depuis des systèmes gérés ailleurs.

Cela marche aussi dans l'autre sens. Les connexions de sortie envoient des données préparées vers Snowflake ou Amazon S3, par exemple.

La synchro est la voie la plus utilisée. Elle peut tourner souvent, et la synchro incrémentielle ne prend que les changements. Les rapports en tendance sont pratiques si vous vivez dans les rapports, mais offrent peu de contrôle.

Gardez l'ordre en tête : la synchro d'abord, puis la recette ou le dataflow. Si la recette tourne avant la fin de la synchro, votre nouveau jeu est fait d'anciens enregistrements.
