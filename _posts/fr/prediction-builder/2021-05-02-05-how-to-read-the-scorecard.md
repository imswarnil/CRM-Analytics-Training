---
title: Construire une prédiction et lire son scorecard
description: 'Nommez le champ qui stocke le score, construisez la prédiction et vérifiez le scorecard : sa qualité et les champs qui influencent le plus le résultat.'
lang: fr
section: prediction-builder
number: 5
slug: how-to-read-the-scorecard
nav: Construire et lire
icon: list-checks
permalink: "/fr/prediction-builder/how-to-read-the-scorecard/"
video: xnCiaQRCIX8
start: 489.2
end: 650.8
moments:
- at: 489
  label: Le champ qui stocke le score
- at: 511
  label: Ce que signifie le nombre
- at: 529
  label: Vérifier et construire
- at: 575
  label: Ouvrir le scorecard
- at: 612
  label: Les champs qui comptent le plus
questions:
- q: Que signifie un score de 80 sur une prédiction oui ou non ?
  a: 'Le modèle voit 80 % de chances que la réponse soit oui. C''est une probabilité, pas une promesse : certains enregistrements au score élevé finiront tout de même en non.'
- q: La qualité de la prédiction est proche de 100. Est-ce bon ?
  a: Méfiez-vous. Cela signifie souvent qu'un champ donne la réponse. Regardez les prédicteurs les plus forts et retirez ceux qui reçoivent leur valeur après le résultat.
---
La dernière étape de la configuration demande un libellé de champ. Einstein crée un nouveau champ personnalisé sur l'objet et y écrit le score. Pour une question oui ou non, le score est un nombre de 0 à 100 : la probabilité que la réponse soit oui.

Vérifiez la page de synthèse, puis construisez. L'apprentissage prend de quelques minutes à quelques heures selon le volume. Rien n'est encore noté.

Le scorecard répond à deux questions :

1. **Quelle est sa qualité ?** Un cadran montre la qualité attendue. Trop faible, les données n'expliquent pas bien le résultat. Extrêmement haute, un champ donne souvent la réponse.
2. **Qu'a-t-il appris ?** L'onglet des prédicteurs liste les champs les plus influents. Dans l'exemple, les clients ayant déjà payé en retard risquent de recommencer, et le paiement par carte est plus lié au retard que le virement.

Montrez les prédicteurs à quelqu'un qui connaît le métier avant d'activer.
