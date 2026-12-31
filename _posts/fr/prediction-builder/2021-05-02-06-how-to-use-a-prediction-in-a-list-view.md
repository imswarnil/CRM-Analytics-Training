---
title: Activer une prédiction et l'utiliser dans une vue de liste
description: Activez la prédiction, attendez les scores, puis ajoutez le champ à une vue de liste et triez-la pour contacter d'abord les clients les plus à risque.
lang: fr
section: prediction-builder
number: 6
slug: how-to-use-a-prediction-in-a-list-view
nav: Activer et utiliser
icon: list-ordered
permalink: "/fr/prediction-builder/how-to-use-a-prediction-in-a-list-view/"
video: xnCiaQRCIX8
start: 653.4
end: 754.6
moments:
- at: 653
  label: Activer la prédiction
- at: 675
  label: Attendre les premiers scores
- at: 697
  label: Ajouter le score à une vue de liste
- at: 711
  label: Trier et choisir qui appeler
questions:
- q: Où utiliser le champ de prédiction après l'activation ?
  a: 'Presque partout où marche un champ personnalisé : vues de liste, rapports, mises en page et flows. Par exemple, un flow peut créer une tâche quand le score dépasse 80.'
- q: Comment vérifier qu'une prédiction marche dans la réalité ?
  a: Attendez que les enregistrements notés soient terminés, puis comparez. Dans un rapport, groupez-les par tranche de score et voyez si les scores élevés ont eu plus de oui.
- q: Vous avez activé une prédiction mais le champ est vide. Que vérifier ?
  a: Laissez d'abord du temps, le scoring peut prendre une heure. Puis vérifiez que l'enregistrement est dans le segment et hors des exemples, et que vous avez accès au champ.
---
Quand le scorecard semble correct, retournez dans Prediction Builder et activez la prédiction. Einstein commence alors à remplir le champ sur vos enregistrements ouverts. Le premier passage peut durer une heure : un champ vide juste après l'activation est normal.

Placez ensuite le score là où les gens travaillent déjà :

1. Créez une vue de liste des factures en attente.
2. Ajoutez le champ de prédiction en colonne.
3. Triez-la du plus haut au plus bas.

Les clients les plus susceptibles de payer en retard sont maintenant en tête, et l'équipe comptable sait qui contacter d'abord.

Quelques points à convenir avec l'équipe :

- Quel score est assez haut pour agir.
- Quelle est l'action, comme un rappel aimable ou un appel.
- Qui regarde la liste, et à quelle fréquence.

Dites-leur que ce nombre est une probabilité. Un client au score élevé peut tout de même payer à temps. Après quelques semaines, comparez les scores avec la réalité.
