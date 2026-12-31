---
title: Binding de la medida y el orden de un gráfico
description: Una consulta propia guarda una medida en dos columnas, función y campo. Usa row para ambas y luego el nombre de orden como texto para cambiarlo todo.
lang: es
section: bindings
number: 28
slug: how-to-bind-measure-and-sort-order
nav: Medida y orden
icon: arrow-down-narrow-wide
permalink: "/es/bindings/how-to-bind-measure-and-sort-order/"
video: "-PB3oVmmQy8"
start: 1187.8
end: 1509.0
moments:
- at: 1187
  label: La medida sigue fija
- at: 1208
  label: Usa row para la medida
- at: 1252
  label: Función y campo
- at: 1310
  label: Selection, object, copiar
- at: 1353
  label: Binding del orden como texto
- at: 1469
  label: Prueba el toggle completo
questions:
- q: "¿Por qué row sirve para las medidas pero no para un filtro?"
  a: La propiedad measures es una lista de listas, y row devuelve justo eso. Un filtro quiere una lista simple.
- q: Después de enlazar la medida, el gráfico falla solo en una opción. ¿Dónde miras?
  a: En el orden. Puede que todavía nombre la medida de la otra opción, que ahora no está en la consulta.
snippets:
- title: Una medida necesita función y campo
  lang: json
  code: '"measures": "{{row(Static_1.selection, [0], [\"measure_function\", \"measure_field\"]).asObject()}}"

    '
- title: El orden necesita un nombre
  lang: js
  code: '{{cell(Static_1.selection, 0, "sort_by").asString()}}

    '
links:
- title: Interacciones de medida
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-measure.html
---
Dos partes del gráfico siguen fijas: la medida y el orden.

**Medida.** La consulta propia guarda una medida en dos columnas, la función y el campo. Necesitas ambas, así que elige **row**, luego la columna de función y después la de campo. El orden importa, porque la consulta espera primero la función. El resultado es una lista de listas, que es lo que contiene `measures`. Elige selection y object, copia y reemplaza todo el valor, corchetes incluidos.

**Orden.** Aquí solo reemplazas un nombre dentro de comillas existentes, como `sum_Amount`. Basta un valor como texto: `cell`, fila 0, columna `sort_by`, como string. Deja los corchetes y comillas como están.

Esto muestra una vez más la regla principal de los bindings. Mira lo que reemplazas y elige la función que devuelve la misma forma.

Tras guardar, un clic cambia la agrupación, la medida y el orden. El mismo patrón puede alternar entre los cinco primeros y los cinco últimos, o cambiar las columnas de una tabla.
