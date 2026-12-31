---
title: Ajouter des symboles à un tableau avec case en SAQL
description: Utilisez une expression case pour mettre flèches ou emoji près des nombres d'un tableau de valeurs, et coalesce pour gérer les vides avant de comparer.
lang: fr
section: saql
number: 14
slug: how-to-add-symbols-with-case
nav: Symboles dans un tableau
icon: smile
permalink: "/fr/saql/how-to-add-symbols-with-case/"
video: i0cy9wol9Oo
start: 947.9
end: 1092.3
moments:
- at: 947
  label: Un tableau plus facile à parcourir
- at: 996
  label: coalesce et case
- at: 1020
  label: Construire sur un tableau de valeurs
- at: 1048
  label: Le tableau fini
questions:
- q: Dans quelle instruction SAQL peut-on utiliser case ?
  a: Dans foreach. Pas dans filter, group ni order. Créez d'abord le champ avec case, puis utilisez-le dans l'instruction suivante.
- q: Que renvoie case quand aucune condition n'est vraie et qu'il n'y a pas de else ?
  a: Null. Ajoutez un else, pour que chaque ligne ait une valeur.
snippets:
- title: Un libellé de taille avec un symbole
  lang: saql
  code: |
    q = load "opportunities";
    q = foreach q generate 'Name' as 'Name', 'Amount' as 'Amount', (case when coalesce('Amount', 0) >= 100000 then "▲ High" when coalesce('Amount', 0) >= 20000 then "● Medium" else "▼ Low" end) as 'Size';
    q = order q by 'Amount' desc;
    q = limit q 100;
links:
- title: 'Guide SAQL : case'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-operators-casesearch.html
---
Un long tableau de nombres est difficile à parcourir. Un petit symbole à côté du nombre montre tout de suite où regarder.

Pas besoin d'images. SAQL peut écrire n'importe quel caractère en texte, flèches et emoji compris :

1. Créez une requête et passez à un tableau de valeurs avec les champs voulus.
2. Ouvrez le mode SAQL.
3. Ajoutez un champ avec `case`. Chaque `when` teste une condition et `then` donne le symbole.
4. Terminez par `else` et `end`.
5. Exécutez la requête.

Les nombres vides demandent de l'attention. Un null ne se compare pas, la ligne tombe donc dans `else`. Si un montant vide doit compter pour zéro, entourez-le d'abord de `coalesce`.

Ajoutez un mot au symbole, comme « High » ou « Low ». La couleur seule n'aide pas ceux qui ne distinguent pas le rouge du vert, et le texte marche aussi dans un fichier exporté.

Pour de simples couleurs selon un seuil, la mise en forme conditionnelle du widget est plus rapide et sans SAQL.
