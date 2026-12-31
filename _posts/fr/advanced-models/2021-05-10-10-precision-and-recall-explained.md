---
title: 'Exactitude, précision et rappel : régler le bon seuil'
nav: Précision et rappel
description: Un score devient oui ou non avec un seuil. Voyez comment exactitude, précision et rappel varient, et lequel convient à votre cas métier.
lang: fr
section: advanced-models
number: 10
slug: precision-and-recall-explained
icon: target
permalink: "/fr/advanced-models/precision-and-recall-explained/"
video: 1vYfxiqKStU
start: 122.6
end: 303.3
moments:
- at: 122
  label: Trois métriques à surveiller
- at: 156
  label: Le seuil transforme le score
- at: 169
  label: La matrice de confusion
- at: 196
  label: 'Précision : ne pas gaspiller'
- at: 261
  label: 'Rappel : ne pas rater un gain'
questions:
- q: Quand la précision compte-t-elle plus que le rappel ?
  a: Quand un faux oui coûte cher, comme un cadeau ou une visite. Quand un oui raté est pire, comme une fraude ou un client sur le départ, vous voulez un rappel élevé.
- q: Que deviennent précision et rappel quand vous montez le seuil ?
  a: Le rappel baisse ou reste stable, car moins d'enregistrements sont marqués oui. La précision monte en général, car seuls les plus sûrs restent.
- q: Pourquoi 95 % d'exactitude peut-elle être un mauvais résultat ?
  a: Si 5 % seulement des clients partent, un modèle qui dit toujours « reste » est exact à 95 % et ne trouve personne. Vérifiez aussi rappel et précision sur le groupe rare.
snippets:
- title: Les formules
  lang: text
  code: |
    TP = predicted yes, was yes    FP = predicted yes, was no
    FN = predicted no,  was yes    TN = predicted no,  was no

    accuracy  = (TP + TN) / (TP + TN + FP + FN)
    precision = TP / (TP + FP)
    recall    = TP / (TP + FN)
    F1        = 2 * precision * recall / (precision + recall)
links:
- title: 'Trailhead : évaluer un modèle'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/evaluate-a-model
- title: 'Einstein Discovery : mon modèle est-il vraiment bon ?'
  url: https://www.salesforceblogger.com/2019/09/17/einstein-discovery-how-do-i-assess-the-quality-of-my-model/
---
Un modèle donne un score entre 0 et 1. Pour agir, il faut un oui ou un non : vous choisissez un seuil. Tout ce qui est au-dessus est un oui.

Une matrice de confusion compte alors quatre cas : vrai oui, vrai non, faux oui et faux non. Trois métriques en découlent.

- **L'exactitude** (accuracy) est la part des réponses justes. Dans l'exemple, un seuil de 0,56 donne environ 74 %.
- **La précision** (precision) demande combien de vos oui étaient justes. Mettez le seuil très haut et presque chaque choix est bon, mais vous ne retenez que cinq affaires. Cela convient à une campagne coûteuse.
- **Le rappel** (recall) demande combien de vrais gains vous avez trouvés. Mettez le seuil bas et vous les attrapez presque tous, tout en écartant les affaires sans espoir.

Aucun réglage n'est le meilleur pour tous. Une équipe commerciale payée à la commission n'acceptera pas une liste de cinq affaires. Demandez ce qui coûte le plus, un faux oui ou un oui raté, avant de choisir.

F1, F2 et F0.5 combinent précision et rappel en un nombre, avec des poids différents.
