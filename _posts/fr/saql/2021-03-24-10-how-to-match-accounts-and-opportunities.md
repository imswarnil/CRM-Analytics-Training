---
title: 'Comptes sans opportunités : les associer en SAQL'
description: Quels comptes n'ont aucune opportunité ? Associez comptes et opportunités avec un cogroup left. Les comptes sans partenaire ont une valeur vide.
lang: fr
section: saql
number: 10
slug: how-to-match-accounts-and-opportunities
nav: Associer et voir les trous
icon: unplug
permalink: "/fr/saql/how-to-match-accounts-and-opportunities/"
video: i0cy9wol9Oo
start: 0.8
end: 305.0
moments:
- at: 0
  label: Les questions sur ce qui manque
- at: 40
  label: Recette ou requête ?
- at: 77
  label: Préparer les deux requêtes
- at: 134
  label: Vérifier les noms de jeux et champs
- at: 221
  label: Écrire le cogroup left
- at: 262
  label: Lire les valeurs vides
questions:
- q: Quand trouver les comptes sans opportunités dans une recette et non en SAQL ?
  a: Quand les jeux sont très gros ou que plusieurs tableaux de bord veulent la réponse. La recette calcule une fois, et le tableau de bord filtre seulement un indicateur.
- q: Pourquoi les comptes doivent-ils être à gauche de ce cogroup ?
  a: Un cogroup left garde tous les groupes du premier flux. Ce sont les comptes que vous voulez garder, même sans correspondance.
snippets:
- title: Chaque compte, avec sa correspondance
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = limit q 2000;
links:
- title: 'Guide SAQL : cogroup'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-cogroup.html
---
« Montrez-moi tous les comptes sans opportunités » est une demande courante et difficile, car on demande des enregistrements qui n'existent pas. Un graphique normal sur les opportunités ne peut pas les montrer.

L'idée est d'associer deux listes et de regarder les trous :

1. Placez sur le tableau de bord une requête sur les comptes et une sur les opportunités, toutes deux par nom de compte.
2. En SAQL, chargez les deux jeux.
3. Utilisez `cogroup` avec `left` : chaque compte reste, avec ou sans correspondance.
4. Affichez le nom du compte des deux côtés, et un compte de lignes.

Les comptes avec des affaires ont un nom dans les deux colonnes. Les autres ont un null dans la seconde. Ce sont les comptes que vous cherchez.

Vérifiez les noms avant d'exécuter. `opportunity` et `opportunities` peuvent coexister dans une org, et le champ compte peut s'appeler `Account.Name` ou `AccountId.Name`.

Avec des dizaines de millions de lignes, faites cela dans une recette plutôt qu'à chaque chargement de page.
