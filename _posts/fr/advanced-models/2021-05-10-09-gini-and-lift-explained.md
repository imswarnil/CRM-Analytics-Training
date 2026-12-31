---
title: Taux de capture cumulé, lift et Gini expliqués
nav: Gini et lift
description: 'Lisez le graphique de capture cumulée : combien de gains dans vos meilleurs scores, comment calculer le lift et ce que compare le coefficient de Gini.'
lang: fr
section: advanced-models
number: 9
slug: gini-and-lift-explained
icon: chart-spline
permalink: "/fr/advanced-models/gini-and-lift-explained/"
video: 1vYfxiqKStU
start: 4.7
end: 122.4
moments:
- at: 4
  label: Ouvrir les métriques du modèle
- at: 26
  label: Lire le graphique de capture
- at: 40
  label: Du taux de capture au lift
- at: 66
  label: 80 % des gains avec 60 % des affaires
- at: 92
  label: Le coefficient de Gini
questions:
- q: Les 10 % de leads les mieux notés contiennent 25 % des gains. Quel est le lift ?
  a: 2,5, soit 25 % divisé par 10 %. Un lead de ce groupe a 2,5 fois plus de chances de gagner qu'un lead pris au hasard.
- q: Que signifie un coefficient de Gini de 0 ?
  a: Le modèle ne classe pas mieux que le hasard. Une valeur de 1 est un classement parfait, ce qui avec de vraies données signifie souvent qu'une colonne donne la réponse.
snippets:
- title: Lift et taux de capture
  lang: text
  code: |
    capture rate = wins in the top group / all wins
    lift         = capture rate / share of records in the group

    Example: 0.25 / 0.10 = 2.5
links:
- title: 'Einstein Discovery : mon modèle est-il vraiment bon ?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
- title: 'Trailhead : évaluer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Quand plusieurs stories ont du sens, laissez les chiffres choisir. Ouvrez le menu en haut à droite de la story et choisissez les métriques du modèle.

Le premier graphique est le taux de capture cumulé. Imaginez toutes les affaires triées par score, les meilleures d'abord. Le graphique montre quelle part des vrais gains vous avez trouvée à chaque pas.

- Les 10 % meilleures affaires contiennent 25 % des gains. Divisez 25 par 10 et vous obtenez un **lift** de 2,5.
- Les 60 % meilleures contiennent presque 80 % des gains.

Cette seconde ligne s'explique facilement à un directeur des ventes : ignorez les 40 % d'affaires les plus faibles et vous perdez environ un cinquième des gains.

Le **coefficient de Gini** résume le graphique en un nombre. Il mesure où se situe le modèle entre un ordre aléatoire et un ordre parfait. Un modèle utile est entre 0 et 1, et plus haut est mieux.

Le Gini ne juge que l'ordre des enregistrements. Il ne dit pas à partir de quel score on dit oui. Il faut pour cela un seuil.
