---
title: Validation croisée k-fold dans Einstein Discovery
nav: Validation croisée
description: Un seul découpage de test peut choisir le mauvais modèle par hasard. La validation croisée utilise chaque ligne et donne une erreur honnête.
lang: fr
section: statistics
number: 14
slug: what-is-cross-validation
icon: split
permalink: "/fr/statistics/what-is-cross-validation/"
video: o2_2j4X1KQI
start: 645.9
end: 795.5
moments:
- at: 645
  label: Inverser entraînement et test
- at: 676
  label: La faiblesse d'un seul découpage
- at: 702
  label: Deux moitiés, deux valeurs
- at: 728
  label: Prendre la moyenne, puis tout
- at: 756
  label: Une erreur honnête
- at: 782
  label: Quatre plis dans Einstein Discovery
questions:
- q: Que fait la validation croisée k-fold ?
  a: Elle coupe les données en k parties. Chacune sert une fois de test pendant que le modèle apprend des autres, et on fait la moyenne des résultats.
- q: Combien de plis utilise Einstein Discovery ?
  a: Quatre. Chaque pli contient environ 25 % des lignes, et la page des métriques montre le résultat de chacun.
- q: Un pli est bien pire que les autres. Que peut-il se passer ?
  a: Le modèle n'est pas stable. Les données sont peut-être trop petites, ou un groupe de lignes très différent du reste.
links:
- title: 'Einstein Discovery : mon modèle est-il vraiment bon ?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Le meilleur lambda du premier test était 0,844. Inversez maintenant les deux moitiés : entraînez sur les anciens points de test et testez sur les anciens d'entraînement. Un autre lambda gagne. Avec un seul découpage, votre meilleur modèle dépend donc du hasard.

La validation croisée résout cela :

1. Coupez les données en parts égales.
2. Gardez une part pour tester et entraînez sur les autres.
3. Recommencez jusqu'à ce que chaque part ait été le test une fois.
4. Prenez le réglage à la meilleure moyenne.
5. Construisez le modèle final sur toutes les lignes.

Aucune ligne n'est perdue, car toutes servent finalement à l'entraînement.

Vous obtenez aussi une erreur plus honnête. Mesuré sur les lignes dont il a appris, le modèle final a une erreur quadratique moyenne de 1,58. Sur des lignes mises de côté, elle est de 2,68. C'est ce second chiffre qu'il faut donner à vos utilisateurs.

L'exemple utilise deux parts. Einstein Discovery en utilise quatre. Cela réduit beaucoup le risque de surapprentissage, mais n'aide pas si une colonne contient déjà la réponse.
