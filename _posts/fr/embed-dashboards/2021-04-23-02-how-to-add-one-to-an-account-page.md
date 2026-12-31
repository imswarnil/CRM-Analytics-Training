---
title: Intégrer un tableau de bord sur une page de compte
description: Modifiez la page de compte dans Lightning App Builder, faites-y glisser le composant CRM Analytics Dashboard et choisissez le tableau de bord à afficher.
lang: fr
section: embed-dashboards
number: 2
slug: how-to-add-one-to-an-account-page
nav: Ajouter à une page
icon: app-window
permalink: "/fr/embed-dashboards/how-to-add-one-to-an-account-page/"
video: keuwXKOcp1g
start: 138.5
end: 261.4
moments:
- at: 138
  label: 'Deux parties : placer et filtrer'
- at: 168
  label: Ouvrir un compte
- at: 200
  label: Modifier la page, ajouter le composant
- at: 227
  label: Choisir le bon tableau de bord
- at: 240
  label: Concevoir pour cet espace
questions:
- q: Quel outil sert à placer un tableau de bord sur une page d'enregistrement ?
  a: Lightning App Builder. Ouvrez un enregistrement, choisissez Edit Page et faites glisser le composant CRM Analytics Dashboard. Enregistrez puis activez la page si elle est nouvelle.
- q: Certains voient le tableau de bord intégré et d'autres une erreur. Pourquoi ?
  a: La page est visible par tous, mais le tableau de bord exige une licence CRM Analytics et l'accès à son application. Masquez le composant aux autres avec une règle de visibilité.
---
Il n'y a pas besoin de code pour placer un tableau de bord sur une page d'enregistrement.

1. Dans Salesforce, allez dans Accounts et ouvrez un compte. Si la liste est vide, passez de Recently Viewed à All Accounts.
2. Ouvrez le menu engrenage en haut à droite et choisissez **Edit Page**. Lightning App Builder s'ouvre.
3. Trouvez le composant de tableau de bord analytique dans la liste à gauche. En 2021, il portait encore le nom Einstein Analytics.
4. Faites-le glisser à l'endroit voulu sur la page.
5. Il peut sélectionner un tableau de bord ouvert récemment. Si ce n'est pas le bon, cherchez le vôtre dans le panneau de droite.

Un grand tableau de bord conçu pour le plein écran rend mal sur une demi-page. Créez-en un séparé pour cet endroit, avec quelques chiffres et un ou deux graphiques.

À ce stade, le tableau de bord affiche tous les comptes ensemble. L'étape suivante est le filtre qui le limite à l'enregistrement à l'écran.
