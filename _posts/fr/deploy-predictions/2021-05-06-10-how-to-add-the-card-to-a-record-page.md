---
title: Ajouter la carte Einstein Predictions à une page
nav: Ajouter la carte
description: Placez le composant Einstein Predictions sur une page Lightning, choisissez la bonne prédiction et montrez-la d'abord à un petit groupe de test.
lang: fr
section: deploy-predictions
number: 10
slug: how-to-add-the-card-to-a-record-page
icon: panel-right
permalink: "/fr/deploy-predictions/how-to-add-the-card-to-a-record-page/"
video: yS1hQtdjGr4
start: 1916.8
end: 2110.5
moments:
- at: 1916
  label: Ce que verra l'utilisateur final
- at: 1945
  label: Ouvrir un enregistrement Daily Sales
- at: 1972
  label: Modifier la page
- at: 1997
  label: Trouver le composant
- at: 2010
  label: Choisir la prédiction
- at: 2025
  label: Le score apparaît aussitôt
- at: 2078
  label: La montrer d'abord à quelques-uns
questions:
- q: Vous ajoutez le composant Einstein Predictions mais ne trouvez pas votre prédiction. Que vérifier ?
  a: Elle doit être déployée sur le même objet que la page. Une prédiction sans objet n'y apparaît pas. Vérifiez aussi qu'elle est activée dans Model Manager.
- q: Comment tester une prédiction avec dix utilisateurs avant le déploiement général ?
  a: Réglez la visibilité du composant sur la page Lightning, par exemple avec une permission personnalisée ou un profil. Les autres voient la page sans la carte.
links:
- title: 'Trailhead : prédire et améliorer les résultats'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/predict-and-improve-outcomes
---
La prédiction est déployée, mais les utilisateurs ne la voient pas encore. Un admin l'ajoute à la page.

1. Ouvrez un enregistrement Daily Sales. Si la liste est vide, passez la vue des consultés récemment à tous les enregistrements.
2. Cliquez sur la roue dentée et choisissez **Edit Page**.
3. Faites glisser **Einstein Predictions** sur la page.
4. Dans les propriétés à droite, choisissez la prédiction. Vérifiez le nom, car plusieurs se ressemblent.
5. Enregistrez, et activez la page si Salesforce le demande.

La carte montre aussitôt un score, avec raisons et suggestions. Elle les calcule à l'ouverture de la page. Ce n'est pas le champ stocké, rempli autrement.

Pas sûr que le modèle soit prêt ? Utilisez les réglages de visibilité du composant et montrez-le à quelques personnes. On appelle souvent cela un dark launch. Vous recueillez des retours et surveillez l'exactitude, sans que personne change son travail à cause d'un chiffre auquel vous ne croyez pas encore.
