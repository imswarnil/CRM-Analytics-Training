---
title: Jointures left, right et full outer comparées
nav: Left, right, full
description: Voyez quels enregistrements restent et lesquels se répètent en jointure left, right et full outer, avec les mêmes quatre affaires et trois cases.
lang: fr
section: datasets
number: 15
slug: left-right-and-full-joins-compared
icon: blend
permalink: "/fr/datasets/left-right-and-full-joins-compared/"
video: y75FIZalPHU
start: 1202.3
end: 1370.1
moments:
- at: 1202
  label: Left join garde le côté gauche
- at: 1248
  label: Les correspondances se répètent
- at: 1278
  label: Right join, vu de l'autre côté
- at: 1310
  label: Full outer join garde tout
- at: 1351
  label: Du travail en plus dans les graphiques
questions:
- q: Quelle différence entre une jointure left et full outer ?
  a: La left garde toutes les lignes de gauche et seulement les correspondantes de droite. La full outer garde aussi les lignes de droite sans correspondance.
- q: Une jointure left peut-elle renvoyer plus de lignes que la table de gauche ?
  a: Oui. Si une clé de gauche correspond à plusieurs lignes de droite, la ligne de gauche est répétée pour chacune.
links:
- title: 'Ateko : guide du débutant sur les jointures dans CRM Analytics'
  url: https://cloudkettle.com/?p=17023
---
Ces trois jointures diffèrent par les enregistrements sans correspondance qu'elles gardent. L'exemple est le même : quatre opportunités, trois cases et seul le compte 1 des deux côtés.

- **Left join** : les quatre opportunités restent. Les deux du compte 1 apparaissent deux fois à cause de leurs deux cases : six lignes. Les deux sans case ont des champs de case vides.
- **Right join** : les trois cases restent. Cela donne cinq lignes : les quatre paires et le case sans opportunité.
- **Full outer join** : rien ne se perd. Sept lignes : les quatre paires, deux opportunités sans case et un case sans opportunité.

Une jointure right est une left avec les entrées inversées. Beaucoup d'équipes n'utilisent que des left, plus faciles à lire.

« Garde tous les enregistrements » ne veut pas dire « garde chacun une fois ». Dans chaque version, les paires du compte 1 se répètent : une somme simple du montant est trop haute. Qui construit le graphique doit le savoir.
