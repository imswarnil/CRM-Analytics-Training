---
title: Dire au modèle que le résultat ne peut être négatif
nav: 'But : zéro ou plus'
description: Pour un modèle de quantité, dites que le nombre est de zéro ou plus. Voyez les autres choix des écrans de réglage et quand chacun compte.
lang: fr
section: stories
number: 5
slug: how-to-keep-an-outcome-above-zero
icon: goal
permalink: "/fr/stories/how-to-keep-an-outcome-above-zero/"
video: yys0c9zPyj4
start: 1009.5
end: 1129.4
moments:
- at: 1009
  label: Choisir le résultat et le sens
- at: 1023
  label: Le nombre est-il zéro ou plus ?
- at: 1068
  label: Refuser les prédictions négatives
- at: 1082
  label: Insights seuls ou tout
- at: 1096
  label: Laisser l'outil choisir les colonnes
questions:
- q: Pourquoi dire à un modèle que le résultat n'est jamais négatif ?
  a: Sans cela, il peut prédire moins 20 pièces, ce qui n'a pas de sens. Ce réglage lui fait utiliser une régression adaptée aux comptages.
- q: Quand une prédiction négative est-elle correcte ?
  a: Quand la vraie valeur peut passer sous zéro, comme le profit, la marge ou le solde net de clients. Alors ne limitez pas le résultat à zéro ou plus.
links:
- title: 'Trailhead : créer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Le premier écran demande ce que vous voulez améliorer et dans quel sens. Ici, la quantité quotidienne, la plus haute possible.

Vient une petite question à vrai effet : la valeur peut-elle être sous zéro ? Un magasin ne peut pas vendre moins 40 chapeaux, et ces données n'ont pas de retours. Choisissez donc l'option des nombres de zéro ou plus. Le modèle ne suggère alors jamais un résultat impossible.

Deux autres choix suivent :

- **Insights seuls, ou insights et prédictions.** Avec des millions de lignes, un premier essai sans prédictions épargne de l'attente. Ce jeu a six colonnes : calculez tout.
- **Colonnes automatiques ou manuelles.** L'automatique est un bon début, et la sélection se change ensuite.

Salesforce dit maintenant modèle au lieu de story : aujourd'hui, vous cliquez sur **Create Model** sur le jeu. Certains écrans diffèrent de la vidéo, mais le but et le choix des colonnes y sont toujours.
