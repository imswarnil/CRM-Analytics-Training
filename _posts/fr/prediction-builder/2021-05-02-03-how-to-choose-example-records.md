---
title: Choisir les données dont Einstein apprend
description: Indiquez à Prediction Builder le champ de la réponse et les enregistrements passés à apprendre. Il en faut au moins 400, dont 100 de chaque réponse.
lang: fr
section: prediction-builder
number: 3
slug: how-to-choose-example-records
nav: Choisir les exemples
icon: history
permalink: "/fr/prediction-builder/how-to-choose-example-records/"
video: xnCiaQRCIX8
start: 223.1
end: 390.0
moments:
- at: 223
  label: Le champ qui contient la réponse
- at: 259
  label: Apprendre du passé
- at: 290
  label: Factures anciennes et ouvertes
- at: 331
  label: Vérifier les données
- at: 348
  label: Le nombre minimum d'enregistrements
questions:
- q: Combien d'enregistrements faut-il pour une prédiction oui ou non ?
  a: Au moins 400 enregistrements passés, dont au moins 100 oui et 100 non. Davantage donne en général un meilleur résultat.
- q: Quelle différence entre l'ensemble d'exemples et l'ensemble de prédiction ?
  a: L'ensemble d'exemples contient des enregistrements au résultat connu, dont le modèle apprend. L'ensemble de prédiction contient les ouverts qui recevront un score.
- q: Pourquoi les factures ouvertes doivent-elles rester hors des exemples ?
  a: Leur résultat est inconnu. Une facture impayée compterait comme pas en retard, et le modèle apprendrait quelque chose de faux.
---
Einstein apprend de cas dont vous connaissez déjà la fin. Dites-lui deux choses.

**Quelle est la réponse ?** L'exemple utilise un champ formule vrai quand une facture a été payée en retard. Si vous pouvez mettre la réponse dans un rapport, vous pouvez la prédire. L'outil permet aussi de définir oui et non par des filtres : pas toujours besoin d'un nouveau champ.

**Quels enregistrements sont terminés ?** Une facture au statut Pending n'a pas encore de réponse. Toutes les autres oui. Le filtre « le statut n'est pas Pending » donne les enregistrements dont apprendre. Les factures en attente sont celles qui recevront un score.

Regardez ensuite le vérificateur de données à droite. Il faut au moins :

- 400 enregistrements passés au total
- 100 avec la réponse oui
- 100 avec la réponse non

Il montre aussi combien d'enregistrements ouverts seront notés.

5 000 factures dont seulement 40 en retard ne suffisent pas. Prenez un segment plus large ou une période plus longue.
