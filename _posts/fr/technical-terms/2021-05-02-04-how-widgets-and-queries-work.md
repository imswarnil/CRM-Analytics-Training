---
title: Comment fonctionnent widgets et requêtes sur un tableau de bord
nav: Widgets et requêtes
description: Un widget est ce que vous voyez, une step est la requête derrière. Suivez un graphique de l'écran au jeu de données, via son XMD, et retour.
lang: fr
section: technical-terms
number: 4
slug: how-widgets-and-queries-work
icon: layers
permalink: "/fr/technical-terms/how-widgets-and-queries-work/"
video: gIba679YfL0
start: 323.5
end: 437.7
moments:
- at: 323
  label: Ce qu'il y a derrière un graphique
- at: 341
  label: Widget et step
- at: 374
  label: Aller au jeu de données et revenir
- at: 402
  label: Le XMD caché du tableau de bord
questions:
- q: Quelle différence entre un widget et une step ?
  a: La step est la requête qui va chercher les données. Le widget est le graphique, tableau ou filtre qui montre son résultat, et plusieurs widgets peuvent utiliser une step.
- q: Vous copiez le JSON vers un autre tableau de bord et la mise en forme conditionnelle a disparu. Pourquoi ?
  a: Elle est stockée dans le XMD du tableau de bord, un fichier à part, pas dans son JSON. Copiez aussi ce fichier, par la REST API.
---
Chaque graphique d'un tableau de bord, ce sont deux choses. Le **widget** est l'image. La **step** est la requête qui l'alimente. Aujourd'hui les écrans disent « query » là où ils disaient « step », mais le JSON emploie toujours "steps" : vous verrez les deux mots.

Voici ce qui se passe à l'ouverture d'un tableau de bord :

1. La step envoie sa requête au jeu de données.
2. Le jeu renvoie les lignes que l'utilisateur a le droit de voir.
3. Le XMD du jeu ajoute libellés, formats de nombre et couleurs.
4. Le widget dessine le résultat.

Un tableau de bord peut utiliser plusieurs jeux, et chacun apporte son XMD. C'est pourquoi un libellé changé sur le jeu change sur tous les tableaux de bord qui l'utilisent.

Un détail surprend. La mise en forme conditionnelle, comme du rouge sous un objectif, n'est pas dans le JSON du tableau de bord. Elle est dans un second fichier, le XMD du tableau de bord, accessible par l'API et pas à l'écran. Pensez-y quand vous copiez ou déplacez un tableau de bord à la main.
