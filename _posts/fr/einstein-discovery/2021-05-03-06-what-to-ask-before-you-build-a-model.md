---
title: Six questions à poser avant de construire un modèle
nav: Six questions de cadrage
description: Planifiez un projet Einstein Discovery avec six questions sur le problème, le résultat, le niveau de détail, la période et les entrées.
lang: fr
section: einstein-discovery
number: 6
slug: what-to-ask-before-you-build-a-model
icon: list-checks
permalink: "/fr/einstein-discovery/what-to-ask-before-you-build-a-model/"
video: R1xLX3gdl0Q
start: 1300.1
end: 1612.2
moments:
- at: 1300
  label: Pourquoi un canevas
- at: 1334
  label: '1 et 2 : problème et variable'
- at: 1392
  label: '3 : la variable est-elle saine ?'
- at: 1477
  label: '4 : une ligne par quoi ?'
- at: 1506
  label: '5 : jusqu''où remonter ?'
- at: 1532
  label: '6 : quelles entrées ?'
questions:
- q: Comment choisir le nombre d'années d'historique d'entraînement ?
  a: Prenez la période qui ressemble encore à l'activité actuelle. Si produit, prix ou processus ont changé il y a deux ans, les lignes plus anciennes enseignent des règles périmées.
- q: Pourquoi un jeu de churn doit-il avoir une ligne par client ?
  a: Le modèle traite chaque ligne comme une observation. Un client répété compte plus que les autres, et le résultat ne parle plus des clients.
links:
- title: 'Trailhead : faire connaissance avec Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
Répondez à ces six questions sur papier avant d'ouvrir l'outil :

1. **Quel problème voulons-nous résoudre ?** Mettez-vous d'accord sur un seul, même si la réunion en donne dix.
2. **Quelle variable le suit ?** Pour les clients perdus, ce peut être un indicateur de churn.
3. **Cette variable a-t-elle un défaut ?** Tout client part un jour : un indicateur sans limite de temps dit peu. « Parti dans l'année » est mieux. Pour une promotion, décidez si vous mesurez après un jour ou une semaine.
4. **Que représente une ligne ?** Un client ou une opportunité, sans répétition.
5. **Combien d'historique faut-il ?** Écartez les années où l'activité fonctionnait autrement.
6. **Quelles entrées ont un sens ?** Seulement ce qui est connu au moment de la prédiction.

La dernière question piège beaucoup de monde. Un motif de perte est saisi après la clôture. Avec ce champ, le modèle paraît presque parfait en test et ne sert à rien sur les affaires ouvertes, où le champ est encore vide.
