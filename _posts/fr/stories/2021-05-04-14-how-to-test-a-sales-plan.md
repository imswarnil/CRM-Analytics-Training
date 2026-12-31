---
title: Tester un plan de vente sur la page Predictions
nav: Tester un plan
description: Saisissez ville, mois et produit sur la page Predictions, marquez la remise comme modifiable et comparez les options suggérées.
lang: fr
section: stories
number: 14
slug: how-to-test-a-sales-plan
icon: wand-sparkles
permalink: "/fr/stories/how-to-test-a-sales-plan/"
video: N1Z7GYS16Ug
start: 895.3
end: 1050.8
moments:
- at: 895
  label: Le what-if dans le modèle
- at: 942
  label: Boston, mai, maillots
- at: 958
  label: Marquer la remise modifiable
- at: 970
  label: Trois remises au choix
- at: 1010
  label: 811 face aux moyennes habituelles
- at: 1027
  label: Les raisons du chiffre
questions:
- q: Pourquoi une prédiction n'affiche-t-elle parfois aucune amélioration suggérée ?
  a: Les champs marqués modifiables ont déjà leur meilleure valeur, ou aucune autre ne monte assez le résultat. Il se peut aussi qu'aucun champ ne soit marqué.
- q: Comment présenter un modèle au métier avec la page Predictions ?
  a: Saisissez deux ou trois cas bien connus et comparez à leur expérience. Si une raison leur semble fausse, vérifiez les données avant de déployer.
---
Pas besoin de déployer un modèle pour l'essayer. La page Predictions marche comme la carte que verront les utilisateurs, mais dans le modèle.

1. Choisissez les valeurs connues. Dans l'exemple : Boston, mai, maillots, sans promotion.
2. Marquez la remise comme valeur modifiable.
3. Lisez la prédiction : 811 pièces.
4. Regardez les suggestions. Une remise de 5 %, 10 % ou 20 % augmenterait le chiffre, chaque option montrant de combien.

Choisissez 10 % et la prédiction monte. Plus de suggestions, car rien de mieux ne reste pour ce champ.

811, est-ce beaucoup ? Comparez aux moyennes connues : 335 pour toutes les lignes, environ 800 pour Boston. C'est donc un résultat normal pour une ville forte.

La page liste aussi les principales raisons de chaque prédiction. Une bonne façon de montrer l'idée à un manager avant que rien n'apparaisse dans Salesforce. Les options sont des estimations tirées de ventes passées, pas une promesse.
