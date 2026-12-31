---
title: 'Ventes quotidiennes : que doit faire une prédiction ?'
nav: Cas des ventes du jour
description: 'Voyez d''abord le résultat : un responsable de magasin saisit une vente prévue et obtient quantité prédite, raisons et changement pour vendre plus.'
lang: fr
section: stories
number: 2
slug: what-should-a-prediction-do
icon: shopping-cart
permalink: "/fr/stories/what-should-a-prediction-do/"
video: yys0c9zPyj4
start: 184.1
end: 450.1
moments:
- at: 184
  label: L'objet Daily Sales
- at: 212
  label: Ce que dit un enregistrement
- at: 239
  label: Une manager prépare mai
- at: 293
  label: Quantité prédite et raisons
- at: 333
  label: Changer la remise et enregistrer
- at: 396
  label: Le but et la mesure
questions:
- q: Pourquoi concevoir l'écran de l'utilisateur final avant d'entraîner un modèle ?
  a: Il dit quoi prédire, pour quel enregistrement et à quel moment. Il montre aussi les champs vraiment modifiables, qui doivent être dans les données d'entraînement.
- q: Quelle différence entre les enregistrements d'entraînement et ceux que l'on note ?
  a: Ceux d'entraînement sont terminés, le résultat est connu. Ceux notés sont encore ouverts, et le modèle estime le résultat d'après les champs déjà remplis.
links:
- title: 'Trailhead : faire connaissance avec Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
L'exemple utilise un objet personnalisé, Daily Sales. Chaque enregistrement contient un mois, une ville, un produit, une promotion, une remise et la quantité vendue. Ces ventes sont terminées : le résultat est connu.

Pensez maintenant à une responsable de magasin à Boston qui prépare les chapeaux pour mai. Elle crée un enregistrement sans quantité, car personne ne la connaît. Une carte sur la page montre trois choses :

- la quantité attendue par le modèle
- les principales raisons de ce chiffre
- un changement qui devrait l'augmenter, comme une remise de 5 %

Elle change la remise, enregistre et tient son plan.

Pour y arriver, il faut un but clair. Ici vendre plus de pièces : la mesure est la quantité quotidienne, à maximiser. Argent et profit sont volontairement laissés de côté.

Écrivez cela avant de toucher aux données. Beaucoup de projets échouent parce que l'équipe entraîne d'abord un modèle et demande ensuite qui l'utilisera.
