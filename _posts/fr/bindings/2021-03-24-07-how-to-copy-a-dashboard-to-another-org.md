---
title: Copier un tableau de bord vers une autre org avec le JSON
description: 'Déplacez un tableau de bord à la main : chargez le jeu, trouvez son nouvel ID, remplacez l''ancien dans le JSON et collez le fichier dans un tableau vide.'
lang: fr
section: bindings
number: 7
slug: how-to-copy-a-dashboard-to-another-org
nav: Copier un tableau
icon: copy
permalink: "/fr/bindings/how-to-copy-a-dashboard-to-another-org/"
video: cTMxqvR6Txc
start: 0.2
end: 298.6
moments:
- at: 0
  label: Le plan en bref
- at: 54
  label: Créer le jeu depuis un CSV
- at: 120
  label: Pourquoi l'ID du jeu pose problème
- at: 148
  label: Trouver l'ID dans votre org
- at: 205
  label: Remplacer l'ancien ID partout
- at: 268
  label: Coller dans un tableau vide
questions:
- q: Un tableau de bord collé affiche des erreurs sur tous les widgets. Que vérifier d'abord ?
  a: L'ID et le nom du jeu dans le JSON. L'ID diffère d'une org à l'autre, l'ancien ne pointe donc sur rien.
- q: Comment trouver l'ID d'un jeu pour le JSON ?
  a: Faites une petite requête sur ce jeu dans n'importe quel tableau de bord et ouvrez le JSON. La section datasets en bas montre le nom et l'ID.
snippets:
- title: Ce que vous cherchez dans le fichier
  lang: json
  code: |
    "datasets": [
      {
        "id": "0FbXX0000000001CAA",
        "label": "Sample Data Bindings 101",
        "name": "Sample_Data_Bindings_101"
      }
    ]
---
Le tableau de bord d'exercice sur les bindings vient d'une autre org. Vous pouvez l'apporter dans la vôtre à la main.

1. Créez le jeu depuis le fichier CSV. Gardez le nom proposé : seul l'ID sera différent.
2. Ouvrez le fichier du tableau de bord dans un éditeur JSON. 
3. Dans votre org, faites un tableau de bord vide, ajoutez une requête sur le nouveau jeu et ouvrez son JSON.
4. Copiez l'ID du jeu en bas de ce fichier.
5. Dans l'éditeur, remplacez chaque copie de l'ancien ID par le nouveau. Cherchez encore pour vérifier qu'il n'en reste aucune.
6. Copiez tout le fichier, collez-le sur le JSON de votre tableau vide et choisissez Done.

Un ID est créé par chaque org et apparaît dans chaque requête. C'est pourquoi une copie oubliée donne un widget cassé.

C'est bien pour s'entraîner ou pour un seul tableau de bord. Pour de vraies livraisons, utilisez des change sets ou un autre outil de déploiement, pour que rien ne dépende du copier-coller.
