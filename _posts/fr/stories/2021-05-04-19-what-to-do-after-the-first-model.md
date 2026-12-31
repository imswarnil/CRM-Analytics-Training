---
title: 'Après le premier modèle : actualiser, code R, vos modèles'
nav: Actualiser et exporter
description: Que se passe-t-il quand le jeu change, comment emporter le code vers R et comment les data scientists apportent leur modèle dans Salesforce.
lang: fr
section: stories
number: 19
slug: what-to-do-after-the-first-model
icon: refresh-cw
permalink: "/fr/stories/what-to-do-after-the-first-model/"
video: N1Z7GYS16Ug
start: 2075.5
end: 2204.0
moments:
- at: 2075
  label: Le jeu de données a changé
- at: 2115
  label: S'entraîner sur des données connues
- at: 2141
  label: Les modèles oui ou non sont plus durs
- at: 2157
  label: Copier le code R
- at: 2170
  label: Apporter son propre modèle
questions:
- q: Peut-on utiliser dans Salesforce un modèle entraîné en Python ?
  a: Oui. Un modèle construit avec un outil pris en charge, comme TensorFlow ou scikit-learn, se charge dans Model Manager et se déploie. Vérifiez d'abord les versions.
- q: Le jeu reçoit de nouvelles lignes chaque jour. Le modèle apprend-il seul ?
  a: Pas du seul fait que le jeu a changé. Il garde son apprentissage jusqu'à un nouvel entraînement, par vous ou par une actualisation planifiée dans Model Manager.
links:
- title: 'Trailhead : déployer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Un modèle est une image des données le jour de l'entraînement. En l'ouvrant une semaine après, un message peut dire que le jeu a changé. Actualisez, et comparez les métriques comme pour toute nouvelle version.

Pour un modèle déployé, on peut aussi planifier des actualisations automatiques dans Model Manager.

Deux options sont utiles si vous travaillez avec des data scientists :

- **Copier le code du modèle.** L'écran de la vidéo offre du code R. Un collègue peut l'exécuter ailleurs et vérifier le résultat.
- **Utiliser leur modèle.** En 2021, c'était une bêta. Aujourd'hui, vous pouvez charger un modèle TensorFlow ou scikit-learn et le déployer comme les vôtres.

La meilleure suite est la pratique. Prenez un jeu de votre travail et passez l'essentiel du temps sur les graphiques qui expliquent pourquoi un groupe fait mieux ou moins bien. Si votre résultat est oui ou non, prévoyez plus de temps, car il faut aussi choisir un seuil.
