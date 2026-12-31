---
title: 'Grouper les dates : l''an dernier et les 30 derniers jours'
nav: Tranches de dates
description: 'Des tranches de dates relatives marquent les lignes Last Year ou Last 30 Days : un simple toggle suffit au tableau de bord. Évitez les chevauchements.'
lang: fr
section: recipes
number: 4
slug: how-to-group-dates
icon: calendar-range
permalink: "/fr/recipes/how-to-group-dates/"
video: RwAjt3m4uBU
start: 623.1
end: 935.5
moments:
- at: 623
  label: Un toggle pour les périodes
- at: 686
  label: Plages absolues ou relatives
- at: 699
  label: Marquer l'an dernier
- at: 749
  label: Les plages ne doivent pas se chevaucher
- at: 799
  label: De 60 à 30 jours, les 30 derniers
- at: 876
  label: Autres dates et null
questions:
- q: Quelle différence entre une tranche de date absolue et relative ?
  a: L'absolue a des dates de début et de fin fixes. La relative se compte depuis le jour d'exécution de la recette et avance seule.
- q: Un champ à tranches relatives était juste la semaine dernière et faux aujourd'hui. Pourquoi ?
  a: Les libellés sont écrits à l'exécution. Si la recette s'est arrêtée, « Last 30 days » désigne encore les 30 jours avant la dernière exécution.
links:
- title: 'Salesforce Blogger : démystifier les dates dans les recettes'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
Les utilisateurs aiment un toggle de périodes. Marquez chaque ligne dans la recette, et le toggle n'a qu'à lister les valeurs d'un champ.

Sélectionnez la date de clôture, cliquez sur **Bucket** et choisissez **Relative**. Fixez début et fin de chaque plage :

| Libellé | Unité | De | À |
| --- | --- | --- | --- |
| Last year | Year | -1 | -1 |
| 60 to 30 days ago | Day | -60 | -30 |
| Last 30 days | Day | -29 | today |

On peut mêler années, trimestres et jours dans un champ. Les plages ne doivent pas se chevaucher, car une ligne n'a qu'un libellé. « Current year » et « Current quarter » ne tiennent pas dans le même champ. Faites-en deux. Début janvier, « Last 30 days » déborde aussi sur l'an dernier : testez cela aussi.

Donnez aussi un libellé aux dates restantes et aux null. Planifiez la recette chaque jour, sinon les libellés vieillissent.
