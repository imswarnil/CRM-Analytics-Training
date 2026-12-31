---
title: Pourquoi les données d'entraînement ont leur calendrier
nav: Données à part
description: 'Les données d''entraînement changent lentement : ne les reconstruisez pas chaque jour. Créez-les dans un dataflow à part et vérifiez l''équilibre.'
lang: fr
section: deploy-predictions
number: 4
slug: why-training-data-needs-its-own-schedule
icon: calendar-clock
permalink: "/fr/deploy-predictions/why-training-data-needs-its-own-schedule/"
video: yS1hQtdjGr4
start: 580.2
end: 931.5
moments:
- at: 580
  label: Créer une application pour ce travail
- at: 607
  label: Lire l'objet Daily Sales
- at: 632
  label: Un traitement à part, mensuel
- at: 711
  label: Plusieurs objets en vrai projet
- at: 777
  label: Vérifier les lignes et la moyenne
- at: 839
  label: Bonnes villes, faible courrier
- at: 878
  label: Quand oui et non sont déséquilibrés
questions:
- q: Pourquoi séparer le traitement des données d'entraînement des traitements quotidiens ?
  a: 'Il lit beaucoup d''historique qui ne bouge guère : un lancement quotidien gaspille temps et capacité. À part, il tourne chaque mois et ne peut pas retarder les tableaux de bord.'
- q: Comment vérifier vite qu'un jeu de churn est équilibré ?
  a: Groupez les lignes par le champ churn dans une lentille et comptez. Si 95 % sont dans un groupe, prévoyez-le et ne jugez pas le modèle sur la seule exactitude.
---
Vos tableaux de bord veulent des données fraîches chaque jour. Pas un modèle. Sur un million d'anciens enregistrements, un jour de plus ne change presque rien.

Le jeu d'entraînement a donc son propre dataflow et son calendrier. Une fois par mois suffit dans cet exemple. Le dataflow est tout petit : lire l'objet Daily Sales, choisir les champs, enregistrer le jeu dans une application. Un vrai joindrait plusieurs objets, comme opportunités, comptes et produits. Pour un nouveau projet, faites de même dans une recette.

Ouvrez ensuite le jeu et vérifiez :

- **Lignes :** environ 30 000.
- **Quantité moyenne :** 335.
- **Différences :** Boston et San Francisco vendent plus. Les coupons vendent bien mais sont rares. Le courrier est fréquent et vend peu.

Pour un résultat oui ou non, comptez aussi les deux réponses. Avec 95 000 clients restés et 5 000 partis, les données sont déséquilibrées. Le modèle voit peu d'exemples du groupe qui vous intéresse le plus. Une lentille le montre en quelques secondes.
