---
title: Jointure interne et lignes en double dans une recette
nav: Doublons de jointure
description: Deux opportunités et deux cases sur un compte font quatre lignes. Suivez un petit exemple montrant comment une jointure interne répète les lignes.
lang: fr
section: datasets
number: 14
slug: how-an-inner-join-works
icon: circle-dot
permalink: "/fr/datasets/how-an-inner-join-works/"
video: y75FIZalPHU
start: 868.4
end: 1202.5
moments:
- at: 868
  label: Trois petites tables d'exemple
- at: 934
  label: Comptes et cases
- at: 1006
  label: Jointure interne affaires et cases
- at: 1061
  label: Deux fois deux font quatre
- at: 1131
  label: La ligne unique est perdue
questions:
- q: Que renvoie une jointure interne (inner join) ?
  a: Seulement les lignes dont la clé existe des deux côtés, avec une ligne par paire correspondante. Les lignes sans correspondance sont écartées.
- q: Un compte a 3 opportunités et 4 cases. Combien de lignes donne une jointure interne sur AccountId ?
  a: Douze, car chaque opportunité est associée à chaque case. Le montant de chaque opportunité compte alors quatre fois dans une somme.
---
De petites tables rendent les jointures faciles à suivre. Prenez quatre opportunités : deux sur le compte 1, une sur le 2 et une sans compte. Prenez trois cases : deux sur le compte 1 et un sur le 3.

Faites maintenant une jointure interne des opportunités et des cases sur le compte. Seul le compte 1 est des deux côtés : seuls ses enregistrements restent. Mais le résultat a quatre lignes, pas deux :

- opportunité 1 avec case 1
- opportunité 1 avec case 2
- opportunité 2 avec case 1
- opportunité 2 avec case 2

Chaque opportunité apparaît deux fois, chaque case aussi. Additionnez le montant et vous obtenez le double. Comptez les lignes et vous n'avez ni le nombre d'opportunités ni celui de cases.

La jointure a fait ce qu'elle devait. Elle crée une ligne par paire, et le compte n'est unique d'aucun côté.

Avant de joindre, demandez si la clé se répète des deux côtés. Si oui, attendez-vous à des lignes multipliées.
