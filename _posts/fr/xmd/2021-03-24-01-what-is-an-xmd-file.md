---
title: Qu'est-ce qu'un fichier XMD ?
nav: Ce que stocke le XMD
description: Le fichier XMD garde libellés, couleurs, formats de nombre et colonnes par défaut d'un jeu de données. Voyez comment le panneau Fields le modifie pour vous.
lang: fr
section: xmd
number: 1
slug: what-is-an-xmd-file
icon: file-json
permalink: "/fr/xmd/what-is-an-xmd-file/"
video: JVyC97f0FKE
start: 3.3
end: 62.1
moments:
- at: 3
  label: Un XMD par jeu de données
- at: 16
  label: Modifier via le panneau Fields
- at: 28
  label: L'autorisation requise
- at: 42
  label: Libellés, couleurs et formats
questions:
- q: Faut-il écrire du JSON pour modifier le XMD d'un jeu de données ?
  a: Rarement. Le panneau Fields d'une lentille couvre l'essentiel. Vous modifiez le fichier pour le reste, par exemple masquer un champ de la liste des champs.
- q: Vous importez un fichier XMD avec un seul nouveau libellé. Que deviennent les autres réglages ?
  a: 'Ils sont perdus. Un import remplace toutes les personnalisations du jeu de données : téléchargez le fichier actuel, modifiez-le et importez le fichier entier.'
- q: Masquer un champ dans le XMD le protège-t-il ?
  a: Non. Il disparaît seulement de la liste des champs. On peut toujours l'utiliser en SAQL, dans le JSON du tableau de bord ou via l'API.
snippets:
- title: Libellé et format monétaire pour une mesure
  lang: json
  code: |
    "measures": [
      {
        "field": "Amount",
        "label": "Amount (USD)",
        "format": {
          "customFormat": "[\"$#,###,###.##\",1]"
        },
        "showInExplorer": true
      }
    ]
links:
- title: 'Salesforce Developers : configurer le XMD d''un jeu de données'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-edit.html
- title: 'Salesforce Developers : formater champs et valeurs'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-formatting-dataset-fields-and-values.html
---
XMD signifie « extended metadata » (métadonnées étendues). Chaque jeu de données a son fichier XMD, un fichier JSON qui dit à quoi ressemblent ses champs. Les données elles-mêmes ne changent pas.

Il stocke :

- les libellés des champs et des valeurs
- les couleurs des valeurs, comme le vert pour Closed Won
- les formats de nombre, aussi pour les mesures calculées dans une requête
- les colonnes par défaut d'un tableau de valeurs

Inutile d'ouvrir le fichier pour cela. Explorez le jeu de données dans une lentille, ouvrez **Fields** et faites le changement. CRM Analytics l'écrit dans le XMD. L'éditeur de requêtes d'un tableau de bord ne le propose pas : passez par la lentille.

Pour tout le reste, ouvrez la page de modification du jeu de données, téléchargez le XMD, modifiez-le dans un éditeur de texte et importez-le. Il faut l'autorisation de modifier les dataflows ou d'importer des données externes.

Un import remplace tout le fichier. Si votre version n'est pas valide, la mise en forme revient aux valeurs par défaut. Gardez une copie de la dernière bonne version.
