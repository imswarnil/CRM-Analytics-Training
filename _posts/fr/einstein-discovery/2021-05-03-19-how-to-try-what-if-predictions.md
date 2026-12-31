---
title: Prédictions what-if, métriques du modèle et alertes
nav: What-if et qualité
description: Testez un passager en what-if, regardez la page des métriques et décidez quoi faire quand l'outil dit que deux champs sont presque identiques.
lang: fr
section: einstein-discovery
number: 19
slug: how-to-try-what-if-predictions
icon: sliders-horizontal
permalink: "/fr/einstein-discovery/how-to-try-what-if-predictions/"
video: ihmdSFf7-6Y
start: 1015.9
end: 1248.0
moments:
- at: 1015
  label: Essayer un passager
- at: 1041
  label: Prédiction et amélioration
- at: 1066
  label: La page des métriques
- at: 1117
  label: Coefficients et seuil
- at: 1173
  label: Classe et tarif se ressemblent
- at: 1224
  label: Tester les deux versions
questions:
- q: Qu'est-ce qu'une analyse what-if dans Einstein Discovery ?
  a: Vous saisissez des valeurs pour un enregistrement imaginaire et voyez le résultat prédit, les raisons et les améliorations. Un moyen rapide de vérifier que le modèle a du sens.
- q: Deux champs d'entrée sont très liés. Comment décider lequel garder ?
  a: Demandez au métier s'ils évoluent vraiment toujours ensemble. Puis construisez un modèle avec chacun et comparez. À résultats proches, gardez le plus facile à expliquer.
links:
- title: 'Trailhead : évaluer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
---
Avant de vous fier au modèle, testez-le de trois façons.

**1. Essayer un cas.** Sur la page des prédictions, saisissez un passager : 28 ans, deuxième classe, aucun proche à bord. Le modèle prévoit sa mort et montre ce qui changerait cela, comme un autre tarif.

**2. Regarder la qualité.** Le résultat étant oui ou non, vous voyez l'AUC, une matrice de confusion et un seuil déplaçable. Un échantillon de lignes montre prédit et réel côte à côte. Décidez avec les métriques sur toutes les données.

**3. Lire les mises à jour recommandées.** Ici l'outil dit que classe et tarif sont presque pareils. Est-ce toujours vrai ? Peut-être des billets de première ont été vendus avec remise. Les données seules ne le disent pas, mais les vendeurs de billets le pourraient.

Si personne ne sait, construisez une version sans l'un des champs et comparez. Ne retirez pas un champ juste parce qu'un message le suggère.
