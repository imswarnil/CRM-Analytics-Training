---
title: Valeurs par défaut et décalage du mois fiscal dans un dataflow
description: Sélectionnez un champ manquant sur le nœud sfdcDigest, réglez le décalage du mois fiscal sur les dates et remplacez les dimensions vides par un défaut comme N/A.
lang: fr
section: dataflows
number: 15
slug: how-to-set-default-values-and-fiscal-offset
nav: Défauts et décalage fiscal
icon: calendar-cog
permalink: "/fr/dataflows/how-to-set-default-values-and-fiscal-offset/"
video: RMf50gmKnng
start: 1480.1
end: 1561.6
moments:
- at: 1480
  label: Ajouter un champ manquant
- at: 1499
  label: Régler le décalage du mois fiscal
- at: 1521
  label: Valeurs par défaut des dimensions
- at: 1542
  label: Champs multivaleurs
questions:
- q: L'exercice fiscal de l'entreprise commence en octobre. Que changez-vous ?
  a: Mettez le décalage du mois fiscal à 9 sur les champs date du dataflow. Le même pour toutes les dates d'un jeu, sinon les filtres fiscaux peuvent donner de faux résultats.
- q: Des lignes manquent dans un graphique à barres groupé par région. Quelle peut être la cause ?
  a: Des lignes avec une région null. Donnez à la dimension un défaut comme N/A pour qu'elles forment leur propre groupe.
links:
- title: 'Trailhead : extraire des données Salesforce vers CRM Analytics'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_extract_salesforce_data
---
Le nœud sfdcDigest est l'endroit où vous réglez les champs lus dans Salesforce. Cliquez sur le nœud pour les modifier.

- **Champ manquant :** ouvrez la liste des champs, sélectionnez le champ, et il passe aux nœuds suivants.
- **Exercice fiscal :** ouvrez un champ date et réglez le décalage du mois fiscal. C'est le nombre de mois après janvier : octobre vaut 9.
- **Valeur par défaut :** donnez à chaque dimension un défaut comme « N/A ». Les valeurs vides peuvent gâcher vos groupes, et un graphique à barres peut ne pas vous montrer qu'elles sont là.
- **Champ multivaleur :** marquez-le multivaleur et fixez le séparateur.

Un changement sur le nœud digest se répercute sur tous les nœuds en aval. Mettez à jour le dataflow, lancez-le, puis vérifiez les nouvelles valeurs dans le jeu de données.
