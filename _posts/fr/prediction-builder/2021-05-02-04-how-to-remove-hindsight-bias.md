---
title: Retirer les champs qui biaisent une prédiction
description: Gardez la plupart des champs, mais retirez ceux remplis après le résultat. Un champ de frais de retard rendrait le modèle parfait en apparence et inutile.
lang: fr
section: prediction-builder
number: 4
slug: how-to-remove-hindsight-bias
nav: Champs et biais rétrospectif
icon: scale
permalink: "/fr/prediction-builder/how-to-remove-hindsight-bias/"
video: xnCiaQRCIX8
start: 391.4
end: 488.5
moments:
- at: 391
  label: Tous les champs au départ
- at: 414
  label: Quand retirer un champ
- at: 424
  label: Données personnelles et biais
- at: 441
  label: L'exemple des frais de retard
questions:
- q: Qu'est-ce que le biais rétrospectif dans une prédiction ?
  a: Le modèle utilise un champ rempli seulement après le résultat. Il paraît très précis sur l'ancien mais échoue sur le nouveau, où ce champ est encore vide.
- q: Comment repérer un champ qui donne la réponse ?
  a: 'La qualité est trop belle pour être vraie, ou un champ a bien plus d''impact que les autres. Demandez quand il reçoit sa valeur : avant le résultat ou après.'
- q: Suffit-il de retirer un champ sensible comme l'âge ?
  a: Non. Un autre champ peut le remplacer, comme le code postal pour le revenu ou l'origine. Vérifiez les champs liés et regardez les résultats par groupe.
links:
- title: 'Trailhead : détecter et prévenir les biais des modèles'
  url: https://trailhead.salesforce.com/content/learn/modules/ethical-model-development-in-einstein-discovery-quick-look/use-einstein-discovery-to-detect-and-prevent-bias-in-models
---
Au début, tous les champs de l'objet sont sélectionnés. C'est un bon départ, car on ignore souvent quel champ compte. Ne retirez un champ que si vous avez une raison. Il y en a deux principales.

**Information injuste ou privée.** Retirez les données personnelles et les champs qui pourraient traiter injustement un groupe de personnes.

**Information venue du futur.** Elle est facile à rater. L'objet facture a un champ de frais de retard. Les frais ne sont ajoutés qu'après un retard. Dans les anciens enregistrements, « a des frais de retard » veut donc toujours dire « était en retard ». Le modèle le trouverait aussitôt et paraîtrait presque parfait. Mais une nouvelle facture n'a pas encore de frais : le score ne vaudrait rien.

Pour chaque champ, posez une question : cette valeur est-elle déjà là au moment où je veux la prédiction ? Sinon, retirez-le.

Les exemples courants sont un motif de clôture, une date de paiement, une note d'annulation ou un montant final saisi à la fin.
