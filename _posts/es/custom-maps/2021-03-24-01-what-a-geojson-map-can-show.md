---
title: Qué puede mostrar un mapa GeoJSON
nav: Qué puedes mapear
description: 'Un archivo GeoJSON agrega tus propias formas a un mapa de CRM Analytics: zonas de venta, planos o asientos de un estadio, y filtran otros gráficos.'
lang: es
section: custom-maps
number: 1
slug: what-a-geojson-map-can-show
icon: map
permalink: "/es/custom-maps/what-a-geojson-map-can-show/"
video: vE_KkxSHG7I
start: 13.1
end: 135.6
moments:
- at: 13
  label: Una ciudad con sus edificios
- at: 39
  label: Secciones de estadio en las que puedes hacer clic
- at: 69
  label: De dónde salen los archivos GeoJSON
- at: 97
  label: Convierte una imagen en GeoJSON
questions:
- q: "¿Qué es un archivo GeoJSON y para qué lo necesitaría un dashboard?"
  a: Es un archivo de texto JSON que describe formas por sus coordenadas. Lo necesitas cuando los mapas incluidos no tienen tus zonas, como territorios de ventas, códigos postales o los pisos de un edificio.
- q: "¿Puede un mapa propio filtrar los otros gráficos de un dashboard?"
  a: Sí. Es un gráfico de mapa normal, así que un clic en una forma puede filtrar los gráficos que participan en el faceting.
links:
- title: 'Blog de Salesforce Developers: cómo crear mapas propios'
  url: https://developer.salesforce.com/blogs/2016/08/art-possible-building-custom-maps-wave
- title: 'geojson.io: dibuja y revisa un archivo GeoJSON'
  url: https://geojson.io/
---
CRM Analytics tiene mapas listos para países y algunas regiones. Cuando tus zonas no están en esa lista, puedes traer tus propias formas en un archivo GeoJSON.

GeoJSON es un formato de texto que describe formas como listas de puntos. Las formas no tienen que ser territorio. Los ejemplos aquí son los edificios de una ciudad y las secciones de un estadio. Todo lo que puedas dibujar como formas cerradas puede ser un mapa.

Un mapa propio se comporta como cualquier otro gráfico. Haz clic en una sección del estadio y los gráficos de al lado se filtran por esa sección.

En la web hay muchos archivos gratis de países, regiones y códigos postales. Para un plano privado, como el piso de una oficina, calcas la imagen en una herramienta de dibujo y la exportas. Es una habilidad aparte, y es normal practicar uno o dos días.

Antes de invertir ese tiempo, pregúntate si el lugar de verdad ayuda al lector. Si nadie pregunta "dónde", un gráfico de barras se lee mejor.
