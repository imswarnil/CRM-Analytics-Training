---
title: Créer un binding dans l'éditeur avancé
description: 'Laissez l''éditeur avancé écrire le binding : requête source, données et format, et vérifiez le résultat avant de le copier sur le graphique.'
lang: fr
section: bindings
number: 26
slug: how-to-use-the-interaction-editor
nav: Éditeur de binding
icon: sliders-horizontal
permalink: "/fr/bindings/how-to-use-the-interaction-editor/"
video: "-PB3oVmmQy8"
start: 668.0
end: 999.8
moments:
- at: 668
  label: Ouvrir l'éditeur avancé
- at: 738
  label: Ce que nous voulons remplacer
- at: 766
  label: Choisir la requête source
- at: 822
  label: Choisir les données
- at: 865
  label: column pour un regroupement
- at: 959
  label: selection et asObject
questions:
- q: Qu'apporte l'éditeur avancé par rapport au JSON du tableau de bord ?
  a: 'Il n''affiche que le widget sélectionné et sa requête. Il construit aussi le binding à partir de vos choix et montre la valeur renvoyée : l''erreur se voit avant d''enregistrer.'
- q: Pourquoi est-il utile de regarder le résultat avant de passer à la sélection ?
  a: 'Le résultat montre toutes les valeurs que la source peut donner : vous vérifiez colonne et forme. Puis vous passez à la sélection pour le vrai binding.'
snippets:
- title: Le binding écrit par l'éditeur pour les groupes
  lang: js
  code: '{{column(Static_1.selection, ["group_by"]).asObject()}}

    '
links:
- title: Fonctions de sérialisation de données
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-serialization.html
---
Plus besoin de chercher dans tout le fichier du tableau de bord. Sélectionnez le graphique et ouvrez l'**Advanced Editor**. Il montre deux petites parties, le widget et sa requête, et peut construire le binding pour vous.

1. Choisissez **Create Interaction**.
2. Prenez la requête source. L'aperçu montre ses lignes : vérifiez que c'est la bonne.
3. Choisissez le type de données : cell, column ou row. Pour un regroupement, prenez column, car la propriété est une liste.
4. Choisissez le champ, ici `group_by`.
5. Mettez la source sur selection, puisque l'utilisateur cliquera.
6. Mettez le format sur object.

À chaque étape, vous voyez le binding et la valeur renvoyée. Commencez par result pour voir ce qu'offre la requête, et passez à selection à la fin.

L'aperçu aide, il ne décide pas. Dans la vidéo, il ne montre pas les guillemets doubles d'une chaîne : comparez la syntaxe avec la propriété remplacée.
