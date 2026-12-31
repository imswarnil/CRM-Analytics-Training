---
title: Aplatir la hiérarchie des rôles dans une recette
nav: Aplatir les rôles
description: Utilisez Flatten sur UserRole pour lister tous les rôles au-dessus d'un rôle. Voyez les deux nouvelles colonnes et l'effet d'inclure le rôle lui-même.
lang: fr
section: recipes
number: 16
slug: how-to-flatten-the-role-hierarchy
icon: network
permalink: "/fr/recipes/how-to-flatten-the-role-hierarchy/"
video: r3jIhCy0wcw
start: 32.6
end: 280.9
moments:
- at: 32
  label: Du parent au chemin complet
- at: 88
  label: Charger l'objet User Role
- at: 127
  label: Choisir Flatten
- at: 153
  label: Inclure l'ID ou non
- at: 178
  label: Nommer les deux colonnes
- at: 240
  label: Ce que montre l'aperçu
questions:
- q: Flatten donne deux colonnes. Quelle différence ?
  a: Hierarchy Nodes est un champ multivaleur avec un ID par ancêtre, utilisé par un prédicat de sécurité. Hierarchy Path est du texte avec des barres obliques, pour les humains.
- q: Que change l'inclusion de l'ID de l'enregistrement dans une hiérarchie aplatie ?
  a: Chaque rôle fait alors partie de sa propre liste. Avec un prédicat sur cette liste, les personnes d'un même rôle voient leurs enregistrements entre elles.
links:
- title: 'Salesforce Blogger : aplatir une hiérarchie de comptes avec les recettes'
  url: https://www.salesforceblogger.com/2022/07/13/multi-level-account-hierarchy-flatten-aggregate-join-transform-and-report/
---
Le rôle C rend compte à B, et B à A. Salesforce ne stocke que le parent direct. La sécurité veut toute la chaîne, pour que A et B voient ce que possède C.

1. Créez une recette et chargez l'objet **User Role**. Il faut trois champs : ID, nom et ID du rôle parent. S'il n'est pas dans la liste, ajoutez-le d'abord à la synchro.
2. Ajoutez un nœud Transform et sélectionnez la colonne **ID** du rôle.
3. Cliquez sur **Flatten** et choisissez l'ID du rôle parent comme colonne parente.
4. Décidez si l'ID du rôle lui-même appartient à la liste.
5. Nommez les deux nouvelles colonnes et cliquez sur Apply.

Une colonne est la liste multivaleur. L'autre est la même chaîne en texte, avec des barres obliques. L'aperçu peut ne montrer qu'un ID dans la liste. Lisez le chemin pour vérifier.

Une colonne d'ID embrouille les utilisateurs : marquez-la comme champ système pour la masquer.

Les mêmes étapes valent pour les comptes parents ou tout objet qui pointe vers son parent.
