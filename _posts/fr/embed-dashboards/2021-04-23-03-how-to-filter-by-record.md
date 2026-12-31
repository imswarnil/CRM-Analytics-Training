---
title: Filtrer un tableau de bord intégré sur l'enregistrement
description: Utilisez Add Dashboard Filter pour transmettre le compte courant à chaque jeu de données, afin de n'afficher que ce compte. Répétez pour chaque jeu.
lang: fr
section: embed-dashboards
number: 3
slug: how-to-filter-by-record
nav: Filtrer par enregistrement
icon: funnel
permalink: "/fr/embed-dashboards/how-to-filter-by-record/"
video: keuwXKOcp1g
start: 261.2
end: 436.2
moments:
- at: 261
  label: Afficher seulement ce compte
- at: 276
  label: Ajouter un filtre de tableau de bord
- at: 325
  label: Répéter pour chaque jeu
- at: 352
  label: Choisir l'opérateur
- at: 370
  label: Quand utiliser une chaîne de filtre
- at: 409
  label: Hauteur, titre et autres réglages
questions:
- q: Un tableau de bord intégré a trois graphiques, mais l'un montre tous les comptes. Pourquoi ?
  a: Ce graphique utilise un autre jeu sans filtre. Ajoutez un filtre de tableau de bord pour chaque jeu du tableau de bord.
- q: Faut-il filtrer par nom de compte ou par ID de compte ?
  a: Par ID. Deux comptes peuvent porter le même nom, et un nom peut changer après le dernier chargement. L'ID est unique et ne change jamais.
- q: Le filtre d'intégration protège-t-il les données ?
  a: Non. Il choisit seulement quoi afficher sur la page. Utilisez le partage d'applications et la sécurité au niveau des lignes pour contrôler l'accès.
links:
- title: 'Trailhead : filtrer un tableau de bord intégré'
  url: https://trailhead.salesforce.com/content/learn/projects/embed-an-einstein-analytics-dashboard-in-lightning-experience/filter-an-embedded-dashboard
---
Un tableau de bord intégré doit savoir quel enregistrement est ouvert. Le générateur de filtres transmet cette valeur.

1. Dans Lightning App Builder, sélectionnez le tableau de bord sur la page.
2. Gardez le générateur de filtres sélectionné et appuyez sur **Add Dashboard Filter**.
3. Choisissez le premier jeu de données, son champ et le champ correspondant du compte.
4. Gardez l'opérateur Equals et appuyez sur OK.
5. Répétez pour chacun des autres jeux de données.
6. Enregistrez et ouvrez un compte pour tester.

L'étape oubliée est la numéro cinq. Ce tableau de bord a trois jeux de données : il lui faut trois filtres. Sans eux, des graphiques montrent un client et d'autres toute l'entreprise, sans aucun avertissement.

La vidéo filtre par nom de compte parce que c'est facile à suivre. L'ID de compte est plus sûr, car les noms peuvent se répéter.

L'autre choix est une **chaîne de filtre** (filter string), saisie à la main. Elle sert sur une page Visualforce ou avec une requête directe. Les autres réglages concernent la hauteur, le titre et la possibilité d'explorer.
