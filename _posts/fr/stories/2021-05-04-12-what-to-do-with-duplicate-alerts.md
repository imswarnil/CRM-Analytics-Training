---
title: 'Alertes de prédicteur fort et de doublons : que faire'
nav: Prédicteur et doublons
description: 'Deux alertes demandent une décision : une colonne qui prédit trop bien et deux colonnes qui disent pareil. Comment vérifier et agir.'
lang: fr
section: stories
number: 12
slug: what-to-do-with-duplicate-alerts
icon: copy
permalink: "/fr/stories/what-to-do-with-duplicate-alerts/"
video: N1Z7GYS16Ug
start: 492.3
end: 716.6
moments:
- at: 492
  label: Une colonne qui en sait trop
- at: 512
  label: 'Exemple : le motif de départ'
- at: 525
  label: 35 % pour la ville, pas un problème
- at: 582
  label: Marquer les colonnes sensibles
- at: 609
  label: Promotion et remise vont ensemble
- at: 689
  label: Garder une ou les deux ?
questions:
- q: Une alerte de prédicteur fort affiche 99 % pour une colonne. Que soupçonner ?
  a: 'Une fuite de données. La colonne est sans doute remplie après le résultat ou calculée à partir de lui : elle sera vide quand vous voudrez une vraie prédiction.'
- q: Comment deux colonnes deviennent-elles des doublons en entreprise ?
  a: Souvent par une règle, par exemple chaque coupon a une remise de 10 %. Ce peut être aussi un code et son nom, ou une valeur calculée d'une autre colonne.
---
**Prédicteur le plus fort.** Cette alerte dit qu'une seule colonne en dit beaucoup sur le résultat. Pensez à un modèle de churn avec le motif de départ. Ce motif n'existe que pour les clients partis : la colonne donne la réponse et doit partir.

Ici l'alerte porte sur la ville, à 35 %. La ville est connue avant la vente, et 35 % n'est pas une quasi-certitude. Pas de fuite. Retirez-la en test si vous voulez et comparez les deux versions.

**Doublons.** Cette alerte dit que promotion et remise se comportent pareil. Peut-être chaque coupon s'accompagne de 10 % de remise. Le modèle ne peut alors dire laquelle fait la différence.

Demandez au métier s'il y a une règle :

- **Oui, toujours la même paire.** Gardez une colonne.
- **Non, c'est un hasard.** Gardez les deux et comparez la qualité avec et sans.

Une alerte est une question, pas un ordre. L'outil voit des nombres qui bougent ensemble, mais ne sait pas pourquoi.
