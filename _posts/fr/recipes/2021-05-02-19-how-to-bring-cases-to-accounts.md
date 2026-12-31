---
title: Ramener numéros et nombre de cases sur les comptes
nav: Cases sur les comptes
description: Ajoutez un compteur de 1 à chaque case, puis Lookup Multiple Values. Chaque compte garde une ligne avec la liste de ses cases et leur total.
lang: fr
section: recipes
number: 19
slug: how-to-bring-cases-to-accounts
icon: list-tree
permalink: "/fr/recipes/how-to-bring-cases-to-accounts/"
video: r3jIhCy0wcw
start: 556.4
end: 803.6
moments:
- at: 556
  label: Les cases au niveau du compte
- at: 586
  label: Pourquoi une jointure répète les comptes
- at: 640
  label: Ajouter un compteur à chaque case
- at: 682
  label: Relier cases et comptes
- at: 711
  label: Choisir Lookup Multiple Values
- at: 725
  label: Retirer les champs inutiles
questions:
- q: Où régler un lookup multivaleur dans une recette ?
  a: Dans le nœud Join. Choisissez le type Lookup puis Lookup Multiple Values.
- q: Vous ne voulez que le nombre de cases par compte. Le lookup multivaleur est-il le mieux ?
  a: Non. Agrégez les cases par compte et cherchez le compte, plus léger. Prenez les valeurs multiples si vous voulez aussi la liste, pour filtrer par numéro de case.
snippets:
- title: 'Case Counter (sortie : nombre)'
  lang: text
  code: '1

    '
---
Vous voulez une ligne par compte avec ses cases. Une jointure donne deux lignes à un compte avec deux cases. Un lookup simple garde une ligne mais n'apporte qu'un case. Un lookup multivaleur garde la ligne et apporte les deux.

1. Chargez comptes et cases.
2. Sur les cases, ajoutez une formule qui renvoie 1 à chaque ligne. Nommez-la « Case Counter ». C'est un nombre à un chiffre.
3. Retirez les champs de case inutiles. Gardez l'ID de compte, le numéro de case et le compteur.
4. Joignez les cases aux comptes, comptes à gauche. Choisissez **Lookup** sur l'ID de compte.
5. Sélectionnez **Lookup Multiple Values** et le préfixe « Cases ».
6. Ajoutez un nœud de sortie, enregistrez et lancez.

Le compteur est là parce que ce lookup additionne les nombres. Cinq cases à 1 donnent 5.

L'étape 3 est celle qu'on saute. Ce lookup est lourd, et chaque champ en plus le ralentit.
