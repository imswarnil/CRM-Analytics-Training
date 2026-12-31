---
title: Importer une carte GeoJSON dans un graphique
nav: Importer le GeoJSON
description: Ajoutez un fichier GeoJSON comme type de carte dans le format du graphique, cadrez la zone voulue et corrigez un signe plus absent ou des formes vides.
lang: fr
section: custom-maps
number: 3
slug: how-to-upload-a-geojson-map
icon: upload
permalink: "/fr/custom-maps/how-to-upload-a-geojson-map/"
video: vE_KkxSHG7I
start: 265.8
end: 534.2
moments:
- at: 265
  label: Grouper les salaires par code postal
- at: 298
  label: Ouvrir le format de la carte
- at: 326
  label: 'Pas de signe plus : les droits'
- at: 353
  label: L'id doit correspondre aux données
- at: 404
  label: Zoomer sur la zone voulue
- at: 459
  label: Récapitulatif des étapes
questions:
- q: Une carte sur mesure dessine ses formes, mais aucune valeur n'y apparaît. Que vérifier ?
  a: Vérifiez que chaque « feature » du GeoJSON a un id à côté de son "type", pas seulement dans "properties", et que cet id a la même valeur que le champ groupé.
- q: Un utilisateur ne voit pas le bouton qui ajoute une carte sur mesure. Pourquoi ?
  a: L'autorisation pour les cartes sur mesure manque dans son ensemble d'autorisations. Comparez avec celui d'un utilisateur qui voit le bouton.
snippets:
- title: 'Une forme que CRM Analytics reconnaît : id au premier niveau'
  lang: json
  code: |
    {
      "type": "FeatureCollection",
      "features": [
        {
          "type": "Feature",
          "id": "90012",
          "properties": { "name": "90012" },
          "geometry": {
            "type": "Polygon",
            "coordinates": [[
              [-118.25, 34.05],
              [-118.23, 34.05],
              [-118.23, 34.07],
              [-118.25, 34.07],
              [-118.25, 34.05]
            ]]
          }
        }
      ]
    }
---
Vous pouvez le faire dans une lentille ou directement sur un tableau de bord. Les étapes sont les mêmes.

1. Explorez le jeu de données. Prenez la somme des salaires et groupez par code postal.
2. Changez le type de graphique en carte.
3. Ouvrez le panneau de format et allez à la section **Map**.
4. Appuyez sur le signe plus à côté du type de carte, puis choisissez le fichier GeoJSON.
5. Donnez à la carte un nom et un libellé.
6. Zoomez sur la partie à montrer, puis appuyez sur **Done**.
7. Enregistrez la lentille ou épinglez-la à un tableau de bord.

S'il n'y a pas de signe plus, votre ensemble d'autorisations n'inclut pas les cartes sur mesure.

La panne la plus courante est une carte vide : les formes apparaissent sans couleur. CRM Analytics compare la valeur du groupe avec le `id` de chaque forme. Ce `id` doit se trouver au premier niveau de la « feature ». Beaucoup de fichiers du web le placent dans `properties`, et alors rien ne correspond : remontez-le avant d'importer.
