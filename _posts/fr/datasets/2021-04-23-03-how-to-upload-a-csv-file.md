---
title: Importer un fichier CSV
nav: Importer un CSV
description: Transformez un CSV en jeu de données en quelques clics, corrigez un nombre qui devrait être du texte et voyez comment automatiser les imports.
lang: fr
section: datasets
number: 3
slug: how-to-upload-a-csv-file
icon: file-up
permalink: "/fr/datasets/how-to-upload-a-csv-file/"
video: "-0mp2mUjyVI"
start: 398.4
end: 702.2
moments:
- at: 398
  label: Le fichier d'exemple
- at: 454
  label: Démarrer l'import
- at: 496
  label: Le fichier de schéma
- at: 523
  label: Passer une mesure en dimension
- at: 625
  label: Automatiser les imports répétés
questions:
- q: Vous importez un CSV et le code postal devient une mesure. Que faire ?
  a: Passez le champ en dimension sur l'écran d'aperçu avant de finir. En nombre, il peut perdre ses zéros initiaux, et additionner des codes postaux ne veut rien dire.
- q: À quoi sert le fichier de métadonnées d'un import CSV ?
  a: 'C''est un fichier JSON qui décrit chaque colonne : nom, type, format de date et options comme plusieurs valeurs par champ. Modifiez-le quand l''écran n''offre pas le réglage voulu.'
- q: Comment automatiser un chargement CSV quotidien ?
  a: Avec un outil ETL ou un script appelant l'External Data API. Dataset Utils, outil open source sur GitHub, charge aussi des fichiers mais sans support officiel.
snippets:
- title: Marquer une colonne multivaleur dans les métadonnées
  lang: json
  code: |
    {
      "fullyQualifiedName": "Partners.Regions",
      "name": "Regions",
      "label": "Regions",
      "type": "Text",
      "isMultiValue": true,
      "multiValueSeparator": ";"
    }
links:
- title: 'GitHub : Analytics Cloud Dataset Utils'
  url: https://github.com/forcedotcom/Analytics-Cloud-Dataset-Utils
---
L'import CSV est le moyen le plus rapide de faire entrer des données externes, comme des montants de factures exportés d'un système financier.

1. Dans Analytics Studio, choisissez **Create**, puis **Dataset**, puis **CSV File**.
2. Choisissez le fichier, nommez le jeu et l'application qui le contiendra.
3. Vérifiez l'aperçu. Chaque colonne est une dimension, une mesure ou une date.
4. Corrigez toute mauvaise supposition, puis importez.

L'étape 3 est celle qu'on bâcle. Un code postal ressemble à un nombre et peut arriver en mesure. Vous voulez grouper dessus, pas l'additionner : passez-le en dimension.

Certains réglages ne sont pas à l'écran, comme une colonne à plusieurs valeurs. Pour cela, téléchargez le fichier de schéma, modifiez-le et importez-le avec les données.

Un import a lieu une fois. Aucune recette ni aucun dataflow derrière, rien ne l'actualise. Si le fichier arrive chaque jour, automatisez le chargement. Dataset Utils peut le faire, sans support officiel.
