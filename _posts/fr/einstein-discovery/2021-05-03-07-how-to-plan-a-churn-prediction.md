---
title: Planifier une prédiction de churn, pas à pas
nav: 'Exemple : le churn'
description: 'Les six questions appliquées au churn : définir l''indicateur, la fenêtre de temps, le niveau de détail, l''historique et les entrées à éviter.'
lang: fr
section: einstein-discovery
number: 7
slug: how-to-plan-a-churn-prediction
icon: user-minus
permalink: "/fr/einstein-discovery/how-to-plan-a-churn-prediction/"
video: 8j8znCSR_SU
start: 4.4
end: 127.6
moments:
- at: 4
  label: Le problème et l'indicateur
- at: 17
  label: Tout client part un jour
- at: 45
  label: Utiliser une fenêtre de temps
- at: 57
  label: Une ligne par client
- at: 82
  label: Écarter le motif de départ
questions:
- q: Comment définir un indicateur de churn à prédire ?
  a: Liez-le à une période, par exemple « a cessé d'acheter sous 12 mois ». Chaque client est alors jugé selon la même règle.
- q: Qu'est-ce qu'une alerte d'indicateur fort dans Einstein Discovery ?
  a: 'Elle dit qu''une entrée explique presque tout le résultat. Souvent ce champ a été rempli après l''événement : vérifiez-le et retirez-le en général.'
---
Voici les six questions à nouveau, avec de vraies réponses pour un projet de churn.

- **Problème :** nous voulons moins de départs de clients.
- **Variable :** un indicateur vrai quand un client a cessé de travailler avec nous.
- **Point faible :** tôt ou tard, tout le monde s'arrête. Ajoutez une fenêtre, par exemple un, deux ou trois ans, et ne comptez que les départs dans cette fenêtre.
- **Niveau de détail :** chaque ligne est un client.
- **Historique :** choisissez combien d'années charger, en accord avec la fenêtre.
- **Entrées :** des champs connus avant le départ du client.

Le piège est le motif de départ. Il n'a de valeur que pour les clients déjà partis : il donne la réponse. Einstein Discovery le remarque en général et avertit d'un indicateur fort, mais mieux vaut retirer vous-même un tel champ.

Tout cela tient en une courte réunion. Faites-le avant de charger des données, car changer la définition plus tard oblige à reconstruire le jeu.
