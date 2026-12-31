---
title: Supprimer les colonnes en double avec les améliorations
nav: Colonnes en double
description: Deux colonnes identiques coupent un effet en deux. Trouvez-les avec les suggestions d'amélioration, puis décidez vous-même quoi retirer.
lang: fr
section: advanced-models
number: 8
slug: how-to-remove-duplicate-columns
icon: wand-sparkles
permalink: "/fr/advanced-models/how-to-remove-duplicate-columns/"
video: OIrIw3kVJ9c
start: 1010.1
end: 1169.6
moments:
- at: 1010
  label: Deux demi-effets dans une prédiction
- at: 1040
  label: Pourquoi l'exécution fut si longue
- at: 1065
  label: L'exemple Chicago et Illinois
- at: 1089
  label: Ouvrir la liste des améliorations
- at: 1132
  label: Décider quoi retirer
questions:
- q: Les colonnes en double abîment-elles toujours la prédiction ?
  a: 'Peu en général, car les effets partagés s''additionnent. C''est l''explication qui souffre : chaque colonne paraît plus faible et les résultats changent facilement.'
- q: Faut-il accepter toutes les suggestions de l'outil sur vos colonnes ?
  a: Non. Il voit des statistiques, pas votre métier. Retirez les copies exactes, mais réfléchissez avant de retirer une colonne sur laquelle on peut agir ou qui explique autre chose.
links:
- title: 'Trailhead : créer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/create-a-model-edb
---
Demandez une prédiction à la story et regardez les barres. Vertical et VCode montrent chacun à peu près le même petit effet, -0,35 et -0,31. C'est en réalité un effet coupé en deux.

Cela rend les chiffres difficiles à expliquer. Disons que le modèle donne à Chicago +5 et à l'Illinois +5. Si on demande ce que vaut un client de Chicago, la bonne réponse est 10, car Chicago est dans l'Illinois. Lisez un seul chiffre et vous vous trompez de moitié.

Le bouton **Improvements** liste ces problèmes pour vous :

- VCode et vertical sont identiques
- région et responsable de compte sont similaires à 99,9 %
- montant et promotion sont liés, peut-être parce que les promotions vont aux grosses affaires

Aujourd'hui, ce même type de conseil apparaît comme des alertes sur la page du modèle.

C'est toujours vous qui décidez. L'exemple retire VCode, car vertical est plus lisible. Il garde région, montant et promotion, et crée une nouvelle story. Il y a maintenant deux bons candidats, et il faut un moyen équitable de les comparer.
