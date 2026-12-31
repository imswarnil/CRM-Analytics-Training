---
title: 'Transformer des colonnes en lignes : préparer la requête'
description: 'L''an dernier et cette année sont dans deux colonnes : impossible de grouper par année. Construisez-les dans un tableau comparatif pour un SAQL propre.'
lang: fr
section: saql
number: 3
slug: how-to-prepare-columns-for-rows
nav: Deux années, deux colonnes
icon: columns-2
permalink: "/fr/saql/how-to-prepare-columns-for-rows/"
video: jBpda8PQX58
start: 337.1
end: 671.4
moments:
- at: 337
  label: Deux mesures, pas de champ année
- at: 404
  label: La forme voulue
- at: 431
  label: Un exemple dans un tableur
- at: 537
  label: Démarrer dans un tableau comparatif
- at: 591
  label: Filtres et colonne clonée
- at: 639
  label: Nommer les colonnes
questions:
- q: Pourquoi transformer des colonnes en lignes dans une requête ?
  a: Quand chaque période est une colonne, il n'y a pas de champ pour la période. On ne peut ni grouper, ni colorer, ni filtrer par elle tant que les périodes ne sont pas des valeurs d'une colonne.
- q: Pourquoi nommer clairement les colonnes avant d'ouvrir SAQL ?
  a: Les noms deviennent les alias de la requête. Last_Year est bien plus facile à suivre que A ou B quand vous modifiez le texte.
snippets:
- title: Les deux formes
  lang: text
  code: |
    now:   Type       2018   2019
           Customer   5000   10000

    goal:  Type       Year   Amount
           Customer   2018   5000
           Customer   2019   10000
---
Un tableau comparatif peut montrer l'an dernier et cette année côte à côte. Ce sont pourtant deux mesures séparées, et rien dans le tableau ne dit « année ». On ne peut pas mettre l'année sur un axe.

Le but est une autre forme : une colonne pour l'année, une pour le montant, et une ligne par année. Dans un tableur, on parle de transposer ou de dépivoter.

Laissez d'abord le tableau comparatif écrire la base :

1. Créez une requête avec la somme du montant sans regroupement.
2. Passez en tableau comparatif.
3. Ajoutez des filtres de colonne : type de compte, type d'opportunité et date de clôture sur l'année précédente.
4. Clonez la colonne et changez seulement le filtre de date sur l'année en cours.
5. Renommez les colonnes en année dernière et année en cours.

Renommez avant d'ouvrir SAQL. Les noms vont dans la requête, et vous en aurez besoin ensuite. Avec des lettres comme A et B, on prend facilement la mauvaise.
