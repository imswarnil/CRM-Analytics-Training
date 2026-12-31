---
title: 'Errores de filtro: column, row, asObject, asString'
description: Un filtro compacto quiere una lista simple. Mira por qué column con asObject funciona, por qué row da error y por qué asString no devuelve nada.
lang: es
section: bindings
number: 9
slug: how-to-fix-filter-errors
nav: Errores de column y row
icon: triangle-alert
permalink: "/es/bindings/how-to-fix-filter-errors/"
video: cTMxqvR6Txc
start: 615.9
end: 842.2
moments:
- at: 615
  label: column con asObject funciona
- at: 634
  label: Lo que espera el filtro
- at: 663
  label: row con asObject da error
- at: 707
  label: column con asString no encuentra nada
- at: 796
  label: row con asString no encuentra nada
questions:
- q: "¿Qué binding usas para un filtro con varios valores en una consulta compacta?"
  a: column con asObject. Devuelve una lista simple, que es lo que espera el operador in.
- q: Un binding no da error, pero el gráfico siempre está vacío. ¿Qué puede estar mal?
  a: Probablemente la lista se volvió texto con asString. El filtro busca ese texto, con corchetes y comillas, y no encuentra nada.
- q: "¿Cuáles son los dos tipos de errores de binding?"
  a: Los de validación vienen de mala sintaxis, como comillas sin escapar. Los de ejecución surgen al correr, cuando falta una columna o los datos tienen mala forma.
snippets:
- title: Bueno y malo para un filtro compacto
  lang: js
  code: |
    // works: one list
    column(Table_1.selection, ["OpportunityId"]).asObject()

    // error: a list inside a list
    row(Table_1.selection, [], ["OpportunityId"]).asObject()

    // no error, but no rows: the list became text
    column(Table_1.selection, ["OpportunityId"]).asString()
links:
- title: Errores de interacciones
  url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-errors.html
---
El filtro de una consulta compacta recibe una lista de valores. El dashboard de práctica prueba cuatro combinaciones.

- **column + asObject** funciona. Tres filas seleccionadas dan una lista con tres ID.
- **row + asObject** da error apenas haces clic. El resultado es una lista dentro de otra, un corchete de más.
- **column + asString** no da error ni filas. La lista se vuelve un solo texto, con corchetes y comillas, y ningún registro tiene ese ID.
- **row + asString** termina igual.

Los casos silenciosos cuestan más tiempo, porque el dashboard se ve sano. Cuando un gráfico esté vacío, abre Show Details y mira el valor en la consulta final. Si ves barras invertidas antes de las comillas, una lista se volvió texto.

La regla para filtros compactos es corta: `column` para los valores, `asObject` para la forma.
