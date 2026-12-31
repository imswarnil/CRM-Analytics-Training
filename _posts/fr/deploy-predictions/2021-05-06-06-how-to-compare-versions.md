---
title: Comparer les versions d'un modèle avant de le déployer
nav: Comparer avant déploiement
description: Changez un réglage, relancez et mettez deux versions côte à côte. Regardez R², MAE et les insights modifiés avant de décider quoi déployer.
lang: fr
section: deploy-predictions
number: 6
slug: how-to-compare-versions
icon: git-compare-arrows
permalink: "/fr/deploy-predictions/how-to-compare-versions/"
video: yS1hQtdjGr4
start: 1138.7
end: 1444.0
moments:
- at: 1138
  label: Nouveautés dans la story
- at: 1158
  label: Alertes et corrélations dans les réglages
- at: 1184
  label: Historique des versions
- at: 1197
  label: Choisir l'algorithme ou laisser faire
- at: 1250
  label: 'Test : le modèle sans la ville'
- at: 1313
  label: Deux modèles côte à côte
- at: 1376
  label: Quels insights ont changé
questions:
- q: Deux versions d'un modèle utilisent des lignes différentes. Que garder en tête en les comparant ?
  a: 'Les métriques sont mesurées sur des données différentes : un meilleur chiffre peut signifier des lignes plus faciles. Comparez sur les enregistrements que vous noterez vraiment.'
- q: Comment décider qu'un modèle est prêt à être déployé ?
  a: La qualité suffit pour la décision qu'il aide, les principales raisons ont un sens pour le métier et les derniers changements n'ont rien apporté de réel.
---
Ne déployez pas la première version. Essayez quelques changements et comparez.

Les réglages montrent les alertes : valeurs extrêmes, prédicteur très fort, doublons possibles. Vous pouvez aussi y choisir un autre algorithme, ou laisser l'outil prendre le meilleur. Chaque changement crée une version, et l'historique permet de revenir à une ancienne.

Pour un test, retirez la ville, comme le suggère l'alerte. R² tombe à environ 0,32 : le modèle a beaucoup perdu. La ville doit rester.

Il y a deux façons de comparer :

- **Modèles.** Voir R², MAE et d'autres métriques de deux versions côte à côte. Un R² plus haut et un MAE plus bas sont meilleurs.
- **Insights.** Voir quels graphiques ont changé. Utile après un petit changement, comme retirer les lignes sans promotion.

En changeant les colonnes, vous pouvez aussi recalculer les corrélations sans calcul complet. Cela donne vite une première idée.

Les boutons ont bougé depuis la vidéo, mais le travail est le même : changer, lancer, comparer.
