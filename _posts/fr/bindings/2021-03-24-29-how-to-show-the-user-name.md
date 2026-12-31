---
title: Afficher le nom de l'utilisateur connecté sur un tableau de bord
description: Interrogez l'objet User pour la personne qui regarde, puis affichez son nom dans un widget texte avec un binding de résultat. Sans aucun clic.
lang: fr
section: bindings
number: 29
slug: how-to-show-the-user-name
nav: Saluer l'utilisateur
icon: user-check
permalink: "/fr/bindings/how-to-show-the-user-name/"
video: "-PB3oVmmQy8"
start: 1555.0
end: 1974.7
moments:
- at: 1555
  label: 'Le plan : un utilisateur, un texte'
- at: 1625
  label: Ajouter le widget texte
- at: 1653
  label: Créer une requête Salesforce Direct
- at: 1739
  label: Filtrer sur l'utilisateur connecté
- at: 1855
  label: Ouvrir le texte dans l'éditeur
- at: 1893
  label: Lier le nom
questions:
- q: Avec quels droits s'exécute une requête directe sur l'objet User ?
  a: Avec ceux de la personne qui regarde le tableau de bord, pas de l'Integration User. Sans accès à un champ, on ne voit pas sa valeur.
- q: Pourquoi le message utilise-t-il .result et non .selection ?
  a: 'Personne ne clique sur la requête utilisateur. Elle s''exécute à l''ouverture et renvoie une ligne : le binding prend le nom dans le résultat.'
- q: Pourquoi aucun guillemet en plus autour d'un binding dans un widget texte ?
  a: Il est placé dans un texte déjà entre guillemets. D'autres guillemets casseraient le JSON ou s'afficheraient sur la page.
snippets:
- title: La requête directe pour un utilisateur
  lang: text
  code: |
    SELECT Id, Name, Username
    FROM User
    WHERE Id = '!{User.Id}'
- title: Le widget texte
  lang: json
  code: '"text": "Hi {{cell(User_Details_1.result, 0, \"Name\").asString()}}, here are your KPIs"

    '
---
« Hi Maria, here are your KPIs » est un petit détail que les gens aiment, et un bon premier binding de résultat.

1. Créez une requête et choisissez **Salesforce Direct** avec l'objet User. C'est une requête en direct, pas un jeu de données.
2. Passez à un tableau de valeurs et ne gardez que l'ID, le nom et le nom d'utilisateur.
3. Ouvrez le mode requête et ajoutez une condition sur l'ID. Le marqueur avec un point d'exclamation désigne l'utilisateur connecté.
4. Exécutez. Vous devez obtenir une ligne, vous-même.
5. Ajoutez un widget texte, sélectionnez-le et ouvrez l'éditeur avancé.
6. Créez une interaction sur la requête utilisateur : cell, ligne 0, le champ nom, result, string.
7. Collez-la dans le texte, entre les mots.

Testez avec un second utilisateur avant de partager. Vous verrez si le nom change et s'il a accès aux champs.

La même requête peut servir dans un filtre, par exemple pour ouvrir le tableau de bord sur le pays de l'utilisateur.
