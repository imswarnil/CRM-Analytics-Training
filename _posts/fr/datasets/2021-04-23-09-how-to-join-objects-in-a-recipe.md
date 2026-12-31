---
title: Joindre des objets dans une recette et enregistrer le jeu
nav: Joindre et enregistrer
description: Reliez Opportunity à Account et User, corrigez la mauvaise clé proposée et ajoutez le nœud de sortie qui crée le jeu de données.
lang: fr
section: datasets
number: 9
slug: how-to-join-objects-in-a-recipe
icon: combine
permalink: "/fr/datasets/how-to-join-objects-in-a-recipe/"
video: "-0mp2mUjyVI"
start: 1883.9
end: 2336.2
moments:
- at: 1883
  label: Faire glisser Account sur Opportunity
- at: 1922
  label: Choisir le type de jointure
- at: 1951
  label: Vérifier clés et préfixes
- at: 2035
  label: Corriger la mauvaise clé User
- at: 2090
  label: Ajouter le nœud de sortie
- at: 2155
  label: Enregistrer et lancer
- at: 2273
  label: Builder et recette comparés
questions:
- q: Une recette tourne sans erreur mais ne crée aucun jeu. Que manque-t-il ?
  a: Un nœud de sortie (output). Les étapes préparent seulement les données dans la recette tant qu'une sortie ne les écrit pas dans un jeu ou une connexion.
- q: Quelles clés relient Opportunity à son propriétaire ?
  a: OwnerId sur Opportunity et Id sur User. Vérifiez vous-même, car une clé suggérée peut être fausse même si l'aperçu montre des lignes.
- q: Pourquoi les champs reçoivent-ils un préfixe comme Account après une jointure ?
  a: Deux objets partagent souvent des noms comme Id et Name. Le préfixe les distingue et montre d'où vient un champ.
---
Gardez Opportunity comme base, car une ligne doit rester une opportunité.

1. Faites glisser Opportunity et Account ensemble sur le canevas et choisissez de les joindre. Opportunity doit être à gauche.
2. Mettez le type de jointure sur **Lookup**. Il ajoute les champs du compte sans ajouter de lignes.
3. Vérifiez les clés : `AccountId` à gauche, `Id` à droite. Appliquez.
4. Ajoutez User au résultat de la même façon, avec `OwnerId` à gauche.
5. Ajoutez un nœud **Output**, nommez le jeu, choisissez son application et appliquez.
6. Enregistrez et lancez la recette.

Lisez chaque fois les clés suggérées. Dans la vidéo, la recette associe l'ID de l'opportunité à celui de l'utilisateur, ce qui ne peut jamais être juste. Rien ne vous empêche d'enregistrer : les colonnes du propriétaire seraient simplement vides.

Les champs du côté droit reçoivent un préfixe pour éviter les conflits de noms. Masquer une colonne dans l'aperçu n'est pas la retirer du résultat.

Sans nœud de sortie, tout ce travail reste dans la recette.
