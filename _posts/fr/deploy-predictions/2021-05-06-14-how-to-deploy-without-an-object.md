---
title: Déployer une prédiction sans objet Salesforce
nav: Déployer sans objet
description: 'Pour noter un jeu ou appeler par API, redéployez le même modèle sans objet. L''assistant est plus court : ni champs ni état final.'
lang: fr
section: deploy-predictions
number: 14
slug: how-to-deploy-without-an-object
icon: package
permalink: "/fr/deploy-predictions/how-to-deploy-without-an-object/"
video: rrJG90wzjqw
start: 134.7
end: 319.1
moments:
- at: 134
  label: Noter un jeu de données
- at: 168
  label: Tester le modèle discrètement
- at: 182
  label: Les meilleures affaires sur un tableau
- at: 209
  label: Il faut une seconde prédiction
- at: 253
  label: Redéployer le même modèle
- at: 284
  label: Choisir aucun objet Salesforce
questions:
- q: Un commercial veut voir d'abord les affaires les plus prometteuses. La carte suffit-elle ?
  a: Non, car elle montre une affaire à la fois. Notez toutes les affaires ouvertes, montrez-les triées dans une liste ou un tableau de bord, puis la carte pour le détail.
- q: Le même modèle peut-il être derrière deux prédictions ?
  a: Oui. Vous le déployez une fois pour un objet et une fois sans. En améliorant le modèle, mettez à jour les deux, sinon les réponses diffèrent.
---
Une carte convient à un enregistrement. Un commercial avec 80 affaires ouvertes veut une liste avec les meilleures chances en tête. Pour cela, ajoutez la prédiction à un jeu et construisez un tableau de bord dessus.

Cela aide aussi à tester. Calculez chaque jour, ne le dites à personne, et voyez à quel point le modèle approche les vrais résultats.

La prédiction de la dernière vidéo appartient à l'objet Daily Sales. Pour un jeu, déployez le même modèle une seconde fois :

1. Ouvrez le modèle et cliquez sur **Deploy Model**.
2. Créez une nouvelle prédiction. Mettez quelque chose comme EXT dans le nom, pour les distinguer.
3. Choisissez de déployer sans connexion à un objet Salesforce.
4. Fixez les segments si vous avez plusieurs modèles, et les champs modifiables.
5. Déployez.

Il n'y a ni association de champs, ni champ de prédiction, ni état final dans cette version. Vous reliez les colonnes plus tard, là où vous l'utilisez. L'API peut aussi s'en servir.
