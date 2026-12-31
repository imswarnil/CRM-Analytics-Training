---
title: 'Du jeu à la prédiction : les éléments dans l''ordre'
nav: Des jeux aux prédictions
description: 'Jeux, recettes, stories, modèles et prédictions : le rôle de chacun, comment ils se relient et où utiliser la prédiction finie.'
lang: fr
section: einstein-discovery
number: 13
slug: from-dataset-to-prediction
icon: workflow
permalink: "/fr/einstein-discovery/from-dataset-to-prediction/"
video: 8j8znCSR_SU
start: 1576.6
end: 1789.7
moments:
- at: 1576
  label: Les éléments déjà connus
- at: 1621
  label: Explorer les données d'abord
- at: 1639
  label: Une story a un modèle derrière
- at: 1658
  label: Plusieurs stories sur un jeu
- at: 1679
  label: Déployer sous une prédiction
- at: 1743
  label: Noter un jeu entier
questions:
- q: Une prédiction peut-elle utiliser plus d'un modèle ?
  a: Oui. On déploie plusieurs modèles sous la même prédiction avec un filtre chacun, par exemple un par région. Chaque enregistrement est noté par le modèle qui lui correspond.
- q: Qu'envoie et reçoit un système externe qui appelle l'API de prédiction ?
  a: Il envoie l'ID de la prédiction et les valeurs d'entrée. Il reçoit le score et, sur demande, les principales raisons et les améliorations suggérées.
links:
- title: 'Trailhead : déployer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Einstein Discovery utilise les mêmes éléments que le reste de CRM Analytics et en ajoute quelques-uns.

1. **Jeu de données.** Tout commence ici. Une story ne lit pas directement les objets Salesforce.
2. **Recette.** Joint les données et ajoute des champs comme durées et indicateurs.
3. **Lentille.** Regardez les données avant d'aller plus loin. Comment les valeurs sont-elles réparties ?
4. **Story.** Les graphiques et explications que vous lisez. Derrière, un modèle avec des chiffres de qualité.
5. **Prédiction.** La forme déployée que d'autres outils peuvent appeler.

Un jeu peut avoir plusieurs stories. Filtrez-en une sur les premières étapes et une sur les dernières, ou une par région. Réunissez-les sous une prédiction : les utilisateurs voient un seul score.

La prédiction finie peut apparaître sur une page Lightning, répondre aux appels API, ajouter une colonne prédite à un jeu dans une recette, ou fonctionner dans Tableau.

Ne confondez pas la story et la prédiction. Si vous améliorez la story, les utilisateurs ne voient rien tant que vous n'avez pas déployé le nouveau modèle.
