---
title: Créer le jeu d'entraînement depuis un objet Salesforce
nav: Construire le jeu
description: 'Transformez un objet synchronisé en jeu d''entraînement avec une courte recette : une entrée, les champs utiles et une sortie. Puis vérifiez.'
lang: fr
section: stories
number: 3
slug: how-to-create-a-training-dataset
icon: database-zap
permalink: "/fr/stories/how-to-create-a-training-dataset/"
video: yys0c9zPyj4
start: 441.9
end: 707.2
moments:
- at: 441
  label: Créer un jeu dans Analytics Studio
- at: 463
  label: Pourquoi une recette
- at: 532
  label: Choisir l'objet synchronisé
- at: 571
  label: Choisir les champs
- at: 583
  label: Où ajouter plus de données
- at: 637
  label: Ajouter la sortie et enregistrer
questions:
- q: Aucune ligne d'un objet Salesforce dans une recette. Que vérifier d'abord ?
  a: Que l'objet est dans la synchro et qu'elle a tourné. Une recette qui utilise un objet connecté lit la copie synchronisée, pas l'objet en direct.
- q: Quand un jeu d'entraînement demande-t-il plusieurs objets ?
  a: Quand les raisons du résultat sont stockées ailleurs. Pour une affaire, il faut parfois le secteur du compte, le propriétaire et le nombre d'activités, joints à l'opportunité.
---
Le CSV suffisait pour un premier test. Cette fois les données viennent d'un objet Salesforce, car la prédiction retournera plus tard sur ce même objet.

1. Lancez la synchro, pour que CRM Analytics ait une copie fraîche de l'objet.
2. Dans Analytics Studio, choisissez **Create**, puis **Dataset**, et démarrez une recette.
3. Sélectionnez Daily Sales parmi les objets connectés et gardez les champs utiles. Un ID ou numéro d'enregistrement n'aide pas un modèle.
4. Ajoutez un nœud de sortie et donnez au jeu un nom clair, par exemple avec le mois.
5. Enregistrez et lancez la recette. Suivez le traitement dans Data Manager jusqu'à la fin.

Cette recette n'a aucune étape entre entrée et sortie, car l'exemple est simple. Dans un vrai projet, le travail est au milieu : joindre comptes et utilisateurs, ou ajouter un indicateur pour les semaines de promotion.

Si l'objet manque ou est vide, vérifiez d'abord la synchro.
