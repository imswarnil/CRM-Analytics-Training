---
title: Liste de contrôle avant de déployer un modèle
nav: Avant le déploiement
description: Vérifiez d'abord niveau de détail, valeurs extrêmes, champs qui fuient et métriques. Puis rassemblez les réponses que demande l'assistant.
lang: fr
section: deploy-predictions
number: 2
slug: what-to-check-first
icon: clipboard-check
permalink: "/fr/deploy-predictions/what-to-check-first/"
video: yS1hQtdjGr4
start: 221
end: 555
moments:
- at: 235
  label: Les champs préparés dans les données
- at: 309
  label: Ce que représente une ligne
- at: 348
  label: Affaires de taille extrême
- at: 397
  label: Un champ qui donne la réponse
- at: 462
  label: Ce que demande le déploiement
- at: 501
  label: L'état final d'un enregistrement
questions:
- q: Quelles erreurs écarter avant de déployer un modèle ?
  a: Mauvais niveau de détail, champs remplis après le résultat, valeurs extrêmes et métriques non vérifiées. Toutes coûtent moins à corriger avant que les utilisateurs voient un score.
- q: Quelles informations préparer pour le déploiement ?
  a: L'objet, un champ par variable du modèle, les segments éventuels, les champs modifiables par les utilisateurs et la règle qui dit quand un enregistrement est terminé.
---
Le déploiement prend quelques minutes. Les contrôles avant décident si la prédiction vaut quelque chose.

**Les données**

- Une ligne doit être une chose que vous prédisez. Pour le churn, un client ; pour les affaires, une opportunité.
- Regardez les valeurs extrêmes. Si la plupart des affaires vont de 100 000 à 1 million, une affaire à 3 millions est inhabituelle.
- Retirez les champs qui contiennent la réponse, comme un motif de départ.
- Comparez les métriques de vos versions et choisissez-en une.

**Le déploiement**

- Quel objet reçoit la prédiction, ou aucun ?
- Quel champ de cet objet correspond à chaque colonne du modèle ?
- Y a-t-il un modèle, ou un par segment ?
- Voulez-vous stocker le score dans un champ ?
- Quand un enregistrement est-il terminé ? Une opportunité clôturée n'a plus besoin de prédictions.

On oublie facilement la dernière réponse. Elle évite les calculs inutiles et permet de comparer ensuite la prédiction au vrai résultat.

Après cela, surveillez la prédiction dans Model Manager.
