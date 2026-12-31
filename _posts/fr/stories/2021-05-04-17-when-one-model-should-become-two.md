---
title: 'Graphique des résidus : quand un modèle doit en faire deux'
nav: Un ou deux modèles ?
description: Tracez réel contre prédit. Des points près de la diagonale sont bons. Si les grandes valeurs s'étalent, deux modèles peuvent faire mieux.
lang: fr
section: stories
number: 17
slug: when-one-model-should-become-two
icon: chart-scatter
permalink: "/fr/stories/when-one-model-should-become-two/"
video: N1Z7GYS16Ug
start: 1714.3
end: 1852.2
moments:
- at: 1714
  label: Un graphique de résidus utile
- at: 1731
  label: Points proches de la diagonale
- at: 1752
  label: Les grandes valeurs s'étalent
- at: 1781
  label: Un modèle sous 1 000, un au-dessus
- at: 1795
  label: Les deux sous la même prédiction
questions:
- q: Que veulent dire des points qui s'ouvrent en éventail dans un graphique réel contre prédit ?
  a: Les erreurs grandissent avec la valeur. Acceptable si l'erreur reste la même en pourcentage. Sinon, divisez les données ou ajoutez des colonnes qui expliquent les grands cas.
- q: Sur quels champs segmenter une prédiction ?
  a: Des champs connus au moment du calcul, comme région, gamme ou type d'enregistrement. Un champ rempli à la fin ne peut envoyer un nouvel enregistrement au bon modèle.
---
Mettez la valeur réelle sur un axe et la prédiction sur l'autre. Avec un modèle parfait, tous les points seraient sur une diagonale. En pratique, on veut un nuage étroit autour.

Dans l'exemple, les points des petites ventes restent groupés. Pour les grandes, ils s'étalent beaucoup. Un seul modèle doit décrire deux situations, et il n'en réussit qu'une.

Une réponse possible est de diviser les données :

1. Entraîner un modèle sur les petites ventes, par exemple sous 1 000 pièces.
2. Un autre sur les grandes.
3. Déployer les deux sous la même prédiction, chacun avec son filtre.

Salesforce choisit alors le bon modèle pour chaque enregistrement, et les utilisateurs ne remarquent rien.

Attention au filtre. La vidéo divise par quantité quotidienne pour rester simple, mais pour une vente prévue vous ne connaissez pas encore ce nombre. Dans un vrai projet, prenez une chose connue d'avance, comme la taille ou le type du magasin.
