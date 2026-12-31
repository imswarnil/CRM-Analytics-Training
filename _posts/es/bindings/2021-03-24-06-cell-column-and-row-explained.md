---
title: cell, column y row en los bindings
description: Mira qué devuelven cell, column y row en un binding de CRM Analytics, con una tabla de tres filas seleccionadas, y qué filas y campos toma cada una.
lang: es
section: bindings
number: 6
slug: cell-column-and-row-explained
nav: cell, column y row
icon: table-properties
permalink: "/es/bindings/cell-column-and-row-explained/"
video: vVw8j_tw7KQ
start: 1489.0
end: 1668.1
moments:
- at: 1489
  label: Una tabla con tres filas seleccionadas
- at: 1538
  label: Qué devuelve cell
- at: 1570
  label: Qué devuelve column
- at: 1597
  label: Qué devuelve row
- at: 1648
  label: cell con asObject
questions:
- q: "¿Qué devuelve row(Table_1.selection, [], [])?"
  a: Todas las filas seleccionadas con todas sus columnas, como lista de listas. Una lista de índices vacía significa todas las filas.
- q: En cell(Table_1.selection, 0, "AccountId"), ¿qué significa 0?
  a: La primera fila seleccionada. Se empieza a contar en cero, así que 2 es la tercera fila seleccionada.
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
Una función de selección decide qué tomas de una consulta. Imagina una tabla con tres filas seleccionadas.

- `cell` devuelve un valor. Le das un número de fila y un campo. Los números de fila empiezan en 0.
- `column` devuelve los valores de un campo de todas las filas seleccionadas, como lista.
- `row` devuelve filas enteras. Puedes indicar números de fila y campos. Una lista vacía significa todos.

`row` devuelve una lista que contiene listas, incluso si tomas un solo campo. Algunos lugares del JSON no aceptan esa forma, y el widget muestra un error.

Al final agregas una función para la forma, como `asString()` para una celda o `asObject()` para una lista. En respuestas antiguas puedes ver `cell` con `asObject()`. Aquí da el mismo resultado que `cell` con `asString()`.

Una buena forma de aprender es seleccionar unas filas en una tabla y comparar la salida de las tres funciones.
