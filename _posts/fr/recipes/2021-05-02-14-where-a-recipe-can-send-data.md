---
title: 'Sortie d''une recette : jeu, CSV ou autre système'
nav: Options de sortie
description: Un nœud de sortie écrit un jeu, un fichier CSV ou des lignes vers un autre système. Voyez l'usage de chacun et pourquoi le CSV ne se télécharge pas.
lang: fr
section: recipes
number: 14
slug: where-a-recipe-can-send-data
icon: share
permalink: "/fr/recipes/where-a-recipe-can-send-data/"
video: ZjndHJc6UHs
start: 216.7
end: 317.4
moments:
- at: 216
  label: Trois sortes de sortie
- at: 233
  label: Quand envoyer les données dehors
- at: 257
  label: Le sort d'une sortie CSV
- at: 289
  label: L'utilisateur qui peut télécharger
questions:
- q: Comment obtenir le fichier après l'écriture CSV d'une recette ?
  a: Les fichiers sont stockés dans Salesforce. L'utilisateur nommé dans le nœud de sortie les télécharge par l'API publique, avec un outil de développeur par exemple.
- q: Une recette peut-elle écrire plusieurs résultats ?
  a: Oui. Créez des branches avec chacune son nœud de sortie. La source est chargée une fois, moins cher que deux recettes lisant les mêmes données.
---
Le nœud Output décide où va le résultat.

- **Dataset.** Le choix normal, pour tableaux de bord et lentilles.
- **Output connection.** Envoie les lignes vers un autre système. La vidéo cite Snowflake et Amazon S3. Il y en a plus maintenant, comme Azure Data Lake et Salesforce.
- **CSV.** Écrit les lignes dans un ou plusieurs fichiers.

L'option CSV surprend, car aucun fichier n'arrive sur votre ordinateur. Salesforce stocke le résultat et vous le récupérez par l'API. Dans le nœud, vous choisissez :

1. L'utilisateur autorisé à télécharger les fichiers.
2. Si le fichier a une ligne d'en-tête.
3. Comment découper un gros résultat en plusieurs fichiers.

S'il est découpé, vous téléchargez chaque partie et les réunissez vous-même.

La sortie CSV convient donc à un développeur ou un script planifié. Pour un petit fichier de temps à autre, exporter depuis une lentille est plus simple. Si les données vont chaque nuit au même système, utilisez une connexion de sortie et laissez les fichiers de côté.
