---
title: Ajouter un filtre global à un tableau de bord
nav: Panneau de filtres
description: Ajoutez un panneau de filtres globaux, choisissez ses champs, verrouillez une valeur et adaptez le style. Voyez aussi pourquoi filtrer tôt accélère.
lang: fr
section: dashboards
number: 4
slug: how-to-add-a-global-filter
icon: funnel
permalink: "/fr/dashboards/how-to-add-a-global-filter/"
video: pBkGxhKw5p4
start: 583.5
end: 830.5
moments:
- at: 583
  label: Ce que fait un filtre global
- at: 597
  label: 20 millions de lignes ou 5 millions
- at: 645
  label: Ajouter le panneau et ses champs
- at: 701
  label: Verrouiller un filtre
- at: 729
  label: Retirer le panneau, garder le filtre
- at: 760
  label: Accorder le panneau à la page
questions:
- q: Quelle différence entre un filtre global et un widget liste ?
  a: Un filtre global applique la même condition à beaucoup de requêtes mais ne déclenche pas un binding de sélection. Un widget liste a sa requête, et sa sélection peut filtrer d'autres widgets ou piloter un binding.
- q: Comment un filtre global aide-t-il la performance ?
  a: Il réduit les lignes que chaque requête doit lire. Avec dix graphiques sur un grand jeu, le gain compte dix fois.
- q: Un filtre verrouillé protège-t-il les données ?
  a: Non. Il ne fixe que ce que ce tableau montre. Pour contrôler les lignes visibles, utilisez la sécurité au niveau des lignes du jeu.
links:
- title: 'Trailhead : ajouter des sélecteurs qui filtrent le tableau de bord'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_add_selectors_allow_filters
---
Un filtre global applique une condition à de nombreux graphiques à la fois. Il économise aussi du travail : si le jeu a 20 millions de lignes et que le filtre en laisse 5 millions, chaque graphique calcule moins.

1. Faites glisser le panneau de filtres sur la page et appuyez sur le signe plus.
2. Choisissez le jeu, puis les champs, comme le nom et le type de compte.
3. Dans les propriétés, masquez le titre et réglez le nombre de filtres par ligne sur celui que vous utilisez.
4. Choisissez les couleurs du champ, de la valeur et du fond.

**Verrouillage.** Vous pouvez choisir une valeur et la verrouiller. Les lecteurs voient le filtre sans pouvoir le changer. Dans la vidéo, le panneau est ensuite supprimé, et le filtre agit toujours, mais invisible.

Un filtre caché donne des chiffres que personne ne saura expliquer plus tard. Si vous l'utilisez, écrivez-le dans un widget texte. Et ne le prenez pas pour de la sécurité : les lignes à ne pas voir relèvent d'un prédicat de sécurité.
