---
title: Quand utiliser des jointures
nav: Quand joindre
description: Gardez des jeux de base propres pour ceux qui explorent, et réservez les jointures aux tableaux fixes ou étapes intermédiaires. Comment choisir et noter.
lang: fr
section: datasets
number: 18
slug: when-to-use-a-join
icon: scale
permalink: "/fr/datasets/when-to-use-a-join/"
video: y75FIZalPHU
start: 1951.1
end: 2213.7
moments:
- at: 1951
  label: Deux sujets sur un tableau de bord
- at: 1973
  label: Jeux de base pour les explorateurs
- at: 2028
  label: Une ligne chacun pour les prédictions
- at: 2058
  label: Où conviennent les jeux joints
- at: 2126
  label: Très grands jeux de données
- at: 2183
  label: Documenter ce qui se répète
questions:
- q: Comment montrer affaires et cases sur un tableau de bord sans les joindre ?
  a: Gardez deux jeux et utilisez les sources connectées pour qu'un filtre agisse sur les deux. Vous pouvez aussi lier un tableau de cases séparé, ou mêler les deux en SAQL.
- q: Pourquoi Einstein Discovery a-t-il besoin d'une ligne par résultat ?
  a: Le modèle apprend de chaque ligne comme d'un exemple. Une opportunité répétée compte plus que les autres et les résultats sont biaisés.
---
Demandez d'abord qui utilisera le résultat.

**Gardez une ligne par enregistrement** quand on explore les données soi-même ou quand plusieurs équipes partagent le jeu. Si un tableau de bord veut un second sujet, reliez les deux jeux là, liez vers un autre tableau, ou mêlez-les en SAQL.

Einstein Discovery demande la même chose. Pour prédire si une affaire se conclut, chaque affaire doit être une ligne.

**Utilisez un jeu joint** quand :

- c'est une étape intermédiaire, que vous agrégez ensuite
- il répond à une question spéciale, comme tous les comptes et toutes les opportunités ensemble
- le tableau de bord est fixe et son créateur sait quelles mesures se répètent
- un grand jeu rend les requêtes plus simples que plusieurs

Dans ces cas, envisagez de désactiver l'exploration pour les lecteurs, pour que personne n'additionne un montant répété par accident.

Décrivez toujours un jeu joint : ce qui a été joint, ce qu'est une ligne et quelles mesures demandent une moyenne.
