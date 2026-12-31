---
title: Évolution d'une période à l'autre (period over period)
description: 'Calculez la variation d''un mois à l''autre dans un tableau comparatif : modifiez une colonne clonée, choisissez Period Over Period et affichez un pourcentage.'
lang: fr
section: compare-tables
number: 2
slug: how-to-show-change-between-periods
nav: Période sur période
icon: percent
permalink: "/fr/compare-tables/how-to-show-change-between-periods/"
video: N9PnO2TVC1o
start: 159.4
end: 310.2
moments:
- at: 159
  label: Modifier la colonne clonée
- at: 171
  label: 'Formules simples : lettres majuscules'
- at: 185
  label: Fonctions de nombres, dates et texte
- at: 223
  label: Les fonctions de fenêtre prêtes
- at: 249
  label: Choisir period over period
- at: 262
  label: Quel format de nombre l'emporte
questions:
- q: Que fait une fonction de fenêtre en SAQL ?
  a: Elle calcule sur les lignes d'un résultat groupé, comme un cumul, un rang ou un écart avec la ligne précédente. Elle utilise la clause over avec une plage de lignes, une partition et un ordre.
- q: Pourquoi la première ligne d'une colonne period over period est-elle vide ?
  a: Il n'y a pas de ligne précédente à comparer, le résultat est donc null. Masquez-la, ou remplacez-la avec coalesce si un zéro est vraiment correct.
- q: Vous changez le format d'un champ du jeu de données mais le tableau l'ignore. Pourquoi ?
  a: Un format défini sur la colonne du tableau comparatif l'emporte sur celui du champ. Changez-le sur la colonne elle-même.
snippets:
- title: Variation d'un mois à l'autre en SAQL
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by ('CloseDate_Year', 'CloseDate_Month');
    q = foreach q generate 'CloseDate_Year' + "~~~" + 'CloseDate_Month' as 'CloseDate_Year~~~CloseDate_Month', sum('Amount') as 'A', ((sum('Amount') - sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month'))) / (sum(sum('Amount')) over ([-1..-1] partition by all order by ('CloseDate_Year', 'CloseDate_Month')))) as 'B';
    q = order q by 'CloseDate_Year~~~CloseDate_Month' asc;
    q = limit q 2000;
- title: Formules de colonne simples
  lang: text
  code: |
    A/B
    A-B
    (A-B)/B
---
Vous avez la somme du montant par mois dans la colonne A et un clone dans la colonne B. Transformez maintenant le clone en variation par rapport au mois précédent.

1. Ouvrez le menu de la colonne clonée et choisissez **Edit this Column**.
2. Donnez-lui un nom.
3. Ouvrez la liste f(x) et choisissez **Period Over Period**.
4. Prenez la mesure, mois sur mois, et la variation en pourcentage.
5. Choisissez un format pourcentage et appliquez.

Le même panneau accepte des formules simples avec les lettres de colonne, comme A/B ou A-B. Les lettres doivent être en majuscules. Il propose aussi des fonctions pour les nombres, les dates et le texte, et d'autres toutes prêtes : cumul, rang dans un groupe, pourcentage d'un groupe et fenêtre glissante.

Le format défini ici l'emporte sur celui enregistré avec le champ du jeu de données : changez-le ici s'il paraît faux.

Le premier mois n'affiche aucune valeur. C'est normal, car aucun mois ne le précède.
