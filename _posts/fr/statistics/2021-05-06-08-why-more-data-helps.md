---
title: 'Théorème central limite : pourquoi plus de données aide'
nav: Théorème central limite
description: Vos données n'ont pas besoin d'une courbe en cloche pour un test. Voyez pourquoi les moyennes d'échantillons en forment une et les grands rassurent.
lang: fr
section: statistics
number: 8
slug: why-more-data-helps
icon: waves
permalink: "/fr/statistics/why-more-data-helps/"
video: HqbInfF2-18
start: 1001.2
end: 1192.2
moments:
- at: 1001
  label: Une erreur courante sur les tests
- at: 1045
  label: Moyennes de nombreux échantillons
- at: 1086
  label: '5 000 échantillons : une cloche'
- at: 1098
  label: Essayer avec deux pics
- at: 1151
  label: Petits et grands échantillons
questions:
- q: Les données doivent-elles suivre une loi normale pour tester une différence de moyennes ?
  a: Non. Avec un échantillon assez grand, la moyenne elle-même est proche de la normale, quelles que soient les données. Les petits échantillons aux valeurs extrêmes demandent plus de soin.
- q: De combien de données en plus faut-il pour diviser par deux l'incertitude d'une moyenne ?
  a: Environ quatre fois plus. L'erreur type diminue avec la racine carrée de la taille de l'échantillon.
---
On apprend souvent que les tests statistiques ne marchent que sur des données en cloche. Les vraies données ont rarement cette forme, et c'est une bonne nouvelle que ce soit faux.

Le théorème central limite porte sur les moyennes. Prenez un échantillon, notez sa moyenne et répétez de nombreuses fois. Ces moyennes forment une courbe en cloche, même quand les données n'en forment pas une.

La vidéo le montre deux fois, avec 5 000 échantillons chaque fois :

1. **Données plates**, où chaque valeur est aussi probable.
2. **Données à deux pics**, comme une enquête où seuls les clients très contents et très fâchés répondent.

Les deux donnent la même cloche. C'est pourquoi une story peut tester la moyenne d'une ville sans vérifier la forme des données. Les échantillons doivent être assez grands, et des valeurs très extrêmes peuvent encore perturber le résultat.

La taille compte aussi d'une autre façon. Avec de petits échantillons, la cloche est large : la vraie moyenne pourrait être presque n'importe où. Avec de plus grands, elle se resserre. D'où l'intérêt de donner à une story le plus de bonnes lignes possible.
