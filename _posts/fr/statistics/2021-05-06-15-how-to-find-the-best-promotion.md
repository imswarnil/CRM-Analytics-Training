---
title: Prédire une campagne et trouver la meilleure promotion
nav: Prédire et améliorer
description: Saisissez un scénario, vérifiez la prédiction barre par barre et laissez Einstein Discovery comparer les promotions. Et ignorez la barre baseline.
lang: fr
section: statistics
number: 15
slug: how-to-find-the-best-promotion
icon: trending-up
permalink: "/fr/statistics/how-to-find-the-best-promotion/"
video: o2_2j4X1KQI
start: 795.5
end: 1019.4
moments:
- at: 795
  label: Saisir un scénario
- at: 825
  label: La prédiction et ses raisons
- at: 891
  label: Vérifier avec vos connaissances
- at: 903
  label: Quelle promotion est meilleure ?
- at: 941
  label: Ce qu'est la barre baseline
- at: 973
  label: Le salaire à l'âge zéro
questions:
- q: Qu'est-ce qu'une variable actionnable ?
  a: Une colonne que l'on peut changer, comme la promotion ou la remise. Le modèle teste ses autres valeurs et suggère la meilleure. La ville peut expliquer un résultat, mais on ne la change pas.
- q: Qu'est-ce que l'ordonnée à l'origine d'une régression ?
  a: La valeur obtenue quand toutes les entrées sont nulles. Elle est souvent hors des données réelles et n'a donc pas de sens métier à elle seule.
---
Ouvrez **predictions and improvements** et décrivez une campagne : mai, San Francisco, foulards, remise par courrier, 10 % de réduction. La réponse est environ 806 unités.

Personne ne croit un chiffre sans raison : parcourez les barres. Les remises par courrier à San Francisco coûtent environ 294 unités. Mai y est un mois faible. Les foulards se vendent bien dans cette ville, et la ville est forte en général. Chaque point concorde avec ce que vous avez vu dans la story : la prédiction est crédible.

Indiquez maintenant quelles colonnes vous pouvez changer. Choisissez promotion, et l'outil compare les options :

- courrier : environ 806
- display : environ 1 765
- coupon : environ 1 780

Ce sont des estimations à partir du passé. Testez d'abord le changement sur une petite campagne.

Une barre s'appelle **baseline**. C'est la valeur de départ de la formule, pas la moyenne. Ajustez une droite à l'âge et au salaire, et elle peut dire qu'un nouveau-né gagne 23 697 dollars. C'est très loin des données et ne veut rien dire. Sautez cette barre.
