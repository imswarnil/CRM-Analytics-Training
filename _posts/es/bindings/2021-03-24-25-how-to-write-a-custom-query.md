---
title: Consulta propia (custom query) para un toggle
description: Crea una consulta propia cuyas opciones llevan un campo, una medida y un nombre de orden. El editor los lee del dataset, sin escribir nombres de API.
lang: es
section: bindings
number: 25
slug: how-to-write-a-custom-query
nav: Columnas de la consulta
icon: list-checks
permalink: "/es/bindings/how-to-write-a-custom-query/"
video: "-PB3oVmmQy8"
start: 257.2
end: 668.2
moments:
- at: 257
  label: Agrega un toggle y un gráfico
- at: 319
  label: Construye el gráfico a controlar
- at: 370
  label: Crea la consulta propia
- at: 441
  label: Una columna para la agrupación
- at: 495
  label: Una columna para la medida
- at: 535
  label: Una columna para el orden
- at: 608
  label: Haz obligatoria la selección
questions:
- q: "¿Qué es una consulta propia en CRM Analytics?"
  a: Es una consulta con filas que tú defines, no desde un dataset. Normalmente alimenta un toggle o una lista, y sus valores van a otras consultas con bindings. Antes se llamaba static step.
- q: "¿Por qué la consulta propia necesita una columna para el orden?"
  a: El orden usa el nombre de la medida, como sum_Amount. Cuando cambia la medida, el nombre viejo ya no está en la consulta y el orden también debe cambiar.
snippets:
- title: Lo que debe llevar cada opción
  lang: text
  code: |
    display            group_by       measure        sort_by
    Opportunity view   Name           sum of Amount  sum_Amount
    Account view       Account.Name   count of rows  count
---
El editor avanzado ahorra mucho tecleo. Este ejemplo tiene dos opciones, "Opportunity view" y "Account view", y cada una cambia la agrupación, la medida y el orden de un gráfico.

1. Agrega un toggle y un gráfico. Construye primero el gráfico: suma del monto por nombre de oportunidad, ordenado de mayor a menor.
2. Haz clic en el toggle y vuelve a la lista de datasets. Abajo, elige **Create Custom Query**.
3. Escribe las dos etiquetas en la columna display.
4. Agrega una columna de tipo dimensión, llámala `group_by` y elige los campos del dataset.
5. Agrega una columna de tipo medida: suma del monto para la primera opción, conteo de filas para la segunda.
6. Agrega una columna de texto `sort_by` con `sum_Amount` y `count`.
7. Define la consulta como selección única, obligatoria.

Los pasos 4 y 5 son la gran ganancia. El editor toma los nombres de API del dataset, así que no se pueden escribir mal. La columna de orden es texto simple, así que revísala tú.
