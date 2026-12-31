---
title: Connecter des sources de données (Connect Data Sources)
description: Reliez deux jeux de données sur un champ commun, comme le secteur, pour qu'un clic filtre aussi l'autre graphique. Il faut une connexion par champ.
lang: fr
section: connect-datasets
number: 2
slug: how-to-create-a-connection
nav: Créer une connexion
icon: cable
permalink: "/fr/connect-datasets/how-to-create-a-connection/"
video: ohWr_sTvH3c
start: 230.7
end: 364.9
moments:
- at: 230
  label: Ouvrir Connect Data Sources
- at: 249
  label: Relier secteur à secteur
- at: 279
  label: Tester la connexion
- at: 300
  label: Chaque champ a sa connexion
- at: 338
  label: Pourquoi les champs communs comptent
questions:
- q: Comment faire qu'un clic filtre des graphiques d'un autre jeu sans code ?
  a: En mode édition, ouvrez Connect Data Sources et créez une connexion entre les champs correspondants des deux jeux. Les sélections sur ce champ filtrent alors les deux.
- q: Vous avez relié deux jeux sur le secteur, mais un clic sur une opportunité ne fait rien. Pourquoi ?
  a: Une connexion ne couvre que le champ choisi. Créez-en une seconde qui fait correspondre le nom d'opportunité dans les deux jeux.
- q: La connexion existe, mais le second graphique se vide après un clic. Que se passe-t-il ?
  a: Les valeurs ne correspondent pas exactement, par exemple orthographe ou libellés différents, ou il n'y a pas de données correspondantes. Comparez les valeurs du champ dans les deux jeux.
---
**Connect Data Sources** indique au tableau de bord qu'un champ d'un jeu de données veut dire la même chose qu'un champ d'un autre.

1. En mode édition, ouvrez le menu du tableau de bord et choisissez **Connect Data Sources**.
2. Créez une connexion et nommez-la d'après le champ, par exemple Industry.
3. Choisissez le premier jeu et son champ de secteur.
4. Choisissez le second jeu et son champ de secteur. L'ordre n'a pas d'importance, et vous pouvez ajouter d'autres jeux.
5. Enregistrez, fermez et testez en mode affichage.

Cliquez sur Energy : le graphique des produits change désormais aussi.

Cliquez ensuite sur un nom d'opportunité : le graphique des produits ne bouge pas. Chaque champ a besoin de sa connexion. Retournez en créer une pour le nom d'opportunité, et faites de même pour chaque autre champ sur lequel les utilisateurs cliquent.

Cela marche parce que le jeu des produits contient déjà les champs du compte et de l'opportunité. S'il manque un champ d'un côté, il n'y a rien à relier, et il faut d'abord l'ajouter dans la recette.
