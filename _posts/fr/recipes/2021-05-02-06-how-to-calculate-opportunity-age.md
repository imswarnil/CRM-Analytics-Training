---
title: Calculer l'âge d'une opportunité dans une recette
nav: Âge de l'opportunité
description: Comptez les jours entre deux dates avec l'option Date Difference d'une recette, sans code, et corrigez un âge qui sort négatif.
lang: fr
section: recipes
number: 6
slug: how-to-calculate-opportunity-age
icon: hourglass
permalink: "/fr/recipes/how-to-calculate-opportunity-age/"
video: RwAjt3m4uBU
start: 1117.5
end: 1241.8
moments:
- at: 1117
  label: Combien de temps l'affaire a duré
- at: 1146
  label: Date Difference sans code
- at: 1197
  label: Corriger un résultat négatif
questions:
- q: Date Difference donne un nombre de jours négatif. Quel est le problème ?
  a: Les deux dates sont inversées. Pour l'âge d'une opportunité, partez de la date de création et prenez la date de clôture comme date de fin.
- q: Comment calculer les jours entre deux dates sans écrire de formule ?
  a: Ajoutez une transformation sur un champ date et choisissez Date Difference. Vous choisissez les deux dates, sans avoir à connaître la syntaxe.
links:
- title: 'Salesforce Blogger : les dates dans les recettes, expliquées'
  url: https://www.salesforceblogger.com/2022/03/18/demystifying-dates-in-recipes/
---
L'âge est le nombre de jours entre la date de création et la date de clôture. Il dit combien de temps une affaire est restée ouverte.

1. Dans la recette, sélectionnez la date de création et ouvrez le menu des formules.
2. Choisissez **Date Difference**.
3. Prenez la date de clôture comme date de fin.
4. Nommez le champ, par exemple « Opportunity Age », et cliquez sur Apply.
5. Vérifiez la nouvelle colonne dans l'aperçu.

**Ce qui peut mal tourner.** Si les nombres sont négatifs, vous êtes parti de la mauvaise date. Supprimez la transformation, ou modifiez-la, et commencez par la date de création.

Vous n'avez pas besoin de connaître la syntaxe des formules pour cela. N'utilisez une formule personnalisée que si la règle a des conditions, comme compter jusqu'à aujourd'hui pour une affaire encore ouverte.

Faites-le dans la recette, et chaque tableau de bord montre le même âge.
