---
title: Ajouter un widget nombre et une jauge polaire
nav: Nombre et jauge polaire
description: Complétez la rangée d'indicateurs avec une jauge polaire et un widget nombre. Raccourcissez les grands nombres et rougissez sous une limite.
lang: fr
section: dashboards
number: 17
slug: how-to-add-a-kpi-gauge
icon: hash
permalink: "/fr/dashboards/how-to-add-a-kpi-gauge/"
video: 947dd51bXE4
start: 1125.3
end: 1244.0
moments:
- at: 1125
  label: Ajouter une jauge polaire
- at: 1157
  label: Ajouter un widget nombre
- at: 1181
  label: Somme du montant externe
- at: 1193
  label: Titre et nombre court
- at: 1206
  label: Colorer le nombre par une règle
questions:
- q: Un widget affiche 1.2M mais la finance veut le chiffre exact. Que faire ?
  a: Désactivez le format raccourci, ou dites-leur de survoler le nombre en mode affichage, ce qui montre la valeur exacte.
- q: Combien d'indicateurs placer en haut d'un tableau de bord ?
  a: Seulement ceux qui mènent à une décision, en général trois à cinq. Au-delà, personne n'en lit aucun.
links:
- title: 'Trailhead : créer vite des tableaux de bord puissants'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_build_powerful_dashboards_quickly
---
Deux autres indicateurs vont à côté de la tendance.

**Jauge polaire**

1. Faites glisser un graphique, réduisez-le et ouvrez sa requête.
2. Gardez le nombre de lignes sans groupe.
3. Choisissez la jauge polaire dans les graphiques suggérés.

**Nombre**

1. Faites glisser un widget nombre et cliquez au centre pour construire la requête.
2. Prenez la somme du montant facturé externe, une mesure venue d'un CSV et non de Salesforce. Pas de groupe.
3. Écrivez un titre court et activez le format de nombre raccourci, pour qu'un long chiffre devienne par exemple 1.2M.
4. Dans la mise en forme conditionnelle, ajoutez une règle : sous un milliard, texte en rouge.

Une règle peut colorer le fond ou le texte. Le texte est plus calme, et sur une page sombre il suffit généralement.

Vérifiez les zéros en saisissant la limite. Un milliard en a neuf, et une limite dix fois trop petite laisse tout paraître correct.
