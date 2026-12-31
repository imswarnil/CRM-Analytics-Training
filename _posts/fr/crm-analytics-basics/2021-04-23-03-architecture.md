---
title: "Architecture CRM Analytics : le flux des données"
description: "Objets Salesforce, connecteurs, CSV ou API : les données sont préparées, puis alimentent les tableaux de bord. Les connexions directes évitent la copie."
lang: fr
section: crm-analytics-basics
number: 3
slug: architecture
nav: "Architecture"
icon: network
permalink: /fr/crm-analytics-basics/architecture/
video: "aPwndqsmaGk"
start: 515
end: 662
moments:
  - at: 515
    label: "Les façons d'importer des données"
  - at: 581
    label: "Connexions directes et de sortie"
  - at: 628
    label: "Pourquoi votre org n'est pas ralentie"
questions:
  - q: "Comment les données arrivent-elles dans CRM Analytics ?"
    a: "Par la connexion Salesforce locale, des connecteurs vers d'autres clouds, l'import d'un CSV ou l'External Data API, que les outils ETL peuvent aussi utiliser."
  - q: "Qu'est-ce qu'un jeu de données en direct (live dataset) ?"
    a: "Il interroge directement une source externe comme Snowflake, sans copier les lignes. Utilisez-le quand les données sont trop volumineuses à copier ou doivent être à jour."
---
CRM Analytics se trouve à côté de votre org Salesforce, dans le même cloud. Les données peuvent y arriver de plusieurs façons :

- La connexion locale intégrée lit les objets Salesforce standard et personnalisés.
- Des connecteurs lisent d'autres clouds Salesforce et d'autres systèmes cloud.
- Vous pouvez importer un fichier CSV.
- Un outil ETL, ou votre propre code via l'API, peut envoyer des données.

Les données arrivent dans une couche de préparation. Vous y joignez les sources, ajoutez des champs calculés et enregistrez des jeux de données. Les tableaux de bord, les stories et les prédictions reposent sur ces jeux de données.

La copie n'est pas la seule option. Une connexion directe interroge une source comme Snowflake là où elle se trouve, sans stocker les lignes. Une connexion de sortie fait l'inverse : elle envoie des données préparées, par exemple vers Amazon S3 ou Snowflake.

On craint souvent que des requêtes lourdes ralentissent Salesforce. Ce n'est pas le cas, car l'analytique tourne sur son propre matériel, séparé de la base de données qui contient vos enregistrements.
