---
title: 'Lookup ou left join : lequel utiliser ?'
nav: Lookup ou left join
description: Un lookup n'ajoute jamais de lignes, une left join le peut. Voyez quand les deux donnent le même résultat et ce que change l'inversion des côtés.
lang: fr
section: datasets
number: 16
slug: lookup-or-left-join
icon: git-compare
permalink: "/fr/datasets/lookup-or-left-join/"
video: y75FIZalPHU
start: 1370.5
end: 1628.9
moments:
- at: 1370
  label: Lookup des affaires vers les cases
- at: 1402
  label: Le second case manque
- at: 1468
  label: Quand left join donne pareil
- at: 1542
  label: Inverser les deux côtés
- at: 1608
  label: Connaître sa gauche et sa droite
questions:
- q: Quelle différence entre un lookup et une left join dans une recette ?
  a: 'Les deux gardent toutes les lignes de gauche. Un lookup ajoute au plus une correspondance par ligne : le nombre reste le même. Une left join renvoie toutes les correspondances et peut répéter.'
- q: Quand un lookup et une left join donnent-ils le même résultat ?
  a: 'Quand la clé est unique à droite. Chaque opportunité a un compte : les deux renvoient une ligne par opportunité.'
- q: Comment vérifier qu'une jointure n'a pas répété de lignes ?
  a: Comparez le nombre de lignes avant et après, ou comparez le nombre de lignes au compte unique de l'ID dans le nouveau jeu.
---
Lookup et left join gardent toutes les lignes de gauche. Ils diffèrent quand la droite a plus d'une correspondance.

Un **lookup** des opportunités vers les cases renvoie quatre lignes pour quatre opportunités. Chacune reçoit au plus un case. Le second case du compte est laissé, et ne comptez pas sur un choix précis. Vos montants sont justes, vos cases incomplets.

Une **left join** renvoie tous les cases et répète les opportunités pour leur faire place.

Si la droite a une correspondance par clé, les deux concordent. Opportunité vers compte est ainsi. Inversez, compte à gauche, et une left join répète chaque compte à plusieurs opportunités. Compter les comptes donne alors trop.

Pour ajouter des champs parents, choisissez le lookup. Si la clé parente n'est pas aussi unique que vous pensiez, un lookup protège quand même votre nombre de lignes, pas une left join.

Avant toute jointure, dites ce que représente une ligne de chaque côté.
