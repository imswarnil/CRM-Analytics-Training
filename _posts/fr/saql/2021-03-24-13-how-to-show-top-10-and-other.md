---
title: Top 10 plus Other en SAQL avec offset et union
description: Affichez les dix plus gros comptes et le reste en une barre Other. limit pour la première partie, offset pour le reste et union pour les réunir.
lang: fr
section: saql
number: 13
slug: how-to-show-top-10-and-other
nav: Top 10 plus Other
icon: trophy
permalink: "/fr/saql/how-to-show-top-10-and-other/"
video: i0cy9wol9Oo
start: 668.7
end: 944.5
moments:
- at: 668
  label: 'La question : top dix et le reste'
- at: 743
  label: 'Première partie : limit 10'
- at: 768
  label: Charger le jeu une seule fois
- at: 809
  label: 'Seconde partie : offset 10'
- at: 862
  label: Mettre le reste dans Other
- at: 911
  label: Réunir et dessiner
questions:
- q: Dans quel ordre viennent order, offset et limit ?
  a: order d'abord, puis offset, puis limit. Un offset sans tri n'a pas de sens, car les lignes sautées pourraient être n'importe lesquelles.
- q: Pourquoi un graphique Top 10 sans « Other » est-il parfois trompeur ?
  a: On ne voit pas ce qui manque. Dix comptes peuvent être l'essentiel de l'activité ou seulement une petite part.
- q: Que fait group by all ?
  a: 'Il met toutes les lignes dans un seul groupe : les agrégats renvoient une seule ligne pour le total.'
snippets:
- title: Les dix plus gros comptes et Other
  lang: saql
  code: |
    data = load "opportunities";
    top10 = group data by 'Account.Name';
    top10 = foreach top10 generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    top10 = order top10 by 'sum_Amount' desc;
    top10 = limit top10 10;
    rest = group data by 'Account.Name';
    rest = foreach rest generate 'Account.Name' as 'Account', sum('Amount') as 'sum_Amount';
    rest = order rest by 'sum_Amount' desc;
    rest = offset rest 10;
    rest = group rest by all;
    rest = foreach rest generate "Other" as 'Account', sum('sum_Amount') as 'sum_Amount';
    final = union top10, rest;
links:
- title: 'Guide SAQL : offset'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-offset.html
---
Un graphique top dix cache le reste de l'activité. Une barre de plus, « Other », montre la taille de ce reste.

1. Chargez le jeu une fois et donnez à ce flux son propre nom.
2. **Première partie.** Groupez par compte, additionnez le montant, triez du plus grand au plus petit et prenez dix lignes avec `limit`.
3. **Seconde partie.** Même regroupement et même tri, mais sautez les dix premières lignes avec `offset`.
4. Mettez ce qui reste dans un seul groupe et nommez-le « Other ».
5. Réunissez les deux parties avec `union`.

Les deux parties doivent utiliser le même tri. Sinon, un compte peut apparaître dans le top dix et dans « Other », ou dans aucun.

Les noms de champs doivent aussi être les mêmes, sinon `union` ne peut pas les aligner.

Vous pouvez tester l'offset facilement : réglez-le à 9 et le dixième compte apparaît en premier du reste. Remettez 10 et il disparaît.
