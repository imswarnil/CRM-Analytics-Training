---
title: Explorer un jeu de données dans une lentille
nav: Explorer un jeu
description: Ouvrez un jeu de données, changez la mesure, groupez et divisez les barres, affichez les trois premiers et filtrez les lignes, sans écrire de code.
lang: fr
section: explore-data
number: 2
slug: how-to-explore-a-dataset
icon: chart-bar
permalink: "/fr/explore-data/how-to-explore-a-dataset/"
video: G3NLtd5A1VM
start: 175.0
end: 335.3
moments:
- at: 175
  label: Ouvrir le jeu de données
- at: 200
  label: Changer la mesure
- at: 230
  label: Grouper et diviser le graphique
- at: 257
  label: Annuler vos étapes
- at: 269
  label: Afficher les trois premiers
- at: 319
  label: Ajouter un filtre
questions:
- q: Comment afficher les 10 premiers comptes par montant dans une lentille ?
  a: Mettez la mesure sur la somme du montant, groupez par nom de compte, triez du plus grand au plus petit, puis fixez la limite de requête à 10.
- q: Quelle différence entre un filtre et une limite de requête ?
  a: 'Un filtre retire des lignes avant le calcul. Une limite ne fait que couper le nombre de lignes affichées : son effet dépend donc du tri.'
snippets:
- title: Les trois premiers comptes par montant
  lang: saql
  code: |
    q = load "Opportunities";
    q = group q by 'AccountId.Name';
    q = foreach q generate 'AccountId.Name' as 'AccountId.Name', sum('Amount') as 'Total';
    q = order q by 'Total' desc;
    q = limit q 3;
---
Sélectionnez un jeu de données dans Analytics Studio : il s'ouvre dans une lentille, avec une barre qui compte toutes les lignes. Si un nouveau jeu manque, actualisez la page.

À partir de là, vous façonnez la question :

- **Mesure** : sélectionnez son nom pour remplacer le nombre de lignes par, par exemple, la somme du montant. Vous pouvez en ajouter une seconde.
- **Groupe** : choisissez un champ pour les barres, comme le type de compte.
- **Trellis** : divisez le graphique en petits graphiques, un par type d'opportunité.
- **Filtre** : gardez certaines lignes, par dimension, date ou mesure.
- **Limite de requête** : n'affichez que les premiers résultats.

Annuler revient d'un pas à la fois : essayez librement.

La limite cause le plus d'erreurs. Elle coupe la liste après le tri. Triez le montant du plus grand au plus petit, et une limite de trois donne les trois meilleurs. Triez dans l'autre sens et vous avez les trois pires. Sans tri, les trois affichés ne veulent rien dire.
