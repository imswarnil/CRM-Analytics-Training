---
title: Sube un mapa GeoJSON a un gráfico
nav: Sube el GeoJSON
description: Agrega un archivo GeoJSON como mapa propio en el panel de formato del gráfico, encuadra la zona y corrige la falta del signo más o las formas vacías.
lang: es
section: custom-maps
number: 3
slug: how-to-upload-a-geojson-map
icon: upload
permalink: "/es/custom-maps/how-to-upload-a-geojson-map/"
video: vE_KkxSHG7I
start: 265.8
end: 534.2
moments:
- at: 265
  label: Agrupa los salarios por código postal
- at: 298
  label: Abre el formato del mapa
- at: 326
  label: 'Sin signo más: revisa los permisos'
- at: 353
  label: El id debe coincidir con tus datos
- at: 404
  label: Acerca el zoom a la zona que necesitas
- at: 459
  label: Los pasos otra vez
questions:
- q: Un mapa propio dibuja las formas, pero no muestra ningún valor en ellas. ¿Qué revisas?
  a: Comprueba que cada feature del GeoJSON tenga un id junto a su "type", no solo dentro de "properties", y que el id tenga el mismo valor que el campo por el que agrupas.
- q: Un usuario no ve el botón que agrega un mapa propio. ¿Por qué?
  a: A su conjunto de permisos le falta el permiso de mapas propios. Compáralo con el conjunto de permisos de un usuario que sí ve el botón.
snippets:
- title: 'Una forma que CRM Analytics puede relacionar: id en el nivel superior'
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
Puedes hacerlo en una lente o directamente en un dashboard. Los pasos son los mismos.

1. Explora el dataset. Toma la suma de salarios y agrupa por código postal.
2. Cambia el tipo de gráfico a mapa.
3. Abre el panel de formato y ve a la sección **Map**.
4. Presiona el signo más junto al tipo de mapa y elige el archivo GeoJSON.
5. Dale al mapa un nombre y una etiqueta.
6. Acerca el zoom a la parte que quieres mostrar y presiona **Done**.
7. Guarda la lente o fíjala en un dashboard.

Si no hay signo más, tu conjunto de permisos no incluye los mapas propios.

El fallo más común es un mapa vacío: las formas aparecen sin ningún color. CRM Analytics compara el valor del grupo con el `id` de cada forma. Ese `id` debe estar en el nivel superior del feature. Muchos archivos de la web lo guardan dentro de `properties`, y entonces nada coincide, así que súbelo de nivel antes de cargarlo.
