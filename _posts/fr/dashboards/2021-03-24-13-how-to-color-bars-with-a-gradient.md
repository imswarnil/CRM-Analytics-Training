---
title: Dégradé sur un graphique à barres avec mise en forme conditionnelle
nav: Barres en dégradé
description: Créez un graphique du montant par secteur, adaptez-le à un tableau de bord sombre, retirez la légende et colorez les barres en dégradé, du clair au soutenu.
lang: fr
section: dashboards
number: 13
slug: how-to-color-bars-with-a-gradient
icon: palette
permalink: "/fr/dashboards/how-to-color-bars-with-a-gradient/"
video: 947dd51bXE4
start: 565.5
end: 668.0
moments:
- at: 565
  label: Montant par secteur
- at: 592
  label: Ajouter le graphique et sa requête
- at: 626
  label: Thème sombre et sans légende
- at: 646
  label: Colorer les barres en dégradé
questions:
- q: Quand utiliser un dégradé et quand des tranches ?
  a: Un dégradé montre plus ou moins d'une valeur sans la juger. Les tranches sont pour des limites fixes, comme sous ou à l'objectif.
- q: Comment ajouter un graphique sans créer d'abord la requête ?
  a: Faites glisser un widget graphique sur le canevas et cliquez sur le bouton graphique en son centre. Vous y construisez la requête, et elle est reliée au widget.
---
Un dégradé colore chaque barre selon sa valeur. Plus le montant est haut, plus la couleur est forte. Vous ne fixez aucune limite.

1. Faites glisser un widget graphique sur le canevas et cliquez sur le bouton graphique en son centre.
2. Groupez par secteur et prenez la somme du montant. Triez les barres, puis choisissez Done.
3. Donnez un titre au widget, par exemple « Amount by Industry ».
4. Choisissez un thème sombre et un fond sombre, pour que le graphique convienne à un tableau de bord sombre.
5. Masquez la légende. Le titre dit déjà ce que montrent les barres.
6. Ouvrez **Conditional Formatting**, appliquez-la à la somme du montant et choisissez un dégradé, pas des tranches.
7. Enregistrez et vérifiez en aperçu.

Un dégradé dit seulement plus ou moins. Il ne dit pas bon ou mauvais. S'il y a un objectif, utilisez des tranches avec des libellés.
