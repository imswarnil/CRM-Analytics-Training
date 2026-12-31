---
title: Changer AND en OR dans un filtre SAQL
description: Les filtres ajoutés dans le concepteur doivent tous être vrais. En SAQL, mettez deux conditions entre parenthèses, écrivez or et revenez au graphique.
lang: fr
section: saql
number: 4
slug: how-to-filter-with-or
nav: Filtrer avec OR
icon: split
permalink: "/fr/saql/how-to-filter-with-or/"
video: jBpda8PQX58
start: 671.1
end: 775.3
moments:
- at: 671
  label: Les filtres sont liés par and
- at: 694
  label: Ouvrir le mode SAQL
- at: 733
  label: Ajouter parenthèses et or
- at: 761
  label: Revenir au graphique
questions:
- q: Quel est le symbole SAQL pour ou ?
  a: Deux barres verticales. On peut aussi écrire le mot or. Pour et, deux esperluettes ou le mot and.
- q: Pourquoi mettre des parenthèses autour des deux côtés d'un ou ?
  a: Sans elles, une condition liée par and peut n'appartenir qu'à un côté. Les parenthèses garantissent que le filtre de date, par exemple, s'applique aux deux.
snippets:
- title: Clients ou nouvelles affaires, cette année
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by date('CloseDate_Year', 'CloseDate_Month', 'CloseDate_Day') in ["current year".."current year"];
    q = filter q by ('Account.Type' == "Customer" || 'Type' == "New Business");
    q = group q by all;
    q = foreach q generate sum('Amount') as 'sum_Amount';
---
Dans le concepteur, tous les filtres d'une requête sont combinés par « et ». Un utilisateur peut demander autre chose : les comptes clients, **ou** les affaires de nouvelle clientèle.

C'est l'un des plus petits changements SAQL utiles :

1. Construisez le graphique avec tous ses filtres en cliquant.
2. Passez en mode SAQL.
3. Trouvez la ligne du filtre. Mettez les deux conditions entre parenthèses.
4. Changez le mot entre elles en `or`, ou utilisez `||`.
5. Exécutez la requête et revenez au graphique.

Si la requête a deux colonnes avec leurs filtres, changez les deux. Si vous en oubliez une, les colonnes comptent des choses différentes et personne ne le voit.

Gardez le filtre de date hors des parenthèses. Il doit être vrai dans tous les cas.

Si les deux conditions portent sur le même champ, rien de tout cela n'est nécessaire. Un filtre normal à plusieurs valeurs veut déjà dire « l'une d'elles ».
