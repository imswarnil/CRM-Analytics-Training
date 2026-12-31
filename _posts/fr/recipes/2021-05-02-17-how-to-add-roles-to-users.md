---
title: Ajouter les rôles aplatis aux utilisateurs
nav: Utilisateurs et rôles
description: Joignez une fois les rôles aplatis à l'objet User et enregistrez. Réutilisez ce jeu partout où un enregistrement a un propriétaire à sécuriser.
lang: fr
section: recipes
number: 17
slug: how-to-add-roles-to-users
icon: user-check
permalink: "/fr/recipes/how-to-add-roles-to-users/"
video: r3jIhCy0wcw
start: 280.7
end: 446.7
moments:
- at: 280
  label: Apporter l'objet User
- at: 305
  label: Un utilisateur, un rôle
- at: 333
  label: Associer les ID de rôle
- at: 358
  label: Vérifier le résultat
- at: 383
  label: Le construire une fois pour tous
questions:
- q: Quels champs relient un utilisateur aux rôles aplatis ?
  a: 'UserRoleId sur User et Id sur User Role. Chaque utilisateur a au plus un rôle : le lookup trouve une ligne ou aucune.'
- q: Après l'ajout, certains utilisateurs ont une liste vide. Est-ce une erreur ?
  a: En général non. Ils n'ont pas de rôle, ou un rôle au sommet sans personne au-dessus. Décidez qui doit voir leurs enregistrements.
---
Une liste de rôles doit atteindre les enregistrements, et le chemin passe par le propriétaire.

1. Dans la recette des rôles aplatis, ajoutez l'objet **User** en entrée.
2. Joignez-les avec les utilisateurs à gauche. Associez l'ID de rôle de l'utilisateur à l'ID du rôle.
3. Utilisez un lookup normal. Un utilisateur a un rôle : pas besoin de l'option multivaleur.
4. Donnez aux nouveaux champs un préfixe comme « Roles ».
5. Écrivez le résultat dans un jeu « Users with Roles ».

Désormais, cherchez le propriétaire de tout enregistrement dans ce jeu et non dans l'objet User simple. Opportunités, cases et tâches obtiennent tous la liste de rôles de la même façon.

Faites-le avant de construire d'autres jeux. L'ajouter plus tard oblige à modifier chaque recette.

Planifiez-le avant les recettes qui le lisent. Quand quelqu'un change de rôle, l'accès ne suit qu'après l'exécution des deux.

La jointure n'ajoute que le champ. C'est le prédicat de sécurité du jeu final qui limite les lignes.
