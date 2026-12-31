---
title: 'Model Manager : surveiller les prédictions déployées'
nav: Surveiller
description: Model Manager liste chaque prédiction Einstein Discovery déployée, ses modèles actifs, le nombre de scores produits et les alertes sur les données.
lang: fr
section: model-manager
number: 1
slug: how-to-monitor-predictions
icon: activity
permalink: "/fr/model-manager/how-to-monitor-predictions/"
video: CMAFDfxLQLc
start: 3.7
end: 130.2
moments:
- at: 3
  label: Pourquoi surveiller les prédictions
- at: 27
  label: Les prédictions et leurs modèles
- at: 52
  label: Les alertes sur les données
- at: 66
  label: Le modèle de précision
questions:
- q: Quelle différence entre un modèle et une définition de prédiction ?
  a: Un modèle est le résultat entraîné d'une analyse. Une définition de prédiction est le conteneur déployé que Salesforce appelle, et peut contenir plusieurs modèles, chacun pour son segment.
- q: Pourquoi un modèle peut-il se dégrader après la mise en ligne sans qu'on le touche ?
  a: 'L''activité évolue : nouveaux produits, prix ou types de clients absents des données d''entraînement. C''est la dérive (drift), qu''on corrige en réentraînant sur des données récentes.'
links:
- title: 'Trailhead : déployer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
- title: Gérer les modèles Einstein Discovery en conditions réelles
  url: https://www.salesforceblogger.com/2020/05/11/managing-einstein-discovery-models-in-the-wild/
---
Déployer une prédiction n'est pas la fin du travail. Quelqu'un doit vérifier qu'elle répond toujours bien, et Model Manager est fait pour cela. Ouvrez Analytics Studio et regardez en bas du menu de gauche.

La liste montre chaque prédiction déployée et les modèles qu'elle contient. Trois points méritent un coup d'œil régulier :

- **Modèles actifs.** Une prédiction peut utiliser un ou plusieurs modèles.
- **Total des prédictions.** Il compte les exécutions de scoring, pas les enregistrements. Un enregistrement noté trois fois compte trois fois.
- **Alertes.** Elles signalent des colonnes manquantes, ou des valeurs que le modèle n'a jamais vues à l'entraînement.

Beaucoup de problèmes se corrigent ici en modifiant les réglages, sans redéployer.

Vous pouvez aussi créer un tableau de bord de précision à partir d'un modèle d'application. Il compare la prédiction avec ce qui s'est réellement passé, une fois l'enregistrement terminé. Si la précision passe sous votre besoin, revenez aux données et au modèle.
