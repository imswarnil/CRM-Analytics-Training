---
title: Por qué un binding no muestra resultados sin selección
description: Con asString una selección vacía se vuelve la palabra null y el gráfico queda vacío. Con asObject se omite el filtro. Compruébalo en Show Details.
lang: es
section: bindings
number: 8
slug: why-nothing-selected-shows-no-results
nav: Nada seleccionado
icon: circle-dot
permalink: "/es/bindings/why-nothing-selected-shows-no-results/"
video: cTMxqvR6Txc
start: 315.0
end: 614.8
moments:
- at: 315
  label: Encuentra los bindings de un dashboard
- at: 362
  label: Show Details en un widget
- at: 443
  label: cell con asString y sin selección
- at: 501
  label: cell con asObject y sin selección
- at: 552
  label: Dos filas seleccionadas, un valor usado
questions:
- q: "¿Cómo depuras un binding sin abrir el JSON?"
  a: Abre el menú del widget y elige Show Details. Ves la consulta original con el binding y la consulta después de llenar los valores.
- q: Hay dos barras seleccionadas pero el gráfico muestra solo una. ¿Por qué?
  a: El binding usa cell, que devuelve un solo valor. Usa column para pasar todos los valores seleccionados.
- q: "¿Qué fila seleccionada te da el índice 0?"
  a: La primera según el orden de la consulta, no la que el usuario tocó primero.
snippets:
- title: Un filtro que se omite cuando no hay selección
  lang: json
  code: |
    "filters": [
      [
        "OpportunityId",
        "{{column(Table_1.selection, [\"OpportunityId\"]).asObject()}}",
        "in"
      ]
    ]
---
Dos bindings se ven casi iguales, pero actúan distinto antes del primer clic.

Con `cell(...).asString()` y sin selección, la consulta busca un registro cuyo ID sea la palabra "null". No hay ninguno, así que el widget dice que no encontró resultados.

Con `cell(...).asObject()` el filtro recibe un valor vacío de verdad. El filtro no se aplica y todas las filas se ven. En la mayoría de los dashboards esto es lo que quieres.

No tienes que adivinar. Abre el menú del widget, elige **Show Details** y luego la vista larga. Muestra dos versiones de la consulta:

- la original, con tu binding
- la final, con los valores llenos

Compáralas después de cada clic.

Si hay dos filas seleccionadas, el índice 0 devuelve solo una. Sigue el orden de la consulta, así que el orden de tus clics no importa.

Prueba cada binding tres veces: sin selección, con una y con dos.
