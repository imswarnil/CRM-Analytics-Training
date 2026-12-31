---
title: Comment une prédiction arrive sur une page Salesforce
nav: Des données à la page
description: Suivez le chemin du jeu au modèle puis au score sur la page du compte, avec ses raisons et ce que l'utilisateur peut faire pour l'améliorer.
lang: fr
section: einstein-discovery
number: 2
slug: how-a-prediction-reaches-a-record-page
icon: panel-right
permalink: "/fr/einstein-discovery/how-a-prediction-reaches-a-record-page/"
video: R1xLX3gdl0Q
start: 332.2
end: 592.0
moments:
- at: 332
  label: Partie de CRM Analytics
- at: 359
  label: Déployer ou noter un jeu
- at: 389
  label: Mêler données Salesforce et externes
- at: 426
  label: Ce que voit l'utilisateur
- at: 482
  label: Le score et ses causes
- at: 545
  label: Mettre le modèle au travail
questions:
- q: Pourquoi montrer les raisons à côté d'un score ?
  a: Un nombre nu inspire peu confiance et ne dit pas quoi faire. Les raisons et améliorations suggérées disent quoi changer sur cet enregistrement.
- q: Où utiliser un modèle Einstein Discovery déployé ?
  a: Sur les pages d'enregistrement Lightning, dans des recettes qui notent un jeu entier, dans des automatisations comme les flows, dans Tableau et ailleurs par l'API.
links:
- title: 'Trailhead : déployer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Einstein Discovery est une couche de CRM Analytics, pas un système à part. Le chemin est celui-ci :

1. Apporter des données dans un jeu, de Salesforce, d'ailleurs, ou les deux.
2. Les préparer : joindre les sources et ajouter les champs voulus.
3. Construire une story, qui a un modèle derrière.
4. Déployer le modèle en prédiction.
5. Montrer le résultat là où l'on travaille, ou réécrire les scores dans un jeu.

Regardez maintenant du côté de l'utilisateur. Un commercial ouvre un compte. À côté des champs et tableaux de bord, un score, par exemple 77, avec ses principales causes et quelques façons de l'améliorer.

C'est ainsi que se partage le savoir des experts. Un nouveau voit des conseils que seul un collègue expérimenté pouvait donner, et agit sans envoyer un e-mail et attendre.

La partie qui rate le plus est la dernière étape. Un bon modèle qui n'atteint jamais une page, une liste ou un processus ne change rien : prévoyez où apparaîtra le score avant de commencer.
