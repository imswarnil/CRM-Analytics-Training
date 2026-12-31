---
title: 'Régression par morceaux : comment le modèle suit les courbes'
nav: Régression par morceaux
description: Les données métier sont rarement une droite. Voyez comment couper une colonne en dix groupes suit une courbe, et pourquoi relire chaque story.
lang: fr
section: statistics
number: 16
slug: what-is-piecewise-regression
icon: spline
permalink: "/fr/statistics/what-is-piecewise-regression/"
video: o2_2j4X1KQI
start: 1020.4
end: 1238.5
moments:
- at: 1020
  label: Tout n'est pas une droite
- at: 1051
  label: De près, cela paraît plat
- at: 1078
  label: Température et électricité
- at: 1118
  label: Une droite rate la courbe
- at: 1130
  label: Deux parties, puis dix groupes
- at: 1186
  label: Pourquoi relire la story
questions:
- q: Comment un modèle linéaire peut-il décrire une courbe ?
  a: Coupez l'entrée en intervalles et donnez à chacun son effet. De nombreux petits paliers ou segments réunis suivent la courbe de près.
- q: Pourquoi faire relire un modèle aux bonnes métriques par une personne ?
  a: Il a peut-être appris quelque chose d'involontaire, comme une colonne remplie après le résultat. Les métriques ne le montrent pas, quelqu'un qui connaît le processus, si.
---
Un modèle linéaire paraît trop simple pour la vie réelle. L'astuce est de travailler par morceaux. Debout dans un champ, le sol paraît plat. Coupez une courbe en petites parties et chacune est presque droite.

L'exemple est la consommation électrique selon la température dans une maison de Chicago. Le RMSE est l'erreur typique, plus bas est donc mieux :

- toujours deviner la moyenne : 8,8
- une seule droite : 7,45
- deux parties, coupées à 50 degrés, quand la climatisation démarre : 5,37
- dix groupes, comme le fait Einstein Discovery : 5,40

La version en deux parties demandait quelqu'un qui connaît la maison. Les dix groupes s'en approchent sans aucune connaissance.

Alors pourquoi lire la story vous-même ? L'outil connaît les maths, et vous connaissez le métier. Si un insight paraît étrange, il y a trois options : ajouter des données qui l'expliquent, retirer la colonne qui le cause, ou admettre que votre idée était fausse. Vérifiez, changez et relancez avant d'en tirer une décision.
