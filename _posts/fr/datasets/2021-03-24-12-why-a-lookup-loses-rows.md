---
title: Pourquoi un lookup perd des lignes
nav: Lookup dans le mauvais sens
description: Un lookup ne renvoie qu'une correspondance. Voyez pourquoi aller des comptes aux opportunités perd des enregistrements, et les autres options.
lang: fr
section: datasets
number: 12
slug: why-a-lookup-loses-rows
icon: arrow-up-right
permalink: "/fr/datasets/why-a-lookup-loses-rows/"
video: y75FIZalPHU
start: 423.3
end: 659.8
moments:
- at: 423
  label: Des comptes qui veulent leurs affaires
- at: 473
  label: Le résultat attendu
- at: 517
  label: Ce que renvoie le lookup
- at: 570
  label: La règle à suivre
- at: 615
  label: D'autres solutions
questions:
- q: Vous faites un lookup de Account vers Opportunity et le montant total est trop bas. Pourquoi ?
  a: Le lookup ne rapporte qu'une opportunité par compte et laisse les autres. Partez de Opportunity, ou groupez les opportunités par compte avant de joindre.
- q: Comment afficher le montant total des opportunités sur un jeu de comptes ?
  a: 'Dans une recette, agrégez d''abord les opportunités par AccountId. Le résultat a une ligne par compte : un lookup depuis Account trouve une seule correspondance.'
---
Supposons que vous ayez une liste de comptes et qu'on veuille leurs opportunités à côté. Un lookup du compte vers l'opportunité semble bon et tourne sans erreur. Le résultat est faux.

Un lookup renvoie un seul enregistrement correspondant. Un compte à une opportunité, parfait. Un à trois en reçoit une, et les deux autres disparaissent sans message. Un compte sans aucune reste dans la liste avec des champs vides.

Suivez donc cette règle : faites le lookup de l'objet détaillé vers son parent. Opportunité vers compte marche, car il n'y a qu'un compte à trouver. Compte vers opportunité, non.

Si vous avez besoin de l'autre sens, vous avez des choix :

- Agrégez les opportunités par compte, puis cherchez les totaux.
- Utilisez un lookup multivaleur quand il faut une liste de valeurs.
- Gardez deux jeux et reliez-les sur le tableau de bord, ou mêlez-les dans une requête SAQL.

Comparez le total avant et après un lookup. Ce seul contrôle détecte l'erreur.
