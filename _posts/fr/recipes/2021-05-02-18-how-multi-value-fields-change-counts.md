---
title: 'Champs multivaleurs en recette : les comptes changent'
nav: Champs multivaleurs
description: Une liste à choix multiple peut compter comme un texte ou des valeurs séparées. Voyez la différence et pourquoi la synchro s'en charge.
lang: fr
section: recipes
number: 18
slug: how-multi-value-fields-change-counts
icon: list-checks
permalink: "/fr/recipes/how-multi-value-fields-change-counts/"
video: r3jIhCy0wcw
start: 446.5
end: 556.6
moments:
- at: 446
  label: Deux usages du multivaleur
- at: 471
  label: Trois enregistrements à couleurs
- at: 498
  label: Comptés comme valeurs séparées
- at: 511
  label: Comptés comme un texte
- at: 535
  label: Reconnu par la synchro
questions:
- q: 'Trois enregistrements : Black, Black;White et Black;White;Red. Que montre un compte par couleur en multivaleur ?'
  a: Black 3, White 2 et Red 1. La somme fait six pour trois enregistrements, car chacun compte une fois par valeur qu'il contient.
- q: Peut-on utiliser un champ multivaleur dans une formule de recette ?
  a: Seulement avec les fonctions multivaleurs, comme size pour compter ou array_join pour en faire du texte. La plupart des autres transformations ne les gèrent pas.
---
« Multivaleur » veut dire deux choses dans les recettes.

La première est un **champ** qui contient plusieurs valeurs, comme une liste à sélection multiple. La seconde est un **lookup** qui renvoie plusieurs correspondances. Cette partie parle du champ.

Prenez trois produits : un noir, un noir et blanc, un noir, blanc et rouge.

- Lu en multivaleur, le noir apparaît trois fois, le blanc deux et le rouge une. CRM Analytics sait que ce sont des couleurs séparées.
- Lu en texte simple, on obtient trois groupes d'un enregistrement, car chaque combinaison est une valeur.

Le premier résultat répond à « combien de produits existent en noir ? ». Le second n'aide presque jamais.

Pour une liste à choix multiple d'un objet Salesforce synchronisé, la synchro doit reconnaître le type : rien à régler. Dans un dataflow, on le règle sur le nœud digest.

Dites aux utilisateurs que les barres d'un tel graphique totalisent plus que le nombre d'enregistrements. C'est juste, mais cela surprend d'abord.
