---
title: Action de tableau de bord qui liste plusieurs enregistrements
description: Cliquez sur un nom de compte et choisissez une de ses opportunités. Les champs affichés distinguent les enregistrements. Enregistrez, actualisez et testez.
lang: fr
section: dashboard-actions
number: 3
slug: how-to-list-several-records
nav: Choisir parmi plusieurs
icon: list
permalink: "/fr/dashboard-actions/how-to-list-several-records/"
video: vr5qqwdUbac
start: 282.7
end: 476.9
moments:
- at: 282
  label: D'un compte à ses opportunités
- at: 312
  label: Même règle d'ID, plus de champs
- at: 341
  label: Enregistrer et actualiser
- at: 356
  label: Tester le menu d'opportunité
- at: 402
  label: Une correspondance ou plusieurs
questions:
- q: À quoi servent les champs affichés dans une action ?
  a: 'Quand une valeur correspond à plusieurs enregistrements, l''utilisateur reçoit une liste. Les champs affichés en sont les colonnes : choisissez ceux qui distinguent les enregistrements, comme le nom et le propriétaire.'
- q: Vous avez enregistré une action mais le tableau de bord n'affiche aucun menu. Qu'essayer ?
  a: Rechargez le tableau de bord, car il a encore les anciens réglages. Vérifiez ensuite que le widget utilise ce jeu et ce champ, et que vous êtes en mode affichage.
---
Une action n'est pas obligée d'ouvrir l'enregistrement cliqué. Ici, un clic sur un nom de compte mène aux **opportunités** de ce compte.

1. Dans **Configure Actions**, ajoutez le champ Account Name.
2. Choisissez Opportunity comme objet et Opportunity ID comme ID d'enregistrement. L'ID appartient toujours à l'objet à ouvrir, pas au champ cliqué.
3. Ajoutez trois champs affichés : nom du compte, nom de l'opportunité et propriétaire.
4. Autorisez l'ouverture de l'enregistrement et les actions rapides, puis enregistrez.
5. Fermez le jeu de données et actualisez le tableau de bord, sinon vous ne verrez pas le changement.

Testez maintenant les deux cas. Un compte avec une opportunité l'ouvre directement, sans liste. Un compte qui en a deux montre une petite fenêtre avec vos champs affichés, et l'utilisateur en choisit une.

Si vous n'y affichez que le nom du compte, toutes les lignes se ressemblent et personne ne peut choisir.

Le même menu lance des actions rapides, comme créer une requête de service (case).
