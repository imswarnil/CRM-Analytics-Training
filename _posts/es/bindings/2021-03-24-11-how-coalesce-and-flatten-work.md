---
title: coalesce y flatten en los bindings
description: Usa coalesce para recurrir al resultado de una consulta si no hay selección, y flatten para convertir la lista de listas de row en una lista simple.
lang: es
section: bindings
number: 11
slug: how-coalesce-and-flatten-work
nav: coalesce y flatten
icon: combine
permalink: "/es/bindings/how-coalesce-and-flatten-work/"
video: cTMxqvR6Txc
start: 1028.7
end: 1170.7
moments:
- at: 1028
  label: coalesce con un result como respaldo
- at: 1077
  label: Cómo se reemplaza la parte vacía
- at: 1096
  label: flatten y row juntos
- at: 1133
  label: El mismo resultado con column
questions:
- q: "¿Puede coalesce usar el resultado de una consulta como predeterminado?"
  a: Sí. Pon primero la selection y segundo un valor de .result. Así el dashboard muestra un registro razonable antes de que alguien haga clic.
- q: "¿Qué pasa si usas flatten en una lista simple?"
  a: Obtienes un error. La función solo acepta una lista de listas.
snippets:
- title: La selection, o si no la primera fila del result
  lang: js
  code: |
    {{coalesce(
      cell(Accounts_1.selection, 0, "AccountId"),
      cell(Accounts_1.result, 0, "AccountId")
    ).asString()}}
- title: Quita un nivel de corchetes
  lang: js
  code: |
    flatten([["001A"], ["001B"]])
    // ["001A", "001B"]
links:
- title: Funciones de manipulación de datos
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.html
---
Dos funciones auxiliares arreglan los valores antes de que lleguen a la consulta.

**coalesce** devuelve el primer valor que no está vacío. El segundo valor no tiene que ser un texto fijo. En el ejemplo viene de la misma consulta, pero de `.result` en lugar de `.selection`. Antes del clic, el gráfico muestra la tercera fila de la tabla. Después, muestra la fila que eligió el usuario. Podrías usar la misma idea para mostrar la cuenta más grande al abrir la página.

**flatten** quita un nivel de corchetes. `row` devuelve una lista de listas, que un filtro no acepta. Tras `flatten` es una lista simple y el filtro funciona.

Para un campo, `column` da esa lista simple directamente y es más fácil de leer. Deja `flatten` para cuando de verdad necesites valores de varias filas y columnas en una lista.

El orden importa: elige los datos, arréglalos y luego dales formato con `asObject` o `asString`.
