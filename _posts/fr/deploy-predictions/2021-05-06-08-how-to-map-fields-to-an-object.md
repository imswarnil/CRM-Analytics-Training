---
title: Déployer un modèle sur un objet et associer ses champs
nav: Objet et champs
description: Démarrez le déploiement, choisissez l'objet et reliez chaque colonne du modèle à un champ. Une valeur absente se lit dans un autre jeu.
lang: fr
section: deploy-predictions
number: 8
slug: how-to-map-fields-to-an-object
icon: cable
permalink: "/fr/deploy-predictions/how-to-map-fields-to-an-object/"
video: yS1hQtdjGr4
start: 1544.3
end: 1702.3
moments:
- at: 1544
  label: Nommer la nouvelle prédiction
- at: 1595
  label: Associer colonnes et champs
- at: 1621
  label: Une valeur absente de l'objet
- at: 1659
  label: Ce qui manque au moment du calcul
- at: 1672
  label: La lire dans un second jeu
- at: 1696
  label: Exemples en vente et service
questions:
- q: Le modèle utilise le nombre de cases ouverts, champ absent de l'opportunité. Comment noter quand même ?
  a: Gardez un petit jeu avec le nombre de cases par compte et reliez-le lors de l'association des champs par une clé commune. Ou stockez ce nombre dans un champ de l'objet.
- q: Pourquoi l'association des champs se remplit-elle parfois seule ?
  a: 'Les noms des colonnes du modèle correspondent à ceux des champs de l''objet. Vérifiez quand même chaque paire : un nom proche peut cacher d''autres données.'
links:
- title: 'Trailhead : déployer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/deploy-a-model
---
Cliquez sur **Deploy Model** et suivez l'assistant.

1. **Nommez la prédiction.** Vous la choisirez plus tard dans une liste : un nom clair.
2. **Choisissez l'objet.** Ici Daily Sales. Il y a aussi une option sans objet, pour les jeux et l'API.
3. **Associez les champs.** Chaque colonne du modèle demande un champ de l'objet. Si les noms correspondent, l'assistant le fait pour vous.

L'étape 3 peut réserver une surprise. Supposons un entraînement avec la température de chaque jour, tirée d'un fichier météo. L'objet Daily Sales n'a pas de température. Au calcul d'un nouvel enregistrement, le modèle n'a rien pour cette colonne, et le résultat est moins bon.

La solution est un second jeu avec les valeurs manquantes. Vous indiquez à l'assistant quel champ relie les deux, par exemple un ID commun, et il y lit la température. Actualisez souvent ce jeu.

Cas typiques : le nombre d'activités d'une opportunité, ou le nombre de cases d'un client.
