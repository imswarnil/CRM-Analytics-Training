---
title: 'CRISP-DM : les six étapes d''un projet de prédiction'
nav: La méthode CRISP-DM
description: CRISP-DM découpe un projet de prédiction en six étapes, de la compréhension métier au déploiement. Que faire dans Einstein Discovery à chacune.
lang: fr
section: einstein-discovery
number: 8
slug: what-is-crisp-dm
icon: refresh-cw
permalink: "/fr/einstein-discovery/what-is-crisp-dm/"
video: 8j8znCSR_SU
start: 134.6
end: 399.6
moments:
- at: 134
  label: Commencer par le métier
- at: 196
  label: La méthode CRISP-DM
- at: 247
  label: Comprendre et préparer les données
- at: 277
  label: Construire plusieurs modèles
- at: 302
  label: Évaluer avant de déployer
- at: 338
  label: Tester discrètement avec quelques-uns
questions:
- q: Quelles sont les six étapes de CRISP-DM ?
  a: Compréhension métier, compréhension des données, préparation, modélisation, évaluation et déploiement. On revient souvent à une étape antérieure.
- q: Qu'est-ce qu'un dark launch d'une prédiction ?
  a: Le modèle tourne sur de vrais enregistrements, mais seuls quelques-uns voient les scores, ou personne. Après quelques semaines, on compare prédit et réel avant de le donner à tous.
links:
- title: 'Trailhead : évaluer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
CRISP-DM est une méthode ancienne et connue pour mener des projets de données.

1. **Compréhension métier.** Réduire tous les souhaits à un résultat.
2. **Compréhension des données.** Voir les champs présents et manquants.
3. **Préparation des données.** Joindre les sources et créer des champs, en général dans une recette.
4. **Modélisation.** Lancer plusieurs versions et les comparer.
5. **Évaluation.** Vérifier la qualité, si possible avec un data scientist.
6. **Déploiement.** Donner les prédictions aux utilisateurs.

Remarquez que très peu concerne le modèle : seulement les étapes 4 et 5. Le reste dépend de votre connaissance du métier et de ses données.

Entre évaluation et déploiement, pensez à un test discret. Laissez quelques utilisateurs expérimentés voir les scores, ou notez en arrière-plan, et comparez avec la réalité après quelques semaines.

Le déploiement n'est pas la fin. Les comportements changent et un modèle vieillit. Surveillez son exactitude dans Model Manager. Beaucoup d'équipes planifient la construction et oublient cela, et personne ne voit quand les scores cessent d'être justes.
