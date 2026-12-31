---
title: Créer un mini graphique de tendance avec ligne prédictive
nav: Tendance et projection
description: Faites une petite chronologie des affaires gagnées par mois, réduite à la ligne, et utilisez la ligne prédictive pour séparer passé et futur.
lang: fr
section: dashboards
number: 16
slug: how-to-build-a-trend-micro-chart
icon: chart-spline
permalink: "/fr/dashboards/how-to-build-a-trend-micro-chart/"
video: 947dd51bXE4
start: 898.3
end: 1123.9
moments:
- at: 898
  label: Petits graphiques en haut
- at: 924
  label: Shift écarte les autres widgets
- at: 949
  label: Grouper par année et mois
- at: 974
  label: Garder les opportunités gagnées
- at: 989
  label: Choisir la chronologie
- at: 1018
  label: Retirer axes et titres
- at: 1042
  label: Ajouter la ligne prédictive
questions:
- q: La ligne prédictive d'une chronologie calcule-t-elle une prévision ?
  a: Non. Elle marque seulement la date à partir de laquelle les valeurs sont dessinées comme futures. Pour prévoir, utilisez l'instruction timeseries en SAQL.
- q: Que met-on dans un mini graphique ?
  a: Une mesure et sa direction. Ni axes, ni légende, ni grille, et un lien vers un tableau de bord avec les détails.
snippets:
- title: Opportunités gagnées par mois
  lang: saql
  code: |
    q = load "Opportunities";
    q = filter q by 'IsWon' == "true";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', count() as 'count';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
links:
- title: 'Salesforce Developers : timeseries en SAQL'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-timeseries.html
---
Un mini graphique est une petite image d'une direction.

1. Faites glisser un graphique en haut de la page. Si la place est prise, maintenez **Shift** en glissant et les autres widgets s'écartent.
2. Comptez les lignes et groupez-les par date de clôture, année et mois.
3. Filtrez sur les opportunités gagnées.
4. Choisissez la chronologie (timeline). Elle traite le groupe comme de vraies dates, les mois s'affichent correctement.
5. Appuyez sur Done. Retirez ensuite les titres d'axes et tout l'axe Y.

**La ligne prédictive** est dans les réglages de l'axe X. Elle prend une date, aujourd'hui par défaut, et dessine différemment les valeurs d'après. Rien n'est calculé ici. Le graphique montre seulement que les points suivants ne sont pas définitifs, par exemple des affaires à date de clôture future.

Si vous l'activez sans voir de changement, la date est hors de vos données. Dans la vidéo, les données sont anciennes : la date est donc reculée.
