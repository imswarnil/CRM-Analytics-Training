---
title: 'columnMap : pourquoi un graphique dynamique casse'
description: Un graphique retient ses champs dans columnMap. Videz-le dans le widget et la requête avant de lier le regroupement, sinon il cherche les anciens champs.
lang: fr
section: bindings
number: 15
slug: why-a-dynamic-chart-breaks
nav: Vider columnMap
icon: table-2
permalink: "/fr/bindings/why-a-dynamic-chart-breaks/"
video: gGfPFYeHgh8
start: 369.2
end: 562.2
moments:
- at: 369
  label: Quelle requête doit changer
- at: 422
  label: columnMap dans la requête
- at: 460
  label: Trouver le widget qui l'utilise
- at: 496
  label: columnMap dans le widget
- at: 508
  label: Pourquoi à deux endroits
questions:
- q: Qu'est-ce que columnMap dans le JSON ?
  a: 'Il indique à un graphique quel champ va à quelle partie : barres, axe ou trellis. Le concepteur l''écrit quand vous construisez le graphique.'
- q: Peut-on mettre un binding dans columnMap ?
  a: Non, ce n'est pas pris en charge là. Retirez la carte pour que le graphique déduise ses colonnes du nouveau résultat.
snippets:
- title: 'Dans la vidéo : pas de carte'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columnMap": null
      }
    }
- title: 'Dans le guide Salesforce : liste columns vide'
  lang: json
  code: |
    "chart_1": {
      "type": "chart",
      "parameters": {
        "step": "My_Step_1",
        "columns": []
      }
    }
links:
- title: Interactions de groupe
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-group.html
---
Un graphique garde une petite carte de ses champs : celui-ci sur l'axe, celui-là en barre. Elle s'appelle `columnMap`. Si un binding change le regroupement, la carte nomme encore l'ancien champ et le graphique ne marche pas.

On ne peut pas lier la carte, on la vide donc, seulement pour le graphique qui va changer :

1. Ouvrez le JSON et trouvez votre requête sous steps.
2. Faites défiler jusqu'à son `columnMap`, repliez-le, supprimez le contenu et saisissez `null`.
3. Cherchez l'ID de la requête pour trouver le widget qui l'utilise.
4. Faites de même là.

C'est le widget qui compte. La requête en a une copie parce que le concepteur s'en sert quand on refait glisser la requête sur la page. Videz les deux et le problème ne revient pas.

Le guide Salesforce montre une autre façon pour le widget : remplacer `columnMap` par une liste `columns` vide. Dans les deux cas, le graphique associe de nouveau les champs de lui-même.
