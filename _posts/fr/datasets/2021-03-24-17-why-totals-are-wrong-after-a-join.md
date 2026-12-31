---
title: Pourquoi un jeu joint affiche de faux totaux
nav: Faux totaux après jointure
description: Les lignes jointes répètent les montants, une somme simple les double. Voyez l'erreur dans une lentille et retrouvez le bon total.
lang: fr
section: datasets
number: 17
slug: why-totals-are-wrong-after-a-join
icon: copy-x
permalink: "/fr/datasets/why-totals-are-wrong-after-a-join/"
video: y75FIZalPHU
start: 1630.2
end: 1951.4
moments:
- at: 1630
  label: Le plaidoyer pour les lookups
- at: 1717
  label: Frank explore un jeu propre
- at: 1756
  label: Même question, mauvais chiffre
- at: 1793
  label: Les deux jeux côte à côte
- at: 1866
  label: Grouper par affaire, prendre la moyenne
- at: 1905
  label: Un tableau comparatif à la place
questions:
- q: Le chiffre d'affaires du tableau de bord dépasse celui de Salesforce. Cause probable ?
  a: Des lignes répétées après une jointure. Comparez le nombre de lignes au compte unique des ID d'opportunité, puis corrigez dans la recette ou retirez les doublons dans la requête.
- q: Comment additionner correctement un montant quand les lignes se répètent ?
  a: 'Ramenez d''abord à une ligne par opportunité, en prenant la moyenne ou le maximum du montant, puis additionnez. Mieux : utilisez un jeu à une ligne par opportunité.'
snippets:
- title: Compter une seule fois chaque montant
  lang: saql
  code: |
    q = load "Opps_With_Cases";
    q = group q by ('AccountId', 'OppId');
    q = foreach q generate 'AccountId' as 'AccountId', 'OppId' as 'OppId', avg('Amount') as 'Amount';
    q = group q by 'AccountId';
    q = foreach q generate 'AccountId' as 'AccountId', sum('Amount') as 'Amount';
---
Pensez à Frank, un commercial qui explore les données lui-même. Sur un jeu à une ligne par opportunité, il groupe par compte, additionne le montant et lit 1 500 pour le compte 1. C'est juste : 500 plus 1 000.

Donnez-lui le jeu qui joint opportunités et cases, et les mêmes clics affichent 3 000. Chaque opportunité est stockée deux fois car le compte a deux cases. Aucun avertissement, et Frank n'a aucune raison de douter.

Pour réparer dans une lentille, il doit grouper par compte et par opportunité et prendre la moyenne du montant au lieu de la somme. Chaque opportunité est alors juste, mais il lui reste à les additionner. Un tableau comparatif ou du SAQL peut finir le travail. La plupart des utilisateurs n'iront pas si loin.

C'est pourquoi les jeux de base doivent utiliser des lookups. Les questions simples ont alors des réponses simples et justes.

Testez un nouveau jeu comme le ferait Frank : une somme, un groupe, comparés à un rapport Salesforce. S'ils diffèrent, cherchez des lignes répétées.
