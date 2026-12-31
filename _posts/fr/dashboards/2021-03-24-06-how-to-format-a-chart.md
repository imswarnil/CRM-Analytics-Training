---
title: 'Formater un graphique : thème, titres et ligne de référence'
nav: Thème et ligne d'objectif
description: 'Rendez un graphique à barres lisible : accordez le thème au fond, retirez les titres et légendes inutiles et ajoutez une ligne rouge pour l''objectif.'
lang: fr
section: dashboards
number: 6
slug: how-to-format-a-chart
icon: paintbrush
permalink: "/fr/dashboards/how-to-format-a-chart/"
video: pBkGxhKw5p4
start: 1006.3
end: 1150.2
moments:
- at: 1006
  label: Donner un titre au graphique
- at: 1025
  label: Retirer titre d'axe et légende
- at: 1053
  label: Thème et fond vont ensemble
- at: 1097
  label: Ajouter une ligne de référence
- at: 1129
  label: Renommer la mesure sur l'axe
questions:
- q: Comment montrer un objectif de ventes sur un graphique à barres ?
  a: Ajoutez une ligne de référence sur l'axe de la mesure, avec une valeur, un libellé et une couleur. Un binding peut faire varier la valeur avec une sélection.
- q: Vous avez mis un fond sombre et les libellés ont disparu. Pourquoi ?
  a: Le graphique a toujours un thème clair, donc un texte foncé. Choisissez le thème sombre ou un fond clair.
links:
- title: 'Trailhead : rendre les widgets interactifs'
  url: https://trailhead.salesforce.com/content/learn/modules/wave_dashboard_designer_basics/wave_make_dashboard_widgets_interactive
---
Un graphique neuf montre plus que nécessaire. Nettoyez-le dans les propriétés du widget.

- **Titre.** Écrivez ce que montre le graphique, par exemple « Amount by opportunity ».
- **Titre de l'axe Y.** Masquez-le quand le titre le dit déjà.
- **Légende.** Masquez-la quand il n'y a qu'une mesure.
- **Libellé de la mesure.** Remplacez « Sum of Amount » sur l'axe par un mot de vos utilisateurs, comme « Opportunity amount ».

**Le thème et le fond** sont deux réglages liés. Le fond est la couleur derrière le widget. Le thème fixe la couleur du texte et des barres. Avec un fond sombre et un thème clair, les libellés sont presque illisibles. Changez les deux.

**Une ligne de référence** transforme une liste de barres en réponse. Dans les réglages de l'axe X, ajoutez-en une à 5 millions, nommez-la « Goal » et mettez-la en rouge. Chacun voit aussitôt quelles affaires la dépassent.

N'oubliez pas que la ligne est un nombre fixe. Quand l'objectif change, quelqu'un doit la mettre à jour.
