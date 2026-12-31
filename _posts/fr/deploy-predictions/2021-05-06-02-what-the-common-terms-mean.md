---
title: 'Termes d''Einstein Discovery : granularité, binning, fuite et plus'
nav: Termes clés
description: 'Les mots à connaître avant de déployer un modèle : data prep, granularité, binning, valeurs extrêmes, fuite de données, colinéarité et coefficients, simplement.'
lang: fr
section: deploy-predictions
number: 2
slug: what-the-common-terms-mean
icon: book-open
permalink: "/fr/deploy-predictions/what-the-common-terms-mean/"
video: yS1hQtdjGr4
start: 220.9
end: 460.2
moments:
- at: 220
  label: Les champs préparés dans les données
- at: 286
  label: Une story et ses variables
- at: 309
  label: Binning et niveau de détail
- at: 348
  label: Affaires de taille extrême
- at: 397
  label: Un champ qui donne la réponse
- at: 440
  label: Ce que sont les coefficients
questions:
- q: Quelles erreurs faut-il écarter avant de déployer un modèle ?
  a: Mauvais niveau de détail, champs remplis après le résultat, valeurs extrêmes et métriques non vérifiées. Toutes coûtent moins à corriger avant que les utilisateurs voient un score.
- q: Qu'est-ce qu'une fuite de données (data leakage) ?
  a: Un champ contient la réponse, ou n'est rempli que parce que le résultat s'est produit, comme un motif de départ. Le modèle paraît très bon à l'entraînement et échoue sur les enregistrements ouverts.
---
Apprenez ces mots avant de déployer. Ils vous aident aussi à vérifier que le modèle est prêt.

**Data prep.** Vous construisez le jeu avec des dataflows ou des recettes : formules, indicateurs et sources combinées. Cela prend du temps, prévoyez-le.

**Variables.** Le résultat (outcome) est ce que vous maximisez ou minimisez. Les variables d'entrée sont des dates, des nombres et des catégories de texte.

**Binning.** Les nombres sont regroupés en tranches. Vous pouvez changer les tranches.

**Granularité (grain).** Ce que représente une ligne. Pour prédire le churn, une ligne est un client. Pour les affaires, une ligne est une opportunité.

**Valeurs extrêmes (outliers).** Des valeurs inhabituelles, comme une affaire à 3 millions quand la plupart sont bien en dessous de 1 million.

**Fuite de données.** Un champ qui donne la réponse, comme un motif de départ. Retirez-le.

**Coefficients.** L'effet positif ou négatif de chaque valeur sur le résultat.

**Validation K-fold.** Les données sont découpées en quatre parties pour tester le modèle. Regardez les métriques avant de l'accepter.
