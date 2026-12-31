---
title: asString o asObject en los bindings de CRM Analytics
description: Aprende qué hacen asString y asObject al final de un binding, qué forma necesitan cell, column y row, y cómo revisar el JSON que vas a reemplazar.
lang: es
section: bindings
number: 5
slug: when-to-use-asstring-or-asobject
nav: asString o asObject
icon: table-properties
permalink: "/es/bindings/when-to-use-asstring-or-asobject/"
video: vVw8j_tw7KQ
start: 1258.3
end: 1488.2
moments:
- at: 1258
  label: La última parte de un binding
- at: 1317
  label: Qué devuelve cada una
- at: 1379
  label: Una fila es una lista de listas
- at: 1403
  label: Iguala la forma que reemplazas
- at: 1452
  label: Un color es un texto
questions:
- q: "¿Cuándo usas asObject y cuándo asString?"
  a: Usa asObject donde la consulta espera una lista u objeto, como un valor de filtro o una medida en forma compacta. Usa asString donde espera texto, como un color o una etiqueta.
- q: "¿Necesitas una función de serialización al final de un binding?"
  a: Sí. La función de selección escoge los datos, y la última les da la forma que espera la propiedad de la consulta o del widget.
---
La última parte de un binding decide la forma de los datos.

- `asString()` convierte los datos en texto entre comillas dobles. Úsala donde el archivo tiene texto, como un color.
- `asObject()` pasa los datos sin cambiarlos. Úsala donde el archivo tiene una lista, como grupos o valores de filtro.

Estas dos son las más comunes en las consultas en forma compacta. Las consultas SAQL tienen su propio conjunto, como `asRange`, `asProjection` y `asGrouping`.

La forma también depende de la función de selección:

- `cell` da un valor.
- `column` da una lista.
- `row` da una lista que contiene listas.

Antes de reemplazar parte del JSON, mira lo que hay ahora y cuenta los corchetes. Una medida en forma compacta tiene una lista dentro de otra lista. Un color de fondo es solo texto. Si tu binding devuelve una forma distinta, el widget puede mostrar un error.
