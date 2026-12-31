---
title: 'Éditeur de dataflow : une visite rapide'
description: Ouvrez l'éditeur de dataflow depuis Data Manager, cherchez un nœud sur un canevas chargé et voyez quels dataflows existent déjà et qui les a créés.
lang: fr
section: dataflows
number: 2
slug: tour-of-the-editor
nav: Visite de l'éditeur
icon: scan-search
permalink: "/fr/dataflows/tour-of-the-editor/"
video: fiVVRLc58Yw
start: 205.1
end: 423.4
moments:
- at: 205
  label: Trouver ses dataflows dans Data Manager
- at: 231
  label: Les boutons de transformation
- at: 261
  label: Travailler avec plusieurs dataflows
- at: 301
  label: Les trois champs à ajouter
- at: 392
  label: Chercher un nœud sur le canevas
questions:
- q: Vous ouvrez un dataflow de 150 nœuds. Comment trouver la partie qui construit un jeu ?
  a: Cherchez le nœud register par le nom du jeu, puis remontez sa source nœud par nœud. Vous voyez chaque étape qui alimente le jeu.
- q: Pourquoi une org a-t-elle des dataflows que personne n'a construits ?
  a: Chaque org démarre avec un dataflow Salesforce par défaut, et les applications issues d'un modèle, comme Sales Analytics, apportent le leur.
links:
- title: 'Trailhead : extraire les données Salesforce vers CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Les dataflows vivent dans Data Manager, à côté des recettes. Dans la plupart des orgs, on en voit trois sortes : le dataflow Salesforce par défaut, un par application de modèle installée et ceux de votre équipe. Avec la synchro activée, vous pouvez en avoir plusieurs, et vous choisissez auquel appartient un nouveau jeu.

Cliquez sur un dataflow et vous obtenez un canevas. Chaque boîte est un nœud qui fait une chose, et les flèches montrent l'ordre. Les boutons du haut ajoutent des nœuds.

Un vrai dataflow peut être très large. Ne le parcourez pas à la souris. Saisissez une partie du nom du nœud dans la recherche et le canevas s'y déplace.

Les exercices suivants ajoutent trois champs à un jeu d'opportunités :

1. Un nom d'étape précédé d'un numéro, pour trier les étapes dans l'ordre des ventes.
2. L'âge de chaque opportunité en jours.
3. La date et l'heure de l'exécution, pour montrer sur un tableau de bord la fraîcheur des données.
