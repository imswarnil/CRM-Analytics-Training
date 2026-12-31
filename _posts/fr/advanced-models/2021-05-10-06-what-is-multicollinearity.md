---
title: Qu'est-ce que la multicolinéarité ? Exemple sur des ventes
nav: Multicolinéarité
description: 'Chaque responsable de compte travaille dans une région : deux colonnes racontent la même histoire. Une lentille le montre et les effets deviennent instables.'
lang: fr
section: advanced-models
number: 6
slug: what-is-multicollinearity
icon: copy
permalink: "/fr/advanced-models/what-is-multicollinearity/"
video: OIrIw3kVJ9c
start: 719.9
end: 884.2
moments:
- at: 719
  label: Un nouvel insight fort
- at: 763
  label: Pourquoi un responsable réussit tant
- at: 811
  label: L'indice des 100 %
- at: 824
  label: Vérifier avec une lentille
- at: 849
  label: Le problème a un nom
questions:
- q: Qu'est-ce que la multicolinéarité ?
  a: 'Deux colonnes d''entrée ou plus portent presque la même information. Le modèle ne sait pas laquelle mérite l''effet : les coefficients deviennent instables, même si la prédiction reste bonne.'
- q: Comment la trouver avant d'entraîner un modèle ?
  a: Groupez une lentille sur les deux colonnes. Si chaque valeur de l'une n'apparaît qu'avec une valeur de l'autre, elles se recoupent. Pour des nombres, vérifiez leur corrélation.
snippets:
- title: Chaque responsable vend-il dans une seule région ?
  lang: saql
  code: |
    q = load "Opportunities_Appended";
    q = group q by ('Account_Executive', 'Region');
    q = foreach q generate 'Account_Executive' as 'Account_Executive', 'Region' as 'Region', count() as 'Deals';
    q = order q by ('Account_Executive' asc, 'Deals' desc);
    q = limit q 2000;
---
La nouvelle story a un joli graphique sur les responsables de compte. Ceux qui ont le plus d'affaires sont aussi au-dessus de la moyenne, et l'une, McKenzie, est 12 % meilleure que les autres. Son graphique why dit que c'est surtout elle.

Puis vient un indice. L'Allemagne représente 18 % de toutes les lignes, mais 100 % de celles de McKenzie. Elle ne vend que là.

Pour voir si c'est vrai pour tous, construisez une lentille :

1. Ouvrez le jeu dans Analytics Studio.
2. Créez un graphique à barres groupé par responsable de compte.
3. Ajoutez la région en second groupe.

Chaque personne a une région. Une région a plusieurs personnes. La personne vous indique donc déjà la région, et les deux colonnes se disputent l'explication des mêmes gains. C'est pourquoi l'effet de l'Allemagne a tant changé.

Gardez-en une. La région est meilleure pour un plan par marché. Le responsable de compte est meilleur pour le coaching, mais vieillira mal quand les gens changeront de poste.
