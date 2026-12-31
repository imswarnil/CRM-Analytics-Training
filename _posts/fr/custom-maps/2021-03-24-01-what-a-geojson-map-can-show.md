---
title: Ce que peut montrer une carte GeoJSON
nav: Ce qu'on peut cartographier
description: 'Un fichier GeoJSON ajoute vos formes à un graphique carte : zones de vente, plans d''étage, sièges de stade, et elles filtrent les autres graphiques.'
lang: fr
section: custom-maps
number: 1
slug: what-a-geojson-map-can-show
icon: map
permalink: "/fr/custom-maps/what-a-geojson-map-can-show/"
video: vE_KkxSHG7I
start: 13.1
end: 135.6
moments:
- at: 13
  label: Une ville avec ses bâtiments
- at: 39
  label: Des tribunes cliquables
- at: 69
  label: D'où viennent les fichiers GeoJSON
- at: 97
  label: Transformer une image en GeoJSON
questions:
- q: Qu'est-ce qu'un fichier GeoJSON, et pourquoi un tableau de bord en aurait-il besoin ?
  a: 'C''est un fichier texte JSON qui décrit des formes par leurs coordonnées. Il le faut quand les cartes intégrées n''ont pas vos zones : territoires de vente, codes postaux ou étages d''un bâtiment.'
- q: Une carte sur mesure peut-elle filtrer les autres graphiques d'un tableau de bord ?
  a: 'Oui. C''est un graphique carte normal : un clic sur une forme peut filtrer les graphiques qui participent au faceting.'
links:
- title: 'Salesforce Developers Blog : créer des cartes sur mesure'
  url: https://developer.salesforce.com/blogs/2016/08/art-possible-building-custom-maps-wave
- title: 'geojson.io : dessiner et vérifier un fichier GeoJSON'
  url: https://geojson.io/
---
CRM Analytics propose des cartes toutes prêtes pour les pays et certaines régions. Quand vos zones ne sont pas dans cette liste, vous pouvez apporter vos propres formes dans un fichier GeoJSON.

GeoJSON est un format texte qui décrit des formes sous forme de listes de points. Les formes ne sont pas forcément des terres. Les exemples ici sont les bâtiments d'une ville et les tribunes d'un stade. Tout ce que vous pouvez dessiner en formes fermées peut devenir une carte.

Une carte sur mesure se comporte comme tout autre graphique. Cliquez sur une tribune du stade et les graphiques voisins se filtrent sur cette tribune.

De nombreux fichiers pour les pays, les régions et les codes postaux sont gratuits sur le web. Pour un plan privé, comme un étage de bureaux, vous décalquez l'image dans un outil de dessin puis l'exportez. C'est une compétence à part, et un jour ou deux de pratique sont normaux.

Avant d'y consacrer ce temps, demandez-vous si le lieu aide vraiment le lecteur. Si personne ne demande « où », un graphique à barres se lit plus facilement.
