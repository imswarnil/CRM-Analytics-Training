---
title: Lister les comptes sans opportunités en SAQL
description: Filtrez la liste associée sur is null, retirez la colonne d'aide et vérifiez. Aujourd'hui, un anti join donne la même liste en moins de lignes.
lang: fr
section: saql
number: 11
slug: how-to-list-accounts-without-opportunities
nav: Garder les trous
icon: filter-x
permalink: "/fr/saql/how-to-list-accounts-without-opportunities/"
video: i0cy9wol9Oo
start: 304.8
end: 528.9
moments:
- at: 304
  label: Filtrer sur is null
- at: 335
  label: Ou filtrer sur un compte à zéro
- at: 364
  label: Retirer la colonne d'aide
- at: 414
  label: La mettre sur le tableau de bord
- at: 444
  label: Comparer avec l'autre liste
questions:
- q: Que fait un anti join en SAQL ?
  a: Il renvoie les lignes du premier flux sans correspondance dans le second. Un semi join est l'inverse et ne renvoie que les lignes avec correspondance.
- q: Pourquoi le filtre sur le nom vide ne peut-il pas venir avant foreach ?
  a: Le null n'apparaît qu'après l'association et la projection des deux flux. Avant cela, la colonne à filtrer n'existe pas.
- q: Comment tester une valeur vide en SAQL ?
  a: Avec is null et is not null. Une comparaison avec == ne marche pas, car null ne se compare pas.
snippets:
- title: La méthode de la vidéo
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = cogroup acc by 'Name' left, opp by 'Account.Name';
    q = foreach q generate acc.'Name' as 'Name', opp.'Account.Name' as 'Opp_Account', count(acc) as 'count';
    q = filter q by 'Opp_Account' is null;
    q = foreach q generate 'Name' as 'Name', 'count' as 'count';
- title: 'Plus court aujourd''hui : un anti join'
  lang: saql
  code: |
    acc = load "accounts";
    opp = load "opportunities";
    q = join acc by ('Id') anti, opp by ('AccountId');
    q = foreach q generate 'Id' as 'Id', 'Name' as 'Name';
    q = limit q 2000;
links:
- title: 'Guide SAQL : semi et anti join'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-statement-join-semi-anti.html
---
La liste associée a un null pour chaque compte sans opportunités. Deux lignes finissent le travail.

1. **Filtrez** les lignes finies avec `is null`. Seuls les comptes sans correspondance restent.
2. **Projetez à nouveau** sans la colonne d'aide. Elle servait au test, mais elle est désormais vide partout.

Vous pourriez aussi compter les opportunités et garder les lignes où ce compte est zéro. Choisissez la version la plus lisible pour vous.

Vérifiez ensuite la réponse. Placez à côté un second graphique avec les comptes qui ont des opportunités. Aucun nom ne doit être dans les deux. Cela prend une minute et détecte un mauvais nom de champ, qui sinon mettrait tous les comptes dans la liste.

SAQL a désormais une voie plus courte, absente de la vidéo : `join` avec `anti`. Elle renvoie les lignes du premier flux sans partenaire dans le second. Utilisez-la sur l'ID d'enregistrement, car deux comptes peuvent porter le même nom.
