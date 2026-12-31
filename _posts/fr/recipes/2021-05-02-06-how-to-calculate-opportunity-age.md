---
title: Calculer l'âge d'une opportunité dans une recette
nav: Âge de l'opportunité
description: Comptez les jours entre deux dates avec Date Difference ou datediff, et un case pour mesurer les affaires ouvertes jusqu'à aujourd'hui.
lang: fr
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/fr/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1120
end: 1428
moments:
- at: 1120
  label: Combien de temps l'affaire a duré
- at: 1146
  label: Date Difference sans code
- at: 1197
  label: Corriger un résultat négatif
- at: 1246
  label: La même chose en formule
- at: 1287
  label: Un case pour les affaires ouvertes
- at: 1364
  label: Type de sortie et valeur par défaut
questions:
- q: Dans quel ordre donner les dates à datediff dans une recette ?
  a: La date de fin d'abord, puis celle de début. Inversées, les nombres sont négatifs.
- q: Pourquoi vérifier une date de clôture vide ne suffit-il pas à trouver les affaires ouvertes ?
  a: 'Salesforce exige une date de clôture sur chaque opportunité : les ouvertes ont une date prévue. Utilisez IsClosed pour savoir si l''affaire est finie.'
snippets:
- title: Âge en jours, ouvertes comptées jusqu'à maintenant
  lang: text
  code: |
    case
      when IsClosed = 'true' then datediff(CloseDate, CreatedDate)
      else datediff(now(), CreatedDate)
    end
links:
- title: 'Salesforce Blogger : démystifier les dates dans les recettes'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
L'âge est le nombre de jours de la création à la clôture.

**Sans code.** Sélectionnez la date de création, ouvrez le menu des formules et choisissez **Date Difference**. Prenez la date de clôture comme fin. Si le résultat est négatif, vous êtes parti de la mauvaise date.

**Avec une formule.** `datediff` prend la date de fin d'abord et la date de début ensuite. Il faut cette version quand la règle a des conditions.

Une affaire ouverte en demande une : compter jusqu'à aujourd'hui, et utiliser la date de clôture seulement pour les affaires finies. Une instruction `case` le fait. La vidéo teste si la date de clôture est vide. Sur les opportunités standard elle ne l'est jamais, car Salesforce la remplit avec la date prévue. Testez l'indicateur de clôture, comme dans l'extrait.

Mettez la sortie en nombre sans décimales. Laissez le défaut vide si vous voulez que les dates manquantes restent visibles. Un zéro ressemble à une affaire close le premier jour.

Faites-le dans la recette, et chaque tableau de bord montre le même âge.
