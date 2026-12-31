---
title: Que se passe-t-il quand des champs manquent ?
nav: Valeurs manquantes
description: Vous obtenez quand même un score sans une valeur, mais moins fiable. Voyez comment utiliser les champs d'un parent et pourquoi tout associer.
lang: fr
section: deploy-predictions
number: 13
slug: what-happens-when-fields-are-missing
icon: unlink
permalink: "/fr/deploy-predictions/what-happens-when-fields-are-missing/"
video: rrJG90wzjqw
start: 27.5
end: 135.0
moments:
- at: 27
  label: Les deux autres façons de l'utiliser
- at: 39
  label: Plusieurs modèles, une prédiction
- at: 55
  label: Utiliser les champs d'un parent
- at: 69
  label: Un score sans toutes les valeurs
- at: 113
  label: Où sont les flèches
questions:
- q: Comment voir qu'une prédiction a été faite sans certains champs ?
  a: Dans la réponse de l'API, les import warnings listent les colonnes manquantes. Sur la prédiction dans Model Manager, des alertes signalent aussi les colonnes non remplies.
- q: Un modèle d'opportunité a besoin du secteur du compte. Copiez-vous le champ sur l'opportunité ?
  a: Non. Dans l'association des champs, on va de l'opportunité à son compte parent et on y choisit le secteur.
---
Vous avez utilisé la prédiction sur une page d'enregistrement. Viennent ensuite les jeux et l'API. Avant, une règle vaut pour les trois : la prédiction ne vaut que ce que valent les valeurs reçues.

Imaginez que vous demandiez à un collègue combien vous vendrez. Vous donnez la ville et le produit, pas le mois ni la remise. Il donnera quand même un nombre, seulement plus faible. Einstein Discovery fait de même. Il ne s'arrête pas avec une erreur, et personne peut ne le remarquer.

Pour l'éviter :

- Associez chaque colonne du modèle à un champ.
- Utilisez les champs d'enregistrements liés. Sur l'écran d'association, une petite flèche à côté d'un champ ouvre l'objet parent. D'une opportunité, on atteint le compte et ses champs.
- Prenez les valeurs absentes de Salesforce dans un jeu en plus.

Si vous avez plusieurs modèles sous une prédiction, vérifiez cela pour chacun. Ils peuvent utiliser des colonnes différentes.
