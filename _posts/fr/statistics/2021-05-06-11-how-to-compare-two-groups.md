---
title: "« What is the difference » : comparer deux groupes"
nav: Comparer deux groupes
description: Comparez novembre à décembre, ou un groupe test à un groupe témoin, et voyez la part de l'écart qui reste une fois les autres facteurs retirés.
lang: fr
section: statistics
number: 11
slug: how-to-compare-two-groups
icon: scale
permalink: "/fr/statistics/how-to-compare-two-groups/"
video: o2_2j4X1KQI
start: 279.9
end: 389.7
moments:
- at: 279
  label: Décembre est sous novembre
- at: 292
  label: Demander la différence
- at: 308
  label: Coupons et displays en partie
- at: 337
  label: S'en servir pour un test A/B
- at: 351
  label: La régression derrière le graphique
questions:
- q: Pourquoi ne pas comparer les moyennes brutes d'un groupe test et d'un groupe témoin ?
  a: Si les groupes diffèrent aussi par la région ou le produit, l'écart brut mêle ces différences à l'effet du test. Une régression les sépare, mais seulement pour les colonnes présentes.
- q: Quelle différence entre « why it happened » et « what is the difference » ?
  a: Le premier compare un groupe à la moyenne globale. Le second compare entre eux deux groupes que vous choisissez.
---
Novembre est le meilleur mois et décembre est plus bas. Pour savoir pourquoi, demandez la différence entre les deux mois.

Vous obtenez une autre cascade. Elle part d'un mois et finit à l'autre. Deux barres ressortent : les coupons et les promotions display marchent moins bien en décembre. Il y a aussi une barre de -67 unités pour le mois lui-même. Même avec les mêmes promotions, décembre vendrait moins.

Cette vue sert aussi pour un test A/B. Prenez un groupe qui a vu la nouvelle offre et un qui ne l'a pas vue, et comparez-les. La barre du groupe lui-même est l'effet de l'offre, après prise en compte des autres colonnes. Si un groupe avait plus de clients d'une ville forte, cette part va dans sa propre barre.

Il ne peut corriger que les colonnes présentes dans les données. Un bon tirage au hasard reste le meilleur départ.

Derrière ces graphiques se trouve un modèle de régression. Pas la simple de l'école, mais une version capable de traiter beaucoup de colonnes et de paires de colonnes.
