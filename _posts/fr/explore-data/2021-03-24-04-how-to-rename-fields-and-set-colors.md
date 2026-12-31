---
title: Renommer les champs et fixer les couleurs dans une lentille
nav: Libellés, couleurs
description: Utilisez le panneau Fields pour renommer des champs, choisir les colonnes par défaut et fixer des couleurs, pour que chaque nouveau graphique parte bien.
lang: fr
section: explore-data
number: 4
slug: how-to-rename-fields-and-set-colors
icon: tags
permalink: "/fr/explore-data/how-to-rename-fields-and-set-colors/"
video: G3NLtd5A1VM
start: 462.8
end: 736.4
moments:
- at: 462
  label: Ce que le panneau Fields change
- at: 505
  label: Les changements à faire
- at: 545
  label: Fixer les colonnes par défaut
- at: 587
  label: Renommer les dimensions
- at: 640
  label: Donner une couleur à une valeur
- at: 682
  label: Ne pas renommer les valeurs ici
questions:
- q: Comment changer un libellé de champ pour tous les nouveaux graphiques d'un coup ?
  a: 'Ouvrez le jeu dans une lentille, choisissez Fields, modifiez le libellé et enregistrez. Il est stocké avec le jeu : les nouveaux graphiques et les autres créateurs l''ont aussi.'
- q: Les utilisateurs veulent que la valeur Customer s'affiche Client. Où le changer ?
  a: 'Dans la recette, comme champ nouveau ou modifié. Un libellé dans Fields ne change que l''affichage : filtres et SAQL utilisent toujours Customer et cela embrouille.'
---
Un nouveau jeu de données a des libellés comme `AccountId.Name`. Le panneau **Fields** d'une lentille permet de corriger cela pour tout le monde, car les réglages appartiennent au jeu et non à votre graphique.

Trois changements valent d'être faits tout de suite :

1. **Colonnes par défaut.** Choisissez les quatre ou cinq champs voulus dans un tableau de valeurs, comme compte, opportunité, propriétaire et montant.
2. **Libellés.** Changez `AccountId.Name` en « Account Name » et `OwnerId.Name` en « Rep Name ».
3. **Couleurs.** Ouvrez une dimension, modifiez ses valeurs et donnez à chaque valeur importante une couleur fixe. « Customer » a alors le même vert dans tous les graphiques.

Il faut l'autorisation de modifier le jeu pour cela.

Le même écran permet aussi de renommer une valeur, par exemple Customer en Client. Évitez-le. Les données gardent l'ancien mot : un filtre ou une requête dit toujours Customer alors que le graphique dit Client. Changez les valeurs dans la recette.

Faites tout cela une fois, avant le premier tableau de bord. Plus tard, il faudrait nettoyer graphique par graphique.
