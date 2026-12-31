---
title: Le créateur de jeux de données, pas à pas
nav: Créateur de jeux
description: 'Construisez un jeu d''opportunités avec compte et propriétaire : choisissez le dataflow, ajoutez les relations et prenez les champs.'
lang: fr
section: datasets
number: 5
slug: how-to-use-the-dataset-builder
icon: list-plus
permalink: "/fr/datasets/how-to-use-the-dataset-builder/"
video: "-0mp2mUjyVI"
start: 943.9
end: 1309.2
moments:
- at: 943
  label: Partir des données Salesforce
- at: 974
  label: Choisir le dataflow
- at: 1044
  label: Commencer par Opportunity
- at: 1075
  label: Ajouter Account et Owner
- at: 1113
  label: Si vous partez de Account
- at: 1192
  label: Choisir les champs
questions:
- q: Après le créateur de jeux, où sont stockées ses étapes ?
  a: Dans le dataflow choisi au départ, comme nœuds qui extraient chaque objet, ajoutent les champs liés et enregistrent le jeu.
- q: Pourquoi Account ne propose-t-il pas Opportunity comme relation ?
  a: 'L''outil suit les lookups de l''enfant vers le parent. Opportunity pointe vers Account : on va de Opportunity à Account, pas l''inverse.'
---
Voici le chemin vers un premier jeu d'opportunités :

1. Choisissez **Create**, **Dataset**, puis **Salesforce Data**.
2. Nommez-le et choisissez un dataflow. Celui par défaut convient pour s'entraîner. Dans une vraie org, prenez-en un dont vous connaissez le calendrier.
3. Sélectionnez **Opportunity** comme premier objet.
4. Utilisez le signe plus sur son nœud, ouvrez les relations et ajoutez **Account** et l'utilisateur **Owner**.
5. Utilisez à nouveau le plus sur chaque nœud pour ajouter des champs : montant, étape, dates et nom de l'opportunité, nom, type et secteur du compte, nom complet et photo de l'utilisateur.
6. Choisissez **Next**, l'application et créez le jeu.

L'outil a lu les clés de jointure dans Salesforce.

Chaque ligne reste une opportunité, car chacune a un seul compte et un seul propriétaire. Essayez d'abord avec Account : Opportunity n'apparaît même pas dans la liste.

Vérifiez vos champs avant Next. On ne peut plus revenir à cet écran ; les changements suivants se font dans le dataflow.
