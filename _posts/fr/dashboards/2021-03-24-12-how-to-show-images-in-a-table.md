---
title: Afficher des images dans un widget tableau
nav: Tableau avec photos
description: Ajoutez un tableau de valeurs, incluez un champ avec une URL d'image et affichez-le en photo. Pour les propriétaires ou les produits.
lang: fr
section: dashboards
number: 12
slug: how-to-show-images-in-a-table
icon: image
permalink: "/fr/dashboards/how-to-show-images-in-a-table/"
video: 947dd51bXE4
start: 374.3
end: 564.1
moments:
- at: 374
  label: Ajouter un tableau de valeurs
- at: 413
  label: Colonnes par défaut et une de plus
- at: 454
  label: Ajuster le tableau au widget
- at: 479
  label: Afficher la donnée en image
- at: 518
  label: Renommer la colonne photo
- at: 531
  label: Modifier les champs dans la lentille
questions:
- q: Comment montrer des photos de produits dans un tableau ?
  a: Apportez dans le jeu un champ avec l'URL de l'image, ajoutez-le à un tableau de valeurs et réglez la colonne pour afficher ses données en image.
- q: Vous voulez changer un libellé pour tout le jeu, mais le tableau de bord ne permet que de copier le nom API. Pourquoi ?
  a: L'éditeur de requêtes d'un tableau de bord ne modifie pas les champs du jeu. Ouvrez le jeu dans une lentille et utilisez le panneau Fields, avec le droit de modifier le jeu.
---
Un tableau de valeurs liste les enregistrements : on peut vérifier ce qu'il y a derrière un graphique.

1. Créez une requête « Details » et passez-la en tableau de valeurs. Elle part des colonnes par défaut du jeu.
2. Ajoutez le champ de la photo du propriétaire. Il contient une adresse web, pas une image.
3. Appuyez sur Done, faites glisser un widget tableau sur le canevas et déposez-y la requête.
4. Dans les propriétés, réglez l'espacement pour que les données tiennent dans le widget et choisissez le thème sombre.
5. Ouvrez les réglages de colonnes, sélectionnez le champ photo et choisissez d'afficher ses données en image.
6. Renommez la colonne de `OwnerId.SmallPhotoUrl` en « Photo ».

Cela marche aussi pour les photos de produits.

L'éditeur de requêtes ressemble à une lentille, mais n'en est pas une. Dans une lentille, le panneau Fields permet de changer libellés et formats du jeu. Dans le tableau de bord, le même endroit ne permet que de copier le nom API.
