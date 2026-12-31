---
title: Liste de contrôle avant de déployer un modèle Einstein Discovery
nav: Avant le déploiement
description: 'Ce que demande l''assistant de déploiement : nom, cible, mappage des champs, segments et état final d''un enregistrement. Puis suivez-le dans Model Manager.'
lang: fr
section: deploy-predictions
number: 3
slug: what-to-check-first
icon: clipboard-check
permalink: "/fr/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 459.9
end: 565.0
moments:
- at: 459
  label: Ce que demande le déploiement
- at: 482
  label: Modèles et mappage des champs
- at: 501
  label: L'état final d'un enregistrement
- at: 532
  label: Suivre dans Model Manager
questions:
- q: Quelles informations faut-il avoir prêtes pour le déploiement lui-même ?
  a: L'objet, un champ par variable du modèle, les segments éventuels, les champs modifiables par les utilisateurs et la règle qui dit quand un enregistrement est terminé.
- q: Que peut-on faire dans Model Manager après le déploiement ?
  a: Voir l'utilisation et les statistiques, modifier les modèles d'une prédiction, créer le modèle de suivi de l'exactitude et noter des enregistrements en masse.
---
Le déploiement est la dernière étape, et la plus courte. Rassemblez vos réponses avant d'ouvrir l'assistant, et vérifiez d'abord les données et les métriques du modèle.

- Comment s'appelle la prédiction ?
- Va-t-elle vers un objet Salesforce, ou sert-elle hors d'un objet, dans un dataflow ou par API ?
- Quels modèles utilise-t-elle ?
- Quel champ de l'objet correspond à chaque colonne du modèle ?
- Y a-t-il un modèle, ou un par segment, par exemple un par région ?
- Voulez-vous stocker le score dans un champ ?
- Quand un enregistrement est-il terminé ? Une opportunité clôturée n'a plus besoin de prédictions.

On oublie facilement la dernière réponse. Elle évite les calculs inutiles et permet de comparer ensuite la prédiction au vrai résultat.

Ensuite, vous surveillez la prédiction dans Model Manager. Vous y voyez l'utilisation, modifiez les modèles, vérifiez l'exactitude et notez des enregistrements en masse.
