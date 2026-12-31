---
title: Rendre les jeux de données plus rapides à interroger
description: Faites le travail lourd au chargement des données, pas à l'ouverture du tableau de bord. Créez des indicateurs, retirez des décimales et testez en réaliste.
lang: fr
section: performance
number: 2
slug: how-to-make-datasets-faster
nav: Jeux plus rapides
icon: database-zap
permalink: "/fr/performance/how-to-make-datasets-faster/"
video: 7GnANeEAS60
start: 169.6
end: 270.8
moments:
- at: 169
  label: L'ordre des groupes en SAQL
- at: 182
  label: Moins de décimales
- at: 196
  label: Le piège de l'échantillon sandbox
- at: 244
  label: Créer des indicateurs au chargement
- at: 262
  label: Champs partagés entre jeux
questions:
- q: Qu'est-ce que la cardinalité et pourquoi compte-t-elle pour la vitesse ?
  a: C'est le nombre de valeurs différentes d'un champ. Grouper sur un champ à un million de valeurs, comme un ID d'enregistrement, coûte bien plus que sur un champ à dix.
- q: Le tableau de bord est rapide en sandbox mais lent en production. Pourquoi ?
  a: La sandbox a en général moins de lignes et des valeurs moins variées. Testez avec un volume et une variété proches de la production.
snippets:
- title: Un indicateur sur lequel filtrer
  lang: saql
  code: |
    case
      when 'Amount' >= 100000 && 'DaysOpen' > 90 then "Yes"
      else "No"
    end
links:
- title: 'Trailhead : étudier la couche de données'
  url: https://trailhead.salesforce.com/content/learn/modules/ead-pt1/ead-p1-data-layer
---
Le travail fait une fois, au chargement des données, n'est pas répété pour chaque utilisateur.

**Créez les indicateurs tôt.** Si un graphique vérifie quatre conditions pour trouver les affaires à risque, faites ce contrôle dans la recette ou le dataflow et enregistrez la réponse « Oui » ou « Non ». Le tableau de bord filtre alors sur un seul champ, et tous les graphiques appliquent la même règle.

**Retirez les décimales.** Un âge en jours n'en a pas besoin.

**Surveillez l'ordre des groupes.** Dans du SAQL lourd, groupez d'abord sur le champ aux valeurs les plus nombreuses, puis triez le résultat comme vous le voulez.

**Ajoutez des champs communs.** Région, propriétaire ou compte dans chaque jeu de données permettent de les relier sans binding.

L'erreur à éviter est de tester sur un échantillon facile. Si vous copiez un million de lignes venant toutes d'un même État, un graphique par État paraît très rapide. La production a tous les États et bien d'autres valeurs. Copiez un échantillon qui a le même mélange que les vraies données.
