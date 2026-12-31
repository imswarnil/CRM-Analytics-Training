---
title: Lancer un dataflow et corriger un premier échec
nav: Lancer et corriger
description: Suivez le traitement dans Data Manager, corrigez l'erreur du premier lancement quand les objets synchronisés sont vides et planifiez dans l'ordre.
lang: fr
section: datasets
number: 7
slug: how-to-run-a-dataflow
icon: circle-play
permalink: "/fr/datasets/how-to-run-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1442.1
end: 1697.5
moments:
- at: 1442
  label: Suivre le traitement
- at: 1474
  label: Corriger l'erreur du premier lancement
- at: 1589
  label: Trouver le nouveau jeu
- at: 1671
  label: Quel traitement passe d'abord
questions:
- q: Un dataflow échoue parce qu'un objet n'a pas été synchronisé. Que faites-vous ?
  a: Lancez la synchro de cet objet depuis la connexion dans Data Manager, attendez la fin, puis relancez le dataflow.
- q: Dans quel ordre planifier les traitements ?
  a: La synchro d'abord, puis les recettes ou dataflows des jeux de base, puis ceux qui combinent ces jeux.
---
Après la création d'un jeu dans le builder, un traitement de dataflow le construit. Suivez-le dans le moniteur de Data Manager.

**Premier lancement raté ?** Dans une nouvelle org d'entraînement, le dataflow par défaut peut demander des objets jamais synchronisés. Allez à la connexion dans Data Manager, ouvrez son menu et lancez la synchro à la main. (La vidéo appelle cette zone Connect.) Puis relancez le dataflow.

Après le succès, revenez à Analytics Studio, actualisez la page ou cherchez le nom, et le jeu apparaît.

Le dataset builder est un bon début quand le produit est nouveau pour vous. Il montre comment les objets sont liés, et l'objet choisi en premier découle du sujet du jeu de données.

Quand vous planifiez tout cela, pensez dans l'ordre : synchro, jeux de base, puis ce qui repose dessus. Un traitement qui démarre trop tôt travaille avec les lignes de la veille.
