---
title: Combien de jeux de données de base faut-il ?
nav: Planifier les jeux
description: Créez un jeu de base par sujet, comme opportunités, cases ou comptes. Voyez pourquoi un seul jeu pour tout laisse des enregistrements de côté.
lang: fr
section: datasets
number: 13
slug: how-many-datasets-do-you-need
icon: layers
permalink: "/fr/datasets/how-many-datasets-do-you-need/"
video: y75FIZalPHU
start: 659.6
end: 868.2
moments:
- at: 659
  label: Un jeu par sujet
- at: 697
  label: Laisser l'outil montrer les niveaux
- at: 740
  label: Exemple avec quatre objets
- at: 791
  label: Les comptes sans opportunités
- at: 833
  label: Ajouter les cases en cinquième sujet
questions:
- q: Pourquoi garder un jeu de comptes si le jeu d'opportunités a déjà leurs champs ?
  a: Le jeu d'opportunités ne connaît que les comptes qui en ont une. Pour compter tous les comptes ou trouver ceux sans affaires, il faut une ligne par compte.
- q: Votre org a produits, opportunités, comptes, utilisateurs et cases. Combien de jeux de base ?
  a: Jusqu'à cinq, un par sujet demandé. Chacun apporte les champs de ses parents. Ne créez que ceux qui répondent à une vraie question.
---
N'essayez pas de faire tenir toute l'org dans un jeu. Faites un jeu de base par sujet, et donnez à chacun les champs parents qu'il peut atteindre.

Avec produits, opportunités, comptes et utilisateurs, cela pourrait être :

- **Produits**, avec les champs d'opportunité, compte et utilisateur
- **Opportunités**, avec les champs de compte et utilisateur
- **Comptes**, seuls ou avec leur propriétaire
- **Utilisateurs**

Les cases seraient un cinquième, avec les champs de compte et propriétaire.

Pourquoi garder les comptes à part quand le jeu d'opportunités les a ? Parce qu'il ne contient que les comptes avec au moins une opportunité. Le jour où l'on demande tous les clients, même ceux qui n'ont jamais acheté, il ne peut pas répondre.

Si vous ne connaissez pas le modèle de données, servez-vous du créateur de jeux comme d'une carte. Les relations proposées sont les parents. Si l'objet voulu n'est pas proposé, vous êtes parti trop haut.

À ce stade, ne vous souciez pas de combiner les sujets. Décidez plus tard si cela relève d'une recette ou du tableau de bord.
