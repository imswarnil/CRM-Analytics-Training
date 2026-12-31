---
title: Part du total d'un compte avec un nœud Aggregate
nav: Pourcentage d'un total
description: Additionnez les opportunités par compte avec un nœud Aggregate, ramenez le total sur chaque ligne et calculez la part de chaque affaire.
lang: fr
section: recipes
number: 10
slug: how-to-calculate-percent-of-total
icon: percent
permalink: "/fr/recipes/how-to-calculate-percent-of-total/"
video: spvKiA4n-w4
start: 174.3
end: 546.0
moments:
- at: 174
  label: Le total voulu sur chaque ligne
- at: 213
  label: Agréger le montant par compte
- at: 251
  label: Charger le jeu une seconde fois
- at: 289
  label: Ramener le total
- at: 369
  label: Calculer le pourcentage
- at: 496
  label: Autres usages des données agrégées
questions:
- q: Pourquoi un lookup est-il sûr après un nœud Aggregate ?
  a: 'L''agrégat a exactement une ligne par groupe. Le lookup trouve une correspondance : aucune ligne perdue ni répétée.'
- q: Quand donner à un tableau de bord un jeu agrégé ?
  a: Quand on peut voir le total d'équipe mais pas les affaires derrière, ou quand le détail est inutile et moins de lignes accélèrent les requêtes.
---
Un compte a trois affaires de 50, 100 et 50. À côté de chacune, vous voulez le total du compte, 200, pour montrer 25, 50 et 25 pour cent.

1. Chargez le jeu des opportunités et ajoutez un nœud **Aggregate**. Additionnez le montant et groupez par ID de compte.
2. Chargez le même jeu à nouveau en seconde entrée. Celui-ci garde toutes les affaires.
3. Joignez-les avec les affaires à gauche. Utilisez un lookup sur l'ID de compte et un préfixe pour le total.
4. Ajoutez une formule : montant divisé par le total, fois 100.
5. Ajoutez un nœud de sortie et lancez la recette.

Groupez par ID et non par nom. Deux comptes appelés « Acme » partageraient un total.

Renommez le total dès que possible. « Sum of Amount » ne dit rien du niveau auquel il appartient.

Le total du compte se répète maintenant sur chaque affaire : additionner cette colonne donne bien trop. Masquez-la si seul le pourcentage compte.
