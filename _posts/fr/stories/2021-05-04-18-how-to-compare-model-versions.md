---
title: 'Comparer deux versions : un bon et un mauvais changement'
nav: Comparer deux changements
description: Retirer les extrêmes a fait passer l'erreur de 129 à 85. Retirer la ville l'a montée à 164. Testez un changement à la fois et revenez.
lang: fr
section: stories
number: 18
slug: how-to-compare-model-versions
icon: git-compare
permalink: "/fr/stories/how-to-compare-model-versions/"
video: N1Z7GYS16Ug
start: 1852.0
end: 2075.7
moments:
- at: 1852
  label: La version sans extrêmes
- at: 1878
  label: R² et MAE baissent tous deux
- at: 1934
  label: Toutes les alertes n'ont pas raison
- at: 1987
  label: Les grosses ventes veulent leur modèle
- at: 2031
  label: 'Sans la ville : bien pire'
- at: 2048
  label: Revenir à une version ancienne
questions:
- q: Pourquoi ne changer qu'un réglage entre deux versions ?
  a: Avec deux changements et une qualité qui bouge, on ne sait pas lequel en est la cause. Un changement par version donne une réponse claire.
- q: Que noter pour chaque version d'un modèle ?
  a: Ce que vous avez changé, pourquoi, le nombre de lignes et les principales métriques. Sans notes, une liste de versions est inutilisable un mois plus tard.
---
Deux alertes, deux tests, deux résultats différents.

**Test 1 : aucune ligne au-dessus de 1 100.** Seule une petite partie des lignes est perdue. R² baisse un peu, mais le MAE passe de 129 à 85. Le R² plus bas est plus honnête, car les extrêmes ne l'aident plus. Ce changement se garde.

**Test 2 : sans la colonne ville.** L'outil avait averti que la ville est un prédicteur fort. Sans elle, R² chute et le MAE monte à 164. La ville était une vraie raison, pas une fuite. Ce changement part.

Vous pouvez revenir dans l'historique des versions, ou supprimer la mauvaise.

Retenez ce que le premier test signifie pour les utilisateurs. Le modèle ne connaît plus que les ventes jusqu'à 1 100. Pour les plus grandes, il faut un second modèle.

Attendez-vous à beaucoup de tours ainsi. Changer une chose, lancer, comparer, décider. Les alertes disent quoi tester, les métriques si cela a aidé.
