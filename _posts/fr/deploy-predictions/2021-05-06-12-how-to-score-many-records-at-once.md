---
title: Noter beaucoup d'enregistrements avec Model Manager
nav: Calcul en masse
description: Enregistrer une à une ne marche pas pour des milliers. Trouvez le champ dans Setup, puis laissez Model Manager noter tous les enregistrements ouverts.
lang: fr
section: deploy-predictions
number: 12
slug: how-to-score-many-records-at-once
icon: layers
permalink: "/fr/deploy-predictions/how-to-score-many-records-at-once/"
video: yS1hQtdjGr4
start: 2260.0
end: 2473.2
moments:
- at: 2260
  label: Le nouveau champ dans Object Manager
- at: 2294
  label: Nettoyer les anciens champs
- at: 2357
  label: Ouvrir la prédiction dans Model Manager
- at: 2395
  label: Tout noter ou seulement les ouverts
- at: 2419
  label: Noter une partie avec un filtre
- at: 2456
  label: Utiliser le champ dans les rapports
questions:
- q: Quand faut-il recalculer tous les enregistrements ?
  a: Après le déploiement d'un modèle nouveau ou réentraîné. Sinon les anciens gardent le score de l'ancien modèle, et un rapport mêle les deux.
- q: Peut-on lancer une prédiction sur des enregistrements terminés, et pourquoi ?
  a: Oui, on peut les inclure. Comparer ces scores aux résultats connus montre la qualité du modèle, mais il a pu être entraîné sur ces mêmes enregistrements.
---
Le score est un champ personnalisé normal. Vous le trouvez dans Setup sous Object Manager, dans les champs de Daily Sales. La vidéo évoque une limite de trois champs de ce type par objet : supprimez une prédiction inutilisée avant de retirer son champ. Cherchez la limite actuelle dans Salesforce Help.

Un champ est écrit à l'enregistrement d'une fiche. Pour des milliers de fiches existantes, il faut un traitement de calcul :

1. Ouvrez Model Manager et choisissez la prédiction.
2. Cliquez sur l'option de calcul des données.
3. Choisissez les enregistrements : tous, seulement ceux pas à l'état final, ou une partie filtrée.
4. Lancez le traitement. Il tourne en arrière-plan.

Dans l'exemple, seules les ventes d'une quantité inférieure à 500 sont notées.

À la fin, le champ marche comme un autre. Utilisez-le dans un rapport, ou apportez-le dans un jeu pour comparer prédit et réel. Un utilisateur avec 200 affaires ouvertes peut trier dessus.
