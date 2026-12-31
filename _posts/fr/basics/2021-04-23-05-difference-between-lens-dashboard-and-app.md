---
title: "Lentille, tableau de bord, application"
description: "Une lentille explore vite un jeu de données, un tableau de bord réunit plusieurs vues et une application est le dossier qui contrôle qui peut les ouvrir."
lang: fr
section: basics
number: 5
slug: difference-between-lens-dashboard-and-app
nav: "Lentille, tableau, appli"
icon: layers
permalink: /fr/basics/difference-between-lens-dashboard-and-app/
video: "aPwndqsmaGk"
start: 791
end: 861
moments:
  - at: 791
    label: "Explorer avec une lentille"
  - at: 807
    label: "Réunir des vues dans un tableau de bord"
  - at: 824
    label: "Contrôler l'accès avec une application"
questions:
  - q: "Quelle différence entre une lentille et un tableau de bord ?"
    a: "Une lentille explore un jeu de données avec un seul graphique ou tableau. Un tableau de bord réunit de nombreux graphiques, chiffres et filtres pour un groupe d'utilisateurs."
  - q: "Comment contrôler qui peut ouvrir un tableau de bord ?"
    a: "Partagez l'application qui le contient, avec un accès Viewer, Editor ou Manager. La sécurité au niveau des lignes du jeu de données décide ensuite des lignes que chacun voit."
---
Trois mots de la couche de conception reviennent tous les jours.

Une **lentille** est un coup d'œil rapide à un jeu de données. Vous avez de nouvelles données et voulez savoir combien il y a de lignes, quels champs existent et quelles valeurs ils contiennent. Vous pouvez aussi ouvrir une lentille depuis un graphique du tableau de bord pour poser une question de plus.

Un **tableau de bord** réunit plusieurs chiffres et graphiques pour un même besoin métier. C'est ce que la plupart de vos utilisateurs ouvriront.

Une **application** fonctionne comme un dossier. Elle contient des tableaux de bord, des lentilles, des jeux de données et des stories, et décide qui peut y accéder. Une entreprise peut avoir une application pour les ventes, une pour les RH et une pour la finance, chacune partagée avec un groupe différent.

Prévoyez les applications avant de trop construire. L'accès se donne sur l'application, pas sur chaque tableau de bord qu'elle contient. Si les contenus ventes et RH sont dans la même application, tous ceux qui y ont accès peuvent ouvrir les deux.
