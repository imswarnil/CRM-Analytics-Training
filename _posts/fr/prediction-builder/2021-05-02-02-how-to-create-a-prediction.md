---
title: Créer une prédiction et choisir un segment
description: Lancez une prédiction dans Setup, choisissez l'objet Salesforce et utilisez un segment pour écarter les enregistrements dont la réponse est déjà connue.
lang: fr
section: prediction-builder
number: 2
slug: how-to-create-a-prediction
nav: Créer et segmenter
icon: target
permalink: "/fr/prediction-builder/how-to-create-a-prediction/"
video: xnCiaQRCIX8
start: 125.7
end: 222.8
moments:
- at: 125
  label: Ouvrir Prediction Builder dans Setup
- at: 151
  label: La nommer et choisir l'objet
- at: 174
  label: Pourquoi un segment
- at: 193
  label: Écarter les cas évidents
questions:
- q: Qu'est-ce qu'un segment dans Einstein Prediction Builder ?
  a: Un filtre qui décide quels enregistrements la prédiction concerne. Ceux hors segment ne servent pas à l'apprentissage et n'ont pas de score.
- q: Quand créer deux prédictions pour la même question ?
  a: Quand deux groupes se comportent très différemment, comme nouveaux et anciens clients, et que chacun a assez d'enregistrements pour apprendre.
---
1. Dans Setup, ouvrez Einstein Prediction Builder.
2. Créez une prédiction avec un nom clair. Ici c'est « Will Pay Late ».
3. Choisissez l'objet. Les objets standard et personnalisés marchent, et ici c'est un objet Invoice personnalisé.
4. Décidez s'il vous faut un segment.

Un segment est un filtre sur les enregistrements. Il y a deux bonnes raisons d'en utiliser un.

**Les groupes se comportent différemment.** Des clients de deux États ou pays peuvent payer très différemment. Vous pouvez faire une prédiction par groupe.

**La réponse est évidente.** Certains clients paient automatiquement : ils ne sont jamais en retard. Rien à prédire pour eux. Si vous les gardez, les résultats paraissent meilleurs qu'ils ne sont, car les cas faciles sont toujours justes. Dans l'exemple, seules les factures sans paiement automatique sont incluses.

Ne découpez pas trop fin. Chaque segment a besoin d'assez d'anciens enregistrements : commencez avec le groupe entier sauf raison de le diviser.
