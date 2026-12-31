---
title: Poser des questions en mots simples (exploration conversationnelle)
nav: Questions en mots simples
description: Saisissez une question comme « amount by industry » et obtenez un graphique. Voyez quel réglage activer et comment formuler pour que ça marche.
lang: fr
section: explore-data
number: 6
slug: how-to-ask-questions-in-plain-words
icon: message-circle-question-mark
permalink: "/fr/explore-data/how-to-ask-questions-in-plain-words/"
video: G3NLtd5A1VM
start: 890.5
end: 996.2
moments:
- at: 890
  label: Pourquoi les questions saisies comptent
- at: 919
  label: Le réglage nécessaire
- at: 945
  label: La mesure d'abord
- at: 970
  label: Les couleurs sont reprises
questions:
- q: La zone de saisie de questions manque dans une lentille. Que vérifier ?
  a: Que Enable Conversational Exploration est activé dans les réglages Analytics de Setup.
- q: Comment préparer un jeu pour que les questions saisies marchent bien ?
  a: Donnez aux champs les noms qu'on emploie à l'oral, comme Account Name ou Industry, et masquez les champs inutiles. Les suggestions sont alors plus faciles à comprendre.
links:
- title: 'Trailhead : créer un tableau de bord avec une requête conversationnelle'
  url: https://trailhead.salesforce.com/content/learn/projects/quick-start-einstein-analytics/create-a-dashboard-and-query
---
Vous pouvez saisir une question et laisser la lentille construire le graphique. Salesforce appelle cela l'exploration conversationnelle. Elle aide ceux qui ne savent pas quel bouton groupe les données.

Un admin l'active une fois, dans Setup, sous les réglages Analytics.

Ouvrez ensuite un jeu et saisissez. Commencez par la mesure, puis dites comment la découper :

- `amount by industry`
- la même question avec le type de compte en second groupe

Pendant la saisie, des suggestions apparaissent. Choisissez celle qui nomme le bon champ, car « industry » peut exister sur plusieurs objets. Le graphique change aussitôt, et vous continuez avec les outils normaux de la lentille.

Les libellés et couleurs du panneau Fields sont aussi utilisés ici. Bonne raison de faire ce travail d'abord : les gens tapent « rep name », pas `OwnerId.Name`.

Si la réponse paraît étrange, lisez ce que le graphique dit mesurer. La cause habituelle est un champ voisin choisi dans les suggestions, pas un mauvais calcul.
