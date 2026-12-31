---
title: Ajouter un champ manquant à un jeu créé par un dataflow
nav: Ajouter un champ oublié
description: Un champ oublié dans le dataset builder ? Modifiez le nœud digest du dataflow, transmettez le champ au nœud register, puis mettez à jour et relancez.
lang: fr
section: datasets
number: 6
slug: how-to-add-a-field-to-a-dataflow
icon: circle-plus
permalink: "/fr/datasets/how-to-add-a-field-to-a-dataflow/"
video: "-0mp2mUjyVI"
start: 1309.0
end: 1442.2
moments:
- at: 1309
  label: Ce qui tourne à la création
- at: 1369
  label: Ajouter un champ oublié
- at: 1385
  label: Transmettre le champ et relancer
questions:
- q: Vous ajoutez un champ au nœud digest d'un dataflow, mais il manque dans le jeu. Pourquoi ?
  a: Le changement n'a pas été transmis aux nœuds suivants, ou le dataflow n'a pas été mis à jour et relancé. Un jeu ne change qu'après une exécution réussie.
- q: Vous créez un jeu dans le builder sur un dataflow partagé. Qu'est-ce qui s'exécute ?
  a: 'Tout le dataflow, pas seulement vos nouveaux nœuds. Cela peut prendre plus de temps que prévu : vous préférerez peut-être votre propre dataflow pour tester.'
---
Le dataset builder ne peut pas vous ramener à son écran des champs. Pour ajouter un champ plus tard, vous modifiez le dataflow dans lequel il a écrit.

1. Ouvrez le dataflow et trouvez le nœud digest qui lit l'objet, par exemple Account.
2. Ouvrez **Select Fields**, cochez le champ manquant et enregistrez.
3. Quand on vous demande de propager le champ, acceptez. Le champ atteint alors le nœud register à la fin.
4. Mettez à jour le dataflow.
5. Relancez-le. Le jeu ne change qu'après cette exécution.

Pour trouver vos nœuds, cherchez le nom de votre nœud register, puis remontez à ses nœuds digest.

Rappelez-vous que créer un jeu dans le builder lance tout le dataflow. S'il est partagé, tout ce qu'il contient s'exécute. Plus tard, vous voudrez peut-être votre propre dataflow pour le développement et les tests.
