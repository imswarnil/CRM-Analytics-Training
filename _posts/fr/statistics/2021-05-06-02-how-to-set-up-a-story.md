---
title: 'Configurer une story : objectif, dates et catégories'
nav: Réglages de la story
description: Choisissez quoi maximiser, le bon regroupement des dates, une période à écarter et le sort des catégories rares avant de créer la story.
lang: fr
section: statistics
number: 2
slug: how-to-set-up-a-story
icon: sliders-horizontal
permalink: "/fr/statistics/how-to-set-up-a-story/"
video: HqbInfF2-18
start: 128.1
end: 355.3
moments:
- at: 128
  label: L'exemple des ventes au détail
- at: 173
  label: Créer la story, fixer l'objectif
- at: 219
  label: Choisir le regroupement des dates
- at: 274
  label: Écarter une partie de l'année
- at: 301
  label: Valeurs rares et groupe Other
- at: 338
  label: L'ordre des barres
questions:
- q: Quand utiliser « mois de l'année » plutôt que « mois » ?
  a: Quand vous avez plusieurs années et voulez tester la saisonnalité. Mois de l'année réunit tous les novembres, alors que mois sépare novembre 2017 et novembre 2018.
- q: Combien de valeurs différentes une colonne texte peut-elle avoir dans une story ?
  a: La limite est de 100 catégories par colonne. Mettez les valeurs rares dans Other, ou utilisez un niveau supérieur, pour rester en dessous.
links:
- title: 'Trailhead : créer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
L'exemple a un an de ventes quotidiennes par ville, produit, promotion et remise. L'objectif est de maximiser la quantité quotidienne.

1. Dans Analytics Studio, ouvrez le menu du jeu de données et créez une story.
2. Choisissez la colonne et le sens, ici maximiser.
3. Donnez-lui un nom clair. Vous ferez plusieurs versions, et « Story 3 » ne dira rien plus tard.

Regardez ensuite les colonnes.

**Les dates** sont d'abord groupées par mois. Par jour, cela donne 365 valeurs, au-delà de la limite de 100. Par année, une seule barre ici. Avec plusieurs années, essayez mois de l'année ou jour de la semaine pour tester la saisonnalité.

Vous pouvez aussi fixer une date de début et de fin. Cela évite de créer un second jeu juste pour écarter décembre.

**Les colonnes texte** listent leurs valeurs avec le nombre de lignes. Décochez celles que vous ne voulez pas, puis choisissez leur sort : les réunir dans Other ou supprimer les lignes. Ce sont des choix différents. Supprimer des lignes change toutes les moyennes de la story.

Aujourd'hui, le bouton s'appelle Create Model, mais les choix sont similaires.
