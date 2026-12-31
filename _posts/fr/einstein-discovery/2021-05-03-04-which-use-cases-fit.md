---
title: 'Nombre ou oui/non : quels cas conviennent ?'
nav: Nombre ou oui/non
description: Einstein Discovery prédit un nombre ou l'un de deux résultats. Voyez des exemples par secteur et transformez un problème métier en métrique.
lang: fr
section: einstein-discovery
number: 4
slug: which-use-cases-fit
icon: binary
permalink: "/fr/einstein-discovery/which-use-cases-fit/"
video: R1xLX3gdl0Q
start: 879.3
end: 1149.9
moments:
- at: 879
  label: Deux grands types de résultat
- at: 921
  label: L'outil détecte le type
- at: 975
  label: À quoi ressemble chaque type
- at: 1023
  label: Des questions métier en exemple
- at: 1084
  label: D'un problème à une métrique
- at: 1117
  label: Cas d'usage par secteur
questions:
- q: Quelle régression Einstein Discovery utilise-t-il pour un nombre, et pour un oui ou non ?
  a: La régression linéaire pour un nombre et la régression logistique pour un oui ou non. Il décide selon le type de la colonne résultat.
- q: Einstein Discovery peut-il prédire plus de deux catégories ?
  a: Oui, aujourd'hui. Un modèle multiclasse gère un résultat texte à plus de deux valeurs. En 2021, il se limitait aux nombres et aux résultats à deux valeurs.
- q: Un manager dit « nous perdons de l'argent ». Comment en faire un projet de prédiction ?
  a: Trouvez une métrique mesurable par enregistrement et influençable, comme la remise par affaire ou le délai de clôture. Puis décidez de la maximiser ou la minimiser.
links:
- title: 'Trailhead : faire connaissance avec Einstein Discovery'
  url: https://trailhead.salesforce.com/content/learn/modules/einstein-discovery-basics/get-to-know-einstein-discovery
---
Regardez d'abord ce que vous voulez prédire. Son type décide de la méthode.

**Un nombre.** Combien de chiffre d'affaires apportera cette affaire ? Combien de jours avant sa clôture ? Einstein Discovery utilise ici la régression linéaire.

**L'un de deux résultats.** Ce client partira-t-il ? Ce lead sera-t-il converti ? Ici la régression logistique. Vous ne choisissez pas la méthode ; l'outil examine la colonne résultat et la choisit.

Depuis la vidéo, Salesforce a ajouté un troisième type : un résultat texte à plus de deux valeurs possibles.

Les vrais projets ne commencent pas par une colonne bien nette. Ils commencent par une plainte, comme « nous sommes trop lents » ou « les clients partent ». Votre travail est d'en faire une métrique qui monte ou descend :

1. Écrivez la plainte.
2. Demandez comment le métier mesurerait une amélioration.
3. Vérifiez que cette valeur existe pour chaque enregistrement.

L'erreur habituelle est de garder un but vague.
