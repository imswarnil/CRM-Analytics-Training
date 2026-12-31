---
title: 'XMD en pratique : tableaux comparatifs et migration'
nav: Formats et transfert
description: Pourquoi un format du XMD peut ne pas atteindre un tableau comparatif, et comment emporter libellés, couleurs et formats en changeant d'org.
lang: fr
section: xmd
number: 2
slug: when-to-use-xmd
icon: file-up
permalink: "/fr/xmd/when-to-use-xmd/"
video: JVyC97f0FKE
start: 61.9
end: 121.9
moments:
- at: 61
  label: Un format ignoré
- at: 82
  label: Le tableau comparatif l'emporte
- at: 94
  label: Apporter le fichier à la nouvelle org
- at: 106
  label: Vérifier les notes de version
questions:
- q: Vous avez mis un format pourcentage dans le XMD mais le tableau comparatif affiche autre chose. Pourquoi ?
  a: La colonne d'un tableau comparatif a son propre format, et c'est lui qui est utilisé. Changez-le dans le tableau comparatif.
- q: Libellés et couleurs manquent après le déploiement en production. Que faire ?
  a: Téléchargez le XMD du jeu de données source et importez-le dans celui de production, ou définissez-le via l'API. Revérifiez après la prochaine exécution du dataflow.
- q: Pourquoi la Metadata API peut-elle renvoyer un fichier XMD vide ?
  a: Parce que le XMD a été modifié dans l'interface ou par la REST API. Un retrieve ne renvoie le contenu que si le fichier a été déployé en dernier avec la Metadata API.
links:
- title: 'Salesforce Developers : empaquetage du XMD'
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-packaging.html
---
Deux cas où le XMD surprend.

**Un format sans effet.** Vous ajoutez une colonne calculée comme `POP` à un tableau comparatif, puis définissez un format pour `POP` dans le XMD. Le tableau ne change pas. Une colonne d'un tableau comparatif a son propre menu de format, et ce choix l'emporte. Réglez-le là. Utilisez le XMD pour les formats qui doivent s'appliquer partout ailleurs.

**Un jeu de données dans une nouvelle org.** Les lignes ne sont pas déployées. Vous y exécutez la recette ou le dataflow, et le jeu de données peut arriver sans vos libellés ni couleurs. Les change sets peuvent aider, mais vérifiez le résultat :

1. Téléchargez le XMD depuis la page de modification de l'ancien jeu de données.
2. Importez-le sur la page de modification du nouveau.
3. Ouvrez un graphique et regardez les libellés, les couleurs et les formats de nombre.

Les noms de champs doivent correspondre dans les deux jeux de données.

Ne comptez pas sur une récupération des métadonnées comme sauvegarde. Si les réglages ont été faits à l'écran, le fichier renvoyé peut être vide. Gardez une copie.
