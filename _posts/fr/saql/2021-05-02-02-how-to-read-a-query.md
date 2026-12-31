---
title: 'Structure d''une requête SAQL : load, group, foreach, limit'
description: 'Lisez une requête SAQL ligne par ligne : charger le jeu, filtrer tôt, grouper, construire les colonnes avec foreach, puis trier, sauter et limiter.'
lang: fr
section: saql
number: 2
slug: how-to-read-a-query
nav: Lire une requête
icon: list-ordered
permalink: "/fr/saql/how-to-read-a-query/"
video: jBpda8PQX58
start: 157.3
end: 337.1
moments:
- at: 157
  label: À quoi sert SAQL
- at: 181
  label: 'load : choisir le jeu'
- at: 211
  label: 'group : de beaucoup de lignes à peu'
- at: 225
  label: 'foreach : une ligne par groupe'
- at: 240
  label: Filtrer avant ou après
- at: 267
  label: 'offset : sauter des lignes'
- at: 311
  label: Où trouver la requête
questions:
- q: Que fait une instruction foreach ?
  a: Elle définit les colonnes du résultat. Pour chaque ligne ou groupe, elle crée les champs listés, avec un nom après as. Cette étape s'appelle la projection.
- q: Quelle différence entre un filtre avant et après foreach ?
  a: Avant foreach, il retire des lignes avant le calcul, ce qui est aussi plus rapide. Après, il retire des lignes finies et peut utiliser des colonnes calculées comme une somme.
- q: Combien de lignes une requête SAQL renvoie-t-elle sans instruction limit ?
  a: Jusqu'à 10 000. Les requêtes du concepteur ont en général une limite de 2 000 dans le texte.
snippets:
- title: Toutes les parties habituelles dans l'ordre
  lang: saql
  code: |
    q = load "opportunities";
    q = filter q by 'Account.Type' == "Customer";
    q = group q by 'Owner.Name';
    q = foreach q generate 'Owner.Name' as 'Owner.Name', sum('Amount') as 'sum_Amount';
    q = filter q by 'sum_Amount' > 1000000;
    q = order q by 'sum_Amount' desc;
    q = limit q 100;
links:
- title: 'Guide SAQL : écrire sa première requête'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-first-query.html
---
Lisez une requête SAQL de haut en bas. Chaque ligne prend un ensemble de lignes, le modifie et lui donne un nom. Ce nom est souvent `q` à chaque ligne, mais ce peut être n'importe lequel.

1. **load** ouvre le jeu de données.
2. **filter** garde les lignes voulues. Faites-le tôt, car moins de lignes accélèrent chaque étape suivante.
3. **group** réunit des lignes, par exemple un groupe par division.
4. **foreach** construit la sortie : une ligne par groupe, avec les colonnes nommées.
5. **order** trie.
6. **offset** saute des lignes. Rarement utile, mais pratique pour « tout après les dix premiers ».
7. **limit** s'arrête après un nombre de lignes.

Un filtre peut aussi venir après `foreach`. Il agit alors sur les résultats finis, par exemple seulement les divisions au-dessus d'un million.

Pour le voir dans votre org, construisez un graphique et passez la lentille en mode SAQL. Changez une chose sur le graphique et voyez quelle ligne a changé.
