---
title: 'Timeseries SAQL : prévoir les six prochains mois'
description: Prévoyez une mesure à partir de son historique. Voyez length, seasonality et l'intervalle de prédiction, et pourquoi les trous de dates posent problème.
lang: fr
section: saql
number: 15
slug: how-to-forecast-the-next-six-months
nav: Prévoir
icon: chart-spline
permalink: "/fr/saql/how-to-forecast-the-next-six-months/"
video: i0cy9wol9Oo
start: 1093.1
end: 1318.2
moments:
- at: 1093
  label: Prévoir en tableau comparatif ou SAQL
- at: 1150
  label: Ce que fait la fonction
- at: 1178
  label: 'length : jusqu''où prévoir'
- at: 1192
  label: 'seasonality : un motif répété'
- at: 1230
  label: L'intervalle de prédiction
- at: 1267
  label: Masquer une partie de l'historique
questions:
- q: Que veut dire seasonality=12 pour des données mensuelles ?
  a: 'Le motif se répète tous les douze mois : un cycle annuel. Avec des trimestres, on mettrait 4. Zéro veut dire aucune saisonnalité.'
- q: Qu'apporte un intervalle de prédiction de 95 ?
  a: Deux colonnes en plus, une borne haute et une basse autour de la prévision. Une bande large indique une prévision incertaine.
- q: Combien d'historique faut-il pour une prévision saisonnière ?
  a: Au moins deux cycles complets. Pour des données mensuelles à motif annuel, soit 24 mois.
snippets:
- title: Six mois avec une bande à 95 %
  lang: saql
  code: |
    q = load "coffee_store";
    q = group q by ('Date_Year', 'Date_Month');
    q = foreach q generate 'Date_Year', 'Date_Month', sum('Sales') as 'sum_Sales';
    q = fill q by (dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = timeseries q generate 'sum_Sales' as 'f_Sales' with (length=6, predictionInterval=95, dateCols=('Date_Year', 'Date_Month', "Y-M"));
    q = foreach q generate 'Date_Year' + "~~~" + 'Date_Month' as 'Date_Year~~~Date_Month', coalesce('sum_Sales', 'f_Sales') as 'Sales', 'f_Sales_low_95' as 'Low', 'f_Sales_high_95' as 'High';
links:
- title: 'Guide SAQL : timeseries'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
`timeseries` étudie les valeurs passées d'une mesure et prolonge la courbe. Vous pouvez la configurer dans un tableau comparatif, l'écrire à la main est donc rarement nécessaire. Connaître les réglages aide tout de même.

- **length** : combien de périodes prévoir. Avec des données mensuelles, 6 veut dire six mois.
- **seasonality** : combien de périodes pour qu'un motif se répète. Des données mensuelles à motif annuel ont 12. Mettez 0 sans motif, ou omettez-le pour que la fonction choisisse.
- **predictionInterval** : 80 ou 95. Il ajoute une borne haute et une basse.

Les dates ne doivent pas avoir de trous. S'il manque un mois, ajoutez-le d'abord avec `fill`.

Si le mois en cours n'est pas fini, mettez `ignoreLast` à true. Sinon un demi-mois ressemble à une chute soudaine.

La fonction utilise tout l'historique. Pour n'afficher que les mois récents, filtrez après la prévision, pas avant.

La prévision complète demande une licence CRM Analytics Growth ou Plus. Sans elle, vous n'obtenez qu'une période.
