---
title: Utiliser deux jeux de données sur un même tableau de bord
description: Ajoutez un graphique d'un autre jeu de données et voyez pourquoi il ne réagit pas aux clics. Des jeux de données différents ne se filtrent pas entre eux.
lang: fr
section: connect-datasets
number: 1
slug: how-to-use-two-on-one-dashboard
nav: Ajouter un second jeu
icon: database
permalink: "/fr/connect-datasets/how-to-use-two-on-one-dashboard/"
video: ohWr_sTvH3c
start: 4.3
end: 231.0
moments:
- at: 4
  label: Un jeu de préférence, parfois deux
- at: 28
  label: Les champs communs le permettent
- at: 54
  label: 'Une demande : la famille de produits'
- at: 96
  label: Ajouter un graphique d'un autre jeu
- at: 164
  label: Deux jeux sur un tableau de bord
- at: 193
  label: Pourquoi le graphique ne change pas
questions:
- q: Qu'est-ce que le faceting dans un tableau de bord CRM Analytics ?
  a: Un clic dans un graphique filtre les autres. Cela ne marche tout seul qu'entre des requêtes sur le même jeu de données.
- q: Les utilisateurs demandent un champ absent de votre jeu de données. Quelles options ?
  a: L'ajouter dans la recette s'il a le même niveau de détail. S'il est plus détaillé, comme les produits d'une opportunité, ajoutez un graphique d'un second jeu et reliez les deux.
---
Un jeu de données par tableau de bord est la conception la plus simple, mais les demandes changent. Ici, les utilisateurs aiment le tableau de bord des opportunités et veulent aussi voir la **famille de produits**. Le jeu de données des opportunités n'a pas ce champ, car une opportunité peut contenir plusieurs produits.

Vous pourriez reconstruire les données. S'il existe déjà un jeu de données sur les produits d'opportunité, il est plus rapide de l'utiliser :

1. Modifiez le tableau de bord et faites-y glisser un graphique.
2. Si l'assistant s'ouvre sur le jeu courant, revenez en arrière et choisissez l'autre.
3. Nommez la requête, ajoutez une mesure et groupez par famille de produits.
4. Placez-le sur le canevas.

Testez maintenant. Cliquez sur un secteur d'activité : tous les graphiques changent sauf le nouveau. Rien n'est cassé : CRM Analytics ne filtre ensemble les graphiques que s'ils utilisent le même jeu de données.

Vous pouvez les relier, mais seulement si les deux jeux contiennent les mêmes champs. Anticipez donc. Quand vous construisez le jeu des produits, intégrez aussi les champs du compte et de l'opportunité.
