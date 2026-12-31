---
title: Joindre deux jeux dans une recette avec un lookup
nav: Lookup de deux jeux
description: Chargez deux jeux en nœuds d'entrée, glissez l'un sur l'autre et choisissez Lookup. Quel côté à gauche, quelle clé et à quoi sert le préfixe.
lang: fr
section: recipes
number: 2
slug: how-to-join-two-datasets
icon: combine
permalink: "/fr/recipes/how-to-join-two-datasets/"
video: RwAjt3m4uBU
start: 139.5
end: 341.9
moments:
- at: 139
  label: Deux façons d'ouvrir une recette
- at: 190
  label: Choisir les deux jeux
- at: 243
  label: Décider quel côté est à gauche
- at: 292
  label: Associer les champs clés
- at: 304
  label: Préfixe et lookup simple
questions:
- q: Dans un lookup de recette, quelle entrée mettre à gauche ?
  a: Celle dont vous voulez garder les lignes, car le lookup lui ajoute des colonnes. Chaque ligne de gauche reste, même sans correspondance.
- q: Pourquoi associer sur un nom est-il risqué ?
  a: 'Les noms se répètent, changent et s''écrivent différemment. Un ID d''enregistrement est unique et stable : utilisez-le quand les deux côtés l''ont.'
links:
- title: 'Trailhead : préparer ses données'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_enable_data_integration_basics/wave_prepare_your_data
---
Vous avez des opportunités avec propriétaire et compte dans un jeu, et des montants d'un CSV dans un autre. Une recette peut les mettre sur une ligne.

1. Dans Data Manager, créez une recette et ajoutez les deux jeux en données d'entrée. Si plusieurs ont des noms proches, vérifiez la date avant de choisir.
2. Mettez le jeu principal à gauche. Ici, les opportunités.
3. Faites glisser la seconde entrée sur la première et déposez sur **Join**.
4. Gardez le type **Lookup**.
5. Choisissez le champ correspondant de chaque côté.
6. Saisissez un préfixe, comme « External », pour les champs de droite. Cliquez sur Apply.

L'exercice associe sur le nom d'opportunité, car le fichier n'a pas d'ID. Dans un vrai projet, demandez l'ID d'enregistrement dans le fichier. Deux affaires de même nom recevraient le même montant externe.

De bons noms de jeux font gagner du temps. « Opportunities v2 final » ne dit rien à la personne suivante.
