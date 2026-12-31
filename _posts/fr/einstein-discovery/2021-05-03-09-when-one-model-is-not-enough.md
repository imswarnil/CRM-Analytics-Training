---
title: 'Quand un modèle ne suffit pas : affaires et churn'
nav: Quand diviser un modèle
description: Les affaires précoces et tardives ont des données différentes, et le churn a plusieurs sens. Voyez quand construire plusieurs modèles.
lang: fr
section: einstein-discovery
number: 9
slug: when-one-model-is-not-enough
icon: split
permalink: "/fr/einstein-discovery/when-one-model-is-not-enough/"
video: 8j8znCSR_SU
start: 399.3
end: 763.1
moments:
- at: 399
  label: La version simple du score d'affaire
- at: 462
  label: Toutes les affaires ne se valent pas
- at: 508
  label: Trois modèles pour trois phases
- at: 552
  label: Diviser par montant ou type de compte
- at: 618
  label: Que veut dire churn ici ?
- at: 723
  label: L'expert décide
questions:
- q: Pourquoi des modèles séparés pour les opportunités précoces et tardives ?
  a: Les affaires tardives ont des activités, membres d'équipe et remises que les précoces n'ont pas encore. Un seul modèle mêlerait les deux et utiliserait des champs souvent vides.
- q: Quel est le risque de trop diviser les données en modèles ?
  a: Chaque modèle reçoit moins de lignes, et Einstein Discovery demande au moins 400 lignes à résultat connu. Il y a aussi plus de modèles à surveiller et mettre à jour.
---
« Dis-moi si cette affaire se conclura » semble un jeu et un modèle. Regardez de plus près.

Une nouvelle opportunité a peu d'activités et presque pas de remises. Une affaire au milieu du processus peut avoir 20 ou 30 champs remplis de plus. Près de la fin, encore plus. Il peut donc être préférable d'avoir un modèle par groupe d'étapes.

Le churn a un problème semblable. Avant de le prédire, demandez :

- Le client est-il parti complètement, ou a-t-il résilié un produit ?
- Combien de produits résiliés comptent comme churn ?
- Attendons-nous le départ, ou réagissons-nous dès que l'usage baisse ?

Chaque réponse donne une colonne résultat différente, et peut-être un modèle différent.

Un commercial ou un agent de service expérimenté voit ces différences plus vite qu'un outil : faites-le entrer tôt dans le projet. Mais ne divisez pas juste parce que c'est possible. Chaque groupe veut assez de lignes, et chaque modèle de plus est à entretenir.
