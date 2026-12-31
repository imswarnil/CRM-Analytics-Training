---
title: cell, column y row en los bindings
description: Mira qué devuelven cell, column y row en un binding de CRM Analytics, cuándo usar asString o asObject y por qué una lista en otra rompe un filtro.
lang: es
section: bindings
number: 5
slug: cell-column-and-row-explained
nav: cell, column y row
icon: table-properties
permalink: "/es/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1258
end: 1656
moments:
- at: 1258
  label: asString y asObject
- at: 1375
  label: Una fila es una lista de listas
- at: 1406
  label: Iguala la forma que reemplazas
- at: 1489
  label: Una tabla con tres filas seleccionadas
- at: 1528
  label: Qué devuelve cell
- at: 1567
  label: Qué devuelven column y row
questions:
- q: "¿Cuándo usas asObject y cuándo asString?"
  a: Usa asObject donde la consulta espera una lista u objeto, como un valor de filtro o una medida en forma compacta. Usa asString donde espera texto, como un color o una etiqueta.
- q: "¿Qué devuelve row(Table_1.selection, [], [])?"
  a: Todas las filas seleccionadas con todas sus columnas, como lista de listas. Una lista de índices vacía significa todas las filas.
- q: "¿Necesitas una función de serialización al final de un binding?"
  a: Sí. La función de selección escoge los datos, y la última les da la forma que espera la propiedad de la consulta o del widget.
snippets:
- title: Hay tres filas seleccionadas en Table_1
  lang: js
  code: |
    cell(Table_1.selection, 0, "AccountId")
    // "001A"

    column(Table_1.selection, ["AccountId"])
    // ["001A", "001B", "001C"]

    row(Table_1.selection, [0, 2], ["AccountId", "Amount"])
    // [["001A", "100"], ["001C", "300"]]
links:
- title: Funciones de selección de datos
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-selection.html
---
Dos decisiones determinan si un binding funciona: qué tomas y qué forma tiene.

**Qué tomas**

- `cell` devuelve un valor.
- `column` devuelve los valores de un campo como lista.
- `row` con varias filas devuelve una lista que contiene listas.

**Qué forma tiene**

- `asString()` convierte los datos en texto. Úsala donde el archivo tiene texto, como un color.
- `asObject()` pasa los datos sin cambiarlos. Úsala donde el archivo tiene una lista, como grupos o valores de filtro.

Las consultas SAQL tienen su propio conjunto, por ejemplo `asEquality`, `asGrouping`, `asRange` y `asProjection`.

Antes de reemplazar parte del JSON, mira lo que hay ahora y cuenta los corchetes. Un valor de filtro tiene un par. Si tu binding devuelve dos, el widget muestra un error.

Una buena forma de aprender es seleccionar unas filas en una tabla y comparar la salida de las tres funciones.
