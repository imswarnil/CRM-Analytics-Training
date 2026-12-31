---
title: Remplacer un binding par deux pages de tableau de bord
description: 'Même effet qu''un regroupement dynamique sans JSON : deux pages, un texte qui paraît sélectionné et un lien vers l''autre. Le type de graphique peut changer.'
lang: fr
section: bindings
number: 17
slug: when-to-use-pages-instead
nav: Utiliser des pages
icon: files
permalink: "/fr/bindings/when-to-use-pages-instead/"
video: gGfPFYeHgh8
start: 845.9
end: 1085.3
moments:
- at: 845
  label: Pourquoi les pages sont plus simples
- at: 880
  label: Construire la première page
- at: 940
  label: Ajouter le premier graphique
- at: 975
  label: Construire la seconde page
- at: 1033
  label: Relier les pages et tester
- at: 1058
  label: Pages ou binding ?
questions:
- q: Citez une chose que les pages font et qu'un binding de groupe ne fait pas pour vous.
  a: Chaque page peut avoir son type de graphique et sa disposition. Avec le binding, vous changez les champs d'un seul graphique.
- q: Quand un binding reste-t-il meilleur que des pages ?
  a: Quand il y a beaucoup de combinaisons de regroupement et de mesure. Il faudrait construire et entretenir une page pour chacune.
---
Deux pages peuvent ressembler à une bascule, et personne n'a à modifier du JSON.

1. Sur la première page, ajoutez un texte « Type » à fond gris, pour qu'il paraisse sélectionné.
2. À côté, ajoutez un widget lien avec le texte « Industry ».
3. Ajoutez un graphique groupé par type de compte.
4. Créez la seconde page à l'inverse : « Industry » est le texte, « Type » le lien, et le graphique est groupé par secteur.
5. Reliez chaque widget lien à l'autre page.

Quand on clique, la page change et cela ressemble à un interrupteur. Chaque page ayant son graphique, l'un peut être un anneau et l'autre des barres.

Le prix est un travail double. Si vous changez une couleur ou un titre, changez-le sur les deux pages.

Pour deux ou trois vues, utilisez des pages. Pour beaucoup de combinaisons de regroupement et de mesure, le binding est plus facile à entretenir, même s'il prend plus de temps à construire.
