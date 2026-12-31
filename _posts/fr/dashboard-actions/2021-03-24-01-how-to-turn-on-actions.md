---
title: Activer les actions sur un jeu de données
description: Les actions permettent d'ouvrir ou modifier un enregistrement Salesforce depuis un tableau de bord. On les règle une fois sur le jeu de données, pour tous.
lang: fr
section: dashboard-actions
number: 1
slug: how-to-turn-on-actions
nav: Activer les actions
icon: mouse-pointer-click
permalink: "/fr/dashboard-actions/how-to-turn-on-actions/"
video: vr5qqwdUbac
start: 4.6
end: 169.6
moments:
- at: 4
  label: Ce qu'une action apporte
- at: 44
  label: Quels champs ont besoin d'un menu
- at: 87
  label: Trouver le jeu de données utilisé
- at: 114
  label: Ce que montre la page du jeu
- at: 138
  label: Ouvrir Configure Actions
questions:
- q: Où configure-t-on les actions, sur le tableau de bord ou le jeu de données ?
  a: Sur le jeu de données, pour un champ choisi. Toute lentille et tout tableau de bord montrant ce champ de ce jeu ont alors le menu.
- q: Que faut-il savoir avant de configurer une action ?
  a: Sur quel champ l'utilisateur va cliquer, quel objet Salesforce ouvrir et quel champ du jeu de données contient l'ID de cet enregistrement.
---
Un tableau de bord montre un problème, et l'utilisateur veut le régler. Sans actions, il copie le nom du compte, va dans Salesforce et cherche. Avec les actions, un petit menu à côté du nom ouvre l'enregistrement.

Cela se configure sur le **jeu de données**, pas sur le tableau de bord. Faites-le une fois et le menu apparaît dans toute lentille et tout tableau de bord qui montre ce champ de ce jeu.

Décidez d'abord quels champs en ont besoin. Demandez aux utilisateurs, ou regardez les tableaux qu'ils utilisent le plus. Le nom du compte et le nom de l'opportunité sont les plus courants.

1. Vérifiez quel jeu de données le tableau de bord utilise.
2. Dans Analytics Studio, trouvez-le, ouvrez son menu et choisissez **Edit**.
3. La page montre le nom API, l'origine des données, où elles sont utilisées et leur sécurité.
4. Appuyez sur **Configure Actions**.

Si un tableau de bord utilise deux jeux de données, chacun a besoin de sa configuration. Faites-en la dernière étape à chaque création de jeu de données, après les libellés et les formats des champs.
