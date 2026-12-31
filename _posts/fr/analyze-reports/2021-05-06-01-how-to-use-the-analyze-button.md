---
title: 'Einstein Discovery pour les rapports : le bouton Analyze'
nav: Analyser un rapport
description: Cliquez sur Analyze dans un rapport Salesforce pour voir les valeurs plus ou moins fréquentes que prévu, puis cherchez et filtrez les insights.
lang: fr
section: analyze-reports
number: 1
slug: how-to-use-the-analyze-button
icon: scan-search
permalink: "/fr/analyze-reports/how-to-use-the-analyze-button/"
video: TAsGCH0nJYM
start: 4.6
end: 124.7
moments:
- at: 4
  label: Son ancien nom
- at: 28
  label: Le bouton Analyze
- at: 42
  label: L'analyse des occurrences
- at: 79
  label: Chercher une valeur
- at: 106
  label: Voir les insights négatifs
questions:
- q: Que faut-il pour que le bouton Analyze fonctionne sur un rapport ?
  a: Une licence CRM Analytics Plus, l'autorisation « Can Run Einstein Discovery for Reports » et un rapport tabulaire ou récapitulatif d'au moins 2 colonnes et 50 lignes.
- q: Faut-il un jeu de données pour utiliser Einstein Discovery pour les rapports ?
  a: 'Non. Il travaille sur les lignes du rapport lui-même : inutile de synchroniser des données ou de créer une recette d''abord.'
- q: Quelles sont les limites de taille d'un rapport analysé ?
  a: Jusqu'à 50 colonnes et 500 000 lignes. Écartez les colonnes d'ID et les colonnes de plus de 100 valeurs différentes.
links:
- title: 'Trailhead : découvrir de nouveaux insights dans les rapports'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein_data_insights_quick_look/discover-new-insights
---
Il n'est pas nécessaire d'avoir un jeu de données pour obtenir des insights. Einstein Discovery pour les rapports, autrefois appelé Einstein Data Insights, fonctionne sur un rapport Salesforce normal.

1. Ouvrez le rapport et cliquez sur **Analyze**.
2. La première fois, il lance de lui-même une analyse des occurrences.
3. Lisez les insights dans le panneau.

Une analyse des occurrences compte des lignes. Elle indique quelles valeurs apparaissent plus ou moins souvent que ce qu'on attendrait. Dans l'exemple, les accessoires auto forment le groupe de fournitures le plus courant. Il est aussi plus fréquent parmi les opportunités gagnées et dans la région Mid-Atlantic.

Pour trouver ce qu'il vous faut, saisissez une colonne ou une valeur dans la zone de recherche, ou utilisez le filtre des insights positifs et négatifs. Dans cette analyse, négatif ne veut pas dire mauvais. Cela signifie que la valeur apparaît moins souvent que les autres.

Si le bouton est absent, vérifiez d'abord la licence et l'autorisation. Vérifiez ensuite le type de rapport : il doit être tabulaire ou récapitulatif, avec au moins 50 lignes.
