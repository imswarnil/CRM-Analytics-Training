---
title: "Architecture CRM Analytics : le flux des données"
description: "Objets Salesforce, connecteurs, CSV ou API : les données sont préparées, puis alimentent les tableaux de bord. Les connexions directes évitent la copie."
lang: fr
section: crm-analytics-basics
number: 3
slug: crm-analytics-architecture
icon: network
permalink: /fr/crm-analytics-basics/crm-analytics-architecture/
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
