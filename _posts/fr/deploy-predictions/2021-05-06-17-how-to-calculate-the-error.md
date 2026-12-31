---
title: Calculer l'erreur de prédiction avec Compare Tables
nav: Tracer l'erreur
description: Soustrayez la prédiction de la valeur réelle dans Compare Tables et tracez l'erreur. Une forme en cône est normale, un nuage large mérite examen.
lang: fr
section: deploy-predictions
number: 17
slug: how-to-calculate-the-error
icon: calculator
permalink: "/fr/deploy-predictions/how-to-calculate-the-error/"
video: rrJG90wzjqw
start: 841.1
end: 962.0
moments:
- at: 841
  label: Ouvrir Compare Tables
- at: 854
  label: 'Ajouter une formule : A moins B'
- at: 884
  label: Masquer la colonne prédite
- at: 896
  label: Lire la ligne zéro
- at: 922
  label: Pourquoi un cône va bien
- at: 952
  label: Les grandes quantités à revoir
questions:
- q: Qu'est-ce qu'un résidu ?
  a: 'La valeur réelle moins la prédite. Un résidu positif : le modèle a visé trop bas ; négatif : trop haut.'
- q: Presque tous les résidus d'une ville sont positifs. Que dit cela ?
  a: 'Le modèle vise toujours trop bas pour cette ville : il rate quelque chose. Cherchez une colonne manquante ou envisagez un modèle à part.'
snippets:
- title: Erreur par enregistrement en SAQL
  lang: saql
  code: |
    q = load "DailySales_Scored";
    q = group q by 'Name';
    q = foreach q generate 'Name' as 'Name',
        avg('Daily_Quantity') as 'Actual',
        avg('Daily_Quantity') - avg('Predicted_Quantity') as 'Error';
    q = order q by 'Error' desc;
    q = limit q 2000;
---
Le premier nuage de points compare deux nombres. Il est plus facile de juger un seul nombre, l'erreur.

1. Dans la lentille, ouvrez **Compare Tables**.
2. Cliquez sur le signe plus et ajoutez une colonne formule.
3. Saisissez A moins B, où A est la moyenne réelle et B la prédite. Appelez-la Error.
4. Masquez la colonne prédite, inutile au graphique.
5. Revenez au nuage de points.

La ligne plate à zéro est maintenant une prédiction parfaite. Les points au-dessus ont vendu plus que prévu, ceux en dessous moins.

Attendez un cône : étroit à gauche, plus large à droite. Une erreur de 20 sur une vente de 200, c'est 10 %. Les mêmes 10 % sur une vente de 400 font 40. Les grosses ventes peuvent donc avoir des erreurs plus grandes en pièces.

Cela devient un problème quand le nuage s'ouvre bien plus vite. Dans l'exemple, c'est le cas des grandes quantités : le modèle demande un tour de plus avant que les utilisateurs s'y fient.
