---
title: Lire un graphique « Why it happened » dans Einstein Discovery
nav: Lire un graphique why
description: 'Voyez pourquoi une région gagne plus : lisez le premier insight, suivez la cascade depuis la moyenne et ne surestimez pas une barre regroupée.'
lang: fr
section: advanced-models
number: 2
slug: how-to-read-why-it-happened
icon: scan-search
permalink: "/fr/advanced-models/how-to-read-why-it-happened/"
video: OIrIw3kVJ9c
start: 186.4
end: 325.4
moments:
- at: 186
  label: 'Le premier insight : la région'
- at: 207
  label: Ce que signifient les barres grises
- at: 243
  label: Pourquoi l'Allemagne réussit
- at: 270
  label: L'Allemagne et un concurrent
- at: 313
  label: La barre aux 60 petits termes
questions:
- q: Comment lire un graphique en cascade dans Einstein Discovery ?
  a: Il part de la moyenne globale et finit à la moyenne du groupe choisi. Chaque barre entre les deux montre ce qu'un facteur, ou une paire, ajoute ou retire.
- q: Le premier insight n'explique que 2,1 % de la variation. La story est-elle inutile ?
  a: 'Non. Les décisions humaines dépendent de nombreux petits facteurs : une colonne en explique rarement beaucoup. Regardez la qualité du modèle entier avant de juger.'
links:
- title: 'Trailhead : évaluer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Quand la story est prête, le premier graphique montre la colonne qui explique le plus. Ici c'est la région, avec 2,1 %.

Les barres sont rangées par nombre de lignes : à gauche se trouve l'essentiel de votre activité. L'Allemagne est à la fois la plus grande région et l'une des meilleures. La France est sous la moyenne mais grise : l'écart pourrait être dû au hasard.

Sélectionnez l'Allemagne et demandez **why it happened** (pourquoi c'est arrivé). La cascade commence à la moyenne globale et finit à celle de l'Allemagne. Entre les deux, on voit :

- l'effet de l'Allemagne seule, environ +2 points
- l'Allemagne avec le concurrent Ecosoft : elle le rencontre plus souvent et gagne plus souvent
- l'Allemagne avec le produit Call Center, positif aussi

Une barre paraît grande mais contient 60 petits termes additionnés. Aucun ne compte beaucoup seul : ne bâtissez pas un message dessus.

Le résultat utile est une personne à appeler. Si d'autres régions perdent face à Ecosoft, demandez à l'équipe allemande ce qu'elle fait.
