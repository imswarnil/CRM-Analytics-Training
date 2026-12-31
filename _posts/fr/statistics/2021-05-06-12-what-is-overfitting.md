---
title: Qu'est-ce que le surapprentissage (overfitting) ?
nav: Surapprentissage
description: 'Un modèle qui touche chaque point d''entraînement peut échouer sur du neuf. Deux signes : une forte erreur de test et des coefficients trop grands.'
lang: fr
section: statistics
number: 12
slug: what-is-overfitting
icon: brain
permalink: "/fr/statistics/what-is-overfitting/"
video: o2_2j4X1KQI
start: 389.5
end: 533.1
moments:
- at: 389
  label: Dix points pour apprendre
- at: 406
  label: Séparer entraînement et test
- at: 421
  label: Une courbe par tous les points
- at: 459
  label: Erreur nulle, puis 235
- at: 473
  label: Des coefficients trop grands
questions:
- q: Comment remarque-t-on qu'un modèle est en surapprentissage ?
  a: Il réussit très bien sur les données d'entraînement et nettement moins sur des données jamais vues. De très grands coefficients qui s'annulent sont un autre signe.
- q: Comment réduire le surapprentissage ?
  a: Plus de lignes, moins de colonnes faibles, un modèle plus simple ou une pénalité sur les grands coefficients. Vérifiez chaque changement sur des données jamais vues.
links:
- title: 'Einstein Discovery : mon modèle est-il vraiment bon ?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Prenez dix points avec une tendance claire. Utilisez-en cinq pour construire un modèle et gardez-en cinq pour le tester.

Si vous donnez assez de liberté au modèle, il trace une courbe par chaque point d'entraînement. L'erreur d'entraînement est nulle, ce qui paraît excellent. Sur les cinq autres points, l'erreur quadratique est de 235. La courbe a appris les points exacts par cœur et raté la tendance. C'est le surapprentissage.

Il y a deux signes :

1. **Un grand écart entre l'erreur d'entraînement et de test.** Jugez toujours un modèle sur des données dont il n'a pas appris.
2. **De très grands coefficients.** Les résultats ici vont d'environ -7,5 à +5, mais les coefficients vont de -39 à +19. Le modèle ajoute de grands nombres puis les retire pour toucher chaque point.

Le second signe est utile. Si de grands coefficients accompagnent le surapprentissage, on peut punir le modèle qui les agrandit. C'est l'idée de la régression ridge.

Un contrôle rapide au quotidien : si un modèle paraît presque parfait, soyez d'abord méfiant et content ensuite.
