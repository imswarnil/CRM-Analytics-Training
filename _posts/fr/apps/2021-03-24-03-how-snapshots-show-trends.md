---
title: Instantanés de données pour voir les tendances dans le temps
nav: Instantanés et tendances
description: Salesforce garde surtout l'état actuel d'un enregistrement. Enregistrez une copie datée chaque jour ou semaine pour montrer l'évolution du pipeline.
lang: fr
section: apps
number: 3
slug: how-snapshots-show-trends
icon: camera
permalink: "/fr/apps/how-snapshots-show-trends/"
video: VpHRUao0AF0
start: 311.8
end: 380.2
moments:
- at: 311
  label: Essayer les applications vous-même
- at: 326
  label: Ce que fait un instantané
- at: 340
  label: D'un jeu de données ou d'un objet
questions:
- q: Pourquoi faut-il des instantanés pour suivre les tendances du pipeline ?
  a: L'opportunité ne garde que son montant et son étape actuels. Une copie datée de chaque jour ou semaine permet de comparer, même pour les champs sans suivi d'historique.
- q: Comment créer un instantané sans modèle ?
  a: Une recette qui lit les lignes actuelles, ajoute la date d'exécution, les ajoute aux lignes déjà enregistrées et réécrit dans le même jeu de données. Planifiez-la chaque jour ou chaque semaine.
- q: Quel est le principal risque des instantanés quotidiens ?
  a: La croissance du nombre de lignes. 50 000 affaires ouvertes copiées chaque jour dépassent 18 millions de lignes en un an. Copiez le strict nécessaire, chaque semaine si cela suffit, et purgez les anciennes dates.
---
Demandez à Salesforce le pipeline du mois dernier et vous avez un problème. L'opportunité affiche le montant et l'étape d'aujourd'hui, et la valeur d'hier a presque disparu.

Un instantané (snapshot) résout cela. Vous enregistrez une copie des lignes selon un calendrier, chacune avec sa date. Après quelques semaines, vous pouvez comparer deux dates et tracer une courbe entre elles.

La vidéo montre un modèle prévu pour cela, Snapshot Analytics. Il peut copier un jeu de données existant, ou partir d'un objet Salesforce et inclure les objets liés jusqu'à trois niveaux. Si votre org ne le propose pas, une recette planifiée qui ajoute des lignes à son propre jeu de données fait le même travail.

Commencez tôt. Un instantané ne peut pas retrouver le passé : l'historique commence le jour où vous l'activez.

Gardez-le ensuite petit. Chaque exécution ajoute des lignes : prenez les affaires ouvertes et quelques champs seulement. Et filtrez toujours un graphique sur une date, sinon vous additionnerez la même affaire une fois par copie.
