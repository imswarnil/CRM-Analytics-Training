---
title: Faut-il un binding ? Trois choix
description: Faceting, sources connectées et réglages de facettes règlent la plupart des interactions en cliquant. Voyez quels cas demandent encore un binding.
lang: fr
section: bindings
number: 3
slug: when-do-you-need-a-binding
nav: Quand il en faut un
icon: git-compare
permalink: "/fr/bindings/when-do-you-need-a-binding/"
video: vVw8j_tw7KQ
start: 769.0
end: 989.9
moments:
- at: 769
  label: Trois façons de relier des widgets
- at: 800
  label: Relier deux jeux de données
- at: 852
  label: Une connexion par champ commun
- at: 881
  label: Choisir les requêtes qui écoutent
- at: 935
  label: Ce qui reste aux bindings
questions:
- q: Un graphique doit ignorer la sélection d'un autre. Faut-il un binding ?
  a: Non. Ouvrez les réglages de faceting de la requête et incluez ou excluez les requêtes voulues.
- q: Donnez deux exemples où seul un binding marche.
  a: Changer le regroupement ou la mesure d'un graphique depuis une bascule, et passer le résultat d'une requête dans une propriété comme un libellé.
- q: Qu'est-ce qu'une interaction dans la documentation Salesforce ?
  a: Le nouveau nom d'un binding. Salesforce a changé le mot à Spring '20, mais on dit encore binding.
links:
- title: 'Interactions : limites'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-limitations.html
---
Les bindings étaient autrefois la réponse à presque tout. Aujourd'hui, voyez d'abord les outils plus simples, plus faciles à construire et à transmettre.

1. **Faceting.** Les requêtes sur le même jeu se filtrent sans aucun travail.
2. **Sources de données connectées.** Deux jeux qui ont un champ commun, comme le secteur, se relient dans le concepteur. Faites une connexion pour chaque champ sur lequel on clique.
3. **Réglages de facettes d'une requête.** Choisissez all, include, exclude ou none pour décider à quelles autres requêtes elle réagit.

Il reste au binding le changement de la requête ou du widget lui-même : autre regroupement, autre mesure, libellé qui suit la sélection, ou filtre qui doit passer d'un jeu détaillé à un niveau supérieur.

Posez une question avant de commencer : est-ce que je filtre seulement, ou je change le graphique ? Pour un simple filtre, les trois premiers outils suffisent en général.

La documentation Salesforce appelle désormais les bindings « interactions ». Les deux mots désignent la même chose.
